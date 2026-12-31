import type { FishingLimit } from "@/types";
import type { SpotBanOverride } from "./spot-ban-overrides";

/**
 * 埼玉県・群馬県の漁協の遊漁規則を読んで見つかった、釣り禁止の区域と釣り方の制限（2026-12-31 確認）。
 * 掲載の本文が、禁止区域そのもの（堰・ダムのすぐ下など）を釣り場としてすすめていたものだけを載せる。
 * 区域が離れているものは inland-fishery の note に書く。
 */
const CONFIRMED = "2026-12-31";
const KYO9_RULES = "https://www.pref.saitama.lg.jp/documents/3345/12no9_recreational_fishing_rules.pdf";
const NANBU_RULES = "https://www.pref.saitama.lg.jp/documents/3345/06nannbu_recreational_fishing_rules.pdf";
const RYOMO_RULES = "https://www.pref.gunma.jp/uploaded/attachment/691285.pdf";
const AKAGI_RULES = "https://www.pref.gunma.jp/uploaded/attachment/602166.pdf";
const HINATA_RULES = "https://www.pref.gunma.jp/uploaded/attachment/602164.pdf";
const JONUMA_RULES = "https://www.pref.gunma.jp/uploaded/attachment/602165.pdf";
const IRUMA_RULES = "https://www.pref.saitama.lg.jp/documents/3345/05iruma_recreational_fishing_rules.pdf";
const IRUMA_NAGURI_LAKE = "https://irumafish.hatenablog.jp/archive/category/%E5%90%8D%E6%A0%97%E6%B9%96%E9%87%A3%E3%82%8A";

const NAGURI_LAKE: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "入間漁協は、名栗湖（有間ダム）の湖の中や岸の斜面への立入は県により禁止されていて、釣りができるのは名栗カヌー工房のボートやカヌー、桟橋だけと案内しています。有間ダムの流木止めから堰堤の下流300mまでは、遊漁規則で釣りが禁止されています。",
    sourceUrls: [IRUMA_NAGURI_LAKE, IRUMA_RULES],
    confirmedAt: CONFIRMED,
  },
  description:
    "飯能市の山あいにある、有間ダムのダム湖です。入間漁協は、湖の中や岸の斜面への立入は県により禁止されていて、釣りができるのは名栗カヌー工房のボートやカヌー、桟橋だけと案内しています。2026年のワカサギ釣りは11月1日に解禁されました。3月末までです。入間漁協の遊漁券が必要です。",
  limitedAccess: true,
};

