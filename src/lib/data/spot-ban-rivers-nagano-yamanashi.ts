import type { FishingLimit } from "@/types";
import type { SpotBanOverride } from "./spot-ban-overrides";

/**
 * 長野県・山梨県の漁協の遊漁規則を読んで見つかった、釣り禁止の区域と釣り方の制限（2026-12-31 確認）。
 * 掲載の住所や本文が、禁止区域そのものを釣り場としてすすめていたものだけを載せる。
 * 区域が離れているものは inland-fishery の note に書く。
 */
const CONFIRMED = "2026-12-31";
const NAGANO_HANDBOOK = "https://nagano-angler-navi.jp/wp-content/uploads/2025/04/01c409374f554fbf85399d70ae13de2c.pdf";
const NAGANO_RULE = "https://www.pref.nagano.lg.jp/enchiku/sangyo/nogyo/engei-suisan/suisan/documents/";
const AZUMI_RULES = `${NAGANO_RULE}12azumi.pdf`;
const SUWAKO_RULES = `${NAGANO_RULE}15suwako.pdf`;
const NOJIRI_INFO = "https://nojiriko-gyokyo.com/fishinginfo";
const RULE = "https://www.pref.yamanashi.jp/documents/57627/";
const CHUO_RULES = `${RULE}naikyou2yuugyokisoku260401.pdf`;
const AKIYAMA_RULES = `${RULE}naikyou10yuugyokisoku260101.pdf`;
const SHIBOKUSA_RULES = `${RULE}naikyou11yuugyokisoku.pdf`;
const YAMANAKA_RULES = `${RULE}naikyou13yuugyokisoku260327.pdf`;
const KAWAGUCHI_RULES = `${RULE}naikyou14yuugyokisoku.pdf`;
const KAWAGUCHI_SITE = "https://kawagy.com/?page_id=266";
const SAIKO_MANNER = "https://lakesaiko.com/manner";

const KAMIKOCHI_REASON =
  "安曇漁協の遊漁規則は、梓川の大正池ダムの下流110mから上流の全域を、1年中、釣り禁止にしています。大正池や河童橋のある上高地は、すべてこの区域に入ります。";

const KAWAGUCHI_BEACH_REASON =
  "河口湖漁協の遊漁規則は、船津浜と浅川浜（船津字中村6722先から浅川字高石1081-11先までの、標柱で示した区域）を、観光客が多く危ないとして、1年中、釣り禁止にしています。";

const ARAKAWA_BAN: SpotBanOverride["fishingBan"] = {
  scope: "partial",
  reason:
    "山梨中央漁協の遊漁規則は、昇仙峡の仙峨滝から石門までの荒川と、甲府市平瀬町の平瀬取水口から万年橋の下流50mの堰堤までの荒川を、1年中、釣り禁止にしています。",
  sourceUrls: [CHUO_RULES],
  confirmedAt: CONFIRMED,
};
const ARAKAWA_NOTICE =
  "荒川のうち、昇仙峡の仙峨滝から石門までと、平瀬町の平瀬取水口から万年橋の下流50mの堰堤までは、1年中、釣り禁止です。山梨中央漁協の遊漁規則による決まりです。釣りをするなら、この区間の外で、日の出の1時間前から日没の1時間後までに限られます。遊漁券が必要です。増水時は危ないので、上流の荒川ダムの放流にも気をつけてください。";

