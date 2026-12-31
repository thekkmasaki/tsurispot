import type { ForeignLang } from "./foreign-prefecture-names";

/**
 * 外国語の釣りルールページ（/en・/zh-cn・/zh-tw の fishing-rules）の文章。
 *
 * - 法律・規則の説明は FOREIGN_RULES_SOURCES の公式ページで読めたことだけを書く。直すときは出典も見直す
 * - 文中の [[ ]] は日本語のまま見せる言葉（表示側で lang="ja" を付ける）
 * - 1言語だけ直して項目がずれないよう、テストで3言語の形をそろえている
 */

export const FOREIGN_RULES_CHECKED_AT = "2026-12-31";

export const FOREIGN_RULES_PATHS: Record<ForeignLang, string> = {
  en: "/en/fishing-rules",
  "zh-Hans": "/zh-cn/fishing-rules",
  "zh-Hant": "/zh-tw/fishing-rules",
};

export const FOREIGN_LANG_LABELS: Record<ForeignLang, string> = {
  en: "English",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文",
};

export const FOREIGN_RULES_SIGNS = [
  { id: "noFishing", ja: "釣り禁止", reading: "tsuri kinshi" },
  { id: "noEntry", ja: "立入禁止", reading: "tachiiri kinshi" },
  { id: "staffOnly", ja: "関係者以外立入禁止", reading: "kankeisha igai tachiiri kinshi" },
  { id: "noCasting", ja: "投げ釣り禁止", reading: "nagezuri kinshi" },
  { id: "noChum", ja: "まき餌禁止／コマセ禁止", reading: "makie kinshi / komase kinshi" },
  { id: "noNight", ja: "夜釣り禁止", reading: "yozuri kinshi" },
  { id: "noTaking", ja: "採捕禁止", reading: "saiho kinshi" },
  { id: "permit", ja: "遊漁券", reading: "yūgyoken" },
  { id: "noSwimming", ja: "遊泳禁止", reading: "yūei kinshi" },
  { id: "noParking", ja: "駐車禁止", reading: "chūsha kinshi" },
  { id: "danger", ja: "危険", reading: "kiken" },
] as const;

export type ForeignSignId = (typeof FOREIGN_RULES_SIGNS)[number]["id"];

export const FOREIGN_RULES_SOURCES = [
  { id: "jfaForeign", url: "https://www.jfa.maff.go.jp/j/kanri/gaikokujin_yugyo_en.html" },
  { id: "foreignLaw", url: "https://laws.e-gov.go.jp/law/342AC0000000060" },
  { id: "foreignLawGear", url: "https://laws.e-gov.go.jp/law/342M50010000050" },
  { id: "foreignLawExempt", url: "https://www.jfa.maff.go.jp/j/kanri/attach/pdf/gaikokujin_yugyo_en-2.pdf" },
  { id: "jfaRod", url: "https://www.jfa.maff.go.jp/j/yugyo/y_kisei/kisoku/todo_huken/sao.html" },
  { id: "hiroshimaGear", url: "https://www.pref.hiroshima.lg.jp/soshiki/88/1170383624374.html" },
  { id: "jfaFisheryAct", url: "https://www.jfa.maff.go.jp/j/yugyo/y_kisei/gyo_hou/index.html" },
  { id: "jfaPoaching", url: "https://www.jfa.maff.go.jp/j/enoki/mitsuryotaisaku.html" },
  { id: "kanagawaShore", url: "https://www.pref.kanagawa.jp/docs/kb2/docs/yugyo/isoasobi.html" },
  { id: "jfaInland", url: "https://www.jfa.maff.go.jp/j/yugyo/y_kisei/naisui_men/" },
  { id: "chibaQa", url: "https://www.pref.chiba.lg.jp/suisan/documents/yugyoqa.pdf" },
  { id: "ibarakiInland", url: "https://www.pref.ibaraki.jp/koho/kurashi-qanda/kyoiku-bunka/yoka-recreation/kawa_kosyou.html" },
  { id: "hiroshimaInland", url: "https://www.pref.hiroshima.lg.jp/soshiki/88/naisuimen.html" },
  { id: "fukuokaInland", url: "https://www.pref.fukuoka.lg.jp/contents/naisuime-rule.html" },
  { id: "ibarakiChum", url: "https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html" },
  { id: "hiroshimaChum", url: "https://www.pref.hiroshima.lg.jp/soshiki/88/1190794484740.html" },
  { id: "jfaTuna", url: "https://www.jfa.maff.go.jp/j/yugyo/y_kuromaguro/attach/kogatagyo.html" },
  { id: "envQa", url: "https://www.env.go.jp/nature/intro/1law/qa.html" },
  { id: "envAnglers", url: "https://www.env.go.jp/nature/intro/4document/files/04_gairai_tsuri_r.pdf" },
  { id: "shigaRelease", url: "https://www.pref.shiga.lg.jp/ippan/kankyoshizen/biwako/307502.html" },
  { id: "sagaRules", url: "https://www.pref.saga.lg.jp/kiji00350576/index.html" },
  { id: "niigataPorts", url: "https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html" },
  { id: "jfaPorts", url: "https://www.jfa.maff.go.jp/j/keikaku/attach/pdf/230718-22.pdf" },
  { id: "jcgAccidents", url: "https://www6.kaiho.mlit.go.jp/watersafety/fishing/04_accidentcase/" },
  { id: "mlitLifeJacket", url: "https://www.mlit.go.jp/maritime/maritime_fr6_000018.html" },
  { id: "jcgBasics", url: "https://www.kaiho.mlit.go.jp/mission/kainan/anzensuishin/marine-3tu.html" },
  { id: "fdma119", url: "https://www.fdma.go.jp/publication/portal/items/portal001_pamphiet_english.pdf" },
  { id: "shinjuku110", url: "https://www.foreign.city.shinjuku.lg.jp/en/kurashi/kinkuyuji/" },
  { id: "jntoHotline", url: "https://www.japan.travel/en/plan/hotline/" },
] as const;

