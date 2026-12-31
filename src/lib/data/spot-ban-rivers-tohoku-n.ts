import type { FishingLimit } from "@/types";
import type { SpotBanOverride } from "./spot-ban-overrides";

/**
 * 青森・岩手・富山・石川の漁協の遊漁規則、福井・北海道などの規則を読んで見つかった、釣り禁止の区域と釣りの制限（2026-12-31 確認）。
 * 掲載の名前や本文が、禁止区域そのものを釣り場としてすすめていたものだけを載せる。
 * 区域が離れているものは inland-fishery の note に書く。
 */
const CONFIRMED = "2026-12-31";
const AOMORI_NOTICE = "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/20230901kouji.pdf";
const SHIRAKAMI_PLAN = "https://tohoku.env.go.jp/content/900190857.pdf";
const TOYAMA_RULE = "https://www.pref.toyama.jp/documents/7062/";
const KUROBE_RULES = `${TOYAMA_RULE}3_kurobe_kurobegawa.pdf`;
const JINZU_RULES = `${TOYAMA_RULE}8_jinzu_toyama.pdf`;
const AKKA_RULES = "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901akkagawakaryuu.pdf";
const KANAZAWA_RULES = "https://www.pref.ishikawa.lg.jp/suisanka/gyogyouken/documents/08kanazawa.pdf";
const TOWADA_RULES = "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/towadakoyugyokisoku.pdf";
const IWAKI_RULES = "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/20260311kouji.pdf";
const GANDO_RULES = "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901gandoukokisoku.pdf";
const OIRASE_RULES = "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/20260520kouji.pdf";
const KITAGATA_RULES = "https://www.pref.fukui.lg.jp/doc/suisan/yugyokisoku/yugyokisoku_d/fil/kitagata_r70508kaisei.pdf";
const FUKUI_PREF_RULES = "https://info.pref.fukui.lg.jp/suisan/rlmn/umi/kenri/naisuikisoku.pdf";
const SHUMARINAI = "https://www.shumarinai.jp/lakeshumarinai/fisherycooperative/";
const IWATE_ORDERS = "https://www.pref.iwate.jp/sangyoukoyou/suisan/kikan/naisuimen/1008620.html";
const HOKKAIDO_RULES = "https://www.pref.hokkaido.lg.jp/fs/6/0/9/2/1/7/9/_/20220408_tyouseikisoku_1.pdf";
const TOKACHI_2025 = "https://www.tokachi.pref.hokkaido.lg.jp/fs/1/2/5/4/2/1/8/0/_/%E5%8D%81%E5%8B%9D%E3%81%AE%E6%B0%B4%E7%94%A32025.pdf";

const AKAISHI_REASON =
  "赤石川の漁協の遊漁規則は、赤石堰堤の上流端から上流を、支流も含めて1年中、釣り禁止にしています。環境省などの白神山地世界遺産地域管理計画も、遺産地域の中での魚釣りは原則として禁止と案内しています。";

