import type { PrefBanEntry } from "./types";

/**
 * 新しい100問の採点（src/lib/ban-benchmark/README.md）と、利用者の多いページの見直しで見つかった、海の釣り場の直し（2027-01-01 確認）。
 */
const CONFIRMED = "2027-01-01";

export const BENCHMARK_0101_ENTRIES: Record<string, PrefBanEntry> = {
  // 海の公園（神奈川県）
  "umi-no-koen": {
    fishingBan: {
      scope: "partial",
      reason: "公園を管理する横浜市緑の協会は、海の公園の区域になっている海での釣りを、昼も夜も1年中禁止しています。釣りができるのは、八景島に近い半島の先端と、磯浜のバーベキュー場側の先端など、公園の区域の外の海です。そこでも投げ釣りは、危険なため禁止されています。",
      sourceUrls: ["https://www.hama-midorinokyokai.or.jp/park/uminokouen/faq.php", "https://www.hama-midorinokyokai.or.jp/park/uminokouen/details/post-120.php"],
      confirmedAt: CONFIRMED,
    },
    description: "※砂浜の前など、公園の区域の海は、1年中、釣り禁止です（横浜市緑の協会）。釣りができるのは、八景島に近い半島の先端と、磯浜のバーベキュー場側の先端など、公園の区域の外の海だけです。投げ釣りは禁止なので、足元を狙います。メバルやカサゴ、アジ、クロダイの釣果があります。横浜市金沢区にある公園で、約1kmの砂浜は海水浴や潮干狩りの場所です。",
    limitedAccess: true,
  },
  // 若洲海浜公園（東京都）
  "wakasu-seaside-park": {
    fishingBan: {
      scope: "partial",
      reason: "東京都港湾局は、若洲海浜公園で釣りができる場所を決めていて、それ以外の場所での釣りを禁止しています。東京ゲートブリッジの側では釣りができません。釣りができるのは、海釣り施設の防波堤（6時〜21時）と、人工磯などです。",
      sourceUrls: ["https://www.kouwan.metro.tokyo.lg.jp/kanko/1_kaijokouen_zenbun_202404.pdf", "https://www.tptc.co.jp/park/03_10/fishing"],
      confirmedAt: CONFIRMED,
    },
    description: "東京ゲートブリッジのたもとにある公園の釣り場です。※釣りができるのは、海釣り施設の防波堤（6時〜21時）と人工磯などの決められた場所だけで、ほかの場所や東京ゲートブリッジの側は釣り禁止です。投げ釣り、投げるルアー釣り、まき餌も禁止なので、足元を狙うエサ釣りを楽しむ場所です。ハゼやカサゴ、アナゴなどが釣れます。レンタル竿があり、手ぶらでも行けます。",
    fishingLimit: {
      label: "投げ釣り・投げるルアー・まき餌は禁止",
      forbidden: ["casting", "lure", "chum"],
      reason: "公園を管理する東京港埠頭は、振りかぶったり横から投げたりする釣りと、まき餌を禁止しています。",
      sourceUrls: ["https://www.tptc.co.jp/park/03_10/fishing"],
      confirmedAt: CONFIRMED,
    },
  },
  // 暁ふ頭公園（東京都）
  "akatsuki-futo-park": {
    fishingLimit: {
      label: "投げ釣り・投げるルアー・まき餌は禁止",
      forbidden: ["casting", "lure", "chum"],
      reason: "公園を管理する東京港埠頭は、振りかぶったり横から投げたりする釣りと、まき餌を禁止しています。釣りができるのは、指定された場所だけです。",
      sourceUrls: ["https://www.tptc.co.jp/park/01_10"],
      confirmedAt: CONFIRMED,
    },
  },
  // 黒生港（千葉県）
  "kurohae-port": {
    fishingBan: {
      scope: "partial",
      reason: "黒生港では、沖へ伸びる北堤と南堤が立入禁止で、手前に柵や看板があると、釣りサイト3つが伝えています。港を管理する千葉県の公表は確認できていません。",
      basis: "unofficial",
      sourceUrls: ["https://chiba-tsuri.net/chousikujukuri/kurohaeko/", "https://jpcmap.com/fishing/map/chiba/sotobou/kurohae-port", "http://chiba.turihiroba.com/turiba/tibakurohaekou.html"],
      sourceNote: "釣りサイト3件の情報で、いつの時点かは書かれていません。千葉県の銚子漁港事務所などの公表は見つかっていません",
      confirmedAt: CONFIRMED,
    },
    notice: "※北堤と南堤は立入禁止との情報があります（公式の公表は未確認）。柵や看板の先には入らないでください。",
  },
};
