import type { FishingLimit } from "@/types";
import type { SpotBanOverride } from "../spot-ban-overrides";
import type { CastingBanFix } from "../spot-casting-ban-fixes";
import type { PrefBanEntry } from "./types";
// 県のPRどうしがぶつからないように、県名の行のすぐ後ろへ1行ずつ足す（ここと下の一覧の2か所）
// 北海道
import { HOKKAIDO_ENTRIES } from "./hokkaido";
// 青森県
import { AOMORI_ENTRIES } from "./aomori";
// 岩手県
import { IWATE_ENTRIES } from "./iwate";
// 宮城県
import { MIYAGI_ENTRIES } from "./miyagi";
// 秋田県
import { AKITA_ENTRIES } from "./akita";
// 山形県
import { YAMAGATA_ENTRIES } from "./yamagata";
// 福島県
import { FUKUSHIMA_ENTRIES } from "./fukushima";
// 茨城県
import { IBARAKI_ENTRIES } from "./ibaraki";
// 千葉県
import { CHIBA_ENTRIES } from "./chiba";
// 東京都
import { TOKYO_ENTRIES } from "./tokyo";
// 神奈川県
import { KANAGAWA_ENTRIES } from "./kanagawa";
// 新潟県
import { NIIGATA_ENTRIES } from "./niigata";
// 富山県
import { TOYAMA_ENTRIES } from "./toyama";
// 石川県
import { ISHIKAWA_ENTRIES } from "./ishikawa";
// 福井県
import { FUKUI_ENTRIES } from "./fukui";
// 静岡県
import { SHIZUOKA_ENTRIES } from "./shizuoka";
// 愛知県
import { AICHI_ENTRIES } from "./aichi";
// 三重県
import { MIE_ENTRIES } from "./mie";
// 滋賀県
// 京都府
import { KYOTO_ENTRIES } from "./kyoto";
// 大阪府
import { OSAKA_ENTRIES } from "./osaka";
// 兵庫県
import { HYOGO_ENTRIES } from "./hyogo";
// 和歌山県
import { WAKAYAMA_ENTRIES } from "./wakayama";
// 鳥取県
import { TOTTORI_ENTRIES } from "./tottori";
// 島根県
import { SHIMANE_ENTRIES } from "./shimane";
// 岡山県
import { OKAYAMA_ENTRIES } from "./okayama";
// 広島県
import { HIROSHIMA_ENTRIES } from "./hiroshima";
// 山口県
import { YAMAGUCHI_ENTRIES } from "./yamaguchi";
// 徳島県
import { TOKUSHIMA_ENTRIES } from "./tokushima";
// 香川県
import { KAGAWA_ENTRIES } from "./kagawa";
// 愛媛県
import { EHIME_ENTRIES } from "./ehime";
// 高知県
import { KOCHI_ENTRIES } from "./kochi";
// 福岡県
import { FUKUOKA_ENTRIES } from "./fukuoka";
// 佐賀県
import { SAGA_ENTRIES } from "./saga";
// 長崎県
import { NAGASAKI_ENTRIES } from "./nagasaki";
// 熊本県
import { KUMAMOTO_ENTRIES } from "./kumamoto";
// 大分県
import { OITA_ENTRIES } from "./oita";
// 宮崎県
import { MIYAZAKI_ENTRIES } from "./miyazaki";
// 鹿児島県
import { KAGOSHIMA_ENTRIES } from "./kagoshima";
// 沖縄県
import { OKINAWA_ENTRIES } from "./okinawa";
// 川・湖・河口の残り
import { INLAND_ENTRIES } from "./inland";
// 湖・ダム・池
import { LAKE_ENTRIES } from "./lakes";
// 新しい採点で見つかった海の釣り場
import { BENCHMARK_0101_ENTRIES } from "./benchmark-0101";

