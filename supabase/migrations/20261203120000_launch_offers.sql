-- Launch offers for the first customers (see src/lib/billing/launch-offers-policy.ts).
--
--   pro_launch  Professional €94/month for 3 months, then €179  — first 10 customers
--   biz_launch  Business     €245/month for 3 months, then €599 — first 3 customers
--   founder     Business free for 2 months (extended trial), then €245 for 3 months,
--               then €599 — 5 places, granted by hand with public.grant_founder_offer()
--
-- One row per organization and offer. Places are counted per Mollie mode (livemode) so test
-- checkouts never use up live places. Service role only (RLS on, no policies).

create table if not exists public.launch_offer_redemptions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  offer_key text not null check (offer_key in ('pro_launch', 'biz_launch', 'founder')),
  plan_key text not null check (plan_key in ('professional', 'business')),
  status text not null check (status in ('granted', 'reserved', 'active', 'completed', 'released')),
  intro_amount_minor integer not null check (intro_amount_minor > 0),
  intro_months integer not null check (intro_months between 1 and 12),
  livemode boolean not null,
  provider_customer_id text,
  provider_subscription_id text,
  intro_started_at timestamptz,
  intro_ends_at timestamptz,
  restored_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- At most one open launch offer per organization and mode.
create unique index if not exists launch_offer_redemptions_open_org_key
  on public.launch_offer_redemptions (organization_id, livemode)
  where status in ('granted', 'reserved', 'active');

create index if not exists launch_offer_redemptions_status_idx
  on public.launch_offer_redemptions (livemode, status, intro_ends_at);

create index if not exists launch_offer_redemptions_subscription_idx
  on public.launch_offer_redemptions (provider_subscription_id)
  where provider_subscription_id is not null;

alter table public.launch_offer_redemptions enable row level security;
revoke all on public.launch_offer_redemptions from anon, authenticated;

comment on table public.launch_offer_redemptions is
  'Launch prices for the first customers. Service role only.';

-- Founder offer: run in the Supabase SQL editor for a hand-picked organization.
--   select public.grant_founder_offer('<organization uuid>');
-- Gives 2 months of Business for free (as an extended trial, no payment details) and reserves
-- the €245 launch price for the first 3 paid months after that.
create or replace function public.grant_founder_offer(
  p_organization_id uuid,
  p_livemode boolean default true
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_taken integer;
begin
  if not exists (select 1 from public.organizations where id = p_organization_id) then
    raise exception 'Organization % not found', p_organization_id;
  end if;

  if exists (
    select 1 from public.launch_offer_redemptions
    where organization_id = p_organization_id
      and livemode = p_livemode
      and status in ('granted', 'reserved', 'active', 'completed')
  ) then
    raise exception 'Organization % already has a launch offer', p_organization_id;
  end if;

  select count(*) into v_taken
  from public.launch_offer_redemptions
  where offer_key = 'founder'
    and livemode = p_livemode
    and status in ('granted', 'reserved', 'active', 'completed');

  if v_taken >= 5 then
    raise exception 'All 5 founder places are taken';
  end if;

  insert into public.launch_offer_redemptions
    (organization_id, offer_key, plan_key, status, intro_amount_minor, intro_months, livemode)
  values
    (p_organization_id, 'founder', 'business', 'granted', 24500, 3, p_livemode);

  -- Two free months on Business: an extended trial (no payment details, ends by itself).
  insert into public.organization_plan_overrides
    (organization_id, plan, status, source, expires_at, clients_limit, seats_limit, notes)
  values
    (p_organization_id, 'business', 'active', 'trial', now() + interval '2 months', 100, null,
     'Founder offer: 2 months Business free')
  on conflict (organization_id) do update
    set plan = 'business',
        status = 'active',
        source = 'trial',
        expires_at = now() + interval '2 months',
        clients_limit = 100,
        seats_limit = null,
        notes = 'Founder offer: 2 months Business free',
        updated_at = now();
end;
$$;

revoke all on function public.grant_founder_offer(uuid, boolean) from public, anon, authenticated;
