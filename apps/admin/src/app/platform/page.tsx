import { AdminShell } from "@/components/admin-shell";
import { LiveRealtimeSwitch } from "@/components/live-realtime-switch";
import { requireOperator } from "@/server/guard";
import { getPlatformSettingsRow } from "@/server/queries";

export default async function PlatformPage() {
  await requireOperator();
  const settings = await getPlatformSettingsRow();

  return (
    <AdminShell title="Platform">
      <p className="mb-6 text-sm text-body">
        Global switches for OpenChurch infrastructure. Changes apply to production app within about 10
        seconds.
      </p>
      <LiveRealtimeSwitch enabled={settings.liveRealtimeEnabled} updatedAt={settings.updatedAt} />
    </AdminShell>
  );
}