// Dublin uses GMT throughout this campaign. The earlier banner only announces
// the promotion. It cannot change admission or extend a written order deadline.
export const bannerOpens = Date.parse("2026-12-13T00:00:00Z");
export const requestsOpen = Date.parse("2026-12-15T00:00:00Z");
export const closes = Date.parse("2027-01-16T00:00:00Z");
export function januaryStatus(now = Date.now(), opens = requestsOpen) {
  return now < opens ? "upcoming" : now < closes ? "open" : "closed";
}

export type JanuaryStatus = ReturnType<typeof januaryStatus>;

// Hydrate from the request snapshot. A tab may age out, but a fast or stale
// device clock cannot promote a server-closed view to an active application.
export function januaryView(server: JanuaryStatus, browser: JanuaryStatus | "pending"): JanuaryStatus {
  if (server === "closed" || browser === "closed") return "closed";
  return server === "upcoming" || browser === "upcoming" ? "upcoming" : "open";
}

export function yearRefreshDelay(now: number) {
  const next = Date.UTC(new Date(now).getUTCFullYear() + 1, 0, 1);
  return Math.min(86_400_000, next - now);
}
