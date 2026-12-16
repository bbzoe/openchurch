"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { setLiveRealtimeEnabled } from "@/server/actions";

export function LiveRealtimeSwitch({
  enabled,
  updatedAt,
}: {
  enabled: boolean;
  updatedAt: Date;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();

  const toggle = () => {
    start(async () => {
      await setLiveRealtimeEnabled(!enabled);
      router.refresh();
    });
  };

  const updatedLabel = updatedAt.toLocaleString("pl-PL", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="rounded-2xl border border-line bg-canvas p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-md space-y-1">
          <h2 className="text-lg font-semibold tracking-tight">Live realtime sync</h2>
          <p className="text-sm text-body">
            WebSocket and projector SSE on app.openchurch.dev. When off, live rooms keep the last loaded
            state and do not hold long connections to the database or Neon compute.
          </p>
          <p className="text-xs text-body/80">Last change: {updatedLabel}</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-label="Live realtime sync"
          disabled={pending}
          onClick={toggle}
          className={`relative inline-flex h-9 w-[3.25rem] shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60 ${
            enabled ? "bg-primary" : "bg-muted"
          }`}
        >
          <span
            className={`inline-block size-7 translate-x-1 rounded-full bg-white shadow transition-transform ${
              enabled ? "translate-x-[1.35rem]" : ""
            }`}
          />
        </button>
      </div>
      <p
        className={`mt-4 rounded-xl px-3 py-2 text-sm ${
          enabled
            ? "bg-primary/10 text-primary"
            : "bg-muted/80 text-muted-foreground"
        }`}
      >
        {enabled
          ? "On: operators and projectors stay in sync in real time. Higher hosting and database usage while a service is live."
          : "Off (recommended while idle): no live channels. Go live in the app still works; refresh the projector tab to see updates."}
      </p>
    </div>
  );
}