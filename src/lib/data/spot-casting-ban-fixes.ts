import type { SpotRules } from "@/types";

/**
 * 投げ釣り禁止の釣り場で「釣れる魚」に投げる釣り方が残っていた件の修正表（2026-12 監査）。
 * 重複統合後の slug → 釣り方の置き換え・削除。spots.ts の applyCastingBanFixes で適用する。
 *
 * rules.castingAllowed=false なのに、ちょい投げ・投げ釣り・ショアジギングなどが catchableFish に
 * 載ったままの釣り場が26か所あった（碧南海釣り広場 PR #782 と同じ問題）。
 * 同じ釣り場が複数ファイルに重複定義され、統合時に敗者側の魚種も引き継ぐため、
 * 元データを個別に直す代わりに、統合後の slug に対して一括で当てる。
 *
 * - 管理者・自治体の公式ページで「投げ釣り禁止」を確認できた釣り場だけを載せる
 *   （26か所のうち公式で裏が取れたのは7か所。残りは一部区域だけの禁止・禁止の記載なし・未確認のため対象外）
 * - methods: 魚種 slug → 新しい釣り方。null はその魚種のエントリを削除する（同じ魚種が複数あればすべて）
 * - rules: 既存の rules に部分的に重ねる（公式ページで確認できた項目だけ）
 */
export interface CastingBanFix {
  methods: Record<string, string | null>;
  rules?: Partial<SpotRules>;
  /** 確認に使った公式ページ */
  sourceUrls: string[];
  /** 確認日 "YYYY-MM-DD" */
  confirmedAt: string;
}

const CONFIRMED = "2026-12-21";

// 東京港埠頭（海上公園なび）の各公園共通の文言
const TPTC_CASTING_RULE = "投げ釣り（振りかぶって投げる、横から投げる釣り）は禁止（東京港埠頭）";
const TPTC_LURE_RULE = "ルアー釣り（振りかぶって投げる、横から投げる釣り）は禁止（東京港埠頭）";

