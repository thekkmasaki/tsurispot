/**
 * 「今日の風を避けやすい釣り場」の判定（データを import しない純関数。クライアントからも使える）。
 *
 * 地形の向き（lib/data/spot-wind-exposure.json）は、国土地理院の標高から16方位ごとに作った符号の文字列:
 *   s = その方位から吹く風は、岸の地形（山や崖）にさえぎられやすい
 *   l = 陸から吹くが、さえぎる高さが足りない
 *   o = 海の上を渡ってくる（まともに受ける）
 * 作り方は scripts/wind-shelter/README.md。
 *
 * 風の当たりにくさだけを見ていて、安全かどうかは判定しない。釣り場ごとの風の強さも予想しない
 * （地点ごとの独自の予報は気象業務法の許可が要る。気象庁の予報文をそのまま見せ、地形の事実と並べるだけにする）。
 */

export const WIND_DIRECTIONS = ["北", "北東", "東", "南東", "南", "南西", "西", "北西"] as const;
export type WindDirection = (typeof WIND_DIRECTIONS)[number];

/** 予報文に出てくる一番強い表現。strong は「強く」「非常に強く」「猛烈」 */
export type WindStrength = "normal" | "fresh" | "strong";

export interface ParsedWind {
  /** 予報文に出てくる風向きすべて（出てくる順、重複なし） */
  directions: WindDirection[];
  strength: WindStrength;
}

/** 気象庁の風の予報文（例「北の風　後　西の風　やや強く　海上　では　西の風　非常に強く」）を読む */
export function parseWindText(text: string): ParsedWind {
  const directions: WindDirection[] = [];
  for (const m of text.matchAll(/(北東|北西|南東|南西|北|南|東|西)の風/g)) {
    const d = m[1] as WindDirection;
    if (!directions.includes(d)) directions.push(d);
  }
  const withoutFresh = text.replace(/やや[\s　]*強/g, "");
  const strength = /強|猛烈|暴風/.test(withoutFresh) ? "strong" : withoutFresh !== text ? "fresh" : "normal";
  return { directions, strength };
}

/** 波の予報文（例「１メートル　後　２．５メートル　うねり　を伴う」）の一番高い値（m）。読めなければ null */
export function maxWaveMeters(text: string): number | null {
  const half = text.normalize("NFKC");
  const values = [...half.matchAll(/(\d+(?:\.\d+)?)\s*メートル/g)].map((m) => Number(m[1]));
  return values.length > 0 ? Math.max(...values) : null;
}

/** 気象庁の用語で「波が高い」は2.5mを超え4mまで、「しける」は4mを超える */
export const HIGH_WAVE_M = 2.5;
export const ROUGH_WAVE_M = 4;

export interface DayForecast {
  /** YYYY-MM-DD（日本時間） */
  date: string;
  /** 気象庁の予報文そのまま */
  wind: string;
  wave: string | null;
}

export interface AreaForecast {
  code: string;
  /** 気象庁の予報の地域名（例: 東部） */
  name: string;
  days: DayForecast[];
}

export interface PrefectureForecast {
  /** 発表した気象台と時刻 */
  publisher: string;
  reportedAt: string;
  areas: AreaForecast[];
}

export interface WindShelterSpot {
  slug: string;
  name: string;
  spotType: "port" | "beach" | "rocky" | "river" | "pier" | "breakwater" | "surf" | "lake" | "pond";
  areaName: string;
  rating: number;
  lat: number;
  lng: number;
  /** 予報の地域コード。分からなければ null（県内のすべての地域の風で判定する） */
  forecastArea: string | null;
  /** 16文字の符号 */
  exposure: string;
  /** 禁止されている釣り方（例: 投げ釣り） */
  limits: string[];
  hasParking: boolean;
  hasToilet: boolean;
}

/** /api/wind-shelter/[prefecture] の応答 */
export interface WindShelterPayload {
  prefecture: string;
  /** 予報を取れなかったときは null（風向きを自分で選ぶ使い方はできる） */
  forecast: PrefectureForecast | null;
  spots: WindShelterSpot[];
}

/**
 * その風向きのどれに対しても、地形にさえぎられやすいか。
 * 予報の「北西の風」は幅を持つので、両どなりの方位（±22.5度）に海から受ける向きがあれば数えない。
 */
