"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const FAST_POLL_MS = 1500;
const SLOW_POLL_MS = 12_000;

export function LiveRefresh() {
  const router = useRouter();
  useEffect(() => {
    let timer: number | undefined;
    let cancelled = false;

    const start = (intervalMs: number) => {
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(() => router.refresh(), intervalMs);
    };

  void fetch("/api/platform/live-realtime", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((body: { enabled?: boolean } | null) => {
        if (cancelled) return;
        start(body?.enabled ? FAST_POLL_MS : SLOW_POLL_MS);
      })
      .catch(() => {
        if (!cancelled) start(SLOW_POLL_MS);
      });

    return () => {
      cancelled = true;
      if (timer) window.clearInterval(timer);
    };
  }, [router]);
  return null;
}