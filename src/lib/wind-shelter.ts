/**
 * 「風を避けやすい釣り場」の判定（データを import しない純関数。クライアントからも使える）。
 *
 * 地形の向き（lib/data/spot-wind-exposure.json）は、国土地理院の標高から16方位ごとに作った符号の文字列:
 *   s = その方位から吹く風は、岸の地形（山や崖）にさえぎられやすい
 *   l = 陸から吹くが、さえぎる高さが足りない
 *   o = 海の上を渡ってくる（まともに受ける）
 * 作り方は scripts/wind-shelter/README.md。
 *
 * 天気予報は使わない。利用者が選んだ風向きと地形を比べるだけで、いつ・どこで・どんな風が吹くかは示さない
 * （予報と組み合わせて釣り場ごとに出すと、気象業務法の予報業務に当たるおそれがある）。
 * 風の当たりにくさだけを見ていて、安全かどうかは判定しない。
 */

export const WIND_DIRECTIONS = ["北", "北東", "東", "南東", "南", "南西", "西", "北西"] as const;
export type WindDirection = (typeof WIND_DIRECTIONS)[number];

export interface WindShelterSpot {
  slug: string;
  name: string;
  spotType: "port" | "beach" | "rocky" | "river" | "pier" | "breakwater" | "surf" | "lake" | "pond";
  areaName: string;
  rating: number;
  lat: number;
  lng: number;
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
  spots: WindShelterSpot[];
}

/**
 * 選んだ風向きが、岸の地形にさえぎられやすいか。
 * 実際の風は選んだ方位から少しずれるので、両どなりの方位（±22.5度）に海から受ける向きがあれば数えない。
 */
export function isSheltered(exposure: string, direction: WindDirection): boolean {
  if (exposure.length !== 16) return false;
  const i = WIND_DIRECTIONS.indexOf(direction) * 2;
  return exposure[i] === "s" && exposure[(i + 15) % 16] !== "o" && exposure[(i + 1) % 16] !== "o";
}

/**
 * 陸の側から吹く風になり、海からまともには受けない釣り場（さえぎる高さは足りない）。
 * 山が海から遠い県では isSheltered がほとんど出ないので、次の候補として分けて見せる。
 */
export function isFromLand(exposure: string, direction: WindDirection): boolean {
  if (exposure.length !== 16 || isSheltered(exposure, direction)) return false;
  const i = WIND_DIRECTIONS.indexOf(direction) * 2;
  return [exposure[(i + 15) % 16], exposure[i], exposure[(i + 1) % 16]].every((c) => c !== "o");
}

export interface WindShelterResult {
  /** 岸の山や崖にさえぎられやすい釣り場 */
  sheltered: WindShelterSpot[];
  /** 陸の側からの風になる釣り場 */
  fromLand: WindShelterSpot[];
}

/** 選んだ風向きで釣り場を分ける（どちらも評価の高い順） */
export function spotsForDirection(
  spots: readonly WindShelterSpot[],
  direction: WindDirection,
): WindShelterResult {
  const sorted = [...spots].sort((a, b) => b.rating - a.rating);
  return {
    sheltered: sorted.filter((s) => isSheltered(s.exposure, direction)),
    fromLand: sorted.filter((s) => isFromLand(s.exposure, direction)),
  };
}

/** 地形の符号から、さえぎられやすい風向きを並べる（例: ["北", "北西"]） */
export function shelteredDirections(exposure: string): WindDirection[] {
  return WIND_DIRECTIONS.filter((d) => isSheltered(exposure, d));
}
