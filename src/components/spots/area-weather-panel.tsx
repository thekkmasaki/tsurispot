import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Navigation,
  Sun,
  Sunrise,
  Sunset,
  Umbrella,
  Waves,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  weatherKind,
  windDirectionDeg,
  windRangeLabel,
  type AreaWeather,
  type AreaWeatherDay,
  type WeatherBlock,
  type WeatherKind,
} from "@/lib/weather/area-weather";

const ICONS: Readonly<Record<WeatherKind, { icon: LucideIcon; color: string }>> = {
  sun: { icon: Sun, color: "text-amber-500" },
  "sun-cloud": { icon: CloudSun, color: "text-amber-500" },
  cloud: { icon: Cloud, color: "text-slate-500" },
  fog: { icon: CloudFog, color: "text-slate-500" },
  rain: { icon: CloudRain, color: "text-blue-500" },
  snow: { icon: CloudSnow, color: "text-sky-500" },
  thunder: { icon: CloudLightning, color: "text-purple-600" },
};

function windTone(windMin: number): string {
  if (windMin >= 10) return "font-bold text-red-700";
  if (windMin >= 6) return "font-bold text-amber-700";
  return "text-slate-700";
}

function Block({ block }: { block: WeatherBlock }) {
  const { icon: Icon, color } = ICONS[weatherKind(block.weather)];
  const deg = windDirectionDeg(block.windDirection);
  return (
    <li className="flex w-[72px] shrink-0 flex-col items-center gap-0.5 rounded-lg bg-slate-50 px-1 py-2 text-[11px] text-slate-700">
      <span className="font-medium">
        {block.hour}〜{block.hour + 3}時
      </span>
      <Icon className={cn("h-5 w-5", color)} aria-hidden />
      <span className="text-center leading-tight">{block.weather}</span>
      {block.temp !== null && <span className="text-sm font-bold">{block.temp}℃</span>}
      <span className="flex items-center gap-0.5">
        {deg !== null && (
          // Navigation の絵は右上（45度）を向いている。風が吹いていく向き（方位+180度）に回す
          <Navigation className="h-3 w-3 text-sky-600" style={{ transform: `rotate(${deg + 135}deg)` }} aria-hidden />
        )}
        {block.windDirection}
      </span>
      <span className={cn("whitespace-nowrap", windTone(block.windMin))}>{windRangeLabel(block)}</span>
    </li>
  );
}

function Fact({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-1.5">
      <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600" aria-hidden />
      <dt className="shrink-0 text-muted-foreground">{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}

/** 選んだ日の地域の予報。値も言葉も、気象庁が発表したものをそのまま出す */
export function AreaWeatherPanel({
  weather,
  day,
  sun,
  showWave,
}: {
  weather: AreaWeather;
  day: AreaWeatherDay | null;
  sun: { sunrise: string; sunset: string };
  showWave: boolean;
}) {
  // 予報文だけ読めなかったときは、3時間ごとの予報の最初の天気を出す
  const text = day ? (day.weather ?? day.blocks[0]?.weather ?? null) : null;
  const { icon: Icon, color } = ICONS[weatherKind(text ?? "")];
  return (
    <div className="space-y-3">
      {day && text ? (
        <div className="flex items-center gap-3">
          <Icon className={cn("h-9 w-9 shrink-0", color)} aria-hidden />
          <div className="min-w-0">
            <p className="text-base font-bold leading-snug">{text}</p>
            {(day.tempMax !== null || day.tempMin !== null) && (
              <p className="text-sm">
                {day.tempMax !== null && <span className="mr-2 font-bold text-red-600">最高 {day.tempMax}℃</span>}
                {day.tempMin !== null && <span className="font-bold text-blue-600">最低 {day.tempMin}℃</span>}
                {weather.tempPoint && <span className="ml-1.5 text-[11px] text-muted-foreground">（{weather.tempPoint}）</span>}
              </p>
            )}
          </div>
        </div>
      ) : (
        <p className="text-xs leading-relaxed text-muted-foreground">
          この日の天気予報はまだ出ていません。気象庁の予報は7日先までです。
        </p>
      )}

      <dl className="space-y-1 text-xs">
        {day?.wind && <Fact icon={Wind} label="風">{day.wind}</Fact>}
        {showWave && day?.wave && <Fact icon={Waves} label="波">{day.wave}</Fact>}
        {day && day.pop !== null && <Fact icon={Umbrella} label="降水確率">{day.pop}%</Fact>}
        <Fact icon={Sunrise} label="日の出">
          <span className="inline-flex items-center gap-1.5">
            {sun.sunrise}
            <Sunset className="ml-1 h-3.5 w-3.5 text-sky-600" aria-hidden />
            <span className="text-muted-foreground">日の入り</span>
            {sun.sunset}
          </span>
        </Fact>
      </dl>

      {day && day.blocks.length > 0 && (
        <div>
          <p className="mb-1 text-[11px] text-muted-foreground">3時間ごとの予報（気温は始まりの時刻、矢印は風が吹いていく向き）</p>
          <ul className="flex gap-1 overflow-x-auto pb-1">
            {day.blocks.map((b) => (
              <Block key={b.hour} block={b} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
