import { CatchableFish, FishingLimit, FishingSpot, Region, SpotClosure, SpotRules } from "@/types";
import spotRegionOverrides from "./generated/spot-region-overrides.json";
import { allRawSpots } from "./spots-registry";
import { spotRulesBatch } from "./spots-rules-batch";
// next.config.ts が spots.ts を import する都合上、@/ エイリアスではなく
// 相対パスで参照する必要がある (path mapping がビルド時 transpile では効かない)。
import { generateSpotIntro } from "../utils/spot-content-generator";
import { mergeDescription } from "./spot-description-enrich";
import { isSameSpotName } from "./spot-name-normalize";
import { spotTipsAdd } from "./spot-tips-add";
import { PREF_FISHING_LIMITS, PREF_LIMIT_DESCRIPTIONS, PREF_METHOD_FIXES } from "./spot-ban-pref";
import { spotBanOverrides } from "./spot-ban-overrides";
import { spotFishingLimits as baseFishingLimits } from "./spot-fishing-limits";
import { BENCHMARK_1226_LIMITS } from "./spot-ban-benchmark-1226";
import { RIVERS_1231_LIMITS } from "./spot-ban-rivers-1231";
import { RIVERS_TOCHIGI_TOKYO_LIMITS } from "./spot-ban-rivers-tochigi-tokyo";
import { RIVERS_NAGANO_YAMANASHI_LIMITS } from "./spot-ban-rivers-nagano-yamanashi";
import { RIVERS_WEST_LIMITS } from "./spot-ban-rivers-west";
import { RIVERS_KANTO_TOKAI_LIMITS } from "./spot-ban-rivers-kanto-tokai";
import { RIVERS_TOHOKU_S_LIMITS } from "./spot-ban-rivers-tohoku-s";
import { RIVERS_TOHOKU_N_LIMITS } from "./spot-ban-rivers-tohoku-n";
import { spotMergeMap, spotMergeNoFishInherit } from "./spot-merge-map";
import { spotFacilityOverrides } from "./spot-facility-overrides";
import { spotAddressFixes } from "./spot-address-fixes";
import { applyPondVerifications } from "./managed-pond-verification";
import { spotWeeklyEvidenceFixes, type WeeklyEvidenceFix } from "./spot-weekly-evidence-fixes";
import { spotCatchVerificationFixes } from "./spot-catch-verification";
import { applyGuideVerification } from "./spot-guide-verification";
import { applyPrefTop20Fixes } from "./spot-pref-top20-fixes";
import { getFishBySlug } from "./fish";
import { spotCastingBanFixes } from "./spot-casting-ban-fixes";
import { spotRuleSourceFixes } from "./spot-rule-source-fixes";
import { applyBanHeadlines } from "./ban-headlines";
import { RULE_SOURCES_CONFIRMED_AT, spotRuleSources } from "./spot-rule-sources";
import { spotLocationFixes } from "./spot-location-fixes";
import { spotPlaceTextFixes } from "./spot-place-text-fixes";
import { spotClosures } from "./spot-closures";
import { isFullyBanned, withoutFishingAdvice } from "../full-ban";
import { applyFishingTickets } from "./fishing-ticket";
import { applyNightBan, applyPrefectureChumBan } from "./prefecture-chum-ban";

// 重複排除で消えたslugから勝者slugへのマップ（自動リダイレクト用）
export const dedupRedirects = new Map<string, string>();

// Deduplication: remove duplicate spots by name (and near-duplicates within ~500m)
// 勝者は spotWins() で判定。_baseSpots are listed first so they are preferred on full tie.

// 重複スポットの勝者判定。旧実装は「catchableFish 件数が多い方」だけだったため、
// テンプレで魚種数を水増しされたスポットが出典付きの厳選データに必ず勝ち、
// 改善済みスポットが本番から消える逆転が起きていた（実測54件）。
// 出典付きエントリ数を最優先し、同数なら従来どおり魚種数（同値は先着=既存優先）。
// ※本文長などを基準に足すと出典0同士の同点が大量反転し公開URLが500件超入れ替わる
//   ため、SEO保全（URL churn最小化）の観点で意図的に2基準のみとする。
function spotWins(challenger: FishingSpot, incumbent: FishingSpot): boolean {
  const srcC = challenger.catchableFish.filter((cf) => cf.source).length;
  const srcI = incumbent.catchableFish.filter((cf) => cf.source).length;
  if (srcC !== srcI) return srcC > srcI;
  return challenger.catchableFish.length > incumbent.catchableFish.length;
}

