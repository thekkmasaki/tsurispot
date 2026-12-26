// next.config.ts（→ spots.ts）から読まれるため相対パスで書く
import type { CatchableFish, FishingSpot } from "../../types";
import { prefectureFishingRules } from "./fishing-rules-data";

/**
 * 陸からのまき餌釣りが県全体で原則禁止の県（いまは茨城県）の海の釣り場から、
 * まき餌を使う釣り方（サビキ釣り・フカセ釣り・カゴ釣り）を外す。
 *
 * 2026-12-25 点検: 波崎新港などのページで、県の「まき餌は原則禁止」の警告と並んで
 * 「アジはサビキ釣り」と案内していた。元データは1か所ずつ直してきたが、釣果の記録から
 * あとで足された釣り方にまたサビキが入るため、統合データの段階で県の規制に合わせる。
 *
 * - 判定は fishing-rules-data.ts の chumFromShore（"prohibited"）を使う。区域ごとの規制（"area-limited"）は対象外
 * - 県が例外として認めた場所（鹿島港魚釣園など）は rules.chumAllowed=true で登録されているので対象外
 * - 川・湖・河口は海の規制の範囲か場所ごとに違うため対象外
 *
 * 2026-12-26: 場所全体でまき餌が禁止の釣り場（spot-fishing-limits.ts の forbidden: "chum"。今別漁港など）も同じ扱いにした。
 * 「まき餌釣り禁止」と出しながら、釣れる魚の欄やFAQがサビキ釣り・カゴ釣りを勧めていたため。
 */
const PROHIBITED_PREFECTURES = new Set(
  prefectureFishingRules.filter((r) => r.seaRules?.chumFromShore === "prohibited").map((r) => r.prefName),
);

const FRESHWATER = new Set<FishingSpot["spotType"]>(["river", "lake", "pond"]);

/** まき餌を使う釣り方か。「ジグサビキ」はまき餌を使わないので含めない */
export function usesChum(method: string): boolean {
  if (/ジグサビキ/.test(method)) return false;
  return /サビキ|フカセ|カゴ|コマセ/.test(method);
}

export function isPrefectureChumBanned(spot: Pick<FishingSpot, "region" | "spotType" | "rules" | "isManagedPond" | "fishingLimit">): boolean {
  if (spot.fishingLimit?.forbidden?.includes("chum")) return true;
  if (!PROHIBITED_PREFECTURES.has(spot.region.prefecture)) return false;
  if (FRESHWATER.has(spot.spotType) || spot.isManagedPond) return false;
  return spot.rules?.chumAllowed !== true;
}

/** まき餌を使わない代わりの釣り方。同じ県の直し済みの釣り場（高萩港・河原子漁港など）と同じ組み合わせ */
const SABIKI_ALTERNATIVES: Record<string, string> = {
  アジ: "アジング",
  サバ: "ルアー",
  イワシ: "ルアー",
};

function withoutChum(cf: CatchableFish): CatchableFish {
  if (!usesChum(cf.method)) return cf;
  if (/フカセ/.test(cf.method)) return { ...cf, method: "ウキ釣り" };
  // 代わりの釣り方が決められない魚は、釣り方を空にして魚だけ残す
  return { ...cf, method: SABIKI_ALTERNATIVES[cf.fish.name] ?? "" };
}

/**
 * 定型文から、まき餌を使う釣り方を勧める文を外す（文は「。」区切り。禁止を伝える文は残す）。
 * 魚種・釣り方ごとの定型文は全国共通で「コマセは少量ずつ撒いて」などと書かれているため。
 */
export function withoutPrefectureChumText(spot: Parameters<typeof isPrefectureChumBanned>[0], input: string): string {
  const text = withoutNightText(spot, input);
  if (!isPrefectureChumBanned(spot)) return text;
  const recommendsChum = (t: string) =>
    /サビキ|フカセ|カゴ釣り|コマセ|まき餌|撒き餌|アミエビ/.test(t) && !/ジグサビキ|禁止|できません|行えません/.test(t);
  if (!recommendsChum(text) && !text.includes("。")) return text;
  const kept = text.split("。").filter((t) => t.trim().length > 0 && !recommendsChum(t));
  if (kept.length === 0) return "";
  return kept.join("。") + (text.endsWith("。") ? "。" : "");
}

/** 夜に入れない釣り場（fishingLimit の forbidden: "night"）の定型文から、夜の釣りに触れる文を外す（禁止を伝える文は残す） */
function withoutNightText(spot: Pick<FishingSpot, "fishingLimit">, text: string): string {
  if (!spot.fishingLimit?.forbidden?.includes("night") || !/夜|ナイト/.test(text)) return text;
  const kept = text
    .split("。")
    .filter((t) => t.trim().length > 0 && (!/夜|ナイト/.test(t) || /禁止|できません|不可|閉鎖/.test(t)));
  if (kept.length === 0) return "";
  return kept.join("。") + (text.endsWith("。") ? "。" : "");
}

/** 夜に入れない釣り場の「釣れる魚」から、夜の時間帯を外す（「夕マヅメ〜夜」は「夕マヅメ」にする） */
export function applyNightBan(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    if (!spot.fishingLimit?.forbidden?.includes("night")) return spot;
    return {
      ...spot,
      catchableFish: spot.catchableFish.map((cf) =>
        cf.recommendedTime.includes("夜")
          ? { ...cf, recommendedTime: cf.recommendedTime.split(/[〜・、]/).filter((t) => !t.includes("夜")).join("・") }
          : cf,
      ),
    };
  });
}

export function applyPrefectureChumBan(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    if (!isPrefectureChumBanned(spot)) return spot;
    const gearGuides = spot.gearGuides?.filter((g) => !usesChum(g.method));
    return {
      ...spot,
      catchableFish: spot.catchableFish.map(withoutChum),
      ...(spot.gearGuides ? { gearGuides: gearGuides?.length ? gearGuides : undefined } : {}),
    };
  });
}
