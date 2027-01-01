/**
 * 一覧には残すが、おすすめの並びでは最後に回す釣り場。
 *
 * 釣り場の全体に入れない・釣りができないと伝わっているのに、公式の公表が確かめられず
 * 禁止の登録が「一部禁止」になっている所（全面禁止の登録なら釣れる魚ごと外れるので、ここには要らない）。
 * 禁止の登録そのもの（spot-ban-*.ts）は変えない。全面禁止に変わったら、ここから外してよい。
 * 2026-12-31 時点の禁止の登録の文で確かめた。
 */
const RECOMMEND_LAST: Readonly<Record<string, string>> = {
  // 茨城県
  "isozaki-gyokou6": "漁港の中に立ち入れず、全面釣り禁止と伝わる",
  "isozaki-kou": "磯崎漁港と同じ港",
  // 千葉県
  "kurohae-port": "銚子漁港の登録に、2023年9月28日から関係者以外立入禁止とある港",
  "hagyu-kou": "全面的に釣り禁止と伝わる",
  "emi-gyokou-a12": "2021年ごろから立入禁止・釣り禁止と伝わる",
  // 神奈川県
  "hashirimizu-ko": "岸からの釣りは全面禁止と伝わる",
  "maguchi-ko": "堤防も岸壁も全面釣り禁止と伝わる",
  "bishamon-ko": "2020年から関係者以外立入禁止と伝わる",
  "iwa-kou-manazuru": "2020年から釣り禁止と伝わる",
  "manazuru-iwa-gyokou-a9": "岩港と同じ港",
  "misakikou-hanagure-a9": "岸壁の全体が立入禁止になったと伝わる",
  "hanagure-ganpeki": "三崎港・花暮岸壁と同じ岸壁",
  "kaneda-gyokou": "港の中が全面釣り禁止と伝わる",
  // 愛知県
  "akabane-kou": "東西の堤防が立入禁止で、2025年12月にフェンスができたと伝わる",
  "akabane-ko-teibo": "赤羽根港と同じ港",
  "tahara-akabane-gyokou-add5": "赤羽根港と同じ港",
  // 三重県
  "yuki-gyokou-kumano-a9": "港の全体が立入禁止と伝わる",
  // 大阪府
  "tadaoka-terrace": "2023年3月31日に入口から閉鎖されたと伝わる",
  "tadaoka-takaba-tetra-a9": "忠岡テラスと同じ閉鎖の範囲",
  "tadaoka-terrace-gogan-a10": "忠岡テラスと同じ閉鎖の範囲",
  "tadaoka-takaba-gogan-a12": "忠岡テラスと同じ閉鎖の範囲",
  "ishizu-gyokou-a12": "港の全体が釣り禁止・立入禁止と伝わる",
  // 福井県
  "kaburagi-gyoko": "漁港の全体が立入禁止と伝わる",
  "fukui-shinkou": "県が防波堤・護岸等での釣りを禁止と案内",
  "mikuni-kou-fukui": "県が防波堤・護岸等での釣りを禁止と案内",
  // 宮城県
  "matsushima-isozaki-port-a13": "釣り禁止と伝わる",
  "shobuta-gyokou6": "関係者以外立入禁止、または港内が釣り禁止と伝わる",
  "hamaguri-hama6": "漁港は進入禁止、または釣り禁止と伝わる",
  "matsushima-bay-fishing": "県が仙台塩釜港の中は全面釣り禁止と案内（湾内の桟橋・岸壁・周りの護岸）",
  "matsushima-kaigan-tsuri6": "県が仙台塩釜港の中は全面釣り禁止と案内（遊覧船の桟橋の周り）",
  // 鹿児島県
  "onejime-kou-s8": "東西の波止とも関係者以外立入禁止と伝わる",
};

export const recommendLastSlugs: readonly string[] = Object.keys(RECOMMEND_LAST);

export function isRecommendLast(slug: string): boolean {
  return Object.hasOwn(RECOMMEND_LAST, slug);
}