// Pass1 で同名を同一地物とみなす距離の上限。名前だけで統合していたときは、
// 別の県の同名の港（由良港 新潟/和歌山、勝浦漁港 千葉/和歌山、須崎港 静岡/高知 など81件）が
// 片方に吸収されてページごと消え、数百km先の港へ 301 していた。
// 都道府県では判定しない（この段階の region は未補正で、千葉の港が「東京都」のものがある）。
// 住所の都道府県が同じなら距離に関係なく従来どおり統合する（同じ港で片方の座標が大きくずれている例がある）。
const SAME_NAME_MAX_KM = 30;

function addressPrefecture(address: string | undefined): string | null {
  return /(北海道|東京都|京都府|大阪府|[^\s〒0-9-]{2,3}県)/.exec(address ?? "")?.[1] ?? null;
}

function isSameNamedPlace(a: FishingSpot, b: FishingSpot): boolean {
  if (haversineKm(a.latitude, a.longitude, b.latitude, b.longitude) <= SAME_NAME_MAX_KM) return true;
  const pa = addressPrefecture(a.address);
  return pa !== null && pa === addressPrefecture(b.address);
}

function deduplicateSpots(spots: FishingSpot[]): FishingSpot[] {
  const seen = new Map<string, FishingSpot[]>();
  for (const spot of spots) {
    const key = spot.name.trim();
    const group = seen.get(key) ?? [];
    const idx = group.findIndex((e) => isSameNamedPlace(e, spot));
    const existing = idx >= 0 ? group[idx] : undefined;
    if (!existing) {
      group.push(spot);
      seen.set(key, group);
    } else {
      if (spotWins(spot, existing)) {
        // 既存のslugは負け → 新しいslugへリダイレクト
        dedupRedirects.set(existing.slug, spot.slug);
        group[idx] = spot;
      } else {
        // 新しいslugは負け → 既存のslugへリダイレクト
        dedupRedirects.set(spot.slug, existing.slug);
      }
    }
  }
  const result = Array.from(seen.values()).flat();
  const coordKey = (s: FishingSpot) =>
    `${Math.round(s.latitude * 200) / 200}_${Math.round(s.longitude * 200) / 200}`;
  const coordMap = new Map<string, FishingSpot>();
  const deduped: FishingSpot[] = [];
  for (const spot of result) {
    const ck = coordKey(spot);
    const existing = coordMap.get(ck);
    if (!existing) {
      coordMap.set(ck, spot);
      deduped.push(spot);
    } else if (existing.name.trim() === spot.name.trim()) {
      if (spotWins(spot, existing)) {
        dedupRedirects.set(existing.slug, spot.slug);
        const idx = deduped.indexOf(existing);
        if (idx !== -1) deduped[idx] = spot;
        coordMap.set(ck, spot);
      } else {
        dedupRedirects.set(spot.slug, existing.slug);
      }
    } else {
      deduped.push(spot);
    }
  }
  // Pass3: 表記ゆれ名寄せ（2026-08 UX監査）。
  // 「本牧海づり施設 / 横浜本牧海づり施設 / 横浜・本牧海づり施設」のような
  // 同一地物の別表記が Pass1（名前完全一致）と Pass2（555mグリッド）を
  // すり抜けて別ページとして生存し、互いの「周辺スポット」に並んでいた。
  // 条件は保守的に「同一都道府県 かつ 5km以内 かつ 正規化名が同一
  // （地名プレフィックス差は吸収、接尾辞差=別地物は結合しない）」。
  const NAME_MERGE_MAX_KM = 5;
  const byPref = new Map<string, FishingSpot[]>();
  for (const spot of deduped) {
    const list = byPref.get(spot.region.prefecture);
    if (list) list.push(spot);
    else byPref.set(spot.region.prefecture, [spot]);
  }
  const removedSlugs = new Set<string>();
  for (const group of byPref.values()) {
    for (let i = 0; i < group.length; i++) {
      const a = group[i];
      if (removedSlugs.has(a.slug)) continue;
      for (let j = i + 1; j < group.length; j++) {
        const b = group[j];
        if (removedSlugs.has(b.slug)) continue;
        if (!isSameSpotName(a.name, b.name)) continue;
        if (haversineKm(a.latitude, a.longitude, b.latitude, b.longitude) > NAME_MERGE_MAX_KM) continue;
        // 勝者は既存Passと同じ spotWins 基準（完全同値なら先着）
        const [winner, loser] = spotWins(b, a) ? [b, a] : [a, b];
        dedupRedirects.set(loser.slug, winner.slug);
        removedSlugs.add(loser.slug);
        // 名寄せ結果のレビュー用（DEDUP_REPORT=1 npx vitest run ... で出力）
        if (process.env.DEDUP_REPORT === "1") {
          const km = haversineKm(a.latitude, a.longitude, b.latitude, b.longitude).toFixed(2);
          console.log(`[dedup-pass3] ${loser.name}(${loser.slug}) -> ${winner.name}(${winner.slug}) ${km}km ${a.region.prefecture}`);
        }
        if (loser === a) break; // a が消えたら a のループを抜ける
      }
    }
  }
  const merged = removedSlugs.size > 0 ? deduped.filter((s) => !removedSlugs.has(s.slug)) : deduped;

  // Pass4: slug一意性の構造的保証。別名だが同一slugのペア（例: 南港海釣り公園 /
  // 南港魚つり園護岸 が共に nanko-fishing-park）は Pass1-3 をすり抜け得る。
  // 同一URLに複数実体は存在できないため spotWins の勝者のみ残す（URLは同じなので
  // リダイレクト登録は不要）。
  const bySlug = new Map<string, FishingSpot>();
  let slugDupFound = false;
  for (const spot of merged) {
    const existing = bySlug.get(spot.slug);
    if (!existing) {
      bySlug.set(spot.slug, spot);
    } else {
      slugDupFound = true;
      if (spotWins(spot, existing)) bySlug.set(spot.slug, spot);
    }
  }
  const unique = slugDupFound ? merged.filter((s) => bySlug.get(s.slug) === s) : merged;

  // Pass5: 人手判定済みの同一施設統合（spot-merge-map.ts）。
  // 「妻良港 / 妻良漁港」「油津港 / 日南市油津港」のように接尾辞（港/漁港）や
  // 地名接頭辞だけが違う同一施設は Pass1-3 では安全に機械判定できないため、
  // 判定済みの表で敗者→勝者を明示する。勝者が生存していない場合は何もしない
  // （テストで全エントリが有効であることを保証する）。
  const liveBySlug = new Map(unique.map((s) => [s.slug, s] as const));
  const mergedAway = new Set<string>();
  for (const [loserSlug, winnerSlug] of Object.entries(spotMergeMap)) {
    const loser = liveBySlug.get(loserSlug);
    const winner = liveBySlug.get(winnerSlug);
    if (!loser || !winner || loser === winner) continue;
    liveBySlug.set(winnerSlug, mergeSpotData(winner, loser));
    mergedAway.add(loserSlug);
    dedupRedirects.set(loserSlug, winnerSlug);
  }
  const consolidated =
    mergedAway.size > 0
      ? unique.filter((s) => !mergedAway.has(s.slug)).map((s) => liveBySlug.get(s.slug)!)
      : unique;

  // チェーン解決: A→B→C の場合、A→C に修正
  for (const [loser, winner] of dedupRedirects) {
    let finalWinner = winner;
    let depth = 0;
    while (dedupRedirects.has(finalWinner) && depth < 10) {
      finalWinner = dedupRedirects.get(finalWinner)!;
      depth++;
    }
    if (finalWinner !== winner) {
      dedupRedirects.set(loser, finalWinner);
    }
  }
  return consolidated;
}