export type ForeignSourceId = (typeof FOREIGN_RULES_SOURCES)[number]["id"];

export interface ForeignRulesContent {
  ogLocale: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  languageNav: string;
  answers: { heading: string; items: { label: string; text: string }[] };
  foreignLaw: { heading: string; items: string[]; flyer: { url: string; label: string } };
  rulesHeading: string;
  rules: { heading: string; items: string[] }[];
  signs: {
    heading: string;
    intro: string;
    columns: { sign: string; meaning: string };
    meanings: Record<ForeignSignId, string>;
    askLabel: string;
  };
  prefectures: {
    heading: string;
    /** {full} {partial} {unconfirmed} を件数に置き換える */
    summary: string;
    warning: string;
    columns: { prefecture: string; full: string; partial: string };
    japaneseOnly: string;
  };
  emergency: { heading: string; items: { number: string; label: string; text: string }[]; tip: string; hotline: string };
  disclaimer: { heading: string; items: string[] };
  sourcesHeading: string;
  /** {date} を確認日に置き換える */
  sourcesNote: string;
  sources: Record<ForeignSourceId, string>;
  mapLink: string;
}

const en: ForeignRulesContent = {
  ogLocale: "en_US",
  title: "Fishing Rules in Japan: Licences, No-Fishing Areas and Signs",
  description:
    "Do you need a licence to fish in Japan? Rod fishing in the sea generally needs none, most rivers and lakes need a local permit, and many ports are closed. Signs, bans by prefecture and emergency numbers.",
  h1: "Fishing rules and no-fishing areas in Japan",
  intro:
    "For visitors and residents who want to fish in Japan. Rules differ by prefecture, river and port, so check locally before you go.",
  languageNav: "Language",
  answers: {
    heading: "The short answers",
    items: [
      { label: "Sea", text: "You generally don't need a licence to fish with a rod or handline. Some fishing piers charge an entry fee." },
      { label: "Rivers and lakes", text: "Most need a local permit called a yūgyoken ([[遊漁券]]), often even if you release your catch." },
      { label: "Ports and breakwaters", text: "Many are off limits. If a sign says [[釣り禁止]] (no fishing) or [[立入禁止]] (no entry), don't fish there." },
      { label: "Shellfish, lobster, octopus, seaweed", text: "Leave them alone. Local fishing co-ops usually hold the rights, and taking them can lead to a fine." },
      { label: "Foreign nationals", text: "A separate national law limits the gear you can use. Rod and line from the shore is allowed." },
    ],
  },
  foreignLaw: {
    heading: "If you're not a Japanese national",
    items: [
      "By law, foreign nationals may only use simple gear. From the shore, that means a rod, a handline, small hand-held nets, a hand spear, a clam rake or a cast net. Longlines, gill nets and traps are not allowed.",
      "Prefectures can be stricter than the national law, so a rod or handline is the safest choice.",
      "By boat, use one under 3 tons, or a larger Japanese boat run by a Japanese operator, such as a registered charter boat. Don't throw a cast net from a boat. Trolling is allowed only in set areas and periods.",
      "The penalty is up to 3 years in prison, a fine of up to 30 million yen, or both.",
      "Permanent residents and a few other groups are exempt. Short-term visitors are not, and neither are most people on work or student visas.",
    ],
    flyer: {
      url: "https://www.jfa.maff.go.jp/j/kanri/attach/pdf/gaikokujin_yugyo-18.pdf",
      label: "Fisheries Agency flyer in English (PDF)",
    },
  },
  rulesHeading: "Rules visitors often get wrong",
  rules: [
    {
      heading: "Closed breakwaters and ports",
      items: [
        "Many breakwaters are closed because waves can sweep people into the sea. It is hard to climb back up, even on a calm day.",
        "Don't go past a fence or a no-entry sign. Seeing other people fishing there doesn't make it allowed.",
        "Fishing ports are workplaces. Keep away from boats and working areas, and reel in when a boat approaches.",
      ],
    },
    {
      heading: "Shellfish, lobster, octopus and seaweed",
      items: [
        "Along much of the coast, only co-op members may take abalone, turban shells, spiny lobster, octopus, wakame and similar species. The list differs by area.",
        "Taking them can break fishing rights, with a fine of up to 1 million yen. A few for your own dinner still counts.",
        "Abalone, sea cucumbers and glass eels (baby eels) carry up to 3 years in prison or a fine of up to 30 million yen.",
      ],
    },
    {
      heading: "River permits and closed seasons",
      items: [
        "Buy the permit ([[遊漁券]]) before you start. Local fishing co-ops and many tackle shops sell it. A few lakes, such as Kasumigaura in Ibaraki, don't need one.",
        "Closed seasons differ by prefecture, river and fish. In Hiroshima, for example, river trout (yamame, amago, iwana) are closed from September to the end of February, and ayu from January 1 to May 19.",
        "Catching salmon in rivers is banned except in special cases.",
      ],
    },
    {
      heading: "Chum (groundbait)",
      items: [
        "Throwing bait into the water to attract fish is restricted in some prefectures, and the rules differ.",
        "Ibaraki bans it from boats, and from the shore except at two named sites. Hiroshima allows it from the shore but not from boats.",
        "Hiroshima counts anything that attracts fish, other than the bait on your hook, as chum. A sabiki rig with a bait cage would count.",
      ],
    },
    {
      heading: "Size limits and bluefin tuna",
      items: [
        "Prefectures set minimum sizes and closed seasons for many species. Check the prefecture's website.",
        "Pacific bluefin tuna under 30 kg must be released at once. This applies all year, from boats and from the shore.",
      ],
    },
    {
      heading: "Black bass, bluegill and other invasive fish",
      items: [
        "You may fish for them, but never carry them away alive. Individuals face up to 3 years in prison or a fine of up to 3 million yen.",
        "National law lets you release them where you caught them, but some prefectures don't. Shiga (including Lake Biwa) and Saga ban releasing black bass.",
        "If you take one home, kill it on the spot first. Don't leave fish on the bank.",
      ],
    },
    {
      heading: "Rubbish and parking",
      items: [
        "Take all your rubbish home, including line, hooks and leftover bait.",
        "Park only in marked parking areas. Rubbish and illegal parking are common sources of trouble at fishing ports.",
      ],
    },
    {
      heading: "Life jackets",
      items: [
        "On small boats, everyone must wear a life jacket, with a few exceptions such as inside a cabin.",
        "Wear one on breakwaters and rocks too. The Japan Coast Guard asks anglers to keep it on at all times.",
      ],
    },
  ],
  signs: {
    heading: "Japanese signs to look for",
    intro: "Most signs are only in Japanese. [[禁止]] (kinshi) means prohibited.",
    columns: { sign: "Sign", meaning: "Meaning" },
    meanings: {
      noFishing: "No fishing",
      noEntry: "No entry. You can't fish here either",
      staffOnly: "Authorised people only. No entry for the public",
      noCasting: "No long casting with weights",
      noChum: "No chum (groundbait)",
      noNight: "No fishing at night",
      noTaking: "Don't catch or collect sea or river life here",
      permit: "Fishing permit for a river or lake",
      noSwimming: "No swimming. Take it as a sign of danger",
      noParking: "No parking",
      danger: "Danger",
    },
    askLabel: "Not sure? Ask someone nearby: “May I fish here?”",
  },
  prefectures: {
    heading: "Registered fishing bans by prefecture",
    summary:
      "TsuriSpot lists {full} spots closed to fishing and {partial} spots with a ban on part of the area or under certain conditions. Of these, {unconfirmed} come from reports we couldn't confirm with an official source.",
    warning:
      "These are only the spots we have on record. A 0 doesn't mean the prefecture has no bans, and a spot with no record is not always open.",
    columns: { prefecture: "Prefecture", full: "Closed", partial: "Partly closed" },
    japaneseOnly: "Each prefecture links to our page of local rules and closed spots, in Japanese. Your browser's translation can help.",
  },
  emergency: {
    heading: "Emergency numbers",
    items: [
      { number: "118", label: "Accident at sea", text: "Japan Coast Guard" },
      { number: "119", label: "Ambulance or fire", text: "Fire department" },
      { number: "110", label: "Crime or traffic accident", text: "Police" },
    ],
    tip: "Say what happened and where you are. If you don't know the address, name a port, bridge or building nearby. If you can, ask a Japanese speaker to help you call.",
    hotline:
      "For travel help that isn't life-threatening, the Japan Visitor Hotline (050-3816-2787) answers 24 hours a day in English, Chinese and Korean.",
  },
  disclaimer: {
    heading: "Before you fish",
    items: [
      "No ban listed on TsuriSpot doesn't mean fishing is allowed.",
      "The sign at the site and the people who manage it always come first.",
      "Rules change. This page is a guide, not legal advice. For the latest, check the prefecture, port office or fishing co-op.",
    ],
  },
  sourcesHeading: "Official sources",
  sourcesNote: "We read these pages by {date}. Most are in Japanese.",
  sources: {
    jfaForeign: "Fisheries Agency: Recreational fishing by foreign nationals (English)",
    foreignLaw: "e-Gov: Act on the Regulation of Fishing Operations by Foreign Nationals",
    foreignLawGear: "e-Gov: Enforcement Regulations of the same Act (permitted gear)",
    foreignLawExempt: "Fisheries Agency: Persons exempt under the Act (English)",
    jfaRod: "Fisheries Agency: Rod and handline fishing",
    hiroshimaGear: "Hiroshima Prefecture: Gear the public may use at sea",
    jfaFisheryAct: "Fisheries Agency: Fishery Act and fishing rights",
    jfaPoaching: "Fisheries Agency: Measures against poaching",
    kanagawaShore: "Kanagawa Prefecture: Rules for the seashore",
    jfaInland: "Fisheries Agency: Fishing in rivers and lakes",
    chibaQa: "Chiba Prefecture: Q&A on recreational fishing (PDF)",
    ibarakiInland: "Ibaraki Prefecture: Fishing in rivers and lakes",
    hiroshimaInland: "Hiroshima Prefecture: River size limits and closed seasons",
    fukuokaInland: "Fukuoka Prefecture: River fishing rules and permits",
    ibarakiChum: "Ibaraki Prefecture: Chum rules",
    hiroshimaChum: "Hiroshima Prefecture: Q&A on chum",
    jfaTuna: "Fisheries Agency: Small Pacific bluefin tuna",
    envQa: "Ministry of the Environment: Q&A on the Invasive Alien Species Act",
    envAnglers: "Ministry of the Environment: Invasive fish, for anglers (PDF)",
    shigaRelease: "Shiga Prefecture: Don't release invasive fish",
    sagaRules: "Saga Prefecture: Recreational fishing rules",
    niigataPorts: "Niigata Prefecture: For visitors to fishing ports",
    jfaPorts: "Fisheries Agency: Guidelines on fishing at fishing ports (PDF)",
    jcgAccidents: "Japan Coast Guard: Fishing accident cases",
    mlitLifeJacket: "Ministry of Land, Infrastructure, Transport and Tourism: Life jacket rules",
    jcgBasics: "Japan Coast Guard: Three basics for staying alive, and 118",
    fdma119: "Fire and Disaster Management Agency: Calling 119 (English, PDF)",
    shinjuku110: "Shinjuku City: Calling 110 and 119 (English)",
    jntoHotline: "JNTO: Japan Visitor Hotline (English)",
  },
  mapLink: "Open the fishing spot map (in Japanese)",
};

