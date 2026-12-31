import { buildPrefectureBanCsv } from "@/lib/data/national-bans";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildPrefectureBanCsv(), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="tsurispot-fishing-bans.csv"',
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