// 統合（Pass5）時に敗者の情報を勝者へ引き継ぐ。
// - 釣れる魚: 勝者に無い魚種のみ追加（同じ魚種は勝者の記述＝出典付き優先を維持）
// - ルール: 勝者にルール（個別・一括とも）が無い場合のみ敗者のものを採用
// 施設の有無など食い違い得る事実は勝者側を維持し、ここでは上書きしない。
function mergeSpotData(winner: FishingSpot, loser: FishingSpot): FishingSpot {
  const have = new Set(winner.catchableFish.map((cf) => cf.fish.slug));
  const extraFish = spotMergeNoFishInherit.has(loser.slug)
    ? []
    : loser.catchableFish.filter((cf) => !have.has(cf.fish.slug));
  const winnerHasRules = !!winner.rules || !!spotRulesBatch[winner.slug];
  const loserRules = loser.rules ?? spotRulesBatch[loser.slug];
  return {
    ...winner,
    catchableFish: extraFish.length > 0 ? [...winner.catchableFish, ...extraFish] : winner.catchableFish,
    ...(!winnerHasRules && loserRules ? { rules: loserRules } : {}),
  };
}

// ルールデータの一括適用（既にrulesが設定されているスポットは上書きしない）
function applyBatchRules(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    if (spot.rules) return spot; // 既にルールがある場合はスキップ
    const batchRules = spotRulesBatch[spot.slug];
    if (batchRules) {
      return { ...spot, rules: batchRules };
    }
    return spot;
  });
}