const zhHans: ForeignRulesContent = {
  ogLocale: "zh_CN",
  title: "在日本钓鱼要执照吗？禁钓地点、规定和告示牌",
  description:
    "在日本海边用鱼竿钓鱼一般不需要执照，河流和湖泊大多要买“遊漁券”，很多渔港和防波堤禁止钓鱼或进入。本页说明外国人要注意的规定、日语告示牌、各都道府县的禁钓登记数和紧急电话。",
  h1: "日本钓鱼规定与禁钓地点",
  intro: "写给想在日本钓鱼的游客，以及住在日本的外国人。各都道府县、河流和港口的规定都不一样，出发前请先查清当地规定。",
  languageNav: "语言",
  answers: {
    heading: "先说结论",
    items: [
      { label: "海钓", text: "用鱼竿或手线钓鱼，一般不需要执照。部分收费钓场要买门票。" },
      { label: "河流和湖泊", text: "大多要先买当地的钓鱼票（日语叫[[遊漁券]]）。钓了就放，很多时候也要买。" },
      { label: "渔港和防波堤", text: "很多地方不开放。看到[[釣り禁止]]（禁止钓鱼）或[[立入禁止]]（禁止入内），就不要在那里钓鱼。" },
      { label: "贝类、龙虾、章鱼、海藻", text: "不要采，也不要抓。捕捞权大多属于当地渔协，擅自捕捞可能被罚款。" },
      { label: "外国人", text: "另有一部法律限制外国人能用的渔具。在岸边用鱼竿钓鱼是允许的。" },
    ],
  },
  foreignLaw: {
    heading: "没有日本国籍的人要注意",
    items: [
      "按照日本法律，外国人只能用简单的渔具。在岸上可以用鱼竿、手线、手持小抄网、手持鱼叉、挖贝用的耙子和撒网。延绳钓、刺网和笼具都不允许。",
      "都道府县的规定可能比国家法律更严，所以只用鱼竿或手线最稳妥。",
      "乘船时，请用不到3吨的小船，或由日本经营者管理的较大的日本船，例如已登记的出海钓鱼船。不能在船上撒网。拖钓只能在指定的水域和时间进行。",
      "违反者最高可判3年监禁或罚款3000万日元，也可能两者并罚。",
      "永住者等少数人不受这部法律限制。短期游客，以及大多数持工作签证或留学签证的人，都要遵守。",
    ],
    flyer: {
      url: "https://www.jfa.maff.go.jp/j/kanri/attach/pdf/gaikokujin_yugyo-10.pdf",
      label: "日本水产厅的简体中文传单（PDF）",
    },
  },
  rulesHeading: "游客容易弄错的规定",
  rules: [
    {
      heading: "不开放的防波堤和港口",
      items: [
        "很多防波堤禁止进入，因为海浪可能把人卷下海。就算风平浪静，掉下去也很难自己爬上来。",
        "不要翻越围栏，也不要越过禁止入内的牌子。有别人在那里钓鱼，不代表可以钓。",
        "渔港是渔民工作的地方。请远离渔船和作业区，有船靠近时先收线。",
      ],
    },
    {
      heading: "贝类、龙虾、章鱼和海藻",
      items: [
        "在日本大部分沿海地区，鲍鱼、蝾螺、伊势龙虾、章鱼、裙带菜等只有渔协成员可以捕捞。具体种类各地不同。",
        "擅自捕捞可能侵犯渔业权，最高罚款100万日元。只拿几个自己吃，也一样违规。",
        "非法捕捞鲍鱼、海参和鳗鱼苗，最高可判3年监禁或罚款3000万日元。",
      ],
    },
    {
      heading: "河流的钓鱼票和禁渔期",
      items: [
        "下竿前先买钓鱼票（[[遊漁券]]）。当地渔协和不少渔具店有售。茨城县的霞浦等少数湖泊不需要买。",
        "禁渔期因都道府县、河流和鱼种而不同。以广岛县为例，山女鱼、甘子鱼、岩鱼等溪流鳟鱼从9月到次年2月底禁钓，香鱼从1月1日到5月19日禁钓。",
        "除特殊情况外，禁止在河里捕钓鲑鱼（三文鱼）。",
      ],
    },
    {
      heading: "撒饵打窝",
      items: [
        "有些都道府县限制往水里撒饵诱鱼，规定各不相同。",
        "茨城县禁止在船上撒饵，在岸上也只有两处指定地点可以。广岛县允许在岸上撒饵，但禁止在船上撒饵。",
        "在广岛县，除了鱼钩上的饵，凡是用来诱鱼的东西都算撒饵。照这个说法，带饵笼的串钩（[[サビキ]]）也算。",
      ],
    },
    {
      heading: "尺寸限制和蓝鳍金枪鱼",
      items: [
        "很多鱼种都有最小尺寸和禁渔期，由各都道府县规定。请查看当地政府网站。",
        "钓到不足30公斤的太平洋蓝鳍金枪鱼，必须马上放生。全年如此，船钓和岸钓都一样。",
      ],
    },
    {
      heading: "黑鲈、蓝鳃太阳鱼等外来鱼",
      items: [
        "可以钓，但绝不能把活鱼带离原来的水域。个人违反最高可判3年监禁或罚款300万日元。",
        "国家法律允许在钓到的地方当场放回，但有些县禁止。滋贺县（包括琵琶湖）和佐贺县禁止放回黑鲈。",
        "想带走的话，要先在原地把鱼处死。不要把鱼丢在岸边。",
      ],
    },
    {
      heading: "垃圾和停车",
      items: [
        "垃圾要全部带走，包括鱼线、鱼钩和剩下的鱼饵。",
        "只能停在划定的停车场。乱丢垃圾和违规停车，是渔港常见的纠纷原因。",
      ],
    },
    {
      heading: "救生衣",
      items: [
        "乘坐小型船时，原则上所有人都必须穿救生衣。在船舱内等少数情况除外。",
        "在防波堤和礁石上也请穿好。日本海上保安厅呼吁钓鱼时全程穿着救生衣。",
      ],
    },
  ],
  signs: {
    heading: "看懂日语告示牌",
    intro: "告示牌大多只有日语。[[禁止]]和中文意思一样，但有些词不容易猜，请对照下表。",
    columns: { sign: "日语", meaning: "意思" },
    meanings: {
      noFishing: "禁止钓鱼",
      noEntry: "禁止入内，当然也不能钓鱼",
      staffOnly: "闲人免进，只有相关人员可以进入",
      noCasting: "禁止用铅坠远投",
      noChum: "禁止撒饵打窝",
      noNight: "禁止夜钓",
      noTaking: "禁止捕捞和采集水生动植物",
      permit: "河流、湖泊的钓鱼票",
      noSwimming: "禁止游泳，说明这里有危险",
      noParking: "禁止停车",
      danger: "危险",
    },
    askLabel: "不确定时，可以问附近的人：“可以在这里钓鱼吗？”",
  },
  prefectures: {
    heading: "各都道府县的禁钓登记数",
    summary:
      "TsuriSpot目前登记了{full}处全面禁钓的地点，以及{partial}处部分区域禁钓或有条件禁钓的地点。其中{unconfirmed}处的消息还没有得到官方确认。",
    warning: "这里只统计本站已登记的地点。数字是0，不代表当地没有禁钓地点。没有登记的地方，也不一定可以钓鱼。",
    columns: { prefecture: "都道府县", full: "全面禁钓", partial: "部分禁钓" },
    japaneseOnly: "点击名称，可以查看当地的规定和禁钓地点。页面是日语的，可以用浏览器的翻译功能。",
  },
  emergency: {
    heading: "紧急电话",
    items: [
      { number: "118", label: "海上事故", text: "海上保安厅" },
      { number: "119", label: "叫救护车、火灾", text: "消防" },
      { number: "110", label: "犯罪、交通事故", text: "警察" },
    ],
    tip: "先说清楚发生了什么、您在哪里。不知道地址时，可以说附近的港口、桥或建筑物的名字。身边有会日语的人，请他们帮忙打电话。",
    hotline: "没有生命危险、但旅途中需要帮助时，可以拨打日本旅游热线050-3816-2787。全天24小时，可以说中文、英语和韩语。",
  },
  disclaimer: {
    heading: "下竿之前",
    items: [
      "TsuriSpot上没有登记禁钓，不等于那里可以钓鱼。",
      "一切以现场的告示牌和管理人员的说明为准。",
      "规定会变。本页只供参考，不是法律意见。最新规定请向当地政府、港口管理处或渔协确认。",
    ],
  },
  sourcesHeading: "官方资料",
  sourcesNote: "以下页面我们在{date}之前看过。大多是日语。",
  sources: {
    jfaForeign: "水产厅：外国人休闲钓鱼的规定（英语）",
    foreignLaw: "e-Gov：外国人渔业限制法",
    foreignLawGear: "e-Gov：外国人渔业限制法施行规则（可用的渔具）",
    foreignLawExempt: "水产厅：不受该法限制的人（英语）",
    jfaRod: "水产厅：手钓和竿钓",
    hiroshimaGear: "广岛县：一般人在海上可用的渔具",
    jfaFisheryAct: "水产厅：渔业法和渔业权",
    jfaPoaching: "水产厅：打击非法捕捞",
    kanagawaShore: "神奈川县：海边游玩的规定",
    jfaInland: "水产厅：河流和湖泊的钓鱼制度",
    chibaQa: "千叶县：休闲钓鱼问答（PDF）",
    ibarakiInland: "茨城县：在河流和湖泊钓鱼",
    hiroshimaInland: "广岛县：河流的尺寸限制和禁渔期",
    fukuokaInland: "福冈县：河流钓鱼规定和钓鱼票",
    ibarakiChum: "茨城县：撒饵的规定",
    hiroshimaChum: "广岛县：撒饵问答",
    jfaTuna: "水产厅：小型蓝鳍金枪鱼",
    envQa: "环境省：外来生物法问答",
    envAnglers: "环境省：给钓鱼人的外来鱼说明（PDF）",
    shigaRelease: "滋贺县：不要放回外来鱼",
    sagaRules: "佐贺县：休闲钓鱼的规定",
    niigataPorts: "新潟县：给到访渔港的人",
    jfaPorts: "水产厅：渔港钓鱼利用指南（PDF）",
    jcgAccidents: "海上保安厅：钓鱼事故案例",
    mlitLifeJacket: "国土交通省：救生衣的规定",
    jcgBasics: "海上保安厅：自救三要点和118",
    fdma119: "消防厅：怎样拨打119（英语，PDF）",
    shinjuku110: "新宿区：怎样拨打110和119（英语）",
    jntoHotline: "日本政府观光局：日本旅游热线（英语）",
  },
  mapLink: "打开钓点地图（日语）",
};

