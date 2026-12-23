-- Service role grants for tables the server reaches with createAdminClient().
--
-- This project's default privileges for tables created by `postgres` give service_role only
-- DELETE/TRUNCATE/REFERENCES/TRIGGER, not SELECT/INSERT/UPDATE (see pg_default_acl). Tables
-- created by migrations therefore need explicit grants. Without them:
--   - trial_claims: startTrialForNewOrganization() fails, so a new workspace gets no 7-day trial.
--   - launch_offer_redemptions: the launch price banner stays empty and checkout never applies
--     the launch price (Postgres log: "permission denied for table launch_offer_redemptions").
--   - enterprise_requests: the internal admin list/update of enterprise requests fails.
--
-- Grants follow exactly what the code does (src/lib/trial/service.ts,
-- src/lib/billing/launch-offers.ts, src/lib/enterprise/admin-actions.ts). anon and
-- authenticated get nothing new; RLS stays on. sales_invoice_number_counters stays ungranted on
-- purpose (allocate_sales_invoice_number() is SECURITY DEFINER).

grant select, insert, delete on table public.trial_claims to service_role;
grant select, insert, update on table public.launch_offer_redemptions to service_role;
grant select, update on table public.enterprise_requests to service_role;
