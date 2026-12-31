import type { FishingSpot } from "../../types";

// スポットのルール（禁止事項）とおすすめコンテンツの突合せ（2026-08 UX監査）。
// 従来 spot.rules は SpotRulesCard の描画専用で、おすすめ釣り方・使えるガイド・
// 攻略法の生成側は一切参照していなかった。その結果「投げ釣り禁止なのに
// ちょい投げガイドを推奨」「タコ釣り禁止なのにタコエギ実績を紹介」
// 「夜釣りNGなのに夜推し」等の自己矛盾が本番に露出していた。

// castingAllowed=false で禁止とみなす釣法。
// 「投げ釣り禁止（ちょい投げはOK）」のような明示許可が otherRules にある場合は
// ちょい投げ系を除外しない。
const CASTING_METHODS = ["投げ釣り", "ちょい投げ", "ちょい投げ釣り", "遠投カゴ釣り", "サーフキャスティング"];
const CHOI_NAGE_METHODS = new Set(["ちょい投げ", "ちょい投げ釣り"]);

// lureAllowed=false で禁止とみなす釣法
const LURE_METHODS = [
  "ルアー釣り",
  "ルアー",
  "メバリング",
  "アジング",
  "エギング",
  "ショアジギング",
  "ジギング",
  "タコエギ",
];

// chumAllowed=false（コマセ禁止）で禁止とみなす釣法
const CHUM_METHODS = ["サビキ釣り", "フカセ釣り", "ウキフカセ", "ウキフカセ釣り", "カゴ釣り", "遠投カゴ釣り"];

// otherRules の文言 → 禁止釣法のマッピング（実データの語彙に合わせた保守的な辞書）
const OTHER_RULE_PATTERNS: { pattern: RegExp; methods: string[] }[] = [
  { pattern: /タコ[^。]*禁止/, methods: ["タコエギ", "タコ釣り"] },
  { pattern: /エギング[^。]*禁止/, methods: ["エギング"] },
  { pattern: /ルアー[^。]*禁止/, methods: LURE_METHODS },
  { pattern: /投げ釣り[^。]*禁止/, methods: ["投げ釣り"] },
];

/**
 * このスポットで禁止されている釣法名の集合を返す。
 * catchableFish 由来のおすすめ釣り方・ガイドリンク・バッジは、この集合に
 * 含まれる釣法を表示前に除外すること。
 */
export function getForbiddenMethods(spot: FishingSpot): Set<string> {
  const forbidden = new Set<string>();
  const limited = new Set(spot.fishingLimit?.forbidden ?? []);
  if (limited.has("casting")) for (const m of CASTING_METHODS) forbidden.add(m);
  if (limited.has("lure")) for (const m of LURE_METHODS) forbidden.add(m);
  if (limited.has("chum")) for (const m of CHUM_METHODS) forbidden.add(m);
  if (limited.has("night")) forbidden.add("夜釣り");
  const rules = spot.rules;
  if (!rules) return forbidden;
  const otherRules = rules.otherRules ?? [];

  if (rules.castingAllowed === false) {
    const choiNageOk = otherRules.some((r) => /ちょい投げ[^。]*(OK|可)/.test(r));
    for (const m of CASTING_METHODS) {
      if (choiNageOk && CHOI_NAGE_METHODS.has(m)) continue;
      forbidden.add(m);
    }
  }
  if (rules.lureAllowed === false) {
    for (const m of LURE_METHODS) forbidden.add(m);
  }
  if (rules.chumAllowed === false) {
    for (const m of CHUM_METHODS) forbidden.add(m);
  }
  if (rules.nightFishing === false) {
    forbidden.add("夜釣り");
  }
  for (const rule of otherRules) {
    for (const { pattern, methods } of OTHER_RULE_PATTERNS) {
      if (pattern.test(rule)) {
        for (const m of methods) forbidden.add(m);
      }
    }
  }
  return forbidden;
}

/**
 * 全国共通の定型文から、このスポットで禁止の釣り方を勧める文を外す（文は「。」区切り。禁止を伝える文は残す）。
 * 2026-12-28: 投げ釣り禁止の大井ふ頭で、季節の表が「投げ釣りシーズンの開幕」、コツが「遠投すれば」と書いていた。
 */
export function withoutForbiddenMethodText(spot: FishingSpot, text: string): string {
  const forbidden = getForbiddenMethods(spot);
  if (forbidden.size === 0) return text;
  const words: RegExp[] = [];
  if (forbidden.has("ちょい投げ")) words.push(/ちょい投げ/);
  if (forbidden.has("投げ釣り")) words.push(/投げ釣り|遠投|サーフキャスティング/);
  if (forbidden.has("サビキ釣り")) words.push(/(?<!ジグ)サビキ|フカセ|カゴ釣り|コマセ|アミエビ/);
  if (forbidden.has("夜釣り")) words.push(/夜釣り|ナイトゲーム/);
  const recommends = (t: string) => words.some((w) => w.test(t)) && !/禁止|できません|できない|不可|行えません/.test(t);
  if (!text.split("。").some(recommends)) return text;
  const kept = text.split("。").filter((t) => t.trim().length > 0 && !recommends(t));
  if (kept.length === 0) return "";
  return kept.join("。") + (text.endsWith("。") ? "。" : "");
}

/** 夜釣りができない釣り場か（ルールまたは出典つきの制限で確認できたものだけ） */
export function isNightFishingBanned(spot: Pick<FishingSpot, "rules" | "fishingLimit">): boolean {
  return spot.rules?.nightFishing === false || (spot.fishingLimit?.forbidden ?? []).includes("night");
}

/**
 * 夜間の釣りを訴求してよいスポットか。
 * catchableFish の recommendedTime に「夜」があっても、ルールで夜釣り禁止なら false。
 * （夜釣りNGなのにナイトフィッシングガイドやメバリング推奨が出ていた実バグの対策）
 */
export function isNightFishingAdvisable(spot: FishingSpot): boolean {
  if (isNightFishingBanned(spot)) return false;
  return spot.catchableFish.some((cf) => cf.recommendedTime.includes("夜"));
}

/**
 * 表示してよい装備ガイドだけを返す。禁止釣法のガイドを除外する。
 * （投げ釣り禁止の施設で「キス・カレイ｜投げ釣り」の装備ガイドを出していた。2026-11 監査）
 */
export function getAdvisableGearGuides(spot: FishingSpot): NonNullable<FishingSpot["gearGuides"]> {
  const forbidden = getForbiddenMethods(spot);
  return (spot.gearGuides ?? []).filter((g) => !forbidden.has(g.method));
}

/**
 * おすすめとして表示してよい catchableFish エントリだけを返す。
 * 禁止釣法のエントリと、夜釣り禁止スポットでの夜専用おすすめを除外する。
 */
export function getAdvisableCatchableFish(spot: FishingSpot): FishingSpot["catchableFish"] {
  const forbidden = getForbiddenMethods(spot);
  const nightBanned = isNightFishingBanned(spot);
  return spot.catchableFish.filter((cf) => {
    if (forbidden.has(cf.method)) return false;
    // 夜専用（recommendedTime が夜のみ）のおすすめは夜釣り禁止スポットでは出さない。
    // 「夕マヅメ〜夜」のような夕方を含むものは許容する。
    if (nightBanned && cf.recommendedTime.includes("夜") && !cf.recommendedTime.includes("夕")) {
      return false;
    }
    return true;
  });
}