const zhHant: ForeignRulesContent = {
  ogLocale: "zh_TW",
  title: "在日本釣魚要執照嗎？禁釣地點、規定與告示牌",
  description:
    "在日本海邊用釣竿釣魚，一般不需要執照；河川與湖泊大多要買「遊漁券」；許多漁港和防波堤禁止釣魚或進入。本頁說明外國人要注意的規定、日文告示牌、各都道府縣的禁釣登錄數與緊急電話。",
  h1: "日本釣魚規定與禁釣地點",
  intro: "寫給想在日本釣魚的旅客，以及住在日本的外國人。各都道府縣、河川與港口的規定都不同，出發前請先確認當地規定。",
  languageNav: "語言",
  answers: {
    heading: "先看重點",
    items: [
      { label: "海釣", text: "用釣竿或手線釣魚，一般不需要執照。部分收費釣場要買門票。" },
      { label: "河川與湖泊", text: "大多要先買當地的釣魚證（日文是[[遊漁券]]）。就算釣了就放，很多時候也要買。" },
      { label: "漁港與防波堤", text: "很多地方不開放。看到[[釣り禁止]]（禁止釣魚）或[[立入禁止]]（禁止進入），就不要在那裡釣魚。" },
      { label: "貝類、龍蝦、章魚、海藻", text: "請不要採，也不要抓。捕撈權大多屬於當地漁協，擅自捕撈可能被罰款。" },
      { label: "外國人", text: "另有一部法律限制外國人能用的漁具。在岸邊用釣竿釣魚是允許的。" },
    ],
  },
  foreignLaw: {
    heading: "沒有日本國籍的人要注意",
    items: [
      "依照日本法律，外國人只能用簡單的漁具。在岸上可以用釣竿、手線、手持小撈網、手持魚叉、挖貝用的耙子和手拋網。延繩釣、刺網和籠具都不允許。",
      "都道府縣的規定可能比國家法律更嚴，所以只用釣竿或手線最保險。",
      "搭船時，請用未滿3噸的小船，或由日本業者管理的較大的日本船，例如已登記的海釣船。不能從船上拋網。拖釣只能在指定的水域和期間進行。",
      "違反者最重可處3年徒刑或3000萬日圓罰金，也可能兩者併罰。",
      "永住者等少數人不受這部法律限制。短期旅客，以及大多數持工作簽證或留學簽證的人，都要遵守。",
    ],
    flyer: {
      url: "https://www.jfa.maff.go.jp/j/kanri/attach/pdf/gaikokujin_yugyo-11.pdf",
      label: "日本水產廳的繁體中文傳單（PDF）",
    },
  },
  rulesHeading: "旅客容易弄錯的規定",
  rules: [
    {
      heading: "不開放的防波堤與港口",
      items: [
        "許多防波堤禁止進入，因為海浪可能把人捲下海。就算風平浪靜，掉下去也很難自己爬上來。",
        "不要翻越圍欄，也不要越過禁止進入的牌子。有別人在那裡釣魚，不代表可以釣。",
        "漁港是漁民工作的地方。請遠離漁船和作業區，有船靠近時先收線。",
      ],
    },
    {
      heading: "貝類、龍蝦、章魚與海藻",
      items: [
        "在日本大部分沿海地區，鮑魚、蠑螺、伊勢龍蝦、章魚、海帶芽等只有漁協成員可以捕撈。實際種類各地不同。",
        "擅自捕撈可能侵犯漁業權，最高罰100萬日圓。只拿幾個自己吃，也一樣違規。",
        "非法捕撈鮑魚、海參和鰻魚苗，最重可處3年徒刑或3000萬日圓罰金。",
      ],
    },
    {
      heading: "河川的釣魚證與禁漁期",
      items: [
        "下竿前先買釣魚證（[[遊漁券]]）。當地漁協和不少釣具店有賣。茨城縣的霞浦等少數湖泊不需要買。",
        "禁漁期依都道府縣、河川和魚種而不同。以廣島縣為例，山女魚、甘子魚、岩魚等溪流鱒魚從9月到隔年2月底禁釣，香魚從1月1日到5月19日禁釣。",
        "除特殊情況外，禁止在河川捕釣鮭魚。",
      ],
    },
    {
      heading: "撒誘餌",
      items: [
        "有些都道府縣限制往水裡撒誘餌，規定各不相同。",
        "茨城縣禁止在船上撒誘餌，在岸上也只有兩處指定地點可以。廣島縣允許在岸上撒誘餌，但禁止在船上撒。",
        "在廣島縣，除了魚鉤上的餌，凡是用來誘魚的東西都算撒誘餌。照這個說法，帶餌籠的串鉤（[[サビキ]]）也算。",
      ],
    },
    {
      heading: "尺寸限制與黑鮪魚",
      items: [
        "許多魚種都有最小尺寸和禁漁期，由各都道府縣規定。請查看當地政府網站。",
        "釣到未滿30公斤的太平洋黑鮪魚，必須立刻放生。全年如此，船釣和岸釣都一樣。",
      ],
    },
    {
      heading: "黑鱸、藍鰓太陽魚等外來魚",
      items: [
        "可以釣，但絕對不能把活魚帶離原來的水域。個人違反最重可處3年徒刑或300萬日圓罰金。",
        "國家法律允許在釣到的地方當場放回，但有些縣禁止。滋賀縣（包括琵琶湖）和佐賀縣禁止放回黑鱸。",
        "想帶走的話，要先在原地把魚處理致死。不要把魚丟在岸邊。",
      ],
    },
    {
      heading: "垃圾與停車",
      items: [
        "垃圾要全部帶走，包括釣線、魚鉤和剩下的魚餌。",
        "只能停在劃定的停車場。亂丟垃圾和違規停車，是漁港常見的糾紛原因。",
      ],
    },
    {
      heading: "救生衣",
      items: [
        "搭乘小型船時，原則上所有人都必須穿救生衣。在船艙內等少數情況除外。",
        "在防波堤和礁岩上也請穿好。日本海上保安廳呼籲釣魚時全程穿著救生衣。",
      ],
    },
  ],
  signs: {
    heading: "看懂日文告示牌",
    intro: "告示牌大多只有日文。[[禁止]]和中文意思一樣，但有些詞不容易猜，請對照下表。",
    columns: { sign: "日文", meaning: "意思" },
    meanings: {
      noFishing: "禁止釣魚",
      noEntry: "禁止進入，當然也不能釣魚",
      staffOnly: "非相關人員禁止進入",
      noCasting: "禁止用鉛錘遠投",
      noChum: "禁止撒誘餌",
      noNight: "禁止夜釣",
      noTaking: "禁止捕撈和採集水生動植物",
      permit: "河川、湖泊的釣魚證",
      noSwimming: "禁止游泳，表示這裡有危險",
      noParking: "禁止停車",
      danger: "危險",
    },
    askLabel: "不確定時，可以問附近的人：「可以在這裡釣魚嗎？」",
  },
  prefectures: {
    heading: "各都道府縣的禁釣登錄數",
    summary:
      "TsuriSpot目前登錄了{full}處全面禁釣的地點，以及{partial}處部分區域禁釣或有條件禁釣的地點。其中{unconfirmed}處的消息還沒有得到官方確認。",
    warning: "這裡只統計本站已登錄的地點。數字是0，不代表當地沒有禁釣地點。沒有登錄的地方，也不一定可以釣魚。",
    columns: { prefecture: "都道府縣", full: "全面禁釣", partial: "部分禁釣" },
    japaneseOnly: "點選名稱，可以查看當地的規定和禁釣地點。頁面是日文，可以用瀏覽器的翻譯功能。",
  },
  emergency: {
    heading: "緊急電話",
    items: [
      { number: "118", label: "海上事故", text: "海上保安廳" },
      { number: "119", label: "叫救護車、火災", text: "消防" },
      { number: "110", label: "犯罪、交通事故", text: "警察" },
    ],
    tip: "先說清楚發生了什麼事、您在哪裡。不知道地址時，可以說附近的港口、橋或建築物的名稱。身邊有會日文的人，請他們幫忙打電話。",
    hotline: "沒有生命危險、但旅途中需要協助時，可以撥打日本旅遊熱線050-3816-2787。全天24小時，可以說中文、英文和韓文。",
  },
  disclaimer: {
    heading: "下竿之前",
    items: [
      "TsuriSpot上沒有登錄禁釣，不等於那裡可以釣魚。",
      "一切以現場的告示牌和管理人員的說明為準。",
      "規定會變。本頁僅供參考，不是法律意見。最新規定請向當地政府、港口管理處或漁協確認。",
    ],
  },
  sourcesHeading: "官方資料",
  sourcesNote: "以下頁面我們在{date}之前看過。大多是日文。",
  sources: {
    jfaForeign: "水產廳：外國人休閒釣魚的規定（英文）",
    foreignLaw: "e-Gov：外國人漁業限制法",
    foreignLawGear: "e-Gov：外國人漁業限制法施行規則（可用的漁具）",
    foreignLawExempt: "水產廳：不受該法限制的人（英文）",
    jfaRod: "水產廳：手釣與竿釣",
    hiroshimaGear: "廣島縣：一般人在海上可用的漁具",
    jfaFisheryAct: "水產廳：漁業法與漁業權",
    jfaPoaching: "水產廳：打擊非法捕撈",
    kanagawaShore: "神奈川縣：海邊遊玩的規定",
    jfaInland: "水產廳：河川與湖泊的釣魚制度",
    chibaQa: "千葉縣：休閒釣魚問答（PDF）",
    ibarakiInland: "茨城縣：在河川與湖泊釣魚",
    hiroshimaInland: "廣島縣：河川的尺寸限制與禁漁期",
    fukuokaInland: "福岡縣：河川釣魚規定與釣魚證",
    ibarakiChum: "茨城縣：撒誘餌的規定",
    hiroshimaChum: "廣島縣：撒誘餌問答",
    jfaTuna: "水產廳：小型黑鮪魚",
    envQa: "環境省：外來生物法問答",
    envAnglers: "環境省：給釣客的外來魚說明（PDF）",
    shigaRelease: "滋賀縣：不要放回外來魚",
    sagaRules: "佐賀縣：休閒釣魚的規定",
    niigataPorts: "新潟縣：給造訪漁港的人",
    jfaPorts: "水產廳：漁港釣魚利用指引（PDF）",
    jcgAccidents: "海上保安廳：釣魚事故案例",
    mlitLifeJacket: "國土交通省：救生衣的規定",
    jcgBasics: "海上保安廳：自救三要點與118",
    fdma119: "消防廳：如何撥打119（英文，PDF）",
    shinjuku110: "新宿區：如何撥打110與119（英文）",
    jntoHotline: "日本政府觀光局：日本旅遊熱線（英文）",
  },
  mapLink: "打開釣點地圖（日文）",
};

export const FOREIGN_RULES_CONTENT: Record<ForeignLang, ForeignRulesContent> = {
  en,
  "zh-Hans": zhHans,
  "zh-Hant": zhHant,
};