// description が薄い (<100字) スポットを generateSpotIntro で補完する。
// sitemap.ts の品質フィルタ (description>=100字) を満たすことが目的。
// 既存の 100字以上の description には触らず、人間が書いた文章を尊重する。
// 100字未満でも元の紹介文は捨てずに先頭へ残し、自動生成文は既出の文を除いて後ろに足す
// （丸ごと差し替えると「遊漁券が必要」「遊泳禁止」等の注意書きが消えるため。2026-11 水月湖の件）。
export function enrichDescriptions(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    if ((spot.description || "").length >= 100) return spot;
    // 釣り禁止スポットは自動生成の対象外。generateSpotIntro() は
    // 「〜が狙える」「ベストシーズンは〜」と釣行を勧める文を組み立てるため、
    // 禁止スポットに適用すると人手で書いた禁止の説明を上書きしてしまう。
    if (spot.fishingBan) return spot;
    return { ...spot, description: mergeDescription(spot.description || "", generateSpotIntro(spot)) };
  });
}

// 実績サイトから裏取りした攻略メモ（spot-tips-add.ts）を各スポットへ後付けマージ。
// dedup 後の勝者 slug に対して付与される（敗者 slug のエントリは自然に無効）。
function applyLocalTips(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const tips = spotTipsAdd[spot.slug];
    return tips && tips.length > 0 ? { ...spot, localTips: tips } : spot;
  });
}

/**
 * 県・エリア・住所の誤りの補正表を適用する。
 *
 * 2026-11 監査: 千葉のスポットが東京都、富山のスポットが新潟県、函館が「稚内・宗谷」など、
 * スポットファイルごとの region 定義の取り違えで県やエリアが誤っているものが約120件あった。
 * 全スポットの座標を国土地理院の逆ジオコーダで引き、住所と突き合わせて確定したものを
 * generated/spot-region-overrides.json に持つ（生成手順は同ファイルの note と PR 本文を参照）。
 * 元データ80ファイルを個別に書き換える代わりに、ここで一括して差し替える。
 */
function applyRegionOverrides(spots: FishingSpot[]): FishingSpot[] {
  const overrides = spotRegionOverrides as Record<string, { region?: Region; address?: string; name?: string }>;
  return spots.map((spot) => {
    const o = overrides[spot.slug];
    // 数km以上ずれていた座標の直し（spot-location-fixes.ts）
    const fix = spotLocationFixes[spot.slug];
    if (!o && !fix) return spot;
    return {
      ...spot,
      ...(o?.region ? { region: o.region } : {}),
      ...(o?.address ? { address: o.address } : {}),
      // 名前に別の市町村が入っていたもの（例: 国東・奈多漁港 → 杵築・奈多漁港）
      ...(o?.name ? { name: o.name } : {}),
      ...(fix ? { latitude: fix.latitude, longitude: fix.longitude } : {}),
    };
  });
}

/**
 * 釣り禁止の監査結果（spot-ban-overrides.ts）を適用する。
 *
 * 2026-11 監査: 港湾管理者が立入禁止・釣り禁止と公表している場所が、禁止情報なしで
 * 通常の釣り場として掲載されていた。同じ場所が複数ファイルに重複して定義されているため、
 * 元データを個別に書き換える代わりに、重複統合後の slug に対して一括で上書きする。
 * - description があれば本文を差し替え、notice があれば本文の先頭に注記を足す
 *   （禁止バナーと「〜が狙える」の本文が矛盾しないように）
 */
function applyBanOverrides(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const o = spotBanOverrides[spot.slug];
    if (!o) return spot;
    const description = o.description ?? (o.notice ? `${o.notice}${spot.description ?? ""}` : spot.description);
    const banned = { ...spot, fishingBan: o.fishingBan, description, safetyNotes: o.safetyNotes ?? spot.safetyNotes };
    if (!o.limitedAccess) return banned;
    // 入ってよい場所や時期を自分で確かめる必要があるので、「初心者向け」「安全」とは出さない
    return {
      ...banned,
      difficulty: spot.difficulty === "beginner" || spot.difficulty === "all" ? "intermediate" : spot.difficulty,
      safetyLevel: spot.safetyLevel === "safe" ? undefined : spot.safetyLevel,
      familyInfo: undefined,
    };
  });
}

/** 県ごとの確認（spot-ban-pref/）で見つかった制限を先に使う */
const spotFishingLimits: Record<string, FishingLimit> = { ...baseFishingLimits, ...PREF_FISHING_LIMITS };

