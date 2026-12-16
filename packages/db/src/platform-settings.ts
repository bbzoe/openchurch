import { eq } from "drizzle-orm";

import { db } from "./index";
import { platformSettings } from "./schema";

const ROW_ID = "default";
const CACHE_MS = 10_000;

let cache: { at: number; liveRealtimeEnabled: boolean } | null = null;

export function clearPlatformSettingsCache() {
  cache = null;
}

export async function isLiveRealtimeEnabled(): Promise<boolean> {
  const now = Date.now();
  if (cache && now - cache.at < CACHE_MS) {
    return cache.liveRealtimeEnabled;
  }
  const rows = await db
    .select({ liveRealtimeEnabled: platformSettings.liveRealtimeEnabled })
    .from(platformSettings)
    .where(eq(platformSettings.id, ROW_ID))
    .limit(1);
  const liveRealtimeEnabled = rows[0]?.liveRealtimeEnabled ?? false;
  cache = { at: now, liveRealtimeEnabled };
  return liveRealtimeEnabled;
}

export async function getPlatformSettings() {
  const rows = await db.select().from(platformSettings).where(eq(platformSettings.id, ROW_ID)).limit(1);
  const row = rows[0];
  if (row) return row;
  return {
    id: ROW_ID,
    liveRealtimeEnabled: false,
    updatedAt: new Date(),
  };
}

export async function setLiveRealtimeEnabled(enabled: boolean) {
  await db
    .insert(platformSettings)
    .values({
      id: ROW_ID,
      liveRealtimeEnabled: enabled,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: platformSettings.id,
      set: {
        liveRealtimeEnabled: enabled,
        updatedAt: new Date(),
      },
    });
  clearPlatformSettingsCache();
}