export const RIVERS_NAGANO_YAMANASHI_OVERRIDES: Record<string, SpotBanOverride> = {
  "azusagawa-kamikochi-trout": {
    fishingBan: { scope: "full", reason: KAMIKOCHI_REASON, sourceUrls: [AZUMI_RULES, NAGANO_HANDBOOK], confirmedAt: CONFIRMED },
    description:
      "北アルプスのふもと、上高地を流れる梓川の上流です。大正池ダムの下流110mから上流は、安曇漁協の遊漁規則で1年中、釣り禁止です。河童橋や大正池のまわりをふくめ、上高地では釣りができません。",
    safetyNotes: ["熊出没注意", "マイカー規制あり", "天候の急変に注意"],
  },
  // 名前は「上高地〜松本」だが、住所と本文は上高地をさしていた
  "azusagawa-kamikochi": {
    fishingBan: { scope: "partial", reason: KAMIKOCHI_REASON, sourceUrls: [AZUMI_RULES, NAGANO_HANDBOOK], confirmedAt: CONFIRMED },
    description:
      "上高地から松本市へ流れる梓川です。大正池ダムの下流110mから上流は、安曇漁協の遊漁規則で1年中、釣り禁止で、上高地では釣りができません。釣りをするなら、それより下流で、発電所の堰堤やダムの近くの禁止区間を外して場所を選んでください。ヤマメやイワナは2月16日から9月30日までです。遊漁券は、安曇漁協・波田漁協・犀川漁協のうち、釣る場所を管理する漁協のものが必要です。",
    limitedAccess: true,
  },
  "kawaguchiko-asakawa-a13": {
    fishingBan: { scope: "partial", reason: `${KAWAGUCHI_BEACH_REASON}掲載の浅川地区は、この区域にかかります。`, sourceUrls: [KAWAGUCHI_RULES], confirmedAt: CONFIRMED },
    description:
      "河口湖の東側、浅川地区の湖岸です。船津浜と浅川浜の、標柱で示された区域は、河口湖漁協の遊漁規則で1年中、釣り禁止です。釣りをするなら、標柱と現地の看板で、禁止の区域の外だと確かめてください。遊漁券と遊漁税が必要です。ワームは使えません。",
    limitedAccess: true,
  },
  // 本文が「河口湖駅から徒歩約10分」と、船津浜のあたりを案内していた
  "kawaguchiko-tsuri": {
    fishingBan: { scope: "partial", reason: `${KAWAGUCHI_BEACH_REASON}河口湖駅から近い船津の湖岸は、この区域にかかります。`, sourceUrls: [KAWAGUCHI_RULES], confirmedAt: CONFIRMED },
    description:
      "富士五湖のひとつ、河口湖です。ブラックバス釣りと、ワカサギ釣りで知られています。河口湖駅に近い船津浜と、となりの浅川浜の、標柱で示された区域は、1年中、釣り禁止です。寺屋敷前ワンドと久保井ワンドは、4月から6月が禁漁です。遊漁券と遊漁税が必要です。ワームは使えません。",
    limitedAccess: true,
  },
  "kai-mitake-shosenkyo-arakawa-a12": {
    fishingBan: ARAKAWA_BAN,
    description: `甲府市の北、昇仙峡のあたりを流れる荒川です。${ARAKAWA_NOTICE}`,
    limitedAccess: true,
  },
  "kofu-arakawa-shosenkyo-a13": {
    fishingBan: ARAKAWA_BAN,
    description: `甲府市の昇仙峡の入口のあたりを流れる荒川です。${ARAKAWA_NOTICE}`,
    limitedAccess: true,
  },
};

