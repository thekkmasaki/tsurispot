import type { SpotBanOverride } from "./spot-ban-overrides";

/**
 * 岐阜県の漁協の遊漁規則と県の採捕禁止区域、滋賀県のアユの保護水面を読んで見つかった、釣り禁止の区域（2026-12-31 確認）。
 * 掲載の本文が、禁止区域そのもの（市街地の禁漁区間・ダムのすぐ近く・保護水面の河口）を釣り場としてすすめていたものだけを載せる。
 * 区域が離れているものは inland-fishery の note に書く。
 */
const CONFIRMED = "2026-12-31";
const MIYAGAWA_RULES = "https://www.pref.gifu.lg.jp/uploaded/attachment/503237.pdf";
const SEINO_RULES = "https://www.pref.gifu.lg.jp/uploaded/attachment/503000.pdf";
const ENA_RULES = "https://www.pref.gifu.lg.jp/uploaded/attachment/456259.pdf";
const KAIZU_RULES = "https://www.pref.gifu.lg.jp/uploaded/attachment/459111.pdf";
const GIFU_CLOSED_AREAS = "https://www.pref.gifu.lg.jp/page/421473.html";
const AGIGAWA_DAM = "https://www.water.go.jp/chubu/agigawa/damriyou/damriyou.html";
const SHIGA_PROTECTED = "https://www.pref.shiga.lg.jp/gf00/7207.html";
const SHIGA_HANDBOOK = "https://www.pref.shiga.lg.jp/documents/7206/5594643.pdf";

const TAKAYAMA_MIYAGAWA: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "宮川漁協の遊漁規則は、高山市街の宮川のうち、枡形橋の上流端から連合橋の下流端までを、1年中、すべての魚の釣り禁止にしています。朝市のある本町のあたりは、この区間に入るとみられます。",
    sourceUrls: [MIYAGAWA_RULES],
    confirmedAt: CONFIRMED,
  },
  description:
    "高山市の市街地を流れる宮川です。枡形橋から連合橋までは、宮川漁協の遊漁規則で1年中、すべての魚が釣り禁止です。朝市のある本町のあたりは、この区間に入るとみられます。遊漁券があっても、釣りはできません。釣りをするなら、禁止区間の外で、宮川漁協の遊漁券を買い、現地の標識を確かめてください。",
  limitedAccess: true,
};

const NAGAHAMA_PORT: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason: "滋賀県は、長浜港の突堤への立入を禁止しています。突堤のほかの危ない場所にも入らず、釣った魚や釣具を置いて帰らないよう求めています。",
    sourceUrls: ["https://www.pref.shiga.lg.jp/ippan/kendoseibi/machizukuri/19446.html"],
    confirmedAt: CONFIRMED,
  },
  notice: "※長浜港では、突堤が立入禁止です。突堤には入らないでください。",
};

/** アユの保護水面（9/1〜11/30）。上流端から河口の沖合半径200mまで、アユ以外の魚もとれない */
function ayuProtected(river: string, upper: string, intro: string): SpotBanOverride {
  return {
    fishingBan: {
      scope: "partial",
      reason: `滋賀県は、${river}の${upper}から河口の沖合半径200mまでをアユの保護水面とし、9月1日から11月30日まで、アユを含むすべての水産動物の採捕を禁止しています。この期間、河口では釣りもできません。`,
      sourceUrls: [SHIGA_PROTECTED, SHIGA_HANDBOOK],
      confirmedAt: CONFIRMED,
    },
    description: `${intro}${river}の河口と、その沖合200mまでは、アユの保護水面です。9月1日から11月30日までは、ブラックバスなども含めて、すべての魚の釣りが禁止されています。釣りができるのは、それ以外の時期です。釣ったブラックバスとブルーギルは、湖や川に戻してはいけません。`,
    limitedAccess: true,
  };
}

