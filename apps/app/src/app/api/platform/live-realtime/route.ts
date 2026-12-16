import { isLiveRealtimeEnabled } from "@openchurch/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const enabled = await isLiveRealtimeEnabled();
  return Response.json(
    { enabled },
    {
      headers: {
        "Cache-Control": "public, s-maxage=15, stale-while-revalidate=30",
      },
    },
  );
}