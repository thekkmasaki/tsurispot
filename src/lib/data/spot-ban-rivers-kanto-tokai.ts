import type { FishingLimit } from "@/types";
import type { SpotBanOverride } from "./spot-ban-overrides";

/**
 * 茨城・千葉・神奈川・静岡・愛知の漁業調整規則と漁協の遊漁規則を読んで見つかった、釣り禁止の区域・期間と時間の制限（2026-12-31 確認）。
 * 掲載の場所が、禁止区域そのもの（またはその大きな部分）に当たるものだけを載せる。離れているものは inland-fishery の note に書く。
 */
const CONFIRMED = "2026-12-31";
const IBARAKI_REGULATION = "https://www.pref.ibaraki.jp/somu/somu/hosei/cont/reiki_int/reiki_honbun/o400RG00002067.html";
const KASUMI_REGULATION = "https://www.pref.ibaraki.jp/nourinsuisan/kasui/contents/documents/20250529_kasumigaurakitaura_tyoseikisoku.pdf";
const KASUMI_QA = "https://www.pref.ibaraki.jp/nourinsuisan/kasui/contents/tsuriqa.html";
const CHIBA_REGULATION = "https://www.pref.chiba.lg.jp/suisan/gyogyou/kawazuri/documents/20250307kisoku.pdf";
const KANAGAWA_REGULATION = "https://www.pref.kanagawa.jp/documents/31525/chouseikisoku_kaisei.pdf";
const SAGAMI_RULES = "https://www.pref.kanagawa.jp/documents/31525/20260601sagamikisoku.pdf";
const SAKAWA_RULES = "https://www.pref.kanagawa.jp/documents/31525/20260601sakawakisoku.pdf";
const ASHINOKO_RULES = "https://www.pref.kanagawa.jp/documents/31525/20231201ashinoko_kisoku.pdf";
const SHIZUOKA_DOC = "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/";
const SHIZUOKA_REGULATION = `${SHIZUOKA_DOC}028/135/r6gyogyoutyousei_kisoku_kaisei.pdf`;
const SHIZUOKA_PLAN = `${SHIZUOKA_DOC}056/401/naisuimengyozyokeikaku.pdf`;
const ABE_RULES = `${SHIZUOKA_DOC}028/126/abewarasinagawa20260101.pdf`;
const KANO_RULES = `${SHIZUOKA_DOC}028/126/08_kanogawa.pdf`;
const OKITSU_RULES = `${SHIZUOKA_DOC}028/126/13_okitsugawa.pdf`;
const AICHI_CLOSED_AREAS = "https://www.pref.aichi.jp/soshiki/suisan/0000003352.html";
const TANUKIKO_FAQ = "https://tanukiko.com/faq/";

const HANAZONO: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "茨城県の内水面漁業調整規則は、北茨城市華川町花園の花吉橋から花園橋までの花園川を、1年中、すべての水産動植物の採捕禁止にしています。上小津田の地切せき（浄蓮寺せき）と、車の伊豆堂せきの上下流50mも同じです。遊漁券があっても釣りはできません。",
    sourceUrls: [IBARAKI_REGULATION],
    confirmedAt: CONFIRMED,
  },
  description:
    "北茨城市を流れる花園川の渓流です。ヤマメとイワナがいます。花園の花吉橋から花園橋までは、県の規則で1年中、すべての魚が釣り禁止です。釣りができるのは、それ以外の場所で、ヤマメとイワナは4月1日から9月30日までです。大北川漁協の遊漁券を買い、禁止区域の標識を確かめてから川に入ってください。",
  limitedAccess: true,
};

const TSUCHIURA_PORT: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "茨城県の霞ケ浦北浦水産事務所は、土浦港を、施設の管理者が釣りか立入りを禁止しているか、控えるように求めている場所の例にあげています。どの場所がどちらに当たるかは、港の管理者に確認するよう案内しています。",
    sourceUrls: [KASUMI_QA],
    confirmedAt: CONFIRMED,
  },
  description:
    "霞ヶ浦の西の岸にある土浦港です。茨城県は、土浦港を、管理者が釣りか立入りを禁止しているか、控えるように求めている場所の例にあげています。港では釣りをせず、霞ヶ浦で釣るなら、禁止や自粛の表示がない湖岸を選んでください。霞ヶ浦では、まき餌釣りは禁止です。遊漁券はいりません。",
  limitedAccess: true,
};