export const RIVERS_1231_OVERRIDES: Record<string, SpotBanOverride> = {
  "naguriko-arima-dam": NAGURI_LAKE,
  "naguri-ko": NAGURI_LAKE,
  // 彩湖。同じ湖の saiko-arakawa は 12/26 に全面禁止にしたが、こちらが残っていた
  "arakawa-saiko6": {
    fishingBan: {
      scope: "full",
      reason: "国土交通省 荒川上流河川事務所は、彩湖では釣りはできないと案内し、「さかな釣り」を禁止事項に挙げています。",
      sourceUrls: ["https://www.ktr.mlit.go.jp/arajo/arajo00275.html"],
      confirmedAt: CONFIRMED,
    },
    description:
      "荒川第一調節池の中にある貯水池、彩湖です。国土交通省 荒川上流河川事務所は、彩湖では釣りはできないと案内しています。彩湖での釣りは控えてください。",
  },
  "shingashigawa-kawagoe-tojo-a12": {
    fishingBan: {
      scope: "partial",
      reason:
        "埼玉南部漁協の遊漁規則は、川越市の新河岸川のうち、新城下橋（城下町）から石原橋（石原町）までを、1年中、釣り禁止にしています。掲載の住所の元町は、この区間のあたりです。",
      sourceUrls: [NANBU_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "川越市の市街地を流れる新河岸川です。新城下橋（城下町）から石原橋（石原町）までは、埼玉南部漁協の遊漁規則で1年中、釣り禁止です。元町のあたりは、この区間に入るとみられます。釣りをするなら、禁止区間の外で、現地の標識を確かめてください。",
    limitedAccess: true,
  },
  "tone-ozeki-gyoda-ora-a12": {
    fishingBan: {
      scope: "partial",
      reason:
        "利根川の遊漁規則（埼玉県共第9号）は、利根大堰の上流160mから下流200mまでを1月から9月、上流160mから下流500mまでを10月から12月に、すべての魚の釣り禁止にしています。堰のすぐ下は1年中、釣りができません。",
      sourceUrls: [KYO9_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "行田市と群馬県千代田町のあいだで、利根川をせき止める利根大堰です。遊漁規則で、堰の上流160mから下流200mまで（10月から12月は下流500mまで）は、すべての魚の釣りが禁止されています。堰のすぐ下では釣りができません。釣りをするなら、禁止区間の外の利根川を選んでください。",
    limitedAccess: true,
  },
  "watarasegawa-omama-a12": {
    fishingBan: {
      scope: "partial",
      reason:
        "両毛漁協の遊漁規則は、高津戸ダムの上流1kmから、下流のハネタキ橋までの渡良瀬川を、1年中、釣り禁止にしています。高津戸峡のうち、この区間では釣りができません。",
      sourceUrls: [RYOMO_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "みどり市大間々町を流れる渡良瀬川です。高津戸ダムの上流1kmからハネタキ橋までは、両毛漁協の遊漁規則で1年中、釣り禁止です。ハネタキ橋から山田川合流点の下流200mまでは、3月1日から9月20日に釣った魚をその場で放流する区間です。",
    limitedAccess: true,
  },
  "midori-kusaki-dam-shimoryuu-a13": {
    fishingBan: {
      scope: "partial",
      reason:
        "両毛漁協の遊漁規則は、草木ダムの上流の流木止めから、下流の柱戸川の合流点までの渡良瀬川を、1年中、釣り禁止にしています。ダムのすぐ下では釣りができません。",
      sourceUrls: [RYOMO_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "みどり市東町の、草木ダムより下流の渡良瀬川です。ダムから柱戸川の合流点までは、両毛漁協の遊漁規則で1年中、釣り禁止です。それより下流も、9月21日から翌年2月末までは禁漁です。",
    limitedAccess: true,
  },
};

const NIGHT_BAN: Omit<FishingLimit, "reason" | "sourceUrls"> = {
  label: "日没から日の出までは釣り禁止",
  forbidden: ["night"],
  confirmedAt: CONFIRMED,
};
const JONUMA_LIMIT: FishingLimit = {
  ...NIGHT_BAN,
  reason: "城沼漁協の遊漁規則は、城沼の全域で、日没から日の出までの釣りを禁止しています。竿は1人2本以内、長さ7m以下です。",
  sourceUrls: [JONUMA_RULES],
};

export const RIVERS_1231_LIMITS: Record<string, FishingLimit> = {
  "akagi-oonuma6": {
    label: "ルアー・フライ・まき餌は禁止",
    forbidden: ["lure"],
    reason: "赤城大沼漁協の遊漁規則は、ルアー釣り・フライ釣り・テンカラ釣り、まき餌、照明を使う釣りを、1年中禁止しています。ボート釣りと氷上の穴釣りは、午後4時から翌朝7時までできません。",
    sourceUrls: [AKAGI_RULES],
    confirmedAt: CONFIRMED,
  },
  "tatara-numa6": {
    ...NIGHT_BAN,
    reason: "日向漁協の遊漁規則は、多々良沼を含む全域で、日没から日の出までの釣りを禁止しています。コイとフナは、1年中、釣った場所で放流する決まりです。",
    sourceUrls: [HINATA_RULES],
  },
  "jounouma-tsuri6": JONUMA_LIMIT,
  "tatebayashi-jounuma-tsutsuji-a13": JONUMA_LIMIT,
};
