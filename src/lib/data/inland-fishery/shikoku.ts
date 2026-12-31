import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 四国4県（高知・徳島・香川・愛媛）の内水面漁協（2026-12-31 確認）。
 * 出典: 高知県公報の遊漁規則（2023年8月31日。2024年5月28日の変更まで）、水産庁が公開する県ごとの漁業権の一覧、
 *       徳島県・愛媛県の案内。
 *
 * 徳島県の吉野川水系は、2025年12月11日に第5種共同漁業権がなくなった。県が「令和8年漁期から遊漁券を買わずに
 * 釣りができる」と案内しているので outside にし、残っている禁止期間・禁止区域を書く。
 * 愛媛県の面河川漁協と肱川漁協は、遊漁規則の公式の掲載が見つからず、料金を書いていない。
 */

const VERIFIED = "2026-12-31";
const JFA = "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-";

// 高知県
const KOCHI_RIGHTS = `${JFA}226.pdf`;
const KOCHI_LIST = "https://www.pref.kochi.lg.jp/doc/2024043000054/";
const KOCHI_RULES = "https://www.pref.kochi.lg.jp/doc/2023083100144/file_contents/g2353.pdf";
const KOCHI_RULES_2024 = "https://www.pref.kochi.lg.jp/doc/2024050100013/file_contents/g2432.pdf";
const KOCHI_COMMITTEE = "https://www.pref.kochi.lg.jp/doc/2021112600054/file_contents/file_2025616115052_1.pdf";

// 徳島県
const YOSHINOGAWA_PAGE = "https://www.pref.tokushima.lg.jp/ippannokata/kyoiku/kanko/7309889/";
const TOKUSHIMA_RIGHTS_PAGE = "https://www.pref.tokushima.lg.jp/ippannokata/sangyo/suisangyo/2013082600097/";

// 香川県・愛媛県
const KAGAWA_RIGHTS = `${JFA}391.pdf`;
const EHIME_RIGHTS = `${JFA}387.pdf`;
const EHIME_RULES = "https://www.pref.ehime.jp/uploaded/attachment/11331.pdf";
const EHIME_AYU = { text: "アユは、県のきまりで1/1〜6/1の朝5時が禁止", source: EHIME_RULES };

const KOCHI_EEL = "4/1〜9/30";

