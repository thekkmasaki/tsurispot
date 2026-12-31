import type { FishingLimit } from "@/types";
import type { SpotBanOverride } from "./spot-ban-overrides";

/**
 * 福島・山形・新潟の川で、県の漁業調整規則と漁協の遊漁規則を読んで見つかった、釣り禁止の区域と時間の制限（2026-12-31 確認）。
 * 掲載の名前や本文が、禁止区域そのもの（河口・ダムのすぐ近く・分水路）を釣り場としてすすめていたものだけを載せる。
 * 区域が離れているものは inland-fishery の note に書く。
 * 夏井川・新田川・鮫川の河口は spot-ban-audit-1225.ts にあり、川の中が1年中禁止であることをそちらに足した。
 */
const CONFIRMED = "2026-12-31";
const FUKUSHIMA_RULE = "https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html";
const FUKUSHIMA_RADIATION = "https://www.pref.fukushima.lg.jp/uploaded/attachment/770991.pdf";
const HIBARA_RULES = "https://www.pref.fukushima.lg.jp/uploaded/attachment/593046.pdf";
const ONOGAWA_RULES = "https://www.pref.fukushima.lg.jp/uploaded/attachment/593045.pdf";
const YAMAGATA_RULE = "https://www.pref.yamagata.jp/documents/18413/kisoku.pdf";
const YAMAGATA_BOOK = "https://www.pref.yamagata.jp/documents/20398/r8fishingrule.pdf";
const NIIGATA_CLOSED = "https://www.pref.niigata.lg.jp/sec/suisan/1229889672774.html";
const UONUMA_RULES = "https://www.pref.niigata.lg.jp/uploaded/attachment/474595.pdf";

function partial(reason: string, sourceUrls: string[], description: string): SpotBanOverride {
  return { fishingBan: { scope: "partial", reason, sourceUrls, confirmedAt: CONFIRMED }, description, limitedAccess: true };
}

const GAKKO_REASON =
  "山形県漁業調整規則は、月光川の全区域を、支流もふくめて、11月1日から翌年2月15日まで、魚などの採捕禁止にしています。サケだけでなく、すべての魚が対象です。";
const GAKKO_TAIL = "11月1日から翌年2月15日までは、支流もふくめて、すべての魚の釣りが禁止です。川のサケは、1年中とれません。アユは7月1日から10月31日、ヤマメとイワナは4月1日から9月30日が釣れる期間です。漁協の遊漁券が必要な魚もあるので、釣りの前に漁協に確かめてください。";

