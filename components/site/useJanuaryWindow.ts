"use client";

import { useEffect, useState } from "react";

// The existing banner precedes the request window. Dublin uses GMT on these dates.
// The separate written-order deadline does not extend the request window.
const bannerOpens = Date.parse("2026-12-13T00:00:00Z");
const requestsOpen = Date.parse("2026-12-15T00:00:00Z");
const closes = Date.parse("2027-01-16T00:00:00Z");

export function januaryStatus(now = Date.now(), opens = requestsOpen) {
  return now < opens ? "upcoming" : now < closes ? "open" : "closed";
}

export function useJanuaryWindow(kind: "banner" | "requests" = "banner") {
  const opens = kind === "requests" ? requestsOpen : bannerOpens;
  const [status, setStatus] = useState<ReturnType<typeof januaryStatus> | "pending">("pending");
  useEffect(() => {
    let timer: number;
    function refresh() {
      window.clearTimeout(timer);
      const now = Date.now();
      setStatus(januaryStatus(now, opens));
      if (now < closes) {
        const boundary = now < opens ? opens : closes;
        timer = window.setTimeout(refresh, Math.min(boundary - now, 86_400_000));
      }
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, [opens]);
  return status;
}