/** 県ごとの確認で、制限と食い違う本文を差し替える */
function applyPrefLimitDescriptions(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const text = PREF_LIMIT_DESCRIPTIONS[spot.slug];
    return text ? { ...spot, description: text } : spot;
  });
}

/** 釣り方・時間・魚種の制限（spot-fishing-limits.ts）を付ける。釣り禁止とは別の表示になる */
function applyFishingLimits(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const limit =
      spotFishingLimits[spot.slug] ??
      BENCHMARK_1226_LIMITS[spot.slug] ??
      RIVERS_1231_LIMITS[spot.slug] ??
      RIVERS_TOCHIGI_TOKYO_LIMITS[spot.slug] ??
      RIVERS_NAGANO_YAMANASHI_LIMITS[spot.slug] ??
      RIVERS_WEST_LIMITS[spot.slug] ??
      RIVERS_KANTO_TOKAI_LIMITS[spot.slug] ??
      RIVERS_TOHOKU_S_LIMITS[spot.slug] ??
      RIVERS_TOHOKU_N_LIMITS[spot.slug];
    if (!limit) return spot;
    if (!limit.forbidden?.includes("night")) return { ...spot, fishingLimit: limit };
    // 夜に入れない場所で「夜 20:00〜23:00」や夜釣りの心得を出さない
    const safetyNotes = spot.safetyNotes?.filter((note) => !note.includes("夜釣り"));
    return {
      ...spot,
      fishingLimit: limit,
      bestTimes: spot.bestTimes.filter((b) => !b.label.includes("夜")),
      safetyNotes: safetyNotes?.length ? safetyNotes : undefined,
    };
  });
}

/**
 * 公式サイトのある釣り施設の料金・駐車場・営業時間などを、公式の値で上書きする（spot-facility-overrides.ts）。
 *
 * 2026-11 監査: 海づり公園などの掲載情報が公式と食い違っていた（料金が古い・別施設のコピー・
 * 有料なのに「無料」など）。rules は一括ルール（applyBatchRules）の後に部分的に重ねる。
 * 既存の rules が無いスポットには、上書き側が必須項目をすべて書いているときだけ付ける。
 */
function applyFacilityOverrides(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const o = spotFacilityOverrides[spot.slug];
    if (!o) return spot;
    const { rules: ruleOverride, ...fields } = o;
    let rules = spot.rules;
    if (ruleOverride) {
      const merged = { ...(spot.rules ?? {}), ...ruleOverride };
      const complete =
        typeof merged.castingAllowed === "boolean" &&
        typeof merged.lureAllowed === "boolean" &&
        typeof merged.chumAllowed === "boolean" &&
        typeof merged.fishingLicenseRequired === "boolean";
      if (complete) rules = merged as SpotRules;
    }
    return { ...spot, ...fields, rules };
  });
}

/** 文字が崩れていた住所を、確かめた住所に差し替える（spot-address-fixes.ts） */
function applyAddressFixes(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const address = spotAddressFixes[spot.slug];
    return address ? { ...spot, address } : spot;
  });
}

/** 場所を直した釣り場で、別の場所の話になっていた説明文と交通を直す（spot-place-text-fixes.ts） */
function applyPlaceTextFixes(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const fix = spotPlaceTextFixes[spot.slug];
    if (!fix) return spot;
    const description = (fix.description ?? []).reduce((text, [from, to]) => text.replace(from, to), spot.description);
    return { ...spot, description, accessInfo: fix.accessInfo ?? spot.accessInfo };
  });
}

/** 月の集合を、いちばん長い空白を外した連続範囲（年またぎ可）にする。11か月以上なら通年 */
export function monthsToRange(months: Iterable<number>): { monthStart: number; monthEnd: number } {
  const set = new Set(months);
  if (set.size >= 11) return { monthStart: 1, monthEnd: 12 };
  let bestLen = -1;
  let bestStart = 1;
  for (let s = 1; s <= 12; s++) {
    if (set.has(s)) continue;
    let len = 0;
    while (len < 12 && !set.has(((s - 1 + len) % 12) + 1)) len++;
    if (len > bestLen) {
      bestLen = len;
      bestStart = s;
    }
  }
  return { monthStart: ((bestStart - 1 + bestLen) % 12) + 1, monthEnd: ((bestStart - 2 + 12) % 12) + 1 };
}

function rangeMonths(start: number, end: number): number[] {
  const out: number[] = [];
  for (let m = start, i = 0; i < 12; i++, m = (m % 12) + 1) {
    out.push(m);
    if (m === end) break;
  }
  return out;
}

