/**
 * 気象庁の予報（地域ごと）を画面と指数で使う形（データを import しない。クライアントからも使える）。
 *
 * 釣り場ごとの予報は作らない。気象庁が地域ごとに発表した予報を、値も言葉も変えずに載せる。
 * （計算上の予報値を特定の地点の予報として見せると、気象業務法の予報業務の許可が要る）
 * 体感温度のように、発表されていない気象の値を計算して出すこともしない。
 */

/** 3時間ごとの予報（今日と明日） */
export interface WeatherBlock {
  /** 始まりの時刻（0, 3, 6, …, 21） */
  hour: number;
  /** 晴れ・くもり・雨・雪 など */
  weather: string;
  windDirection: string;
  /** 風速の幅（m/s）。max が null のときは min 以上 */
  windMin: number;
  windMax: number | null;
  temp: number | null;
}

export interface AreaWeatherDay {
  /** YYYY-MM-DD（日本時間） */
  date: string;
  /** 予報文（週間予報の日は「晴れ時々くもり」などの短い言葉） */
  weather: string | null;
  /** 風と波の予報文。あさってまで */
  wind: string | null;
  wave: string | null;
  /** 降水確率（%）。1日の中で一番高い値 */
  pop: number | null;
  tempMin: number | null;
  tempMax: number | null;
  blocks: WeatherBlock[];
}

export interface AreaWeather {
  /** 予報の地域（例: 神奈川県東部） */
  areaName: string;
  /** 気温の地点（例: 横浜） */
  tempPoint: string | null;
  publisher: string;
  /** 一番古い発表時刻（ISO、日本時間） */
  reportedAt: string;
  days: AreaWeatherDay[];
}

export type WeatherKind = "sun" | "sun-cloud" | "cloud" | "fog" | "rain" | "snow" | "thunder";

/** 予報の言葉から、アイコンに使う大まかな天気を決める。「所により」から後ろは一部の場所のことなので見ない */
export function weatherKind(text: string): WeatherKind {
  const main = text.split("所により")[0];
  if (/雷/.test(main)) return "thunder";
  // 雨と雪の両方があるときは、先に書いてあるほう
  const wet = /[雨雪]|みぞれ/.exec(main);
  if (wet) return wet[0] === "雨" ? "rain" : "snow";
  if (/^霧/.test(main)) return "fog";
  if (/^晴/.test(main)) return /くもり|曇/.test(main) ? "sun-cloud" : "sun";
  if (/晴/.test(main)) return "sun-cloud";
  return "cloud";
}

/** "6〜9m/s"、"20m/s以上" */
export function windRangeLabel(block: Pick<WeatherBlock, "windMin" | "windMax">): string {
  return block.windMax === null ? `${block.windMin}m/s以上` : `${block.windMin}〜${block.windMax}m/s`;
}

const DIRECTION_DEG: Readonly<Record<string, number>> = {
  北: 0, 北東: 45, 東: 90, 南東: 135, 南: 180, 南西: 225, 西: 270, 北西: 315,
};

/** 風が吹いてくる方位（度）。「風弱く」など方位が無いときは null */
export function windDirectionDeg(direction: string): number | null {
  return Object.hasOwn(DIRECTION_DEG, direction) ? DIRECTION_DEG[direction] : null;
}

/** その日で一番強い時間帯 */
export function strongestBlock(blocks: readonly WeatherBlock[]): WeatherBlock | null {
  return blocks.reduce<WeatherBlock | null>((top, b) => (top === null || b.windMin > top.windMin ? b : top), null);
}

/** 風の強さの段階（気象庁の用語: やや強い 10m/s以上、強い 15m/s以上） */
export type WindLevel = "calm" | "breezy" | "fresh" | "strong";

function levelOfText(wind: string): WindLevel {
  const withoutFresh = wind.replace(/やや[\s　]*強/g, "");
  if (/強|猛烈|暴風/.test(withoutFresh)) return "strong";
  return withoutFresh === wind ? "calm" : "fresh";
}

const LEVELS: readonly WindLevel[] = ["calm", "breezy", "fresh", "strong"];

const levelOfBlock = (windMin: number): WindLevel =>
  windMin < 6 ? "calm" : windMin < 10 ? "breezy" : windMin < 15 ? "fresh" : "strong";

/**
 * その日の風の強さ。3時間ごとの予報（陸の代表的な風）と予報文のうち、強いほうに合わせる。
 * 海の釣り場では、予報文の「海上では」から後ろも見る。
 * from は強さの根拠（画面に出す言葉を選ぶため）。
 */
export function windLevelOf(
  day: Pick<AreaWeatherDay, "blocks" | "wind">,
  isSea: boolean,
): { level: WindLevel; from: "block" | "text" } | null {
  const top = strongestBlock(day.blocks);
  if (!top && !day.wind) return null;
  const byBlock = top ? levelOfBlock(top.windMin) : "calm";
  const byText = day.wind ? levelOfText(isSea ? day.wind : day.wind.split("海上")[0]) : "calm";
  return LEVELS.indexOf(byText) > LEVELS.indexOf(byBlock) ? { level: byText, from: "text" } : { level: byBlock, from: "block" };
}