export const RIVERS_TOHOKU_S_OVERRIDES: Record<string, SpotBanOverride> = {
  // ── 福島県 ──
  "manogawa-river-a11": partial(
    "福島県の漁業調整規則で、真野川は真島橋の橋脚の上流端から下流の全域が、1年中、魚などの採捕禁止です。河口中央から半径550m以内の海も、9月1日から翌年5月31日まで採捕禁止です。サケだけでなく、シーバスやハゼも対象です。",
    [FUKUSHIMA_RULE, FUKUSHIMA_RADIATION],
    "南相馬市を流れる真野川の河口です。真島橋から下流の川の中は、1年中、釣りができません。河口から半径550m以内の海も、9月1日から翌年5月31日まで釣りができません。シーバスやハゼも、この決まりの対象です。河口のまわりで釣りができるのは、海の6月から8月だけです。真野川のアユ・ウグイ・フナ・モクズガニは、放射性物質の検査の結果により、県が採捕の自粛を求めています（2026年11月13日現在）。",
  ),
  // ── 山形県 ──
  "gakkogawa-river-a11": partial(GAKKO_REASON, [YAMAGATA_RULE, YAMAGATA_BOOK], `遊佐町を流れる月光川の河口です。夏から秋の初めは、ハゼやシーバスが狙えます。${GAKKO_TAIL}`),
  "yuza-gakko-mid-a13": partial(GAKKO_REASON, [YAMAGATA_RULE, YAMAGATA_BOOK], `鳥海山から流れる月光川の中流です。夏は、アユの友釣りの川です。${GAKKO_TAIL}`),
  "chokai-gakkou-gawa6": partial(GAKKO_REASON, [YAMAGATA_RULE, YAMAGATA_BOOK], `鳥海山のふもとを流れる月光川です。わき水の多い、澄んだ川で、イワナやヤマメがいます。${GAKKO_TAIL}`),
  "nikagawa-river-a11": partial(
    "山形県漁業調整規則は、日向川の河口から、酒田市穂積の日向橋の上流端までを、10月1日から翌年2月15日まで、魚などの採捕禁止にしています。サケだけでなく、すべての魚が対象です。",
    [YAMAGATA_RULE, YAMAGATA_BOOK],
    "酒田市と遊佐町の境のあたりを流れる、日向川の河口です。河口から酒田市穂積の日向橋までは、10月1日から翌年2月15日まで、すべての魚の釣りが禁止です。シーバスも対象です。川のサケは、1年中とれません。サクラマスを釣れるのは4月1日から8月31日で、日向荒瀬漁協の遊漁券が必要です。釣りの前に、漁協に確かめてください。",
  ),
  "gassan-dam-gassanko6": partial(
    "赤川漁協の遊漁規則は、月山ダムのすぐ上流の標柱を結ぶ線から、下流の梵字川ダムまでの梵字川を、1年中、すべての魚の釣り禁止にしています。",
    [YAMAGATA_BOOK],
    "鶴岡市の梵字川にある、月山ダムの湖です。ダムのすぐ上流の標柱から、下流の梵字川ダムまでは、1年中、すべての魚が釣り禁止です。釣りをするなら、標柱より上流で、赤川漁協の遊漁券を買ってください。ヤマメとイワナは、4月1日から9月30日が釣れる期間です。湖の岸に入れる場所は確かめられていないので、現地の看板に従ってください。",
  ),
  // 春のサクラマスをすすめているが、河口の500mはその時期が禁止
  "mogamigawa-kakou-sakata-a9": partial(
    "両羽漁協の遊漁規則は、最上川の河口から上流500mまでを、3月1日から8月31日まで、サクラマスの釣り禁止にしています。県の規則で、9月1日から翌年2月末もサクラマスはとれません。河口では1年中、サクラマスを釣れません。",
    [YAMAGATA_BOOK, YAMAGATA_RULE],
    "最上川が日本海に注ぐ、酒田市の河口です。シーバスが狙えます。河口から上流500mまでは、1年中、サクラマスを釣ることができません。川のサケも、1年中とれません。河口は流れが速いので、水に入らず、増水のときは近づかないでください。",
  ),
  // ── 新潟県 ──
  "nagaoka-ohkozu-bunsuiro-a13": partial(
    "新潟県漁業調整規則は、大河津分水路の2つの区間を、1年中、魚などの採捕禁止にしています。信濃川から分かれる所から堰の下流までと、河口側から海までです。魚沼漁協の遊漁規則も、固定堰の上流650m（右岸は1,050m）から下流1,400mまでを釣り禁止にしています。燕市大川津のあたりは、上流側の区間に入るとみられます。",
    [NIIGATA_CLOSED, UONUMA_RULES],
    "燕市で信濃川から分かれ、日本海に注ぐ大河津分水路です。信濃川から分かれる所から堰の下流までと、河口側から海までは、1年中、すべての魚が釣り禁止です。大川津のあたりは、この区間に入るとみられます。川のサケは、1年中とれません。釣りをするなら、禁止の区間の外で、県の区域図と現地の標識を確かめてください。",
  ),
};

const HIBARA_NIGHT: FishingLimit = {
  label: "釣りは日の出から日没まで",
  forbidden: ["night"],
  reason: "檜原漁協の遊漁規則は、桧原湖での日没から日の出までの釣りを禁止しています。",
  sourceUrls: [HIBARA_RULES],
  confirmedAt: CONFIRMED,
};

export const RIVERS_TOHOKU_S_LIMITS: Record<string, FishingLimit> = {
  "hibarako-tsuri6": HIBARA_NIGHT,
  "urabandai-hibarakko-e8": HIBARA_NIGHT,
  "hibarako-higashigan-a9": HIBARA_NIGHT,
  "urabandai-hibarako-south-a12": HIBARA_NIGHT,
  "onogawako-tsuri6": {
    ...HIBARA_NIGHT,
    reason: "檜原漁協の遊漁規則は、小野川湖での日没から日の出までの釣りを禁止しています。",
    sourceUrls: [ONOGAWA_RULES],
  },
};