const FISH_DIFFICULTY: Record<string, CatchableFish["catchDifficulty"]> = {
  beginner: "easy",
  intermediate: "medium",
  advanced: "hard",
};

/**
 * 釣果週報の記録で「釣れる魚」を足す・時期を広げる（spot-weekly-evidence-fixes.ts）。
 * 既にある魚（ブリとイナダは同じ魚として扱う）は時期を広げるだけで、狭めない。
 */
function applyWeeklyEvidenceFixes(
  spots: FishingSpot[],
  table: Readonly<Record<string, readonly WeeklyEvidenceFix[]>> = spotWeeklyEvidenceFixes,
): FishingSpot[] {
  return spots.map((spot) => {
    const fixes = table[spot.slug];
    if (!fixes) return spot;
    let catchableFish = spot.catchableFish;
    for (const fix of fixes) {
      const family = fix.fish === "buri" || fix.fish === "inada" ? ["buri", "inada"] : [fix.fish];
      const exact = catchableFish.findIndex((cf) => cf.fish.slug === fix.fish);
      const idx = exact >= 0 ? exact : catchableFish.findIndex((cf) => family.includes(cf.fish.slug));
      if (idx >= 0) {
        const cf = catchableFish[idx];
        const range = monthsToRange([...rangeMonths(cf.monthStart, cf.monthEnd), ...fix.months]);
        catchableFish = catchableFish.map((c, i) =>
          i === idx ? { ...c, ...range, ...(fix.source && !c.source ? { source: fix.source } : {}) } : c,
        );
        continue;
      }
      const fish = fix.add ? getFishBySlug(fix.fish) : undefined;
      if (!fix.add || !fish) continue;
      catchableFish = [
        ...catchableFish,
        {
          fish,
          ...monthsToRange(fix.months),
          peakSeason: false,
          catchDifficulty: fix.add.catchDifficulty ?? FISH_DIFFICULTY[fish.difficulty] ?? "medium",
          recommendedTime: "",
          method: fix.add.method,
          source: fix.add.source,
        },
      ];
    }
    return { ...spot, catchableFish };
  });
}

/**
 * 投げ釣り禁止の釣り場に残っていた投げる釣り方を直す（spot-casting-ban-fixes.ts）。
 *
 * 2026-12 監査: rules.castingAllowed=false なのに「釣れる魚」にちょい投げ・投げ釣り・
 * ショアジギングなどが載っていた（統合した重複データから引き継いだものが多い）。
 * 公式ページで投げ釣り禁止を確認できた釣り場だけ、統合後の slug に対して釣り方を置き換え・削除する。
 * rules は既存の rules に部分的に重ねる（既存の rules が無いスポットには当てない）。
 */
function applyCastingBanFixes(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const fix = spotCastingBanFixes[spot.slug] ?? PREF_METHOD_FIXES[spot.slug];
    if (!fix) return spot;
    const catchableFish = spot.catchableFish.flatMap((cf) => {
      if (!Object.hasOwn(fix.methods, cf.fish.slug)) return [cf];
      const method = fix.methods[cf.fish.slug];
      return method === null ? [] : [{ ...cf, method }];
    });
    const rules = fix.rules && spot.rules ? { ...spot.rules, ...fix.rules } : spot.rules;
    return { ...spot, catchableFish, rules };
  });
}

/** 禁止の登録と本文・釣り方の食い違いを、元の情報で確かめて直す（spot-rule-source-fixes.ts） */
function applyRuleSourceFixes(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const fix = spotRuleSourceFixes[spot.slug];
    if (!fix) return spot;
    const catchableFish = spot.catchableFish.map((cf) =>
      fix.methods && Object.hasOwn(fix.methods, cf.fish.slug) ? { ...cf, method: fix.methods[cf.fish.slug] } : cf,
    );
    const description = (fix.description ?? []).reduce((text, [from, to]) => text.replace(from, to), spot.description);
    const rules = fix.rules && spot.rules ? { ...spot.rules, ...fix.rules } : spot.rules;
    return { ...spot, catchableFish, description, rules };
  });
}

/** 釣り方の禁止に公式の出典を付け、公式と食い違っていた印を直す（spot-rule-sources.ts） */
function applyRuleSources(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const src = spotRuleSources[spot.slug];
    if (!src || !spot.rules) return spot;
    const restriction = src.label && src.sourceUrls
      ? { label: src.label, detail: src.detail, sourceUrls: src.sourceUrls, confirmedAt: RULE_SOURCES_CONFIRMED_AT }
      : undefined;
    return { ...spot, rules: { ...spot.rules, ...src.rules, ...(restriction ? { restriction } : {}) } };
  });
}