export const RIVERS_TOHOKU_N_OVERRIDES: Record<string, SpotBanOverride> = {
  "akaishigawa-shirakami": {
    fishingBan: { scope: "full", reason: AKAISHI_REASON, sourceUrls: [SHIRAKAMI_PLAN, AOMORI_NOTICE], confirmedAt: CONFIRMED },
    description:
      "世界自然遺産・白神山地の中を流れる、赤石川の源流です。赤石堰堤から上流は、支流も含めて、漁協の遊漁規則で1年中、釣り禁止です。遺産地域の中の魚釣りも、原則として禁止されています。ここでは釣りができません。",
    safetyNotes: ["ツキノワグマに注意", "入山には手続きが必要な区域あり"],
  },
  // 本文が源流の渓流釣りをすすめていて、掲載の位置も上流にある
  "akaishigawa-keiryu": {
    fishingBan: { scope: "partial", reason: AKAISHI_REASON, sourceUrls: [AOMORI_NOTICE, SHIRAKAMI_PLAN], confirmedAt: CONFIRMED },
    description:
      "白神山地から流れる、鰺ヶ沢町の赤石川です。赤石堰堤から上流は、支流も含めて1年中、釣り禁止です。釣りができるのは、堰堤より下流だけです。ヤマメとイワナは4月1日から9月30日まで、アユは7月1日からです。河口から鏡世橋の上流200mまでは、9月も釣り禁止です。携帯電話の電波が届きにくく、クマも出るので、1人での釣りは避けてください。",
    limitedAccess: true,
  },
  "oirasegawa-kakou": {
    fishingBan: {
      scope: "partial",
      reason:
        "奥入瀬川漁協の遊漁規則は、河口から上流1,000m（開運橋の上流端）までを、1年中、釣り禁止にしています。対象は、アユ・ヤマメ・イワナ・ウグイ・ニジマス・コイ・ウナギ・サクラマスです。",
      sourceUrls: [OIRASE_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "十和田湖から太平洋へ流れる奥入瀬川の河口です。河口から上流1,000m（開運橋まで）は、1年中、アユ・ヤマメ・イワナ・サクラマス・コイなどの釣りが禁止です。奥入瀬川漁協の遊漁規則による決まりで、遊漁券があっても釣れません。シーバスやハゼなど海の魚は、対象に入っていません。釣りをするなら、現地の標識を確かめてください。急な増水に注意が必要です。",
    limitedAccess: true,
  },
  "ajigasawa-akaishigawa-river-a12": {
    fishingBan: {
      scope: "partial",
      reason:
        "赤石川の漁協の遊漁規則は、河口から鏡世橋の上流200mまでを、9月1日から30日まで、釣り禁止にしています。対象は、アユ・ヤマメ・イワナ・ウグイ・カジカです。",
      sourceUrls: [AOMORI_NOTICE],
      confirmedAt: CONFIRMED,
    },
    notice:
      "※赤石川の河口から鏡世橋の上流200mまでは、9月1日から30日まで、アユ・ヤマメ・イワナ・ウグイ・カジカの釣りが禁止です。シーバスやヒラメは対象に入っていません。",
    limitedAccess: true,
  },
  "kurobegawa-kakou-toyama": {
    fishingBan: {
      scope: "partial",
      reason:
        "黒部川内水面漁協の遊漁規則は、河口から四十八ケ瀬大橋までを1月1日から6月15日まで、河口から下黒部橋の上流700mまでを10月1日から31日まで、釣り禁止にしています。対象は、アユ・ヤマメ・イワナ・サクラマス・カジカです。",
      sourceUrls: [KUROBE_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "北アルプスから流れる黒部川の河口です。河口から四十八ケ瀬大橋までは、1月1日から6月15日まで、アユ・ヤマメ・イワナ・サクラマス・カジカの釣りが禁止です。サクラマスの漁期（3月から5月）は、この期間に入るため、河口ではサクラマスを釣れません。10月も、下黒部橋の上流700mまでは禁止です。シーバスやハゼは対象に入っていませんが、禁止の期間は漁協に確かめてから出かけてください。急な増水に注意が必要です。",
    limitedAccess: true,
  },
  "jinzugawa-kakou-toyama": {
    fishingBan: {
      scope: "partial",
      reason:
        "富山漁協の遊漁規則は、神通川の河口から油送橋までを、1年中、釣り禁止にしています。対象は、アユ・サクラマス・ヤマメ・イワナ・コイ・フナ・ウグイです。",
      sourceUrls: [JINZU_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "富山市にある神通川の河口です。河口から油送橋までは、1年中、アユ・サクラマス・ヤマメ・コイなどの釣りが禁止です。富山漁協の遊漁規則による決まりで、遊漁券があっても釣れません。シーバスやハゼなど海の魚は、対象に入っていません。釣りをするなら、現地の標識を確かめてください。トイレとコンビニは近くにありません。",
    limitedAccess: true,
  },
  "akkagawa-river-a11": {
    fishingBan: {
      scope: "partial",
      reason:
        "下安家漁協の遊漁規則は、下安家大橋の下流端から、規則で決めた線までの区域を、1年中、釣り禁止にしています。その線から上流1,800mまでも、1月1日から4月30日まで禁止です。9月17日から26日は、上坂の区域も禁止です。",
      sourceUrls: [AKKA_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "野田村にある安家川の河口です。下安家大橋のあたりには、1年中、釣り禁止の区域があります。その上流1,800mも、1月から4月は禁止です。アユは8月1日から10月31日までで、下安家漁協の遊漁券が必要です。釣りの前に、禁止の区域を漁協か現地の標識で確かめてください。",
    limitedAccess: true,
  },
  // 住所の片町1丁目が、犀川大橋のすぐ近く
  "saigawa-kanazawa": {
    fishingBan: {
      scope: "partial",
      reason:
        "金沢漁協の遊漁規則は、犀川大橋の上流端から上流98mの地点から、下流の新橋までの犀川を、1年中、釣り禁止にしています。片町のあたりは、この区間に入るとみられます。伏見川の合流点の上流460mと、上菊橋から雪見橋までの2つの落差工も、1年中、禁止です。",
      sourceUrls: [KANAZAWA_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "金沢市の中心部を流れる犀川です。犀川大橋の上流98mから新橋までは、金沢漁協の遊漁規則で1年中、釣り禁止です。片町のあたりは、この区間に入るとみられます。釣りをするなら、禁止区間の外で、金沢漁協の遊漁券（年券だけ）を買ってください。伏見川の合流点の近くなど、ほかにも禁止の区間があります。増水時は川に近づかないでください。",
    limitedAccess: true,
  },
  // 本文が「鳴鹿堰堤下流」をアユの好場所としてすすめていて、堰のすぐ下が禁止区域に入る
  "kuzuryugawa-middle": {
    fishingBan: {
      scope: "partial",
      reason:
        "福井県の漁業調整規則は、九頭竜川の鳴鹿大堰の管理橋の下流およそ200m（左岸177m、右岸234m）から鳴鹿橋までを、1年中、すべての魚の採捕禁止にしています。市荒川発電所の放水口から下流400mも禁止です。",
      sourceUrls: [FUKUI_PREF_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "福井県永平寺町・福井市を流れる九頭竜川の中流域です。鳴鹿大堰の管理橋の下流およそ200mから鳴鹿橋までは、1年中、釣り禁止です。市荒川発電所の放水口から下流400mも禁止です。釣りができるのは、その外側だけです。アユの友釣りで知られ、解禁日は漁協が決めます。ヤマメとイワナは2月16日から9月30日までです。九頭竜川中部漁協の遊漁券が必要です。川幅が広く流れが強いので、増水時は川に入らないでください。",
    limitedAccess: true,
  },
  // 掲載の住所はひがし茶屋街。浅野川小橋はその近くにある
  "asanogawa-kanazawa": {
    fishingBan: {
      scope: "partial",
      reason:
        "金沢漁協の遊漁規則は、浅野川小橋の上流端の上流200mから、橋の下流100mまでの浅野川を、1年中、釣り禁止にしています。",
      sourceUrls: [KANAZAWA_RULES],
      confirmedAt: CONFIRMED,
    },
    description:
      "金沢市のひがし茶屋街の横を流れる浅野川です。浅野川小橋の上流200mから下流100mまでは、金沢漁協の遊漁規則で1年中、釣り禁止です。ひがし茶屋街の近くなので、釣りの前に橋の位置を確かめてください。禁止区間の外では、オイカワやウグイが釣れ、上流の湯涌温泉の方面ではヤマメも狙えます。ヤマメ・イワナとアユを釣るには、金沢漁協の遊漁券（年券だけ）が必要です。増水時は川に近づかないでください。",
    limitedAccess: true,
  },
};

const NIGHT: Omit<FishingLimit, "label" | "reason" | "sourceUrls"> = { forbidden: ["night"], confirmedAt: CONFIRMED };
const TOWADAKO_LIMIT: FishingLimit = {
  ...NIGHT,
  label: "釣りは日の出から日没まで",
  reason:
    "十和田湖増殖漁協の遊漁規則で、釣りは日の出から日没までと決められています。釣りができるのは、東の宇樽部キャンプ場から北まわりで御前ヶ浜までの、湖岸と沖合300mまでです。",
  sourceUrls: [TOWADA_RULES],
};

export const RIVERS_TOHOKU_N_LIMITS: Record<string, FishingLimit> = {
  "towadako-trout": TOWADAKO_LIMIT,
  "towadako-west-konokuchi": TOWADAKO_LIMIT,
  "iwakigawa-ayu": {
    ...NIGHT,
    label: "釣りは日の出から日没まで",
    reason: "岩木川漁協の遊漁規則で、釣りは日の出から日没までと決められています。",
    sourceUrls: [IWAKI_RULES],
  },
  "iwate-gandoko-lake": {
    ...NIGHT,
    label: "夜釣りは禁止",
    reason: "岩洞湖漁協の遊漁規則は、日没から日の出までの釣りと、船を使った釣りを禁止しています。",
    sourceUrls: [GANDO_RULES],
  },
  "awara-kitagata-ko": {
    ...NIGHT,
    label: "夜釣りは禁止",
    reason: "北潟漁協の遊漁規則は、日没から日の出までの竿釣りを禁止しています。塩尻橋から上流は、1年中、釣り禁止です。牛ヶ鼻の標柱の上流200mから下流200mまでは、投げ釣りも禁止です。",
    sourceUrls: [KITAGATA_RULES],
  },
  "shumarinai-trout": {
    ...NIGHT,
    label: "釣りの時間と針に決まりあり",
    reason:
      "朱鞠内湖淡水漁協の決まりで、釣りは日の出の1時間前から日の入りの1時間後まで（氷上は6時から16時まで）です。針は返しのない1本針だけで、ワームは使えません。イトウは、冬の氷上釣りの期間を除いて、釣ったらその場で放します。",
    sourceUrls: [SHUMARINAI],
  },
  "kamaishi-kasshi-mid-a13": {
    label: "アユなどの採捕に制限（6月〜12月）",
    reason:
      "2026年は6月1日から12月31日まで、岩手県内水面漁場管理委員会の指示で、甲子川でアユなどをとることが制限されました。制限の中身は、文字で読める資料では確かめられていません。釣りの前に、県の最新の指示を確かめてください。",
    sourceUrls: [IWATE_ORDERS],
    confirmedAt: CONFIRMED,
  },
  "taiki-rekifune-river-a12": {
    label: "川ではサケ・マスの採捕禁止",
    reason:
      "北海道漁業調整規則で、サケ・サクラマス・カラフトマスは、川と湖では1年中とることが禁止されています。歴舟川の河口の沖1,000mまでの海も、決められた期間はサケ・マスをとれません。期間は、道の最新の「フィッシングルール」で確かめてください。",
    sourceUrls: [HOKKAIDO_RULES, TOKACHI_2025],
    confirmedAt: CONFIRMED,
  },
};