/** 静岡県漁業調整規則 第40条。だれでも、河口の区域ですべての水産動物をとれない期間がある */
function mouthClosed(river: string, area: string, period: string, extra = "", urls: string[] = []): SpotBanOverride {
  return {
    fishingBan: {
      scope: "partial",
      reason: `静岡県漁業調整規則は、${river}の${area}までを、毎年${period}、すべての水産動物の採捕禁止にしています。この期間は釣りもできません。${extra}`,
      sourceUrls: [SHIZUOKA_REGULATION, ...urls],
      confirmedAt: CONFIRMED,
    },
    notice: `※${river}の${area}までは、毎年${period}、釣りを含めて魚などをとることが禁止されています。`,
    limitedAccess: true,
  };
}
const OCT_NOV = "10月11日から11月15日まで";
const TENRYU = mouthClosed("天竜川", "浜北大橋から河口", "10月1日から11月15日まで");

export const RIVERS_KANTO_TOKAI_OVERRIDES: Record<string, SpotBanOverride> = {
  // ── 茨城県 ──
  "hanazono-gawa-keikoku": HANAZONO,
  "hanazono-gawa-keiryu6": HANAZONO,
  "kasumigaura-tsuchiura6": TSUCHIURA_PORT,
  "tsuchiura-kou-kasumigaura-a12": TSUCHIURA_PORT,
  "kasumigaura-aso-gyokou-a12": {
    fishingBan: {
      scope: "partial",
      reason:
        "茨城県の規則は、行方市麻生に立つ2本の標柱の間の湖岸と、その沖の約630〜900mまでを、1年中、すべての水産動植物の採捕禁止にしています。県はまた、霞ヶ浦の船だまりを、管理者が釣りか立入りを禁止しているか、控えるように求めている場所の例にあげています。",
      sourceUrls: [KASUMI_REGULATION, KASUMI_QA],
      confirmedAt: CONFIRMED,
    },
    description:
      "行方市麻生の、霞ヶ浦の東の岸にある漁港です。麻生の湖岸には、県の規則で1年中、すべての魚をとれない禁止区域があります。船だまりも、管理者が釣りか立入りを禁止しているか、控えるように求めている場所があります。釣りの前に、標柱・看板・点滅するブイと、港の表示を必ず確かめてください。",
    limitedAccess: true,
  },
  // ── 千葉県・茨城県の境 ──
  "tone-river-mouth": {
    fishingBan: {
      scope: "partial",
      reason:
        "千葉県と茨城県の漁業調整規則は、利根川河口堰の管理橋の上流端から上流110mまでと、下流端から下流110mまでを、1年中、すべての魚の採捕禁止にしています。堰のすぐ近くでは釣りができません。",
      sourceUrls: [CHIBA_REGULATION, IBARAKI_REGULATION],
      confirmedAt: CONFIRMED,
    },
    description:
      "利根川の下流、河口堰のまわりの釣り場です。堰の管理橋から上流110mまでと下流110mまでは、県の規則で1年中、すべての魚が釣り禁止です。釣りをするなら、堰から離れた場所を選んでください。シーバスやハゼ、テナガエビがいます。増水したときや、堰が水を流すときは危険なので、川に近づかないでください。",
    limitedAccess: true,
  },
  // ── 神奈川県 ──
  // 本文が「二ヶ領堰下流のテトラ帯」をすすめている
  "tamagawa-noborito-tenaga": {
    fishingBan: {
      scope: "partial",
      reason:
        "神奈川県漁業調整規則は、多摩川の宿河原堰（川崎市多摩区宿河原）の上流80mと下流80mを、1年中、すべての水産動植物の採捕禁止にしています。上河原堰堤（多摩区中野島）の上流50mから下流115mまでも同じです。",
      sourceUrls: [KANAGAWA_REGULATION],
      confirmedAt: CONFIRMED,
    },
    description:
      "川崎市多摩区の登戸付近の多摩川です。テナガエビ、オイカワ、コイなどがいます。宿河原堰の上下流80mと、上河原堰堤の上流50mから下流115mまでは、県の規則で1年中、エビも魚もとることが禁止されています。釣りをするなら、2つの堰から離れた場所を選んでください。コイやオイカワは漁協の遊漁券が必要で、日没から日の出までは釣れません。",
    limitedAccess: true,
  },
  // 元の本文が「寒川取水堰より下流が主なポイント」とすすめていた。堰から神川橋までは丸ごと禁止区域
  "sagamigawa-lower-unagi": {
    fishingBan: {
      scope: "partial",
      reason:
        "神奈川県漁業調整規則と相模川漁連の遊漁規則は、寒川取水えん堤（寒川町宮山）の上流100mから、下流の神川橋までの相模川を、1年中、すべての水産動植物の採捕禁止にしています。",
      sourceUrls: [KANAGAWA_REGULATION, SAGAMI_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "平塚市の馬入橋から河口までの相模川です。ウナギのぶっ込み釣りがよく知られ、ナマズやコイ、ハゼもいます。上流の寒川取水えん堤の上流100mから神川橋までは、県の規則で1年中、すべての魚が釣り禁止です。神川橋より下流で釣ってください。ウナギは夜も釣れますが、コイやナマズなどは、日没の1時間後から日の出の1時間前まで釣れません。相模川漁連の遊漁券が必要です。",
    limitedAccess: true,
  },
  // ── 静岡県 ──
  "shizuoka-abekawa-kakou-a13": {
    fishingBan: {
      scope: "partial",
      reason:
        "安倍藁科川漁協の遊漁規則は、東名高速の安倍川橋の上流端から河口までの安倍川を、1年中、全魚種・すべての釣り方で禁止区域にしています。静岡県漁業調整規則も、安西橋から河口までを、毎年10月11日から11月15日まで、すべての水産動物の採捕禁止にしています。",
      sourceUrls: [ABE_RULES, SHIZUOKA_REGULATION],
      confirmedAt: CONFIRMED,
    },
    description:
      "静岡市を流れる安倍川の河口です。東名高速の安倍川橋から河口までの川の中は、安倍藁科川漁協の遊漁規則で1年中、すべての魚とすべての釣り方が禁止区域になっています。安西橋から河口までは、県の規則でも毎年10月11日から11月15日まで禁止です。河口の川の中では釣りをしないでください。",
    limitedAccess: true,
  },
  "tenryugawa-kakou-e8": TENRYU,
  "tenryugawa-lower-unagi": TENRYU,
  "ooigawa-lower-unagi": mouthClosed("大井川", "富士見橋から河口", OCT_NOV),
  "kakegawa-ootagawa-kakou-a13": mouthClosed("太田川", "三ケ野橋から豊浜橋の下流端", OCT_NOV),
  "okitsugawa-shimizu-okitsu-a12": {
    ...mouthClosed(
      "興津川",
      "新浦安橋から河口",
      OCT_NOV,
      "興津川漁協の遊漁規則では、同じ区域の禁止が12月15日まで続きます。",
      [OKITSU_RULES],
    ),
    // 遊漁券で釣る人は漁協の規則に従うので、長いほうの期間を先頭に出す
    notice: "※興津川の新浦安橋から河口までは、毎年10月11日から12月15日まで釣り禁止です（11月15日までは県の規則、そのあとは興津川漁協の規則）。",
  },
  "matsukawako-okuno-dam": {
    fishingBan: {
      scope: "partial",
      reason:
        "静岡県の内水面漁場計画は、伊東大川の漁業権の条件として、奥野ダムの軸の上流300mから付替トンネルの下流端までを、水産動植物をとってはいけない区域にしています。",
      sourceUrls: [SHIZUOKA_PLAN],
      confirmedAt: CONFIRMED,
    },
    notice:
      "※奥野ダムの軸の上流300mから付替トンネルの下流端までは、魚をとることが禁止されています。湖で釣りができる場所と期間は、伊東市松川漁協に確認してください。",
    limitedAccess: true,
  },
  // ── 愛知県 ──
  // 元の本文が「牟呂松原頭首工下流は有名ポイント」とすすめていた
  "toyogawa-river": {
    fishingBan: {
      scope: "partial",
      reason:
        "愛知県は、豊川の牟呂松原頭首工（新城市一鍬田）の上流100mから下流100mまでを4月1日から6月30日まで、当古橋（豊川市当古町）の上流800mから下流1,100mまでを9月1日から11月30日まで、採捕禁止の区域にしています。",
      sourceUrls: [AICHI_CLOSED_AREAS],
      confirmedAt: CONFIRMED,
    },
    description:
      "愛知県の東部を流れる豊川です。下流の豊橋市から豊川市では、コイ、ナマズ、ブラックバス、オイカワなどが釣れます。牟呂松原頭首工の上下流100mは毎年4月1日から6月30日まで、当古橋の上流800mから下流1,100mまでは毎年9月1日から11月30日まで、釣りを含めて魚などをとることが禁止されています。アユやアマゴのいる上流は、別の漁協の区域です。釣る場所の漁協の遊漁券を買ってください。増水したときは川に近づかないでください。",
    limitedAccess: true,
  },
  // 本文が「犬山城周辺」をすすめている。犬山頭首工はそのすぐ近く
  "kisogawa-middle-river": {
    fishingBan: {
      scope: "partial",
      reason:
        "愛知県は、木曽川の犬山頭首工（犬山市）の上流100mから下流120mまでを、1年中、採捕禁止の区域にしています。",
      sourceUrls: [AICHI_CLOSED_AREAS],
      confirmedAt: CONFIRMED,
    },
    description:
      "愛知県と岐阜県の境を流れる木曽川の中流です。犬山市や各務原市のあたりでは、岸からコイ、ナマズ、ブラックバスなどが釣れます。犬山頭首工の上流100mから下流120mまでは、1年中、釣り禁止です。犬山城の近くで釣るときは、頭首工から離れた場所を選んでください。木曽川の漁協の遊漁券が必要です。増水したときや、ダムが水を流すときは、川に近づかないでください。",
    limitedAccess: true,
  },
};

const limit = (label: string, reason: string, source: string, night = true): FishingLimit => ({
  label,
  reason,
  ...(night ? { forbidden: ["night"] } : {}),
  sourceUrls: [source],
  confirmedAt: CONFIRMED,
});
const HOUR_LABEL = "日没の1時間後〜日の出の1時間前は釣り禁止";
const SAGAMI = limit(HOUR_LABEL, "相模川漁連の遊漁規則で、釣りができるのは日の出の1時間前から日没の1時間後までです（ウナギを除く）。", SAGAMI_RULES);

/**
 * 時間の制限。ウナギやシーバスなど、制限を受けない魚もねらう場所は、夜の釣り全部が禁止とは言えないので forbidden を付けないか、
 * inland-fishery の note に書く。
 */
export const RIVERS_KANTO_TOKAI_LIMITS: Record<string, FishingLimit> = {
  "sagamigawa-ayu": SAGAMI,
  "sagamigawa-lower-atsugi": SAGAMI,
  banyugawa6: SAGAMI,
  "nakatsugawa-river-kanagawa": SAGAMI,
  "nakatsugawa-atsugi6": SAGAMI,
  "sakawagawa-river": limit(HOUR_LABEL, "酒匂川漁協の遊漁規則で、アユやヤマメなどの釣りができるのは、日の出の1時間前から日没の1時間後までです（ウナギを除く）。", SAKAWA_RULES, false),
  "ashinoko-lake": limit(HOUR_LABEL, "芦之湖漁協の遊漁規則で、釣りができるのは日の出の1時間前から日没の1時間後までです。", ASHINOKO_RULES),
  "abekawa-river": limit("日没から夜明けまでは釣り禁止", "安倍藁科川漁協の遊漁規則で、釣りができるのは夜明けから日没までです（ウナギを除く）。", ABE_RULES),
  "kanogawa-ayu": limit("日没から夜明けまでは釣り禁止", "狩野川漁協の遊漁規則で、釣りができるのは夜明けから日没までです（ウナギを除く）。", KANO_RULES),
  tanukiko6: limit("日没から日の出まで・ボートの釣りは禁止", "田貫湖キャンプ場は、田貫湖の釣りは日の出から日没までで、夜釣りとボートの釣りは禁止と案内しています。", TANUKIKO_FAQ),
};
