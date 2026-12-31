import type { SpotBanOverride } from "./spot-ban-overrides";

/**
 * 奈良県・京都府の漁協の遊漁規則、県の採捕禁止区域、ダムの案内を読んで見つかった、釣り禁止の区域（2026-12-31 確認）。
 * 掲載の名前・住所・本文が、禁止区域そのもの（洞川の旅館街・頭首工・ダムの禁止区域）を指しているものだけを載せる。
 * 区域が離れているものは inland-fishery の note に書く。
 */
const CONFIRMED = "2026-12-31";
const PREF_RULES = "https://www.pref.nara.lg.jp/n118/16650.html";
const PREF_REGULATION = "https://www.pref.nara.lg.jp/documents/7699/r7gyogyoutyouseikisoku.pdf";
const TENKAWA = "https://tenkawagyokyou.jimdofree.com/";
const KAWAKAMI = "https://www.kawakamigenryu.com/";
const HIYOSHI_DAM = "https://www.water.go.jp/kansai/hiyoshi/html/notice/notice.html";
const OOIGAWA_RULES = "https://www.pref.kyoto.jp/suisan/documents/ooigawar6-2.pdf";

const DOROGAWA: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "天川村漁協は、山上川と、小泉川の一部（洞川旅館街）を禁漁にしています。奈良県の漁業調整規則も、洞川の一部の区間で、1年中、すべての魚の採捕を禁止しています。洞川温泉のまわりは、この区間に入るとみられます。",
    sourceUrls: [TENKAWA, PREF_REGULATION],
    confirmedAt: CONFIRMED,
  },
  description:
    "天川村の洞川を流れる川です。天川村漁協は、山上川と、小泉川の洞川旅館街のあたりを禁漁にしています。県のきまりでも、洞川の一部は1年中、すべての魚がとれません。洞川温泉のまわりは、この区間に入るとみられます。遊漁券があっても、釣りはできません。釣りをするなら、禁漁の区間の外の天の川の本流などで、天川村漁協の遊漁券を買い、現地の標識を確かめてください。",
  limitedAccess: true,
};

const SHIMOBUCHI: SpotBanOverride = {
  fishingBan: {
    scope: "partial",
    reason:
      "奈良県の漁業調整規則は、大淀町下渕の下渕頭首工の上流端から、吉野川の上流77mと下流85mまでを、1年中、すべての魚の採捕禁止にしています。",
    sourceUrls: [PREF_RULES, PREF_REGULATION],
    confirmedAt: CONFIRMED,
  },
  notice:
    "※大淀町下渕の下渕頭首工（川をせき止める堰）は、上流77mから下流85mまでが、1年中、すべての魚の釣り禁止です（奈良県漁業調整規則）。堰から離れた場所で釣りをしてください。",
};

export const RIVERS_KINKI_OVERRIDES: Record<string, SpotBanOverride> = {
  "tenkawa-dorogawa": DOROGAWA,
  "tenkawa-dorogawa-keiryu-a11": DOROGAWA,
  "yoshinogawa-oyodo": SHIMOBUCHI,
  "yoshinogawa-oyodo-kasenshiki-a13": SHIMOBUCHI,
  // 掲載の名前に「大迫ダム」が入っている。中奥川は釣りができる
  "kawakami-keiryu": {
    fishingBan: {
      scope: "partial",
      reason:
        "川上村漁協は、大迫ダムのうち、本沢川と北股川の合流点にかかる二乃股橋から下流を漁業禁止区域とし、だれも立ち入らないよう案内しています。",
      sourceUrls: [KAWAKAMI],
      confirmedAt: CONFIRMED,
    },
    notice:
      "※大迫ダムのうち、本沢川と北股川の合流点にかかる二乃股橋から下流は、釣りも立入も禁止です（川上村漁協）。釣りができるのは、中奥川などの川の区間です。",
  },
  // 掲載の住所が日吉ダムの堤体のそば
  "amanjakuko-hiyoshi-dam": {
    fishingBan: {
      scope: "partial",
      reason:
        "日吉ダムの堤体から上流500m（流木止め設備まで）・下流200mと、世木ダムの上流200m・下流100mは、立入も釣りも1年中禁止です。大堰川漁協の遊漁規則も、日吉ダムの上流500m・下流200mと、世木ダムの下流100mを、すべての魚の禁止区域にしています。",
      sourceUrls: [HIYOSHI_DAM, OOIGAWA_RULES],
      confirmedAt: CONFIRMED,
    },
    notice:
      "※日吉ダムの堤体から上流500m（流木止め設備まで）・下流200mと、湖の中の世木ダムの上流200m・下流100mは、釣りも立入も禁止です。堤体から離れた場所で釣りをしてください。",
  },
};