export function isSheltered(exposure: string, directions: readonly WindDirection[]): boolean {
  if (exposure.length !== 16 || directions.length === 0) return false;
  return directions.every((d) => {
    const i = WIND_DIRECTIONS.indexOf(d) * 2;
    return exposure[i] === "s" && exposure[(i + 15) % 16] !== "o" && exposure[(i + 1) % 16] !== "o";
  });
}

export interface AreaDay {
  area: AreaForecast;
  day: DayForecast;
  wind: ParsedWind;
  waveMax: number | null;
  /** 強い風かしけの予報。地形に関係なく、この地域の釣り場はすすめない */
  tooRough: boolean;
}

export function areaDaysOn(forecast: PrefectureForecast, date: string): AreaDay[] {
  return forecast.areas.flatMap((area) => {
    const day = area.days.find((d) => d.date === date);
    if (!day) return [];
    const wind = parseWindText(day.wind);
    const waveMax = day.wave ? maxWaveMeters(day.wave) : null;
    return [{ area, day, wind, waveMax, tooRough: wind.strength === "strong" || (waveMax ?? 0) >= ROUGH_WAVE_M }];
  });
}

/** 予報の日付の一覧。過ぎた日は除く */
export function forecastDates(forecast: PrefectureForecast, today: string): string[] {
  return [...new Set(forecast.areas.flatMap((a) => a.days.map((d) => d.date)))].filter((d) => d >= today).sort();
}

/**
 * 陸の側から吹く風になり、海からまともには受けない釣り場（さえぎる高さは足りない）。
 * 山が海から遠い県では isSheltered がほとんど出ないので、次の候補として分けて見せる。
 */
export function isFromLand(exposure: string, directions: readonly WindDirection[]): boolean {
  if (exposure.length !== 16 || directions.length === 0 || isSheltered(exposure, directions)) return false;
  return directions.every((d) => {
    const i = WIND_DIRECTIONS.indexOf(d) * 2;
    return [exposure[(i + 15) % 16], exposure[i], exposure[(i + 1) % 16]].every((c) => c !== "o");
  });
}

export interface WindShelterResult {
  /** 岸の山や崖にさえぎられやすい釣り場 */
  sheltered: WindShelterSpot[];
  /** 陸の側からの風になる釣り場 */
  fromLand: WindShelterSpot[];
}

const byRating = (a: WindShelterSpot, b: WindShelterSpot) => b.rating - a.rating;

function classify(
  spots: readonly WindShelterSpot[],
  directionsOf: (spot: WindShelterSpot) => readonly WindDirection[] | null,
): WindShelterResult {
  const sorted = [...spots].sort(byRating);
  const pick = (test: typeof isSheltered) =>
    sorted.filter((s) => {
      const directions = directionsOf(s);
      return directions !== null && test(s.exposure, directions);
    });
  return { sheltered: pick(isSheltered), fromLand: pick(isFromLand) };
}

/** その日の予報の風で選ぶ。強い風・しけ・風向きが読めない地域の釣り場は、どちらにも入れない */
export function spotsForForecast(
  spots: readonly WindShelterSpot[],
  areaDays: readonly AreaDay[],
): WindShelterResult {
  return classify(spots, (s) => {
    const relevant = s.forecastArea ? areaDays.filter((a) => a.area.code === s.forecastArea) : areaDays;
    if (relevant.length === 0 || relevant.some((a) => a.tooRough || a.wind.directions.length === 0)) return null;
    return relevant.flatMap((a) => a.wind.directions);
  });
}

/** 自分で選んだ風向きで選ぶ */
export function spotsForDirection(
  spots: readonly WindShelterSpot[],
  direction: WindDirection,
): WindShelterResult {
  return classify(spots, () => [direction]);
}

/** 地形の符号から、当たりにくい風向きを並べる（例: ["北", "北西"]） */
export function shelteredDirections(exposure: string): WindDirection[] {
  return WIND_DIRECTIONS.filter((d) => isSheltered(exposure, [d]));
}

/** 日本時間の YYYY-MM-DD */
export function dateJst(ms: number): string {
  return new Date(ms + 9 * 3600 * 1000).toISOString().slice(0, 10);
}
