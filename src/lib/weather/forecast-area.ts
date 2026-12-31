/**
 * 釣り場の住所から、気象庁の予報の地域（一次細分区域）を引く（サーバー専用。対応表を読み込むため）。
 * 対応表 jma-areas.json は scripts/jma-areas/build.py で作る。
 */
import data from "./jma-areas.json";

export interface ForecastArea {
  /** 例: 神奈川県東部 */
  name: string;
  /** 予報が入っている府県予報区のファイル */
  office: string;
  /** 週間予報の地域と、気温の地点の番号 */
  weeks: string[][];
}

const AREAS: Readonly<Record<string, ForecastArea>> = data.areas;
/** 値は地域のコード。1つの市の中で地域が分かれるときは、区分の名前 → コード */
const CITIES: Readonly<Record<string, Readonly<Record<string, string | Readonly<Record<string, string>>>>>> = data.cities;

/**
 * 市の中で予報の地域が分かれる市町村（全国で15）の分け方。
 * 住所にこの言葉があればその区分、無ければ fallback の区分にする。
 */
const CITY_PARTS: Readonly<Record<string, { part: string; words: RegExp; fallback: string }>> = {
  北見市: { part: "常呂", words: /常呂町/, fallback: "北見" },
  八雲町: { part: "熊石", words: /熊石/, fallback: "八雲" },
  仙台市: { part: "西部", words: /青葉区(作並|新川|熊ケ根|大倉|上愛子|下愛子|芋沢)|秋保町|泉区(福岡|朴沢|根白石|実沢|西田中|小角|住吉台|館)/, fallback: "東部" },
  栗原市: { part: "西部", words: /栗駒|鶯沢|花山/, fallback: "東部" },
  大崎市: { part: "西部", words: /鳴子温泉|岩出山/, fallback: "東部" },
  大和町: { part: "西部", words: /吉田|宮床/, fallback: "東部" },
  郡山市: { part: "湖南", words: /湖南町/, fallback: "" },
  天栄村: { part: "湯本", words: /湯本|羽鳥|田良尾/, fallback: "" },
  塩尻市: { part: "楢川", words: /奈良井(?!川)|木曽平沢|贄川/, fallback: "塩尻" },
  豊田市: { part: "東部", words: /足助|旭町|稲武|下山|小原|小渡|大多賀町|御内町|東大林町|野原町/, fallback: "西部" },
  大津市: { part: "北部", words: /葛川|伊香立|木戸|比良|小松|和邇|小野|蓬莱|八屋戸|栗原|荒川|大物/, fallback: "南部" },
  五條市: { part: "南部", words: /大塔町|西吉野町/, fallback: "北部" },
  佐世保市: { part: "宇久", words: /宇久町/, fallback: "-宇久" },
  西海市: { part: "江島・平島", words: /崎戸町(江島|平島)/, fallback: "-江島・平島" },
};

export function forecastAreaInfo(code: string): ForecastArea | null {
  return Object.hasOwn(AREAS, code) ? AREAS[code] : null;
}

function areaInPrefecture(prefecture: string, rest: string): string | null {
  const cities = CITIES[prefecture];
  const forms = [rest, rest.replace(/^.{1,5}?郡/, ""), rest.replace(/^.{1,4}?島/, ""), rest.replace(/^県/, "")];
  const city = Object.keys(cities)
    .filter((name) => forms.some((f) => f.startsWith(name)))
    .sort((a, b) => b.length - a.length)[0];
  if (!city) return null;
  const entry = cities[city];
  if (typeof entry === "string") return entry;
  const rule = CITY_PARTS[city];
  return rule ? (entry[rule.words.test(rest) ? rule.part : rule.fallback] ?? null) : null;
}

/** 釣り場の予報の地域のコード。住所から決められなければ null */
export function forecastAreaOf(spot: { address: string; region: { prefecture: string } }): string | null {
  const address = spot.address.replace(/\s/g, "").replace(/〒?\d{3}-\d{4}/g, "");
  // 県境の釣り場では、登録の県と住所の県が違うことがある。住所のほうを使う
  const written = Object.keys(CITIES).find((p) => address.includes(p));
  const prefecture = written ?? spot.region.prefecture;
  if (!Object.hasOwn(CITIES, prefecture)) return null;
  // 県名が2回書いてあったり、最後に付いていたりする住所もあるので、順に試す
  const rests = written
    ? [address.slice(address.indexOf(written) + written.length), address.slice(address.lastIndexOf(written) + written.length), address]
    : [address];
  for (const rest of rests) {
    const area = areaInPrefecture(prefecture, rest);
    if (area) return area;
  }
  return null;
}
