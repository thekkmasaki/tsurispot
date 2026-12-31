import { AlertTriangle, ExternalLink, OctagonAlert, ShieldAlert, Wind } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  strongestBlock,
  windLevelOf,
  windRangeLabel,
  type AreaWeatherDay,
  type WindLevel,
} from "@/lib/weather/area-weather";

const NOTICES: Readonly<
  Record<Exclude<WindLevel, "calm">, { icon: typeof Wind; box: string; title: string; points: string[] }>
> = {
  strong: {
    icon: OctagonAlert,
    box: "bg-red-600 text-white shadow-lg",
    title: "強い風の予報です。釣行は中止してください",
    points: ["堤防・テトラポッド・磯は特に危険です", "海では高波にも警戒してください"],
  },
  fresh: {
    icon: ShieldAlert,
    box: "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md",
    title: "やや強い風の予報です。釣りには向きません",
    points: [
      "日を改めるか、安全に釣りができる場所かを先に確かめてください",
      "軽い仕掛けは使えず、キャストも難しくなります",
      "行く場合は、防風・防寒の装備とライフジャケットを着けてください",
    ],
  },
  breezy: {
    icon: AlertTriangle,
    box: "bg-amber-50 border-2 border-amber-400 text-amber-800",
    title: "風が強めの時間があります",
    points: ["仕掛けが流されやすいので、オモリは重めに", "帽子や荷物が飛ばされないように"],
  },
};

const COLD_GEAR = [
  { name: "防寒フィッシンググローブ", url: "https://amzn.to/3ZOdinM" },
  { name: "電熱ベスト", url: "https://amzn.to/40sdGZ6" },
  { name: "バラクラバ ネックウォーマー", url: "https://amzn.to/3ZMtLc7" },
];
/** この最高気温より低く、風もある日は防寒の案内を出す */
const COLD_MAX_TEMP = 12;

/** 選んだ日の風の注意。予報の幅と予報文をそのまま使い、体感温度などの計算した値は出さない */
export function WindNotice({ day, isSea }: { day: AreaWeatherDay; isSea: boolean }) {
  const found = windLevelOf(day, isSea);
  if (!found || found.level === "calm") return null;
  const { level, from } = found;
  const { icon: Icon, box, title, points } = NOTICES[level];
  const top = strongestBlock(day.blocks);
  const cold = level !== "strong" && day.tempMax !== null && day.tempMax < COLD_MAX_TEMP;

  return (
    <div className="mt-4 space-y-2">
      <div className={cn("rounded-xl px-4 py-3", box)} role="status">
        <div className="flex items-start gap-3">
          <Icon className="mt-0.5 h-6 w-6 shrink-0" aria-hidden />
          <div className="min-w-0 flex-1">
            <div className="mb-1 text-sm font-bold sm:text-base">{title}</div>
            <div className="mb-1.5 flex items-start gap-1.5 text-sm font-bold">
              <Wind className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {from === "block" && top
                ? `${top.hour}〜${top.hour + 3}時 ${top.windDirection}の風 ${windRangeLabel(top)}`
                : day.wind}
            </div>
            <ul className="list-inside list-disc space-y-0.5 text-xs sm:text-sm">
              {points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {cold && (
        <div className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-2.5">
          <div className="mb-1.5 text-xs font-semibold text-orange-800">寒い日です。防寒装備をおすすめします</div>
          <div className="flex flex-wrap gap-2">
            {COLD_GEAR.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-white px-2.5 py-1 text-xs text-orange-700 transition-colors hover:bg-orange-100"
              >
                {item.name}
                <ExternalLink className="h-3 w-3" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
