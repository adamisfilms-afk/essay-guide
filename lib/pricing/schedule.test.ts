import { test } from "node:test";
import assert from "node:assert/strict";
import {
  getCurrentPrice,
  getPriceWindow,
  allLookupKeys,
  formatAud,
  formatDeadline,
  LIVE_WORKSHOP,
} from "./schedule";

const at = (iso: string) => new Date(iso);

test("launch prices apply up to the first changeover", () => {
  const now = at("2027-01-03T12:58:59Z");
  assert.equal(getPriceWindow(now).key, "launch");
  assert.equal(getCurrentPrice("course", now).amount, 6900);
  assert.equal(getCurrentPrice("course-feedback", now).amount, 8900);
  assert.equal(getCurrentPrice("complete", now).amount, 17900);
});

test("first changeover: Sun 3 Jan 2027 12:59 UTC", () => {
  const now = at("2027-01-03T12:59:00Z");
  assert.equal(getPriceWindow(now).key, "early");
  assert.equal(getCurrentPrice("course", now).amount, 7900);
  assert.equal(getCurrentPrice("course-feedback", now).amount, 10900);
  assert.equal(getCurrentPrice("complete", now).amount, 20900);
  assert.equal(getCurrentPrice("course", now).lookupKey, "course__early");
});

test("second changeover: Mon 25 Jan 2027 10:00 UTC", () => {
  const before = at("2027-01-25T09:59:59Z");
  const after = at("2027-01-25T10:00:00Z");
  assert.equal(getPriceWindow(before).key, "early");
  assert.equal(getPriceWindow(after).key, "full");
  assert.equal(getCurrentPrice("course", after).amount, 9900);
  assert.equal(getCurrentPrice("course-feedback", after).amount, 12900);
  assert.equal(getCurrentPrice("complete", after).amount, 24900);
  assert.equal(getCurrentPrice("complete", after).lookupKey, "complete__full");
});

test("sale flags, full price and deadlines", () => {
  const launch = getCurrentPrice("course-feedback", at("2026-12-10T00:00:00Z"));
  assert.equal(launch.onSale, true);
  assert.equal(launch.fullAmount, 12900);
  assert.equal(formatDeadline(launch.endsAt!), "Sun 3 Jan, 11:59pm AEDT");

  const early = getCurrentPrice("course", at("2027-01-10T00:00:00Z"));
  assert.equal(formatDeadline(early.endsAt!), "Mon 25 Jan, 9:00pm AEDT");

  const full = getCurrentPrice("course", at("2027-03-01T00:00:00Z"));
  assert.equal(full.onSale, false);
  assert.equal(full.endsAt, null);
});

test("add-ons never change price", () => {
  for (const iso of ["2026-12-10T00:00:00Z", "2027-01-10T00:00:00Z", "2027-06-01T00:00:00Z"]) {
    const now = at(iso);
    assert.equal(getCurrentPrice("feedback-single", now).amount, 4000);
    assert.equal(getCurrentPrice("feedback-3pack", now).amount, 11000);
    assert.equal(getCurrentPrice("feedback-5pack", now).amount, 17500);
    assert.equal(getCurrentPrice("mock-exam", now).amount, 12000);
    assert.equal(getCurrentPrice("mock-exam", now).onSale, false);
  }
});

test("lookup keys are unique", () => {
  const keys = allLookupKeys().map((k) => k.lookupKey);
  assert.equal(new Set(keys).size, keys.length);
  assert.equal(keys.length, 13);
});

test("formatting", () => {
  assert.equal(formatAud(6900), "$69");
  assert.equal(formatAud(17950), "$179.50");
  assert.equal(formatDeadline(LIVE_WORKSHOP.startsAt), "Sun 14 Feb, 7:30pm AEDT");
});