/**
 * 県のまき餌規制・遊漁券と食い違う案内を直してから、本文を補う。
 * 本文は「釣れる魚」の釣り方から組み立てるので、必ず釣り方を直した後に通す。
 */
function enrichWithRuleFixes(spots: FishingSpot[]): FishingSpot[] {
  return enrichDescriptions(applyFishingTickets(applyNightBan(applyPrefectureChumBan(applyRuleSources(applyBanHeadlines(spots))))));
}

/**
 * 全面釣り禁止の釣り場の「釣れる魚」なども残したままの統合データ。データの整合性テスト専用。
 * 画面・API・投稿には使わないこと（禁止の場所を勧めてしまう）。
 */
export const spotsBeforeFullBanFilter: FishingSpot[] = applyLocalTips(
  enrichWithRuleFixes(
    // 週報の記録・実際の釣果で足した釣り方にも、投げ釣り禁止の直しが当たるように外側で当てる
    applyRuleSourceFixes(applyCastingBanFixes(applyPrefTop20Fixes(
      applyGuideVerification(applyWeeklyEvidenceFixes(
        applyWeeklyEvidenceFixes(
          applyPondVerifications(applyPlaceTextFixes(applyAddressFixes(applyFacilityOverrides(
            applyBatchRules(applyFishingLimits(applyPrefLimitDescriptions(applyBanOverrides(applyRegionOverrides(deduplicateSpots(allRawSpots))))))
          ))))
        ),
        spotCatchVerificationFixes,
      ))
    )))
  )
);

// 全面釣り禁止の釣り場から、難易度・釣れる魚などの勧める情報を外す。
// あとから魚や釣り方を足す処理に戻されないよう、必ず最後に通す。
// 閉店した施設（spot-closures.ts）は一覧・検索・ランキング・sitemap などのどこにも出さない。
export const fishingSpots: FishingSpot[] = spotsBeforeFullBanFilter
  .filter((s) => !Object.hasOwn(spotClosures, s.slug))
  .map(withoutFishingAdvice);

/** 閉店した施設。個別ページで閉店の案内を出すためだけに使う（一覧やおすすめには混ぜない） */
export const closedSpots: FishingSpot[] = spotsBeforeFullBanFilter
  .filter((s) => Object.hasOwn(spotClosures, s.slug))
  .map((s) => ({ ...s, closure: spotClosures[s.slug] }));

export function getClosedSpotBySlug(slug: string): (FishingSpot & { closure: SpotClosure }) | undefined {
  const spot = closedSpots.find((s) => s.slug === slug);
  return spot?.closure ? { ...spot, closure: spot.closure } : undefined;
}

/**
 * 人に勧めてよい釣り場（全面釣り禁止を除く）。
 * 「おすすめ」「人気」「ランキング」「近くの釣り場」は fishingSpots ではなくこちらから選ぶこと。
 */
export const recommendableSpots: FishingSpot[] = fishingSpots.filter((s) => !isFullyBanned(s));

