"use client";

import { useEffect, useState } from "react";

import { bannerOpens, januaryStatus, requestsOpen, closes } from "../../lib/campaign";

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
