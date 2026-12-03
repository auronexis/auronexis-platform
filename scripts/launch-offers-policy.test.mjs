import { test } from "node:test";
import assert from "node:assert/strict";

import {
  LAUNCH_OFFERS,
  addMonthsUtc,
  countHeldPlaces,
  introEndsAt,
  isRestoreDue,
  remainingPlaces,
  selfServeOfferForPlan,
  toMollieDate,
} from "../src/lib/billing/launch-offers-policy.ts";

const now = new Date("2026-12-03T12:00:00Z");
const hoursAgo = (h) => new Date(now.getTime() - h * 3600_000).toISOString();

test("offers match the agreed prices and places", () => {
  assert.equal(LAUNCH_OFFERS.pro_launch.introAmountMinor, 9_400);
  assert.equal(LAUNCH_OFFERS.pro_launch.introMonths, 3);
  assert.equal(LAUNCH_OFFERS.pro_launch.limit, 10);
  assert.equal(LAUNCH_OFFERS.biz_launch.introAmountMinor, 24_500);
  assert.equal(LAUNCH_OFFERS.biz_launch.introMonths, 3);
  assert.equal(LAUNCH_OFFERS.biz_launch.limit, 3);
  assert.equal(LAUNCH_OFFERS.founder.limit, 5);
  assert.equal(LAUNCH_OFFERS.founder.freeMonths, 2);
  assert.equal(LAUNCH_OFFERS.founder.introAmountMinor, 24_500);
});

test("founder is never picked automatically at checkout", () => {
  assert.equal(selfServeOfferForPlan("professional")?.key, "pro_launch");
  assert.equal(selfServeOfferForPlan("business")?.key, "biz_launch");
  assert.equal(selfServeOfferForPlan("enterprise"), null);
});

test("stale reservations free their place, paid ones keep it", () => {
  const rows = [
    { offer_key: "biz_launch", status: "active", created_at: hoursAgo(100) },
    { offer_key: "biz_launch", status: "completed", created_at: hoursAgo(5000) },
    { offer_key: "biz_launch", status: "reserved", created_at: hoursAgo(2) },
    { offer_key: "biz_launch", status: "reserved", created_at: hoursAgo(30) },
    { offer_key: "biz_launch", status: "released", created_at: hoursAgo(1) },
    { offer_key: "pro_launch", status: "active", created_at: hoursAgo(1) },
  ];
  assert.equal(countHeldPlaces(rows, "biz_launch", now), 3);
  assert.equal(remainingPlaces(rows, "biz_launch", now), 0);
  assert.equal(remainingPlaces(rows, "pro_launch", now), 9);
});

test("intro covers 3 monthly charges; restore is due 3 days before the 4th", () => {
  const paid = new Date("2026-12-03T10:00:00Z");
  const ends = introEndsAt(paid, 3);
  assert.equal(ends.toISOString(), "2027-03-03T10:00:00.000Z");
  assert.equal(isRestoreDue(ends, new Date("2027-02-27T10:00:00Z")), false);
  assert.equal(isRestoreDue(ends, new Date("2027-02-28T10:00:00Z")), true);
});

test("first subscription charge is one month after the first payment", () => {
  assert.equal(toMollieDate(addMonthsUtc(new Date("2026-12-03T10:00:00Z"), 1)), "2027-01-03");
  assert.equal(toMollieDate(addMonthsUtc(new Date("2027-01-31T10:00:00Z"), 1)), "2027-02-28");
});