export function getSpotBySlug(slug: string): FishingSpot | undefined {
  return fishingSpots.find((s) => s.slug === slug);
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export type NearbySpot = FishingSpot & { distanceKm: number };

export function getNearbySpots(lat: number, lng: number, limit = 5): NearbySpot[] {
  // Pre-filter by bounding box (~55km per 0.5 degrees) to avoid Haversine on all spots
  const margin = Math.max(0.5, limit * 0.03); // widen box for larger limits
  const latMin = lat - margin;
  const latMax = lat + margin;
  const lngMin = lng - margin;
  const lngMax = lng + margin;

  const candidates = recommendableSpots.filter(
    (s) => s.latitude >= latMin && s.latitude <= latMax && s.longitude >= lngMin && s.longitude <= lngMax
  );

  // Fallback: if bounding box yields fewer results than limit, use all spots
  const source = candidates.length >= limit ? candidates : recommendableSpots;

  return source
    .map((spot) => ({
      ...spot,
      distanceKm: haversineKm(lat, lng, spot.latitude, spot.longitude),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
}

// excludeSlugs: 同一ページ内で既に表示したスポットの連鎖除外用（2026-08 UX監査:
// 各モジュールが rating 降順で同じ顔ぶれを返し、1ページに同一スポットが
// 最大6回重複表示されていた）。
export function getSpotsByPrefecture(prefecture: string, excludeSlug: string, limit = 6, excludeSlugs?: ReadonlySet<string>): FishingSpot[] {
  return recommendableSpots
    .filter((s) => s.region.prefecture === prefecture && s.slug !== excludeSlug && !excludeSlugs?.has(s.slug))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

// 関連スポットの距離リング幅(km)。2026-08 監査: getSpotsByFish / getSpotsByMethod は
// 一致数→評価だけで全国ソートしていたため、5,073ページ x 6枠 = 約30,400本の内部リンクが
// 1,398スポットに集中し(最大696ページから被リンク)、リンク先までの距離中央値は281km・
// 県外率85.9%、3,675スポットは1本もリンクを受けていなかった。数百km先の釣り場を
// 「同じ魚が釣れる他のスポット」として並べても回遊導線にならないので、25km刻みの
// 距離リングを第1キーにし、同じリング内は従来どおり一致数→評価で並べる。
const RELATED_RING_KM = 25;

function relatedRing(distanceKm: number): number {
  return Math.floor(distanceKm / RELATED_RING_KM);
}

export function getSpotsByFish(fishSlugs: string[], excludeSlug: string, limit = 5, excludeSlugs?: ReadonlySet<string>): FishingSpot[] {
  const fishSet = new Set(fishSlugs);
  // 呼び出し側は excludeSlug に起点スポットの slug を渡す。座標が引けない場合は
  // distanceKm=0 で全件が同一リングに入るため、従来の一致数→評価順へ縮退する。
  const origin = getSpotBySlug(excludeSlug);
  const matched: { spot: FishingSpot; matchCount: number; distanceKm: number }[] = [];
  for (const s of recommendableSpots) {
    if (s.slug === excludeSlug || excludeSlugs?.has(s.slug)) continue;
    let count = 0;
    for (const cf of s.catchableFish) {
      if (fishSet.has(cf.fish.slug)) count++;
    }
    if (count > 0) {
      matched.push({
        spot: s,
        matchCount: count,
        distanceKm: origin ? haversineKm(origin.latitude, origin.longitude, s.latitude, s.longitude) : 0,
      });
    }
  }
  matched.sort(
    (a, b) =>
      relatedRing(a.distanceKm) - relatedRing(b.distanceKm) ||
      b.matchCount - a.matchCount ||
      b.spot.rating - a.spot.rating
  );
  return matched.slice(0, limit).map((m) => m.spot);
}

export function getSpotsByMethod(methods: string[], excludeSlug: string, limit = 5, excludeSlugs?: ReadonlySet<string>): FishingSpot[] {
  const methodSet = new Set(methods);
  const origin = getSpotBySlug(excludeSlug);
  const matched: { spot: FishingSpot; matchCount: number; distanceKm: number }[] = [];
  for (const s of recommendableSpots) {
    if (s.slug === excludeSlug || excludeSlugs?.has(s.slug)) continue;
    const seen = new Set<string>();
    let count = 0;
    for (const cf of s.catchableFish) {
      if (cf.method && methodSet.has(cf.method) && !seen.has(cf.method)) {
        seen.add(cf.method);
        count++;
      }
    }
    if (count > 0) {
      matched.push({
        spot: s,
        matchCount: count,
        distanceKm: origin ? haversineKm(origin.latitude, origin.longitude, s.latitude, s.longitude) : 0,
      });
    }
  }
  matched.sort(
    (a, b) =>
      relatedRing(a.distanceKm) - relatedRing(b.distanceKm) ||
      b.matchCount - a.matchCount ||
      b.spot.rating - a.spot.rating
  );
  return matched.slice(0, limit).map((m) => m.spot);
}

// 同じ釣り場タイプ (port, breakwater, beach 等) で同じ都道府県のスポットを返す。
// マイナースポットへの内部リンク経路を増やす目的。
export function getSpotsBySpotType(
  spotType: FishingSpot["spotType"],
  prefecture: string,
  excludeSlug: string,
  limit = 6,
  excludeSlugs?: ReadonlySet<string>
): FishingSpot[] {
  return recommendableSpots
    .filter((s) => s.spotType === spotType && s.region.prefecture === prefecture && s.slug !== excludeSlug && !excludeSlugs?.has(s.slug))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

// 同じ難易度・同じ都道府県のスポットを返す。
// 初心者→初心者向け、上級者→上級者向けの推薦として機能。
export function getSpotsByDifficulty(
  difficulty: FishingSpot["difficulty"],
  prefecture: string,
  excludeSlug: string,
  limit = 6,
  excludeSlugs?: ReadonlySet<string>
): FishingSpot[] {
  return recommendableSpots
    .filter((s) => s.difficulty === difficulty && s.region.prefecture === prefecture && s.slug !== excludeSlug && !excludeSlugs?.has(s.slug))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}