export const spotCastingBanFixes: Record<string, CastingBanFix> = {
  // 大井ふ頭中央海浜公園: 公園の案内で投げ釣りとまき餌が禁止（spot-fishing-limits.ts）
  "ooi-futo-chuo6": {
    methods: { haze: "ミャク釣り（足元）", karei: null },
    sourceUrls: ["https://seaside-park.jp/park_nagisa/"],
    confirmedAt: "2026-12-25",
  },

  // 若洲海浜公園: 防波堤・人工磯・護岸のすべてで投げ釣り・ルアー釣りは禁止。
  // 旧データの「投げ釣りは人工磯エリアのみ可能」は公式と食い違う。
  "wakasu-seaside-park": {
    methods: {
      haze: "ミャク釣り（足元）",
      // まき餌も禁止なので、サビキ釣りの代わりに足元のエサ釣りにする
      aji: "足元のエサ釣り",
      iwashi: "足元のエサ釣り",
      saba: "足元のエサ釣り",
      konoshiro: "足元のエサ釣り",
      fugu: null,
      karei: null,
      suzuki: null,
      mebaru: null,
      madako: null,
      kisu: null,
    },
    rules: {
      lureAllowed: false,
      chumAllowed: false,
      otherRules: [
        `${TPTC_CASTING_RULE}。防波堤・人工磯・護岸のすべてが対象`,
        TPTC_LURE_RULE,
        "混雑時の竿出しは1人2本まで",
        "ゴミは必ず持ち帰ること",
      ],
    },
    sourceUrls: ["https://www.tptc.co.jp/park/03_10/fishing"],
    confirmedAt: CONFIRMED,
  },

  // 暁ふ頭公園: 公園ページから東京港埠頭共通の「釣り遊びのご案内」へリンク。投げ釣り・ルアー釣りは禁止。
  "akatsuki-futo-park": {
    methods: {
      haze: "ミャク釣り（足元）",
      aji: "足元のエサ釣り",
      saba: "足元のエサ釣り",
      sayori: "足元のエサ釣り",
      kisu: null,
      karei: null,
      suzuki: null,
      mebaru: null,
    },
    rules: {
      lureAllowed: false,
      chumAllowed: false,
      otherRules: [TPTC_CASTING_RULE, TPTC_LURE_RULE, "指定された場所以外での釣りは禁止", "公園の開園時間内のみ"],
    },
    sourceUrls: [
      "https://www.tptc.co.jp/park/01_10",
      "https://www.tptc.co.jp/cms/tptc/park/pages/construction/fishing.pdf",
    ],
    confirmedAt: CONFIRMED,
  },

  // お台場海浜公園: rules は既に公式どおり（投げ・ルアー・撒き餌とも禁止）。釣り方だけを直す。
  "odaiba-seaside-park": {
    methods: {
      haze: "ミャク釣り（足元）",
      kisu: null,
      karei: null,
      suzuki: null,
      mebaru: null,
    },
    sourceUrls: ["https://www.tptc.co.jp/park/01_02/fishing"],
    confirmedAt: CONFIRMED,
  },

  // 葉山港: 港の全体で投げ釣りが禁止（spot-ban-benchmark-1226.ts）。釣れる魚に「カレイ: 投げ釣り」が残っていた
  "hayama-port": {
    methods: { karei: null },
    sourceUrls: ["https://www.hayama-port.jp/facilities/", "https://www.pref.kanagawa.jp/docs/wk7/cnt/f11988/p36331.html"],
    confirmedAt: "2026-12-31",
  },

  // 海の公園: 「投げ釣りは危険なため禁止しております」（横浜市緑の協会）。ルアーの禁止は記載なし。
  "umi-no-koen": {
    methods: {
      haze: "ミャク釣り（足元）",
      kisu: null,
    },
    sourceUrls: [
      "https://www.hama-midorinokyokai.or.jp/park/uminokouen/details/post-120.php",
      "https://www.hama-midorinokyokai.or.jp/park/uminokouen/faq.php",
    ],
    confirmedAt: CONFIRMED,
  },

  // 苫小牧西港: 公園での投げ釣りは禁止（苫小牧港管理組合）。ルアーの禁止は記載なし。
  "tomakomai-nishi-port": {
    methods: {
      karei: null,
      haze: null,
    },
    sourceUrls: ["https://www.jptmk.com/040citizens/07fishing.html"],
    confirmedAt: CONFIRMED,
  },

  // 鴨池海づり公園: 「投げ釣りをしてはいけません。」（鹿児島市、2025-04-01 更新）
  "kamoike-fishing-park": {
    methods: {
      kisu: null,
    },
    sourceUrls: ["https://www.city.kagoshima.lg.jp/seisanryutu/shisetsu/kanko/017.html"],
    confirmedAt: CONFIRMED,
  },

  // 脇田海釣り桟橋: 投げ釣り・遠投・ルアー・アミかご遠投は禁止。
  // ただし「投げ、ルアー、エギ釣りについては、設置時期によって許可する」（時期の記載なし）。
  "wakita-fishing-pier": {
    methods: {
      kisu: null,
      karei: null,
      sawara: null,
      mebaru: null,
      aoriika: null,
      madako: null,
    },
    rules: {
      lureAllowed: false,
      otherRules: [
        "投げ釣り・遠投釣り・ルアー釣り・アミかご遠投釣り・引っ掛け釣りは禁止（北九州市）",
        "投げ・ルアー・エギ釣りは時期によって許可されることがあります。現地の案内で確認してください",
        "施設利用料が必要",
        "営業時間内のみ利用可",
      ],
    },
    sourceUrls: ["https://www.city.kitakyushu.lg.jp/files/001101644.pdf"],
    confirmedAt: CONFIRMED,
  },
};
