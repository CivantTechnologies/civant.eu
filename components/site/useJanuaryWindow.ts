"use client";

import { useEffect, useState } from "react";

// The request window uses Dublin time, which is GMT on both dates.
// The separate written-order deadline does not extend the request window.
const opens = Date.parse("2026-12-13T00:00:00Z");
const closes = Date.parse("2027-01-16T00:00:00Z");

export function januaryStatus(now = Date.now()) {
  return now < opens ? "upcoming" : now < closes ? "open" : "closed";
}

export function useJanuaryWindow() {
  const [status, setStatus] = useState<ReturnType<typeof januaryStatus> | "pending">("pending");
  useEffect(() => {
    let timer: number;
    function refresh() {
      window.clearTimeout(timer);
      const now = Date.now();
      setStatus(januaryStatus(now));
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
  }, []);
  return status;
}
