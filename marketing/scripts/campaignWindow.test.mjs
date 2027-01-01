import test from "node:test";
import assert from "node:assert/strict";
import { bannerOpens, closes, januaryStatus, januaryView, requestsOpen, yearRefreshDelay } from "../lib/campaign.ts";

test("the December banner is visible before applications, with no early admission", () => {
  assert.equal(januaryStatus(bannerOpens - 1, bannerOpens), "upcoming");
  assert.equal(januaryStatus(bannerOpens, bannerOpens), "open");
  assert.equal(januaryStatus(bannerOpens), "upcoming");
  assert.equal(januaryStatus(requestsOpen - 1), "upcoming");
  assert.equal(januaryStatus(requestsOpen), "open");
  assert.equal(januaryStatus(closes, bannerOpens), "closed");
});

test("Dublin cutoffs agree across local dates west and east of midnight", () => {
  for (const local of ["2026-12-14T16:00:00-08:00", "2026-12-15T14:00:00+14:00"]) {
    assert.equal(Date.parse(local), requestsOpen);
  }
  for (const local of ["2027-01-15T16:00:00-08:00", "2027-01-16T14:00:00+14:00"]) {
    const now = Date.parse(local);
    assert.equal(now, closes);
    assert.equal(januaryStatus(now - 1), "open");
    assert.equal(januaryStatus(now), "closed");
  }
});

test("a stale device cannot restore closed requests or open an upcoming form", () => {
  for (const browser of ["upcoming", "open", "closed", "pending"]) {
    assert.equal(januaryView("closed", browser), "closed");
    assert.notEqual(januaryView("upcoming", browser), "open");
  }
  assert.equal(januaryView("open", "pending"), "open");
  assert.equal(januaryView("open", "closed"), "closed");
  assert.equal(januaryView("open", "open"), "open");
});

test("the UTC copyright refresh reaches the year boundary without a long browser timer", () => {
  const end = Date.parse("2026-12-31T23:59:59.999Z");
  assert.equal(yearRefreshDelay(end), 1);
  assert.equal(yearRefreshDelay(end + 1), 86_400_000);
  assert.equal(yearRefreshDelay(Date.parse("2028-12-31T23:15:00Z")), 45 * 60_000);
});