export const SHIKOKU_COOPS: InlandFisheryCoop[] = [
  // ── 高知県 ──
  {
    id: "yasudagawa",
    name: "安田川漁業協同組合",
    shortName: "安田川漁協",
    prefecture: "高知県",
    officialUrl: KOCHI_LIST,
    jurisdiction: { text: "国道の安田川大橋から上流の安田川と支流。", source: KOCHI_RIGHTS },
    fees: [
      { label: "アユ 日券", price: "3,000円", source: KOCHI_RULES },
      { label: "アユ・ウナギ・アマゴ 年券", price: "12,000円", source: KOCHI_RULES },
    ],
    seasons: [
      { fish: "アマゴ", period: "3/1〜9/30", source: KOCHI_RULES },
      { fish: "ウナギ", period: KOCHI_EEL, source: KOCHI_RIGHTS },
    ],
    rules: [
      { text: "平山えん堤の上下50mと、焼山橋から下流170mは釣り禁止", source: KOCHI_RULES },
      { text: "アユの期間は釣り方で違う。漁協で確認", source: KOCHI_RULES },
      { text: "全長制限: アユ10cm、ウナギ21cm、アマゴ20cm（以下は採捕禁止）", source: KOCHI_RULES },
      { text: "現場で払うと1,000円高くなる", source: KOCHI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "monobegawa",
    name: "物部川漁業協同組合",
    shortName: "物部川漁協",
    prefecture: "高知県",
    officialUrl: KOCHI_LIST,
    jurisdiction: {
      text: "河口（香南市吉川町と南国市久枝の堤防を結ぶあたり）から上流の物部川と支流。",
      source: KOCHI_RIGHTS,
    },
    fees: [
      { label: "アユ・ウナギ・コイ・アマゴ 日券", price: "2,000円", source: KOCHI_RULES },
      { label: "アユ・ウナギ・コイ・アマゴ 年券", price: "8,000円", source: KOCHI_COMMITTEE },
    ],
    seasons: [{ fish: "ウナギ", period: KOCHI_EEL, source: KOCHI_RIGHTS }],
    rules: [
      { text: "杉田えん堤より下流では、アユなどのよこ掛けが1年中禁止", source: KOCHI_COMMITTEE },
      { text: "全長制限: アユ10cm、ウナギ21cm、コイ・アマゴ15cm（以下は採捕禁止）", source: KOCHI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "reihoku",
    name: "嶺北漁業協同組合",
    shortName: "嶺北漁協",
    prefecture: "高知県",
    officialUrl: KOCHI_LIST,
    jurisdiction: {
      text: "徳島県との境から、いの町の高藪発電用えん堤までの吉野川と支流。早明浦ダムの湖を含む。",
      source: KOCHI_LIST,
    },
    fees: [
      { label: "アユ 日券", price: "3,000円", source: KOCHI_RULES },
      { label: "アユ 年券", price: "8,000円", note: "女性は5,000円", source: KOCHI_RULES },
    ],
    seasons: [
      { fish: "ウナギ", period: KOCHI_EEL, source: KOCHI_RIGHTS },
      { fish: "コイ", period: "1年中", source: KOCHI_RIGHTS },
    ],
    rules: [{ text: "漁業権がある魚は、アユ・ウナギ・コイ・アマゴ・モクズガニ", source: KOCHI_LIST }],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "niyodogawa",
    name: "仁淀川漁業協同組合",
    shortName: "仁淀川漁協",
    prefecture: "高知県",
    officialUrl: KOCHI_LIST,
    jurisdiction: {
      text: "河口（高知市春野町仁ノと土佐市新居を結ぶあたり）から愛媛県との境までの仁淀川と支流。",
      source: KOCHI_RIGHTS,
    },
    fees: [
      { label: "アユ・ウナギなど 日券", price: "2,000円", note: "現場で払うと高くなる", source: KOCHI_RULES },
      { label: "全魚種 年券", price: "9,000円", source: KOCHI_COMMITTEE },
      { label: "アマゴだけ 年券", price: "6,000円", source: KOCHI_COMMITTEE },
    ],
    seasons: [{ fish: "ウナギ", period: KOCHI_EEL, source: KOCHI_RIGHTS }],
    rules: [
      { text: "遊漁券の期間は、3/1〜翌年2月の末日", source: KOCHI_RULES_2024 },
      { text: "アユの期間は、釣り方と場所で違う。漁協で確認", source: KOCHI_RULES },
      { text: "10/1〜2月の末日は、上八川川の決められた区間だけ、ルアーと毛ばりでアマゴを釣れる（釣ったら放す）", source: KOCHI_COMMITTEE },
      { text: "甲幅5cm以下のモクズガニは採捕禁止", source: KOCHI_RULES_2024 },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shimantogawa",
    name: "四万十川漁業協同組合連合会",
    shortName: "四万十川漁協連合会",
    prefecture: "高知県",
    officialUrl: KOCHI_LIST,
    jurisdiction: {
      text: "河口（四万十市初崎と下田を結ぶ線）から、四万十町の家地川発電用えん堤・下道発電用えん堤と、愛媛県との境までの四万十川と支流。",
      source: KOCHI_RIGHTS,
    },
    fees: [
      { label: "アユ・アマゴ 日券", price: "2,000円", note: "女性は1,000円。現場で払うと高くなる", source: KOCHI_RULES },
      { label: "アユ・アマゴ 年券", price: "8,000円", note: "女性は4,000円", source: KOCHI_RULES },
    ],
    seasons: [
      { fish: "アユ（竿釣）", period: "6/1〜10/15と、12/1〜翌1/31", source: KOCHI_RULES },
      { fish: "ウナギ", period: KOCHI_EEL, source: KOCHI_RIGHTS },
      { fish: "アマゴ", period: "3/1〜9/30", source: KOCHI_RIGHTS },
      { fish: "コイ", period: "1年中", source: KOCHI_RIGHTS },
    ],
    rules: [{ text: "甲幅5cm以下のモクズガニは採捕禁止", source: KOCHI_RULES }],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  // ── 愛媛県 ──
  {
    id: "omogogawa",
    name: "面河川漁業協同組合",
    shortName: "面河川漁協",
    prefecture: "愛媛県",
    officialUrl: EHIME_RIGHTS,
    jurisdiction: { text: "高知県との境から上流の、仁淀川（面河川）と支流。", source: EHIME_RIGHTS },
    fees: [],
    seasons: [],
    rules: [{ text: "漁業権がある魚は、アユ・コイ・ウナギ・アマゴ", source: EHIME_RIGHTS }, EHIME_AYU],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "hijikawa",
    name: "肱川漁業協同組合",
    shortName: "肱川漁協",
    prefecture: "愛媛県",
    officialUrl: EHIME_RIGHTS,
    jurisdiction: { text: "大洲市長浜の河口から鹿野川ダムまでの肱川と支流。", source: EHIME_RIGHTS },
    fees: [],
    seasons: [],
    rules: [
      { text: "漁業権がある魚は、アユ・コイ・ウナギ・アマゴ・モクズガニ", source: EHIME_RIGHTS },
      EHIME_AYU,
      { text: "大洲市春賀の峠橋から下流300mと、八多喜町の祇園大橋から下流400mは、10/1〜11/30がアユ禁止", source: EHIME_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const link = (coopId: string, text: string, source: string, note?: string): InlandFisherySpotLink => ({
  coopId,
  evidence: { text, source },
  ...(note && { note }),
});
const outside = (text: string, source: string): InlandFisherySpotLink => ({ outside: true, reason: { text, source } });

/** 河口の掲載は海の魚が中心なので、遊漁券がいる魚を分けて伝える */
const seaFishNote = (fish: string) =>
  `漁業権がある魚は、${fish}です。スズキやヒラメなど海の魚だけをねらうときの扱いは、漁協に確認してください。`;

const SHIMANTO_FISH = "アユ・ウナギ・コイ・アマゴ・モクズガニ";
const SHIMANTO_EVIDENCE = "四万十川は、初崎と下田を結ぶ線から上流が四万十川漁協連合会の区域（内共第516号）";
const SHIMANTO_MOUTH = link("shimantogawa", SHIMANTO_EVIDENCE, KOCHI_RIGHTS, seaFishNote(SHIMANTO_FISH));
const SHIMANTO = link(
  "shimantogawa",
  SHIMANTO_EVIDENCE,
  KOCHI_RIGHTS,
  "家地川発電用えん堤（四万十町）から上流は、四万十川上流淡水漁協の区域です。",
);
const NIYODO_EVIDENCE = "仁淀川は、河口から愛媛県との境までが仁淀川漁協の区域（内共第513号）";
const NIYODO = link("niyodogawa", NIYODO_EVIDENCE, KOCHI_RIGHTS);
const NIYODO_MOUTH = link(
  "niyodogawa",
  NIYODO_EVIDENCE,
  KOCHI_RIGHTS,
  seaFishNote("アユ・ウナギ・コイ・アマゴ・モクズガニ"),
);

const YOSHINOGAWA_TEXT =
  "吉野川の漁協の漁業権は、2025年12月11日になくなりました。徳島県は、2026年の漁期から、アユ・アマゴ・ウナギも遊漁券を買わずに釣りができると案内しています。県のきまりは今も守ります。アユは1/1〜5/31と10/20〜11/10、アマゴは10/1〜翌年2月の末日が禁止です。";
const yoshinogawa = (extra = "") => outside(`${YOSHINOGAWA_TEXT}${extra}`, YOSHINOGAWA_PAGE);
const DAIJU = "石井町の第十堰と上板町の第十樋門は、上流50mから下流150mまでが1年中、釣り禁止です。";
const ANABUKIGAWA = outside(
  "穴吹川など吉野川の支流には、今、漁協の漁業権がありません（吉野川の漁業権は2025年12月11日になくなりました）。県のきまりは今も守ります。アユは1/1〜5/31と10/20〜11/10、アマゴは10/1〜翌年2月の末日が禁止です。",
  TOKUSHIMA_RIGHTS_PAGE,
);
const DOKIGAWA = outside(
  "香川県の川で漁協の漁業権があるのは、財田川だけです。土器川は入っていません。",
  KAGAWA_RIGHTS,
);
const OMOGO = link("omogogawa", "久万高原町の面河川は、高知県との境から上流を管轄する面河川漁協の区域（内共第14号）", EHIME_RIGHTS);

export const SHIKOKU_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  // ── 高知県 ──
  "yasudagawa-river": link("yasudagawa", "安田川大橋から上流の安田川は、安田川漁協の区域（内共第506号）", KOCHI_RIGHTS),
  "monobegawa-kakou-w6": link(
    "monobegawa",
    "物部川は、河口から上流が物部川漁協の区域（内共第509号）",
    KOCHI_RIGHTS,
    seaFishNote("アユ・ウナギ・コイ・アマゴ・モクズガニ"),
  ),
  "sameura-dam": link(
    "reihoku",
    "早明浦ダムのある土佐町の吉野川は、嶺北漁協の区域（内共第510号）",
    KOCHI_LIST,
    "漁業権がある魚は、アユ・ウナギ・コイ・アマゴ・モクズガニです。ブラックバスやヘラブナだけをねらうときの扱いは、漁協に確認してください。",
  ),
  "niyodogawa-river": NIYODO,
  "niyodogawa-lower-unagi": NIYODO,
  "kochi-niyodogawa-upper-stream": NIYODO,
  "niyodogawa-kakou-w6": NIYODO_MOUTH,
  "niyodogawa-kakou-ino-a9": NIYODO_MOUTH,
  "shimanto-river-mouth": SHIMANTO_MOUTH,
  "shimanto-kakou-shimoda-a13": SHIMANTO_MOUTH,
  "shimantogawa-lower-unagi": SHIMANTO,
  "shimantogawa-mid-ekawasaki": SHIMANTO,
  // ── 徳島県 ──
  "yoshinogawa-ayu": yoshinogawa(),
  "yoshinogawa-tokushima": yoshinogawa("三好市の池田ダムは、上流100mから下流250mまでが1年中、釣り禁止です。"),
  "yoshinogawa-lower-unagi": yoshinogawa(`ウナギは10/1〜3/31が禁止または自粛の期間です。${DAIJU}`),
  "yoshinogawa-kakou-w6": yoshinogawa(),
  "yoshinogawa-kakou-itano-a11": yoshinogawa(),
  "matsushige-kyuyoshinogawa-w6": outside(
    "徳島県の川で漁協の遊漁券がいるのは、鮎喰川・勝浦川・立江川・那賀川・海部川です。旧吉野川は入っていません。",
    TOKUSHIMA_RIGHTS_PAGE,
  ),
  "anabukigawa-river": ANABUKIGAWA,
  "tokushima-anabukigawa-upper-stream": ANABUKIGAWA,
  // ── 香川県 ──
  "kotohira-dokigawa-kakou": DOKIGAWA,
  "dokigawa-kakou-w6": DOKIGAWA,
  // ── 愛媛県 ──
  "omogogawa-river": OMOGO,
  "ehime-omogogawa-upper-stream": OMOGO,
  "hijikawa-ozu": link(
    "hijikawa",
    "大洲市の肱川は、河口〜鹿野川ダムを管轄する肱川漁協の区域（内共第17号）",
    EHIME_RIGHTS,
    "鹿野川ダムから上流は、肱川上流漁協の区域です。",
  ),
  "uchiko-odagawa-w6": link(
    "hijikawa",
    "小田川は、鹿野川ダムより下流で肱川に入る支流で、肱川漁協の区域（内共第17号の「本流及び支流」）",
    EHIME_RIGHTS,
    "小田川の名前は一覧に出てこないので、遊漁券を買うときに、漁協に場所を伝えて確かめてください。",
  ),
};