export const RIVERS_GIFU_SHIGA_OVERRIDES: Record<string, SpotBanOverride> = {
  // ── 岐阜県 ──
  "miyagawa-hida-gifu": TAKAYAMA_MIYAGAWA,
  "miyagawa-takayama-a11": TAKAYAMA_MIYAGAWA,
  "ogaki-suimongawa-e8": {
    fishingBan: {
      scope: "partial",
      reason:
        "西濃水産漁協の遊漁規則は、水門川のうち、大垣市笠縫町から国道258号の八兵衛橋の下流端までを、支流も含めて1年中、すべての魚の釣り禁止にしています。大垣駅のまわりの市街地は、この区間に入るとみられます。",
      sourceUrls: [SEINO_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "大垣市の中心部を流れる水門川です。笠縫町から国道258号の八兵衛橋までは、支流も含めて、西濃水産漁協の遊漁規則で1年中、すべての魚が釣り禁止です。大垣駅のまわりの市街地は、この区間に入るとみられます。遊漁券があっても、釣りはできません。釣りをするなら、禁止区間の外で、現地の標識を確かめてください。",
    limitedAccess: true,
  },
  // 同じ湖の ena-agigawa-damuko-a13 は 12/26 に登録したが、こちらが残っていた
  "agigawa-dam-gifu": {
    fishingBan: {
      scope: "partial",
      reason:
        "水資源機構は、阿木川大橋付近の網場からダムまでと、上流の一部を立入禁止とし、それ以外の場所での釣りは可能と案内しています。恵那漁協の遊漁規則は、網場からダムまでと、ダムの下流400mまでを、1年中、すべての魚の釣り禁止にしています。",
      sourceUrls: [AGIGAWA_DAM, ENA_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "恵那市にある阿木川ダムの湖です。阿木川大橋付近の網場からダムまでと、上流の一部は立入禁止です。恵那漁協の遊漁規則でも、網場からダムまでと、ダムの下流400mまでは1年中、釣り禁止です。釣りをするなら、それ以外の場所で、恵那漁協の遊漁券を買ってください。にじますは、ルアー・フライ・テンカラだけで、釣ったらその場で放流する決まりです。",
    limitedAccess: true,
  },
  "ibigawa-ibikyo-gifu": {
    fishingBan: {
      scope: "partial",
      reason:
        "岐阜県は、西平発電所のえん堤（西平ダム）の上流90mから下流150mまでの揖斐川を、1年中、すべての魚の採捕禁止にしています。ダムのすぐ近くでは釣りができません。",
      sourceUrls: [GIFU_CLOSED_AREAS],
      confirmedAt: CONFIRMED,
    },
    description:
      "揖斐川町にある、西平ダムでできた湖、揖斐峡です。ダムのえん堤の上流90mから下流150mまでは、1年中、すべての魚が釣り禁止です。釣りをするなら、ダムから離れた場所で、揖斐川久瀬漁協の遊漁券を買ってください。",
    limitedAccess: true,
  },
  // 住所の福江が、禁止区間の境の万寿橋（江東〜福江）にかかる
  "oegawa-gifu": {
    fishingBan: {
      scope: "partial",
      reason:
        "海津市漁協の遊漁規則は、大江川の3つの区間を禁止区域にしています。万寿橋から上流の福江・江東のあたり、森下排水機の樋門から上流、七本戸橋から二軒家橋までです。期間は規則の表から2月1日〜12月24日と読めますが、区間ごとの期間は確かめられていません。",
      sourceUrls: [KAIZU_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "海津市を流れる大江川です。海津市漁協の遊漁規則で、万寿橋から上流の福江・江東のあたりなど、3つの区間が禁止区域になっています。期間は規則の表から2月1日〜12月24日と読めます。釣りの前に、禁止の区間と期間を漁協か現地の標識で必ず確かめてください。区間の外でも、海津市漁協の遊漁券が必要です。",
    limitedAccess: true,
  },
  // ── 滋賀県 ──
  "anegawa-kakou-k8": ayuProtected("姉川", "草野川との合流点", "琵琶湖の北東部に流れ込む姉川の河口です。"),
  "inukamigawa-kakou-k8": ayuProtected("犬上川", "国道8号の千鳥橋", "琵琶湖の東岸に流れ込む犬上川の河口です。"),
  "biwako-adogawa-kakou": ayuProtected("安曇川", "常安橋のあたり", "高島市で琵琶湖に流れ込む安曇川の河口です。"),
  "biwako-makino-chinaihama": ayuProtected("知内川", "上開田橋", "高島市マキノ町の、知内川の河口のまわりです。"),
  // 本文が知内川の河口を「好ポイント」とすすめている
  "biwako-makino": ayuProtected("知内川", "上開田橋", "高島市マキノ町の、琵琶湖の北西の岸です。"),
  // 同じ長浜港の掲載のうち、突堤の立入禁止が登録済みなのは nagahama-kou-k8 だけだった
  "biwako-nagahama-ko": NAGAHAMA_PORT,
  "nagahama-kou-shuhen-a10": NAGAHAMA_PORT,
  "biwako-hokuko-nagahama": NAGAHAMA_PORT,
};