const NIGHT: Pick<FishingLimit, "forbidden" | "confirmedAt"> = { forbidden: ["night"], confirmedAt: CONFIRMED };
const ARAKAWA_LIMIT: FishingLimit = {
  ...NIGHT,
  label: "釣りは日の出1時間前から日没1時間後まで",
  reason: "山梨中央漁協の遊漁規則で、釣りができる時間は、日の出の1時間前から日没の1時間後までと決められています。",
  sourceUrls: [CHUO_RULES],
};
const SHIBOKUSA_LIMIT: FishingLimit = {
  ...NIGHT,
  label: "日没1時間後から日の出1時間前までは釣り禁止",
  reason: "忍草漁協の遊漁規則は、日没の1時間後から日の出の1時間前までの釣りを禁止しています。",
  sourceUrls: [SHIBOKUSA_RULES],
};
const YAMANAKA_LIMIT: FishingLimit = {
  ...NIGHT,
  label: "釣りは日の出から日没まで",
  reason: "山中湖漁協の遊漁規則で、釣りができるのは日の出から日没までと決められています。夜釣りはできません。",
  sourceUrls: [YAMANAKA_RULES],
};
const KAWAGUCHI_LIMIT: FishingLimit = {
  ...NIGHT,
  label: "夜釣り・ワーム・トローリングは禁止",
  reason:
    "河口湖漁協の規則で、釣りができるのは日の出の1時間前から日没の1時間後までです。ワーム（やわらかいプラスチックの疑似餌など）とトローリングは禁止です。まき餌はコイとフナ釣りだけに使えます。",
  sourceUrls: [KAWAGUCHI_RULES, KAWAGUCHI_SITE],
};
const SAIKO_LIMIT: FishingLimit = {
  ...NIGHT,
  label: "夜釣り・ワーム・まき餌は禁止",
  reason:
    "西湖漁協は、夜釣り、ワーム、まき餌を禁止しています。ヒメマスとワカサギは、岸から釣ることも禁止です。1月と2月は、湖の全域が禁漁です。",
  sourceUrls: [SAIKO_MANNER, `${RULE}saikoyuugyokisoku.pdf`],
};
const SUNRISE_SUNSET: Omit<FishingLimit, "reason"> = {
  ...NIGHT,
  label: "釣りは日の出から日没まで",
  sourceUrls: [NAGANO_HANDBOOK],
};
const AOKI_LIMIT: FishingLimit = {
  ...SUNRISE_SUNSET,
  reason: "青木湖漁協の遊漁規則で、青木湖と中綱湖で釣りができるのは、日の出から日没までと決められています。",
};

export const RIVERS_NAGANO_YAMANASHI_LIMITS: Record<string, FishingLimit> = {
  "suwako-nagano-add5": {
    label: "ルアー釣り・重りを付けた投げ釣りは禁止",
    forbidden: ["lure", "casting"],
    reason:
      "諏訪湖漁協の遊漁規則は、ルアー釣りと、重りを付けた投げ釣りを禁止しています。リールを使えるのは、ワカサギ釣り、コイ釣り、毛ばり釣りだけです。湖の南側の保護水面は、1月1日から5月31日まで禁漁です。",
    sourceUrls: [SUWAKO_RULES, NAGANO_HANDBOOK],
    confirmedAt: CONFIRMED,
  },
  "nojiriko-nagano": {
    ...SUNRISE_SUNSET,
    label: "夜釣りは禁止",
    reason: "野尻湖漁協は、岸釣りを日の出から日没まで、船釣りを午前7時から午後4時までと決めています。2026年のルアー釣りは4月25日から10月31日まででした。",
    sourceUrls: [NOJIRI_INFO],
  },
  "aokiko-nagano": AOKI_LIMIT,
  "nakatsunako-nagano": AOKI_LIMIT,
  "nakatunako-fishing-a11": AOKI_LIMIT,
  "kai-mitake-shosenkyo-arakawa-a12": ARAKAWA_LIMIT,
  "kofu-arakawa-shosenkyo-a13": ARAKAWA_LIMIT,
  "akiyamagawa6": {
    ...NIGHT,
    label: "夜の釣りは禁止",
    reason: "秋山漁協の遊漁規則は、夜の釣りを禁止しています。",
    sourceUrls: [AKIYAMA_RULES],
  },
  "oshinohakkai-katsuragawa6": SHIBOKUSA_LIMIT,
  "fujiyoshida-katsuragawa-oshino-a13": SHIBOKUSA_LIMIT,
  "yamanakako6": YAMANAKA_LIMIT,
  "yamanakako-pier": YAMANAKA_LIMIT,
  "yamanakako-bass": YAMANAKA_LIMIT,
  "yamanakako-hirano-wand-a12": YAMANAKA_LIMIT,
  "yamanakako-asahigaoka-wand-a13": YAMANAKA_LIMIT,
  "kawaguchiko-tsuri": KAWAGUCHI_LIMIT,
  "kawaguchiko-oishi-park-a12": KAWAGUCHI_LIMIT,
  "kawaguchiko-koumi-park-a12": KAWAGUCHI_LIMIT,
  "kawaguchiko-asakawa-a13": KAWAGUCHI_LIMIT,
  "saiko6": SAIKO_LIMIT,
  "saiko-nenba-hama-a13": SAIKO_LIMIT,
};
