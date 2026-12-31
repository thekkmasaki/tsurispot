import { todayJST } from "@/lib/activity";
import { TIDE_STATIONS } from "@/lib/tide/stations";
import { CODE_BY_SLUG, STATION_SLUGS } from "@/lib/tide/station-slugs";
import { buildTideCalendar } from "@/lib/tide/tide-calendar";

/**
 * 潮見表のカレンダー配信（/tides/{地点}/calendar.ics）。
 *
 * iPhone や Googleカレンダーに登録したURLを、カレンダーアプリが定期的に読みに来る。
 * force-static なので、読みに来るたびに組み立てることはない（1日1回だけ作り直す）。
 */
export const dynamic = "force-static";
export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(STATION_SLUGS).map((e) => ({ station: e.slug }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ station: string }> },
) {
  const { station: slug } = await params;
  const code = CODE_BY_SLUG[slug];
  const station = TIDE_STATIONS.find((s) => s.code === code);
  if (!code || !station) {
    return new Response("Not Found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  return new Response(buildTideCalendar({ code, slug, name: station.name, today: todayJST() }), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `inline; filename="tsurispot-tide-${slug}.ics"`,
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
      // 検索結果に出すのは潮見表のページだけにする
      "X-Robots-Tag": "noindex",
    },
  });
}