export const PREF_BAN_ENTRIES: Record<string, PrefBanEntry> = {
  // 北海道
  ...HOKKAIDO_ENTRIES,
  // 青森県
  ...AOMORI_ENTRIES,
  // 岩手県
  ...IWATE_ENTRIES,
  // 宮城県
  ...MIYAGI_ENTRIES,
  // 秋田県
  ...AKITA_ENTRIES,
  // 山形県
  ...YAMAGATA_ENTRIES,
  // 福島県
  ...FUKUSHIMA_ENTRIES,
  // 茨城県
  ...IBARAKI_ENTRIES,
  // 千葉県
  ...CHIBA_ENTRIES,
  // 東京都
  ...TOKYO_ENTRIES,
  // 神奈川県
  ...KANAGAWA_ENTRIES,
  // 新潟県
  ...NIIGATA_ENTRIES,
  // 富山県
  ...TOYAMA_ENTRIES,
  // 石川県
  ...ISHIKAWA_ENTRIES,
  // 福井県
  ...FUKUI_ENTRIES,
  // 静岡県
  ...SHIZUOKA_ENTRIES,
  // 愛知県
  ...AICHI_ENTRIES,
  // 三重県
  ...MIE_ENTRIES,
  // 滋賀県
  // 京都府
  ...KYOTO_ENTRIES,
  // 大阪府
  ...OSAKA_ENTRIES,
  // 兵庫県
  ...HYOGO_ENTRIES,
  // 和歌山県
  ...WAKAYAMA_ENTRIES,
  // 鳥取県
  ...TOTTORI_ENTRIES,
  // 島根県
  ...SHIMANE_ENTRIES,
  // 岡山県
  ...OKAYAMA_ENTRIES,
  // 広島県
  ...HIROSHIMA_ENTRIES,
  // 山口県
  ...YAMAGUCHI_ENTRIES,
  // 徳島県
  ...TOKUSHIMA_ENTRIES,
  // 香川県
  ...KAGAWA_ENTRIES,
  // 愛媛県
  ...EHIME_ENTRIES,
  // 高知県
  ...KOCHI_ENTRIES,
  // 福岡県
  ...FUKUOKA_ENTRIES,
  // 佐賀県
  ...SAGA_ENTRIES,
  // 長崎県
  ...NAGASAKI_ENTRIES,
  // 熊本県
  ...KUMAMOTO_ENTRIES,
  // 大分県
  ...OITA_ENTRIES,
  // 宮崎県
  ...MIYAZAKI_ENTRIES,
  // 鹿児島県
  ...KAGOSHIMA_ENTRIES,
  // 沖縄県
  ...OKINAWA_ENTRIES,
  // 川・湖・河口の残り
  ...INLAND_ENTRIES,
  // 湖・ダム・池（一部は川・湖・河口の残りより新しい）
  ...LAKE_ENTRIES,
  // 新しい採点で見つかった海の釣り場
  ...BENCHMARK_0101_ENTRIES,
};

/** 釣り禁止（全面・一部）の分。spot-ban-overrides.ts の一覧に合流する */
export const PREF_BAN_OVERRIDES: Record<string, SpotBanOverride> = Object.fromEntries(
  Object.entries(PREF_BAN_ENTRIES).flatMap(([slug, e]) =>
    e.fishingBan
      ? [[slug, { fishingBan: e.fishingBan, description: e.description, notice: e.notice, limitedAccess: e.limitedAccess }]]
      : [],
  ),
);

/** 釣り方・時間・期間の制限の分。spots.ts の applyFishingLimits で使う */
export const PREF_FISHING_LIMITS: Record<string, FishingLimit> = Object.fromEntries(
  Object.entries(PREF_BAN_ENTRIES).flatMap(([slug, e]) => (e.fishingLimit ? [[slug, e.fishingLimit]] : [])),
);

/** 釣り禁止ではないが、本文ができない釣りを勧めていた釣り場の本文 */
export const PREF_LIMIT_DESCRIPTIONS: Record<string, string> = Object.fromEntries(
  Object.entries(PREF_BAN_ENTRIES).flatMap(([slug, e]) => (!e.fishingBan && e.description ? [[slug, e.description]] : [])),
);

/** できない釣り方が「釣れる魚」に残っていた釣り場の直し。spots.ts の applyCastingBanFixes で使う */
export const PREF_METHOD_FIXES: Record<string, Pick<CastingBanFix, "methods" | "rules">> = Object.fromEntries(
  Object.entries(PREF_BAN_ENTRIES).flatMap(([slug, e]) => (e.methods ? [[slug, { methods: e.methods }]] : [])),
);
