/**
 * 地図の位置が数km以上ずれていた釣り場の座標を直す表（2026-12-26）。
 *
 * 全スポットの座標と住所（大字）の位置を比べ、海の釣り場で住所から10km以上離れていたものなどを
 * 国土地理院の地図（地理院地図）で1か所ずつ確かめた。市役所の位置や沖合・隣の市になっていたものが多い。
 * 「ナビで行く」はこの座標を使うので、ずれたままだと別の場所に案内してしまう。
 *
 * - 重複統合後の slug に対して spots.ts の applyRegionOverrides で適用する（統合の判定には影響しない）
 * - 座標は港・海岸の代表点（岸側、目安は約200m以内）。地図で名前と住所の両方に合う場所を特定できたものだけを書く
 * - 2027-01-01 に全スポットの名前・住所・座標を突き合わせ、川・湖や数kmのずれまで範囲を広げて直した
 * - 特定できなかった釣り場は直さず docs/spot-location-audit-2026-12-26.md・2026-12-31.md・2027-01-01.md に理由つきで残した
 */
export interface SpotLocationFix {
  latitude: number;
  longitude: number;
  /** 地図で読んだ地名・港名（位置の根拠） */
  basis: string;
  /** 位置を読んだ国土地理院の地図・住所検索 */
  sourceUrl: string;
}

export const spotLocationFixes: Readonly<Record<string, SpotLocationFix>> = {
  // 相島: 33.73, 130.48 から約11.1km
  "ainoshima-fukuoka-w6": { latitude: 33.7582, longitude: 130.3651, basis: "相島漁港", sourceUrl: "https://maps.gsi.go.jp/#14/33.76103/130.37000/&base=std&ls=std&disp=1" },
  // 島根県立しまね海洋館アクアス横護岸: 35.018, 132.222 から約9.7km
  "aquas-gokan": { latitude: 34.962, longitude: 132.1409, basis: "しまね海洋館・久代町の海岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.96500/132.14500/&base=std&ls=std&disp=1" },
  // 厚田漁港: 43.31, 141.295 から約14.7km
  "atsuta-gyokou6": { latitude: 43.3992, longitude: 141.4296, basis: "厚田（港の形・厚田川河口・道の駅）", sourceUrl: "https://maps.gsi.go.jp/#15/43.39877/141.43000/&base=std&ls=std&disp=1" },
  // 坊津・秋目港: 31.263085, 130.214811 から約10.7km
  "bonotsu-akime-kou-s8": { latitude: 31.3581, longitude: 130.2003, basis: "秋目漁港", sourceUrl: "https://maps.gsi.go.jp/#14/31.35200/130.20000/&base=std&ls=std&disp=1" },
  // 坊津港: 31.352, 130.201 から約9.7km
  "bonotsu-port": { latitude: 31.2677, longitude: 130.2281, basis: "坊浦（坊津町坊の港）", sourceUrl: "https://maps.gsi.go.jp/#14/31.26400/130.22500/&base=std&ls=std&disp=1" },
  // 千里浜海岸: 36.727, 136.728 から約18.4km
  "chirihama-kaigan-ishikawa": { latitude: 36.8899, longitude: 136.7654, basis: "千里浜町", sourceUrl: "https://maps.gsi.go.jp/#13/36.89183/136.77205/&base=std&ls=std&disp=1" },
  // 大山町御来屋漁港: 35.428, 133.449 から約10.3km
  "daisen-mikuriya-port": { latitude: 35.513, longitude: 133.4948, basis: "御来屋（港の防波堤と灯台）", sourceUrl: "https://maps.gsi.go.jp/#14/35.51500/133.49690/&base=std&ls=std&disp=1" },
  // 伊達漁港: 42.344, 140.863 から約13.5km
  "date-gyoko": { latitude: 42.4657, longitude: 140.8582, basis: "西浜町・伊達紋別駅前の港", sourceUrl: "https://maps.gsi.go.jp/#15/42.46100/140.85324/&base=std&ls=std&disp=1" },
  // 江井漁港: 34.45, 134.7 から約12.0km
  "ei-gyoko": { latitude: 34.4669, longitude: 134.8291, basis: "江井港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/34.4600/134.8300/&base=std&ls=std&disp=1" },
  // 襟裳岬百人浜: 41.948, 143.243 から約4.4km
  "erimo-hyakuninhama6": { latitude: 41.9878, longitude: 143.2461, basis: "百人浜", sourceUrl: "https://maps.gsi.go.jp/#13/41.98500/143.22000/&base=std&ls=std&disp=1" },
  // 深浦町千畳敷海岸磯: 40.613, 139.942 から約19.6km
  "fukaura-senjojiki-rocky-a12": { latitude: 40.768, longitude: 140.053, basis: "千畳敷・千畳敷駅", sourceUrl: "https://maps.gsi.go.jp/#14/40.75500/140.06000/&base=std&ls=std&disp=1" },
  // 船瀬漁港: 34.31, 134.64 から約13.6km
  "funase-gyoko": { latitude: 34.3852, longitude: 134.7575, basis: "船瀬／岡田（港名の表示なし）", sourceUrl: "https://maps.gsi.go.jp/#15/34.3840/134.7560/&base=std&ls=std&disp=1" },
  // 府屋漁港: 38.422, 139.513 から約9.6km
  "fuya-gyokou-niigata": { latitude: 38.5079, longitude: 139.5246, basis: "府屋第二トンネル横の船だまり（港名の表示なし）", sourceUrl: "https://maps.gsi.go.jp/#15/38.5130/139.5290/&base=std&ls=std&disp=1" },
  // 天草・御所浦港: 32.448512, 130.418318 から約14.2km
  "goshoura-kou-w6": { latitude: 32.3405, longitude: 130.3382, basis: "御所浦漁港（本郷）", sourceUrl: "https://maps.gsi.go.jp/#14/32.33800/130.33800/&base=std&ls=std&disp=1" },
  // 江津市黒松漁港: 35.038, 132.182 から約12.1km
  "gotsu-kuromatsu-port": { latitude: 35.0615, longitude: 132.312, basis: "黒松漁港", sourceUrl: "https://maps.gsi.go.jp/#14/35.06500/132.31304/&base=std&ls=std&disp=1" },
  // 八森漁港: 40.353, 139.933 から約6.4km
  "hachimori-gyokou6": { latitude: 40.3776, longitude: 140.0014, basis: "八森漁港", sourceUrl: "https://maps.gsi.go.jp/#15/40.37600/140.00100/&base=std&ls=std&disp=1" },
  // 八森岩館海岸: 40.358, 139.888 から約8.4km
  "hachimori-iwadate-beach-a11": { latitude: 40.4044, longitude: 139.9658, basis: "岩館・岩館駅", sourceUrl: "https://maps.gsi.go.jp/#15/40.40100/139.97000/&base=std&ls=std&disp=1" },
  // 八森岩館漁港: 40.378, 139.913 から約5.5km
  "hachimori-iwadate6": { latitude: 40.4002, longitude: 139.9713, basis: "岩館漁港", sourceUrl: "https://maps.gsi.go.jp/#15/40.40100/139.97000/&base=std&ls=std&disp=1" },
  // 函館銭亀沢海岸: 41.768, 140.955 から約10.2km
  "hakodate-zenikamezawa-beach-a13": { latitude: 41.7607, longitude: 140.8321, basis: "銭亀町", sourceUrl: "https://maps.gsi.go.jp/#14/41.75800/140.83300/&base=std&ls=std&disp=1" },
  // 浜田市・三隅港大堤防: 34.885, 131.915 から約10.7km
  "hamada-misumi-kou-ooteibou": { latitude: 34.7887, longitude: 131.923, basis: "三隅港・三隅発電所北側の長い防波堤", sourceUrl: "https://maps.gsi.go.jp/#14/34.79000/131.93500/&base=std&ls=std&disp=1" },
  // 八峰町八森漁港外堤防: 40.328, 139.908 から約9.5km
  "happo-hachimori-breakwater-a11": { latitude: 40.3764, longitude: 140.0006, basis: "八森漁港", sourceUrl: "https://maps.gsi.go.jp/#15/40.37600/140.00100/&base=std&ls=std&disp=1" },
  // 八峰町岩館漁港: 40.38, 139.939 から約3.5km
  "happo-iwadate-gyokou-e8": { latitude: 40.4002, longitude: 139.9713, basis: "岩館漁港", sourceUrl: "https://maps.gsi.go.jp/#15/40.40100/139.97000/&base=std&ls=std&disp=1" },
  // 八峰町岩館港外堤防: 40.338, 139.928 から約7.7km
  "happo-iwadate-outer-a12": { latitude: 40.3995, longitude: 139.9707, basis: "岩館漁港", sourceUrl: "https://maps.gsi.go.jp/#15/40.40100/139.97000/&base=std&ls=std&disp=1" },
  // 橋津漁港: 35.502, 133.705 から約15.5km
  "hashizu-port": { latitude: 35.5075, longitude: 133.8761, basis: "橋津・橋津川河口の港", sourceUrl: "https://maps.gsi.go.jp/#14/35.50259/133.88000/&base=std&ls=std&disp=1" },
  // 小倉・日明海峡釣り公園: 33.9, 130.87 から約1.4km
  "hiagari-tsuri-kouen-w6": { latitude: 33.9055, longitude: 130.8839, basis: "西港町の東端、防潮堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/33.90800/130.87600/&base=std&ls=std&disp=1" },
  // 平岩漁港: 32.463, 131.671 から約10.3km
  "hiraiwa-gyokou-a12": { latitude: 32.3757, longitude: 131.635, basis: "平岩港", sourceUrl: "https://maps.gsi.go.jp/#14/32.38000/131.62500/&base=std&ls=std&disp=1" },
  // 天草・樋島漁港: 32.45, 130.5 から約10.5km
  "hishima-gyokou-w6": { latitude: 32.3942, longitude: 130.41, basis: "上天草港（樋島）", sourceUrl: "https://maps.gsi.go.jp/#14/32.38200/130.41500/&base=std&ls=std&disp=1" },
  // 津久見・保戸島: 33.084624, 131.871007 から約12.7km
  "hotojima-tsukumi-w6": { latitude: 33.102, longitude: 132.0059, basis: "保戸島漁港", sourceUrl: "https://maps.gsi.go.jp/#14/33.08500/131.98500/&base=std&ls=std&disp=1" },
  // 因島・土生港外堤防: 34.34325, 133.17625 から約6.6km
  "innoshima-habu-kou-soto": { latitude: 34.2835, longitude: 133.1787, basis: "因島土生町・土生の港（長崎）", sourceUrl: "https://maps.gsi.go.jp/#14/34.29032/133.18028/&base=std&ls=std&disp=1" },
  // 岩船漁港: 38.0645, 139.4498 から約13.8km
  "iwafune-gyokou-a9": { latitude: 38.1878, longitude: 139.4297, basis: "岩船港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#13/38.20278/139.43792/&base=std&ls=std&disp=1" },
  // いわき市小浜漁港堤防: 36.988, 140.938 から約12.4km
  "iwaki-kohama-breakwater-a12": { latitude: 36.9117, longitude: 140.8361, basis: "小浜町・渚（港の形）", sourceUrl: "https://maps.gsi.go.jp/#14/36.91500/140.83500/&base=std&ls=std&disp=1" },
  // 甲楽城漁港: 35.955, 135.975 から約14.5km
  "kaburagi-gyoko": { latitude: 35.8394, longitude: 136.0492, basis: "甲楽城漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/35.8350/136.0650/&base=std&ls=std&disp=1" },
  // 島根半島・加賀漁港: 35.535, 132.89 から約15.4km
  "kaga-gyokou-shimane-w6": { latitude: 35.5642, longitude: 133.0563, basis: "加賀漁港", sourceUrl: "https://maps.gsi.go.jp/#14/35.56700/133.07000/&base=std&ls=std&disp=1" },
  // 佐伯・蒲江漁港: 32.96, 131.92 から約18.0km
  "kamae-gyokou-w6": { latitude: 32.7985, longitude: 131.9245, basis: "蒲江漁港", sourceUrl: "https://maps.gsi.go.jp/#14/32.79500/131.93000/&base=std&ls=std&disp=1" },
  // 神恵内漁港: 43.068, 140.425 から約8.3km
  "kamoenai-gyoko": { latitude: 43.1424, longitude: 140.4267, basis: "神恵内漁港", sourceUrl: "https://maps.gsi.go.jp/#14/43.14200/140.43000/&base=std&ls=std&disp=1" },
  // 鹿屋港護岸: 31.355, 130.745 から約5.8km
  "kanoya-kou-gogan-a13": { latitude: 31.4036, longitude: 130.7666, basis: "鹿屋港", sourceUrl: "https://maps.gsi.go.jp/#14/31.40000/130.77500/&base=std&ls=std&disp=1" },
  // 笠岡市真鍋島漁港: 34.422, 133.468 から約12.5km
  "kasaoka-manabeshima-port": { latitude: 34.3557, longitude: 133.5783, basis: "真鍋島漁港", sourceUrl: "https://maps.gsi.go.jp/#14/34.35580/133.58500/&base=std&ls=std&disp=1" },
  // 笠島漁港: 37.3833, 138.5667 から約10.2km
  "kasashima-gyokou": { latitude: 37.3363, longitude: 138.4677, basis: "笠島（笠島駅前の港、港名の表示なし）", sourceUrl: "https://maps.gsi.go.jp/#15/37.3360/138.4660/&base=std&ls=std&disp=1" },
  // 笠島海岸: 37.395, 138.558 から約10.6km
  "kasashima-kaigan-niigata": { latitude: 37.3358, longitude: 138.4644, basis: "笠島／田塚鼻", sourceUrl: "https://maps.gsi.go.jp/#15/37.3360/138.4660/&base=std&ls=std&disp=1" },
  // 鹿島灘ヘッドランド: 35.953, 140.693 から約10.5km
  "kashimanada-headland6": { latitude: 36.0359, longitude: 140.637, basis: "角折", sourceUrl: "https://maps.gsi.go.jp/#13/36.02704/140.62892/&base=std&ls=std&disp=1" },
  // 鹿島灘・須田浜海岸: 35.962, 140.701 から約15.0km
  "kashimanada-sudahama-a12": { latitude: 35.8365, longitude: 140.7613, basis: "須田浜", sourceUrl: "https://maps.gsi.go.jp/#13/35.82867/140.75045/&base=std&ls=std&disp=1" },
  // 鹿島灘サーフ: 35.894, 140.701 から約15.1km
  "kashimanada-surf": { latitude: 36.0216, longitude: 140.6449, basis: "荒野", sourceUrl: "https://maps.gsi.go.jp/#13/36.02704/140.62892/&base=std&ls=std&disp=1" },
  // 堅苔沢漁港: 38.842, 139.765 から約20.9km
  "katatoisawa-gyokou": { latitude: 38.6867, longitude: 139.6287, basis: "堅苔沢漁港", sourceUrl: "https://maps.gsi.go.jp/#15/38.68700/139.63200/&base=std&ls=std&disp=1" },
  // 川尻漁港: 36.528, 140.648 から約14.2km
  "kawajiri-gyokou6": { latitude: 36.6491, longitude: 140.6989, basis: "川尻港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#15/36.6555/140.6997/&base=std&ls=std&disp=1" },
  // 風合瀬漁港: 40.613, 139.962 から約15.0km
  "kazaose-gyokou6": { latitude: 40.7444, longitude: 140.0033, basis: "風合瀬・道の駅の隣の港の形（鳥居崎・弁天島）", sourceUrl: "https://maps.gsi.go.jp/#14/40.73400/140.01000/&base=std&ls=std&disp=1" },
  // 小波渡漁港: 38.817, 139.752 から約16.7km
  "kobato-gyokou": { latitude: 38.6922, longitude: 139.6447, basis: "小波渡・小波渡駅（港の形）", sourceUrl: "https://maps.gsi.go.jp/#14/38.68500/139.64500/&base=std&ls=std&disp=1" },
  // 河野漁港: 35.875, 135.958 から約11.7km
  "kohno-gyoko-fukui": { latitude: 35.8239, longitude: 136.0711, basis: "河野（集落前の船だまり、港名の表示なし）", sourceUrl: "https://maps.gsi.go.jp/#15/35.8250/136.0720/&base=std&ls=std&disp=1" },
  // 小伊津漁港: 35.401, 132.612 から約23.4km
  "koizu-gyokou-w7": { latitude: 35.5022, longitude: 132.8381, basis: "小伊津漁港", sourceUrl: "https://maps.gsi.go.jp/#14/35.50000/132.83877/&base=std&ls=std&disp=1" },
  // 小倉港日明海峡釣り公園: 33.892, 130.878 から約1.6km
  "kokura-hiagari-tsuri-kouen": { latitude: 33.9055, longitude: 130.8839, basis: "西港町の東端、防潮堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/33.90800/130.87600/&base=std&ls=std&disp=1" },
  // 甑島・長浜港: 31.678, 129.867 から約12.4km
  "koshikijima-nagahama-kou-s8": { latitude: 31.6998, longitude: 129.739, basis: "長浜港", sourceUrl: "https://maps.gsi.go.jp/#14/31.70000/129.73500/&base=std&ls=std&disp=1" },
  // 小浦漁港: 33.842, 135.148 から約11.6km
  "koura-gyoko-wakayama": { latitude: 33.927, longitude: 135.0743, basis: "小浦（集落名と防波堤の記号）", sourceUrl: "https://maps.gsi.go.jp/#14/33.93023/135.07985/&base=std&ls=std&disp=1" },
  // 古和浦漁港: 34.282, 136.597 から約12.7km
  "kowaura-gyokou-k8": { latitude: 34.2544, longitude: 136.4624, basis: "古和浦漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/34.2580/136.4600/&base=std&ls=std&disp=1" },
  // 九十九里・片貝新堤防: 35.425, 140.418 から約12.5km
  "kujukuri-katakai-shinteibu-a13": { latitude: 35.5326, longitude: 140.458, basis: "片貝漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/35.5350/140.4500/&base=std&ls=std&disp=1" },
  // 国見漁港: 33.593, 131.543 から約11.7km
  "kunimi-gyokou": { latitude: 33.6869, longitude: 131.5989, basis: "国東港（伊美）", sourceUrl: "https://maps.gsi.go.jp/#14/33.67600/131.57500/&base=std&ls=std&disp=1" },
  // 国東・竹田津港: 33.581, 131.524 から約11.4km
  "kunisaki-taketazu-kou": { latitude: 33.6776, longitude: 131.566, basis: "竹田津漁港・フェリー発着所", sourceUrl: "https://maps.gsi.go.jp/#14/33.67600/131.57500/&base=std&ls=std&disp=1" },
  // 黒島漁港: 37.155546, 136.982644 から約26.2km
  "kuroshima-gyoko": { latitude: 37.2822, longitude: 136.7333, basis: "門前町黒島町（高島わきの船だまり、港名の表示なし）", sourceUrl: "https://maps.gsi.go.jp/#14/37.2808/136.7350/&base=std&ls=std&disp=1" },
  // 串間・市木海岸: 31.413, 131.25 から約12.2km
  "kushima-ichiki-kaigan-s8": { latitude: 31.4665, longitude: 131.3618, basis: "市木・藤の砂浜（石波の海岸樹林の北）", sourceUrl: "https://maps.gsi.go.jp/#14/31.46500/131.36500/&base=std&ls=std&disp=1" },
  // 舞鶴 白杉漁港: 35.52, 135.454 から約11.1km
  "maizuru-shirasugi-gyokou": { latitude: 35.5038, longitude: 135.3332, basis: "白杉／横波鼻（港名の表示なし）", sourceUrl: "https://maps.gsi.go.jp/#15/35.5000/135.3320/&base=std&ls=std&disp=1" },
  // 和歌山マリーナシティ釣り公園: 34.1647, 135.1506 から約2.6km
  "marina-city-fishing": { latitude: 34.1539, longitude: 135.1757, basis: "毛見1527番地（公式の住所）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=和歌山県和歌山市毛見1527" },
  // 丸山海釣り公園跡: 34.585, 135.002 から約45.4km
  "maruyama-tsuri-ato": { latitude: 34.292, longitude: 134.6569, basis: "丸山漁港・弁天島", sourceUrl: "https://maps.gsi.go.jp/#15/34.29300/134.66000/&base=std&ls=std&disp=1" },
  // 益田・持石海岸: 34.8861, 131.8444 から約22.5km
  "masuda-mochiishi-kaigan": { latitude: 34.6875, longitude: 131.7958, basis: "高津町の海岸（西隣に「持石」）", sourceUrl: "https://maps.gsi.go.jp/#15/34.69200/131.80800/&base=std&ls=std&disp=1" },
  // 益田市・大浜漁港: 34.915, 131.795 から約20.4km
  "masuda-oohama-gyokou": { latitude: 34.7427, longitude: 131.872, basis: "大浜漁港", sourceUrl: "https://maps.gsi.go.jp/#14/34.74000/131.89000/&base=std&ls=std&disp=1" },
  // 松江市野波漁港: 35.552, 132.968 から約11.7km
  "matsue-nonami-port": { latitude: 35.5783, longitude: 133.0935, basis: "島根町野波（湾内の防波堤）", sourceUrl: "https://maps.gsi.go.jp/#15/35.58200/133.09800/&base=std&ls=std&disp=1" },
  // 松江市大芦漁港: 35.548, 132.902 から約12.5km
  "matsue-oashi-port": { latitude: 35.5564, longitude: 133.0401, basis: "島根町大芦・大芦浜（港の防波堤）", sourceUrl: "https://maps.gsi.go.jp/#15/35.55800/133.04600/&base=std&ls=std&disp=1" },
  // 道川漁港: 39.289, 140.006 から約28.4km
  "michikawa-gyokou": { latitude: 39.542, longitude: 140.0478, basis: "道の駅（岩城）前の橋でつながる島形の港", sourceUrl: "https://maps.gsi.go.jp/#14/39.55500/140.06000/&base=std&ls=std&disp=1" },
  // 南相馬市鹿島港南堤防: 37.635, 141.008 から約5.7km
  "minamisoma-kashima-south-a13": { latitude: 37.6858, longitude: 141.0134, basis: "真野川漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#15/37.6830/141.0140/&base=std&ls=std&disp=1" },
  // 宮古市重茂半島千鶏漁港: 39.635, 142.078 から約12.2km
  "miyako-omoe-chikei-port-a12": { latitude: 39.5301, longitude: 142.0348, basis: "千鶏（港の形）", sourceUrl: "https://maps.gsi.go.jp/#15/39.53300/142.03300/&base=std&ls=std&disp=1" },
  // 延岡・北浦古江港: 32.522677, 131.692629 から約22.9km
  "miyazaki-kitaura-furue-port-bulk": { latitude: 32.699, longitude: 131.8186, basis: "古江港", sourceUrl: "https://maps.gsi.go.jp/#14/32.70200/131.82500/&base=std&ls=std&disp=1" },
  // 日南・南郷目井津港: 31.772872, 131.481437 から約27.2km
  "miyazaki-nango-port-bulk": { latitude: 31.5415, longitude: 131.3871, basis: "目井津漁港", sourceUrl: "https://maps.gsi.go.jp/#14/31.53000/131.38500/&base=std&ls=std&disp=1" },
  // 延岡・須美江漁港: 32.522677, 131.692629 から約16.7km
  "miyazaki-sumie-port-bulk": { latitude: 32.6591, longitude: 131.7683, basis: "南浦漁港（須美江）", sourceUrl: "https://maps.gsi.go.jp/#14/32.66300/131.79000/&base=std&ls=std&disp=1" },
  // 胸上漁港: 34.481, 133.916 から約11.6km
  "muneage-gyokou-a12": { latitude: 34.5503, longitude: 134.0112, basis: "胸上（集落名と港の防波堤）", sourceUrl: "https://maps.gsi.go.jp/#14/34.54200/134.00800/&base=std&ls=std&disp=1" },
  // 村上市寝屋漁港: 38.241, 139.556 から約27.4km
  "murakami-neya-port": { latitude: 38.4847, longitude: 139.5098, basis: "寝屋漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/38.4850/139.5180/&base=std&ls=std&disp=1" },
  // 室戸市・佐喜浜漁港: 33.328, 134.165 から約8.5km
  "muroto-sakihama-gyokou": { latitude: 33.3941, longitude: 134.2102, basis: "佐喜浜港", sourceUrl: "https://maps.gsi.go.jp/#14/33.39700/134.19800/&base=std&ls=std&disp=1" },
  // 室津漁港: 34.522097, 134.874296 から約43.5km
  "murotsu-gyoko": { latitude: 34.768, longitude: 134.504, basis: "室津漁港", sourceUrl: "https://maps.gsi.go.jp/#14/34.76800/134.50000/&base=std&ls=std&disp=1" },
  // 武蔵漁港: 33.535, 131.525 から約19.5km
  "musashi-gyokou-kunisaki-a13": { latitude: 33.501, longitude: 131.7309, basis: "国東港（武蔵）", sourceUrl: "https://maps.gsi.go.jp/#15/33.50000/131.73000/&base=std&ls=std&disp=1" },
  // むつ市関根浜漁港: 41.235, 141.158 から約16.0km
  "mutsu-sekinehama-port-a13": { latitude: 41.3695, longitude: 141.2258, basis: "浜関根の漁港の形（すぐ東に関根浜港）", sourceUrl: "https://maps.gsi.go.jp/#15/41.36700/141.23500/&base=std&ls=std&disp=1" },
  // むつ市脇野沢海岸: 41.055, 140.728 から約13.2km
  "mutsu-wakinosawa-beach-a13": { latitude: 41.1463, longitude: 140.8282, basis: "脇野沢漁港・八幡宮・サガレ石崎", sourceUrl: "https://maps.gsi.go.jp/#15/41.14600/140.82500/&base=std&ls=std&disp=1" },
  // 長江漁港: 35.575, 135.16 から約11.8km
  "nagae-gyoko": { latitude: 35.6493, longitude: 135.2536, basis: "養老漁港（長江）（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/35.6480/135.2540/&base=std&ls=std&disp=1" },
  // 平戸・下中野漁港: 33.37096, 129.553782 から約5.0km
  "nagasaki-hirado-shimonakano-bulk": { latitude: 33.3586, longitude: 129.5019, basis: "下中野町・半元の浜の港（港名の表示なし）", sourceUrl: "https://maps.gsi.go.jp/#15/33.35500/129.50000/&base=std&ls=std&disp=1" },
  // 平戸・津吉港: 33.37096, 129.553782 から約20.3km
  "nagasaki-hirado-tsuyoshi-bulk": { latitude: 33.2098, longitude: 129.4511, basis: "前津吉町の港（いかり記号）", sourceUrl: "https://maps.gsi.go.jp/#13/33.22000/129.45500/&base=std&ls=std&disp=1" },
  // 中泊町権現崎磯: 41.128, 140.232 から約2.3km
  "nakadomari-gongenzaki-rocky-a12": { latitude: 41.1214, longitude: 140.258, basis: "小泊岬・下前", sourceUrl: "https://maps.gsi.go.jp/#14/41.13500/140.27500/&base=std&ls=std&disp=1" },
  // 中山町逢坂漁港: 35.498, 133.692 から約12.0km
  "nakayama-ousaka-port": { latitude: 35.5288, longitude: 133.5645, basis: "逢坂港", sourceUrl: "https://maps.gsi.go.jp/#14/35.52500/133.57500/&base=std&ls=std&disp=1" },
  // 奈屋浦漁港: 34.318, 136.657 から約11.6km
  "nayaura-gyokou-minamiise-a9": { latitude: 34.2771, longitude: 136.5412, basis: "奈屋浦漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#15/34.2780/136.5540/&base=std&ls=std&disp=1" },
  // 南大隅・根占港: 31.16, 130.72 から約7.7km
  "nejime-kou-w6": { latitude: 31.2185, longitude: 130.7625, basis: "根占港", sourceUrl: "https://maps.gsi.go.jp/#14/31.23500/130.78000/&base=std&ls=std&disp=1" },
  // 新潟・島見浜: 37.968, 139.028 から約14.4km
  "niigata-shimami-hama-a13": { latitude: 37.9783, longitude: 139.1922, basis: "島見町", sourceUrl: "https://maps.gsi.go.jp/#13/37.98515/139.22827/&base=std&ls=std&disp=1" },
  // にかほ市三崎公園磯: 39.158, 139.878 から約4.2km
  "nikaho-misaki-park-rocky-a13": { latitude: 39.1205, longitude: 139.8724, basis: "三崎公園・三崎", sourceUrl: "https://maps.gsi.go.jp/#14/39.12500/139.88000/&base=std&ls=std&disp=1" },
  // 仁尾マリーナ護岸: 34.352723, 134.042975 から約41.0km
  "nio-marina-gokan": { latitude: 34.2034, longitude: 133.6349, basis: "仁尾港・海の駅", sourceUrl: "https://maps.gsi.go.jp/#14/34.20200/133.64300/&base=std&ls=std&disp=1" },
  // 錦港堤防: 34.229, 136.564 から約15.4km
  "nishiki-ko-teibo": { latitude: 34.2179, longitude: 136.3967, basis: "錦漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/34.2200/136.3950/&base=std&ls=std&disp=1" },
  // 延岡・島浦島: 32.522677, 131.692629 から約19.5km
  "nobeoka-shimanoura-s8": { latitude: 32.6658, longitude: 131.8127, basis: "島野浦漁港", sourceUrl: "https://maps.gsi.go.jp/#14/32.66300/131.79000/&base=std&ls=std&disp=1" },
  // 野田玉川海岸: 39.858, 141.828 から約24.9km
  "noda-tamakawa-beach-a11": { latitude: 40.0816, longitude: 141.8305, basis: "玉川・野田玉川駅", sourceUrl: "https://maps.gsi.go.jp/#15/40.08000/141.83200/&base=std&ls=std&disp=1" },
  // 野原漁港: 35.528, 135.29 から約13.2km
  "nohara-gyoko": { latitude: 35.5684, longitude: 135.4274, basis: "野原漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/35.5650/135.4450/&base=std&ls=std&disp=1" },
  // 能登・恋路海岸: 37.258, 137.148 から約14.9km
  "noto-koiji-kaigan-a12": { latitude: 37.3708, longitude: 137.2398, basis: "恋路／弁天島", sourceUrl: "https://maps.gsi.go.jp/#14/37.3600/137.2450/&base=std&ls=std&disp=1" },
  // 能登・松波漁港: 37.26, 137.152 から約13.6km
  "noto-matsunami-gyokou": { latitude: 37.3563, longitude: 137.2465, basis: "松波漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/37.3600/137.2450/&base=std&ls=std&disp=1" },
  // 入善海岸サーフ: 36.760608, 137.257045 から約24.0km
  "nyuzen-kaigan-surf-e8": { latitude: 36.9268, longitude: 137.4291, basis: "芦崎", sourceUrl: "https://maps.gsi.go.jp/#13/36.9000/137.4200/&base=std&ls=std&disp=1" },
  // 小浜・阿納漁港: 35.491976, 135.733841 から約6.8km
  "obama-anou-gyokou-fukui": { latitude: 35.5363, longitude: 135.7859, basis: "阿納（港名の表示なし）", sourceUrl: "https://maps.gsi.go.jp/#15/35.5320/135.7850/&base=std&ls=std&disp=1" },
  // 小浜・犬熊海水浴場: 35.491976, 135.733841 から約6.6km
  "obama-inokuma-fukui": { latitude: 35.5306, longitude: 135.7897, basis: "犬熊", sourceUrl: "https://maps.gsi.go.jp/#15/35.5320/135.7850/&base=std&ls=std&disp=1" },
  // 小浜・矢代湾堤防: 35.478, 135.718 から約9.8km
  "obama-yashirowan-teibu-a13": { latitude: 35.5284, longitude: 135.8069, basis: "矢代（港名の表示なし）", sourceUrl: "https://maps.gsi.go.jp/#15/35.5270/135.8060/&base=std&ls=std&disp=1" },
  // 大根占港: 31.283, 130.724 から約7.1km
  "onejime-kou-s8": { latitude: 31.2534, longitude: 130.79, basis: "大根占港", sourceUrl: "https://maps.gsi.go.jp/#14/31.23500/130.78000/&base=std&ls=std&disp=1" },
  // 大島漁港: 33.803, 130.398 から約11.4km
  "ooshima-gyokou-munakata-s8": { latitude: 33.9001, longitude: 130.438, basis: "大島漁港", sourceUrl: "https://maps.gsi.go.jp/#14/33.89800/130.43000/&base=std&ls=std&disp=1" },
  // 大島漁港: 33.961, 133.229 から約13.1km
  "oshima-gyokou-niihama-a11": { latitude: 33.9943, longitude: 133.3658, basis: "大島漁港（大島）", sourceUrl: "https://maps.gsi.go.jp/#14/33.99912/133.36017/&base=std&ls=std&disp=1" },
  // 大分・大在公共ふ頭: 33.255364, 131.586536 から約14.6km
  "ozai-futo-w6": { latitude: 33.2492, longitude: 131.7432, basis: "大在（埠頭）", sourceUrl: "https://maps.gsi.go.jp/#14/33.25200/131.73500/&base=std&ls=std&disp=1" },
  // 尾崎漁港: 34.48, 134.72 から約12.8km
  "ozaki-gyoko-awaji": { latitude: 34.4961, longitude: 134.8583, basis: "尾崎漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/34.4950/134.8650/&base=std&ls=std&disp=1" },
  // 羅臼町相泊海岸: 44.108, 145.255 から約10.6km
  "rausu-adomari-beach-a12": { latitude: 44.1899, longitude: 145.3235, basis: "相泊", sourceUrl: "https://maps.gsi.go.jp/#14/44.18682/145.32500/&base=std&ls=std&disp=1" },
  // 佐渡・鷲崎漁港: 38.184117, 138.320117 から約22.5km
  "sado-washizaki-gyokou": { latitude: 38.317, longitude: 138.5151, basis: "鷲崎漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/38.3175/138.5060/&base=std&ls=std&disp=1" },
  // 鹿島・飯田港: 33.103904, 130.121569 から約6.3km
  "saga-kashima-iida-bulk": { latitude: 33.0569, longitude: 130.1596, basis: "肥前飯田駅前の港（港名の表示なし）", sourceUrl: "https://maps.gsi.go.jp/#15/33.05500/130.16200/&base=std&ls=std&disp=1" },
  // 西海・赤崎海岸: 37.028, 136.71 から約16.1km
  "saikai-akazaki-ishikawa": { latitude: 37.1702, longitude: 136.6738, basis: "赤崎", sourceUrl: "https://maps.gsi.go.jp/#14/37.1650/136.6800/&base=std&ls=std&disp=1" },
  // 佐伯・蒲江波当津海岸: 32.978619, 131.915348 から約25.7km
  "saiki-kamae-hatozu-s8": { latitude: 32.7501, longitude: 131.8734, basis: "波当津川河口の浜（波当津）", sourceUrl: "https://maps.gsi.go.jp/#14/32.75200/131.86000/&base=std&ls=std&disp=1" },
  // 佐伯・米水津港: 32.978619, 131.915348 から約8.7km
  "saiki-yonouzu-kou-s8": { latitude: 32.9203, longitude: 131.9772, basis: "浦代港", sourceUrl: "https://maps.gsi.go.jp/#14/32.91896/131.97500/&base=std&ls=std&disp=1" },
  // 笹川流れ（笹川海岸）: 38.135, 139.455 から約28.1km
  "sasagawa-nagare-a10": { latitude: 38.3873, longitude: 139.4569, basis: "笹川（笹川流）", sourceUrl: "https://maps.gsi.go.jp/#15/38.3800/139.4560/&base=std&ls=std&disp=1" },
  // 笹川流れ 桑川漁港: 38.193, 139.431 から約21.2km
  "sasagawa-nagare-kuwagawa": { latitude: 38.3825, longitude: 139.4596, basis: "桑川駅の北の漁港（港名の表示なし）", sourceUrl: "https://maps.gsi.go.jp/#15/38.3790/139.4600/&base=std&ls=std&disp=1" },
  // 佐志生漁港: 33.078, 131.848 から約11.0km
  "sashiu-gyokou-a11": { latitude: 33.1763, longitude: 131.8326, basis: "佐志生漁港", sourceUrl: "https://maps.gsi.go.jp/#14/33.18000/131.83000/&base=std&ls=std&disp=1" },
  // 聖籠海岸サーフ: 37.96, 139.14 から約11.5km
  "seiro-kaigan-surf-e8": { latitude: 38.0106, longitude: 139.2549, basis: "網代浜", sourceUrl: "https://maps.gsi.go.jp/#13/37.98515/139.22827/&base=std&ls=std&disp=1" },
  // 瀬波温泉海岸: 38.078, 139.468 から約15.5km
  "senami-onsen-kaigan-e8": { latitude: 38.215, longitude: 139.4364, basis: "瀬波温泉", sourceUrl: "https://maps.gsi.go.jp/#13/38.20278/139.43792/&base=std&ls=std&disp=1" },
  // 千畳敷海岸: 40.671, 139.94 から約14.4km
  "senjojiki-kaigan-rocky-a10": { latitude: 40.768, longitude: 140.053, basis: "千畳敷・千畳敷駅", sourceUrl: "https://maps.gsi.go.jp/#14/40.75500/140.06000/&base=std&ls=std&disp=1" },
  // 車力漁港: 40.938, 140.218 から約9.2km
  "shariki-port-a11": { latitude: 40.9763, longitude: 140.3147, basis: "富萢町の海岸にある港の形", sourceUrl: "https://maps.gsi.go.jp/#15/40.97600/140.31500/&base=std&ls=std&disp=1" },
  // 志賀・富来漁港西堤防: 37.008, 136.718 から約14.8km
  "shika-togi-nishi-teibu-a13": { latitude: 37.1403, longitude: 136.6974, basis: "富来漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/37.1450/136.7150/&base=std&ls=std&disp=1" },
  // 島牧漁港: 42.772, 139.981 から約11.3km
  "shimamaki-gyoko": { latitude: 42.7402, longitude: 140.1128, basis: "港（厚瀬崎と本目岬の間の港の形）", sourceUrl: "https://maps.gsi.go.jp/#15/42.74100/140.11200/&base=std&ls=std&disp=1" },
  // 延岡・島野浦: 32.522677, 131.692629 から約19.5km
  "shimanour-nobeoka-w6": { latitude: 32.6658, longitude: 131.8127, basis: "島野浦漁港", sourceUrl: "https://maps.gsi.go.jp/#14/32.66300/131.79000/&base=std&ls=std&disp=1" },
  // 天草・下田温泉磯: 32.448512, 130.418318 から約39.1km
  "shimoda-onsen-iso-w6": { latitude: 32.4155, longitude: 130.0036, basis: "恐瀬・鬼海ヶ浦", sourceUrl: "https://maps.gsi.go.jp/#14/32.41000/130.00500/&base=std&ls=std&disp=1" },
  // 宍道湖・松江しんじ湖温泉護岸: 35.462, 132.782 から約23.5km
  "shinjiko-onsen-gokan": { latitude: 35.4649, longitude: 133.042, basis: "松江しんじ湖温泉駅・千鳥町の湖岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.45200/133.03000/&base=std&ls=std&disp=1" },
  // 白糠漁港: 40.491, 141.606 から約74.0km
  "shiranuka-gyoko-aomori": { latitude: 41.1367, longitude: 141.3934, basis: "白糠漁港", sourceUrl: "https://maps.gsi.go.jp/#14/41.13800/141.39000/&base=std&ls=std&disp=1" },
  // 小豆島・福田港堤防: 34.481707, 134.194722 から約15.7km
  "shodoshima-fukuda-kou": { latitude: 34.5466, longitude: 134.3475, basis: "福田漁港（福田）", sourceUrl: "https://maps.gsi.go.jp/#15/34.54300/134.34600/&base=std&ls=std&disp=1" },
  // 宿田曽港堤防: 34.383, 136.671 から約10.1km
  "shukudaso-ko-teibo": { latitude: 34.2935, longitude: 136.6889, basis: "宿田曽漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/34.2900/136.7050/&base=std&ls=std&disp=1" },
  // 周南市大津島漁港: 33.912, 131.742 から約8.9km
  "shunan-ozushima-port": { latitude: 33.9905, longitude: 131.721, basis: "馬島の港（大津島）", sourceUrl: "https://maps.gsi.go.jp/#14/33.99000/131.71000/&base=std&ls=std&disp=1" },
  // 曽根漁港: 34.058, 136.215 から約10.5km
  "sone-gyokou-owase-a13": { latitude: 33.9648, longitude: 136.1985, basis: "曽根町（港名の表示なし）", sourceUrl: "https://maps.gsi.go.jp/#15/33.9690/136.1980/&base=std&ls=std&disp=1" },
  // 宿毛・大島: 32.85, 132.6 から約11.2km
  "sukumo-oshima-w6": { latitude: 32.9105, longitude: 132.6954, basis: "大島（宿毛市大島）", sourceUrl: "https://maps.gsi.go.jp/#15/32.91454/132.69620/&base=std&ls=std&disp=1" },
  // 周防大島沖家室港: 33.885, 132.247 から約11.4km
  "suo-oshima-okamuro": { latitude: 33.8533, longitude: 132.3649, basis: "沖家室島の港（防波堤の記号）", sourceUrl: "https://maps.gsi.go.jp/#14/33.85275/132.36185/&base=std&ls=std&disp=1" },
  // 周防大島・伊保田港: 33.905, 132.313 から約12.4km
  "suooshima-ihotada-c8": { latitude: 33.9451, longitude: 132.4388, basis: "伊保田港", sourceUrl: "https://maps.gsi.go.jp/#14/33.94550/132.43500/&base=std&ls=std&disp=1" },
  // 珠洲漁港: 37.436, 137.257 から約4.6km
  "suzu-gyoko": { latitude: 37.4395, longitude: 137.3088, basis: "蛸島漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#15/37.4390/137.3060/&base=std&ls=std&disp=1" },
  // 田井漁港: 35.582655, 135.228806 から約20.3km
  "tai-port-maizuru": { latitude: 35.5677, longitude: 135.4522, basis: "田井漁港（舞鶴）（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/35.5650/135.4450/&base=std&ls=std&disp=1" },
  // 大樹漁港: 42.475, 143.287 から約11.9km
  "taiki-gyoko": { latitude: 42.4748, longitude: 143.4317, basis: "浜大樹（港の形）", sourceUrl: "https://maps.gsi.go.jp/#14/42.46500/143.41500/&base=std&ls=std&disp=1" },
  // 高松市浦生漁港: 34.322, 133.982 から約11.0km
  "takamatsu-uryuu-port": { latitude: 34.3636, longitude: 134.0906, basis: "浦生（集落名と港の防波堤）", sourceUrl: "https://maps.gsi.go.jp/#14/34.36124/134.09800/&base=std&ls=std&disp=1" },
  // 天王海岸サーフ: 39.813, 139.873 から約12.3km
  "tennou-kaigan-surf6": { latitude: 39.8406, longitude: 140.0122, basis: "潟上市天王の海岸（出戸浜駅からの道の先）", sourceUrl: "https://maps.gsi.go.jp/#14/39.85000/139.99500/&base=std&ls=std&disp=1" },
  // 富来漁港: 36.955, 136.677 から約21.3km
  "togi-gyokou": { latitude: 37.1456, longitude: 136.6994, basis: "富来漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/37.1450/136.7150/&base=std&ls=std&disp=1" },
  // 泊漁港: 35.587, 134.342 から約37.5km
  "tomari-port-tottori": { latitude: 35.5141, longitude: 133.9375, basis: "泊漁港", sourceUrl: "https://maps.gsi.go.jp/#15/35.51700/133.94200/&base=std&ls=std&disp=1" },
  // 富来漁港: 33.538, 131.573 から約15.0km
  "tomiku-gyokou-a12": { latitude: 33.6029, longitude: 131.7145, basis: "国東港（富来）", sourceUrl: "https://maps.gsi.go.jp/#14/33.59800/131.69500/&base=std&ls=std&disp=1" },
  // 鞆浦漁港: 33.687, 134.359 から約10.5km
  "tomoura-gyokou-a11": { latitude: 33.5929, longitude: 134.3622, basis: "鞆奥漁港（鞆浦）", sourceUrl: "https://maps.gsi.go.jp/#14/33.59046/134.35977/&base=std&ls=std&disp=1" },
  // 都志港: 34.38, 134.65 から約12.6km
  "toshi-ko": { latitude: 34.4143, longitude: 134.7804, basis: "都志港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#14/34.4030/134.7780/&base=std&ls=std&disp=1" },
  // 豊頃町大津漁港: 42.558, 143.492 から約17.9km
  "toyokoro-ootsu-port-a12": { latitude: 42.6769, longitude: 143.6397, basis: "大津漁港", sourceUrl: "https://maps.gsi.go.jp/#14/42.67600/143.65000/&base=std&ls=std&disp=1" },
  // 豊岡港: 35.544, 134.812 から約11.6km
  "toyooka-kou-k8": { latitude: 35.6469, longitude: 134.8296, basis: "津居山港（瀬戸側）", sourceUrl: "https://maps.gsi.go.jp/#14/35.65390/134.82500/&base=std&ls=std&disp=1" },
  // 豊浦漁港: 42.439077, 140.328502 から約34.9km
  "toyoura-gyokou": { latitude: 42.582, longitude: 140.7073, basis: "豊浦漁港", sourceUrl: "https://maps.gsi.go.jp/#14/42.58000/140.70900/&base=std&ls=std&disp=1" },
  // つがる市出来島海岸サーフ: 40.985, 140.252 から約15.4km
  "tsugaru-dekishima-surf-a12": { latitude: 40.848, longitude: 140.2774, basis: "木造出来島", sourceUrl: "https://maps.gsi.go.jp/#14/40.84700/140.27500/&base=std&ls=std&disp=1" },
  // 津久見・四浦半島: 33.07, 131.862 から約11.6km
  "tsukumi-yonoura-hanto-s8": { latitude: 33.0782, longitude: 131.9859, basis: "四浦（摺木・松ヶ浦）", sourceUrl: "https://maps.gsi.go.jp/#14/33.08500/131.98500/&base=std&ls=std&disp=1" },
  // 敦賀港・鞠山海釣り公園: 35.625, 136.085 から約6.0km
  "tsuruga-mariyama-park-a10": { latitude: 35.6786, longitude: 136.074, basis: "鞠山95番地（敦賀観光協会の案内の住所）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=福井県敦賀市鞠山95" },
  // 敦賀・松原海岸: 35.702779, 135.973411 から約8.8km
  "tsuruga-matsubara-kaigan": { latitude: 35.6571, longitude: 136.0526, basis: "気比の松原", sourceUrl: "https://maps.gsi.go.jp/#13/35.66334/136.04406/&base=std&ls=std&disp=1" },
  // 敦賀・名子海岸: 35.702779, 135.973411 から約6.1km
  "tsuruga-nago-kaigan-fukui": { latitude: 35.6761, longitude: 136.0322, basis: "名子", sourceUrl: "https://maps.gsi.go.jp/#15/35.6750/136.0350/&base=std&ls=std&disp=1" },
  // 敦賀新港（鞠山海遊パーク）: 35.673, 136.082 から約1.0km
  "tsuruga-shinkou-mariyama-e8": { latitude: 35.6786, longitude: 136.074, basis: "鞠山95番地（敦賀観光協会の案内の住所）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=福井県敦賀市鞠山95" },
  // 鶴岡市大岩川漁港: 38.735, 139.725 から約19.1km
  "tsuruoka-oiwagawa-port-a13": { latitude: 38.6099, longitude: 139.5748, basis: "大岩川・宮名・金比羅岩（小さな港の形）", sourceUrl: "https://maps.gsi.go.jp/#16/38.60750/139.57450/&base=std&ls=std&disp=1" },
  // 鶴岡三瀬漁港: 38.837, 139.751 から約16.7km
  "tsuruoka-sanze-gyokou-e8": { latitude: 38.7041, longitude: 139.6604, basis: "三瀬・釜谷（小さな港の形）", sourceUrl: "https://maps.gsi.go.jp/#16/38.70500/139.66000/&base=std&ls=std&disp=1" },
  // 鶴岡市三瀬漁港北堤防: 38.818, 139.808 から約18.0km
  "tsuruoka-sanze-north-breakwater-a13": { latitude: 38.7042, longitude: 139.6601, basis: "三瀬・釜谷（小さな港の突堤）", sourceUrl: "https://maps.gsi.go.jp/#16/38.70500/139.66000/&base=std&ls=std&disp=1" },
  // 鶴岡市早田海岸サーフ: 38.835, 139.845 から約39.0km
  "tsuruoka-wasada-surf-a13": { latitude: 38.569, longitude: 139.552, basis: "早田", sourceUrl: "https://maps.gsi.go.jp/#15/38.57200/139.55500/&base=std&ls=std&disp=1" },
  // 鶴岡市由良漁港北堤防: 38.845, 139.828 から約18.6km
  "tsuruoka-yura-north-breakwater-a13": { latitude: 38.7204, longitude: 139.6841, basis: "由良漁港・白山島", sourceUrl: "https://maps.gsi.go.jp/#14/38.71300/139.67500/&base=std&ls=std&disp=1" },
  // 鶴岡市由良漁港: 38.7514, 139.8172 から約12.2km
  "tsuruoka-yura-port": { latitude: 38.7188, longitude: 139.6827, basis: "由良漁港", sourceUrl: "https://maps.gsi.go.jp/#14/38.71300/139.67500/&base=std&ls=std&disp=1" },
  // 宇土・長部田海床路: 32.662242, 130.522698 から約7.1km
  "uto-nagabeta-kaishouro-s8": { latitude: 32.7033, longitude: 130.5804, basis: "長部田（海へ延びる道の表示）", sourceUrl: "https://maps.gsi.go.jp/#14/32.70500/130.60500/&base=std&ls=std&disp=1" },
  // 和田港: 35.274261, 139.852914 から約30.3km
  "wada-port-chiba": { latitude: 35.0354, longitude: 140.0139, basis: "和田漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#15/35.0400/140.0230/&base=std&ls=std&disp=1" },
  // 和歌山マリーナシティ: 34.176, 135.147 から約3.6km
  "wakayama-marina-city": { latitude: 34.1539, longitude: 135.1757, basis: "毛見1527番地（公式の住所）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=和歌山県和歌山市毛見1527" },
  // 和歌山マリーナシティ海釣り公園: 34.188, 135.162 から約4.0km
  "wakayama-marina-tsuuri-k8": { latitude: 34.1539, longitude: 135.1757, basis: "毛見1527番地（公式の住所）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=和歌山県和歌山市毛見1527" },
  // 脇田海釣り桟橋: 33.887, 130.621 から約11.3km
  "wakita-fishing-pier": { latitude: 33.9348, longitude: 130.7285, basis: "八幡岬から延びる桟橋の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/33.94200/130.71800/&base=std&ls=std&disp=1" },
  // 早田漁港: 38.644, 139.668 から約12.6km
  "wasada-port-a10": { latitude: 38.5733, longitude: 139.5547, basis: "早田（集落前の小さな突堤と岸壁）", sourceUrl: "https://maps.gsi.go.jp/#15/38.57200/139.55500/&base=std&ls=std&disp=1" },
  // 山口市・秋穂二島港: 33.945, 131.52 から約12.1km
  "yamaguchi-aio-futajima-kou": { latitude: 34.0069, longitude: 131.4117, basis: "秋穂二島・長浜の港（沖に「山口東港」）", sourceUrl: "https://maps.gsi.go.jp/#15/34.00200/131.40500/&base=std&ls=std&disp=1" },
  // 米山海岸: 37.376869, 138.554584 から約12.7km
  "yoneyama-kaigan": { latitude: 37.3176, longitude: 138.4316, basis: "米山町／米山駅", sourceUrl: "https://maps.gsi.go.jp/#15/37.3180/138.4300/&base=std&ls=std&disp=1" },
  // 四浦漁港: 33.072, 131.881 から約10.0km
  "yonoura-gyokou-a10": { latitude: 33.0689, longitude: 131.9886, basis: "四浦漁港（落ノ浦）", sourceUrl: "https://maps.gsi.go.jp/#14/33.08500/131.98500/&base=std&ls=std&disp=1" },
  // 由利本荘市松ヶ崎海岸: 39.358, 139.968 から約16.5km
  "yurihonjo-matsugasaki-surf-a12": { latitude: 39.4941, longitude: 140.0438, basis: "松ヶ崎・松ヶ崎町", sourceUrl: "https://maps.gsi.go.jp/#14/39.48500/140.05000/&base=std&ls=std&disp=1" },
  // 由利本荘市道川港堤防: 39.285, 139.998 から約28.9km
  "yurihonjo-michikawa-breakwater-a13": { latitude: 39.542, longitude: 140.0478, basis: "道の駅（岩城）前の橋でつながる島形の港", sourceUrl: "https://maps.gsi.go.jp/#14/39.55500/140.06000/&base=std&ls=std&disp=1" },
  // ---- 2026-12-31 追加（147か所）。名前と住所のどちらからも5km以上離れていたもの。docs/spot-location-audit-2026-12-31.md ----
  // 英虞湾 御座漁港: 34.281, 136.842 から約6.8km
  "agobay-goza-gyokou": { latitude: 34.2776, longitude: 136.7681, basis: "御座漁港（錨記号）、西側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/34.2700/136.7650/&base=std&ls=std&disp=1" },
  // 愛南町・久良港: 32.955, 132.488 から約5.9km
  "ainan-hisayoshi-kou": { latitude: 32.9424, longitude: 132.5496, basis: "久良・真浦の港、南の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/32.9350/132.5437/&base=std&ls=std&disp=1" },
  // 相島漁港堤防: 33.717851, 130.423829 から約7.0km
  "ainoshima-gyoko-teibo": { latitude: 33.7585, longitude: 130.3658, basis: "相島漁港（錨記号）の内側の堤防", sourceUrl: "https://maps.gsi.go.jp/#15/33.7580/130.3680/&base=std&ls=std&disp=1" },
  // 相島漁港: 33.718, 130.424 から約7.0km
  "ainoshima-gyokou-s8": { latitude: 33.7572, longitude: 130.3644, basis: "相島漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/33.7580/130.3680/&base=std&ls=std&disp=1" },
  // 山口・阿知須漁港: 34, 131.45 から約8.0km
  "ajisu-gyokou-w6": { latitude: 34.0013, longitude: 131.3637, basis: "阿知須・小古郷南の港の岸壁（井関川の河口）", sourceUrl: "https://maps.gsi.go.jp/#16/34.0020/131.3650/&base=std&ls=std&disp=1" },
  // 赤穂・福浦: 34.754, 134.388 から約4.9km
  "ako-fukuura": { latitude: 34.738, longitude: 134.338, basis: "福浦・八軒屋と五軒屋の前の、海に面した堤防の中ほど", sourceUrl: "https://maps.gsi.go.jp/#16/34.7370/134.3390/&base=std&ls=std&disp=1" },
  // 余部漁港: 35.665, 134.63 から約6.2km
  "amarube-gyoko": { latitude: 35.6533, longitude: 134.5633, basis: "余部の湾の東側の港、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/35.6520/134.5600/&base=std&ls=std&disp=1" },
  // 天津港: 35.0917, 140.1333 から約4.4km
  "amatsu-kou": { latitude: 35.1232, longitude: 140.1626, basis: "天津漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/35.1230/140.1620/&base=std&ls=std&disp=1" },
  // 浅川漁港: 33.595, 134.345 から約3.8km
  "asakawa-gyokou-kaiyo-a13": { latitude: 33.6251, longitude: 134.3643, basis: "浅川港（錨記号）、浅川の集落の東の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/33.6260/134.3640/&base=std&ls=std&disp=1" },
  // 芦北・計石港: 32.343, 130.519 から約6.0km
  "ashikita-hakaishi-kou-s8": { latitude: 32.2993, longitude: 130.4823, basis: "計石の集落前の港（佐敷港の錨記号）", sourceUrl: "https://maps.gsi.go.jp/#15/32.3000/130.4850/&base=std&ls=std&disp=1" },
  // 佐野漁港（淡路島）: 34.52, 134.915 から約6.9km
  "awaji-sano-gyoko": { latitude: 34.4607, longitude: 134.9366, basis: "佐野・中浜の前の港、東の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/34.4600/134.9360/&base=std&ls=std&disp=1" },
  // 粟島: 34.23, 133.58 から約5.9km
  "awashima-kagawa-w6": { latitude: 34.2632, longitude: 133.6301, basis: "粟島の南東の海岸、満の集落の南の岩場", sourceUrl: "https://maps.gsi.go.jp/#15/34.2700/133.6330/&base=std&ls=std&disp=1" },
  // 越前・河野漁港: 35.858, 136.004 から約7.0km
  "echizen-kouno-gyokou": { latitude: 35.8247, longitude: 136.0692, basis: "河野の集落の前の小さな港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/35.8230/136.0710/&base=std&ls=std&disp=1" },
  // 越前・左右漁港: 35.932, 135.956 から約6.1km
  "echizen-soyu-gyokou": { latitude: 35.9868, longitude: 135.9625, basis: "左右（そう）の集落の前の港", sourceUrl: "https://maps.gsi.go.jp/#15/35.9853/135.9700/&base=std&ls=std&disp=1" },
  // 江名港: 36.905, 140.921 から約7.9km
  "ena-kou": { latitude: 36.9689, longitude: 140.9592, basis: "江名港（錨記号）の西側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/36.9680/140.9610/&base=std&ls=std&disp=1" },
  // 日置・吹上浜: 31.55, 130.3 から約6.0km
  "fukiage-hama-hioki-w6": { latitude: 31.4978, longitude: 130.3168, basis: "吹上浜、吹上町入来の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/31.5000/130.3300/&base=std&ls=std&disp=1" },
  // 福江島・荒川港: 32.699, 128.838 から約15.9km
  "fukuejima-arakawa-a10": { latitude: 32.6684, longitude: 128.6724, basis: "荒川漁港（錨記号）、玉之浦町荒川", sourceUrl: "https://maps.gsi.go.jp/#14/32.6698/128.6700/&base=std&ls=std&disp=1" },
  // 福岡市海づり公園: 33.615, 130.281 から約4.8km
  "fukuoka-umizuri-koen": { latitude: 33.6272, longitude: 130.2311, basis: "小田の海岸から沖へ出たT字の桟橋（縄瀬の北）", sourceUrl: "https://maps.gsi.go.jp/#15/33.6295/130.2159/&base=std&ls=std&disp=1" },
  // 吹浦漁港: 39.001, 139.856 から約7.7km
  "fukura-gyokou": { latitude: 39.0693, longitude: 139.8727, basis: "吹浦の西浜、月光川の河口の南の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/39.0740/139.8750/&base=std&ls=std&disp=1" },
  // 布施漁港: 36.235, 133.355 から約6.7km
  "fuse-gyokou-oki-a13": { latitude: 36.2951, longitude: 133.3608, basis: "布施の集落の東の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/36.2980/133.3650/&base=std&ls=std&disp=1" },
  // 御座漁港: 34.264, 136.875 から約10.0km
  "goza-gyokou-a13": { latitude: 34.2776, longitude: 136.7681, basis: "御座漁港（錨記号）、西側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/34.2700/136.7650/&base=std&ls=std&disp=1" },
  // 萩・大島漁港: 34.48, 131.34 から約6.4km
  "hagi-oshima-gyokou-w6": { latitude: 34.4895, longitude: 131.409, basis: "大島・本村の港、南の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/34.4980/131.4104/&base=std&ls=std&disp=1" },
  // 萩生港: 35.284, 139.808 から約9.6km
  "hagyu-kou": { latitude: 35.1986, longitude: 139.8266, basis: "萩生（萩生新町）の港の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/35.1980/139.8330/&base=std&ls=std&disp=1" },
  // 浜詰海岸: 35.73, 134.937 から約7.8km
  "hamadzume-kaigan-a10": { latitude: 35.6637, longitude: 134.9648, basis: "浜詰の町の前の砂浜の中ほど（波打ち際）", sourceUrl: "https://maps.gsi.go.jp/#15/35.6710/134.9720/&base=std&ls=std&disp=1" },
  // 浜益漁港: 43.558, 141.302 から約8.2km
  "hamamasu-gyoko": { latitude: 43.6038, longitude: 141.3822, basis: "浜益漁港（浜益）（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/43.6035/141.3805/&base=std&ls=std&disp=1" },
  // 浜島漁港: 34.326, 136.8 から約5.0km
  "hamashima-gyokou-mie": { latitude: 34.2973, longitude: 136.7586, basis: "浜島港（錨記号）、灯台のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/34.3000/136.7550/&base=std&ls=std&disp=1" },
  // 浜詰漁港: 35.705, 135.015 から約5.8km
  "hamazume-gyoko": { latitude: 35.6727, longitude: 134.9653, basis: "浜詰の北の岬（大島の向かい、神社のそば）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/35.6720/134.9670/&base=std&ls=std&disp=1" },
  // 辺野古漁港: 26.532, 127.935 から約10.1km
  "henoko-gyokou-a10": { latitude: 26.5192, longitude: 128.035, basis: "辺野古の集落の南の港、東側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/26.5170/128.0340/&base=std&ls=std&disp=1" },
  // 国頭・辺土名漁港: 26.73, 128.15 から約3.3km
  "hentona-gyokou-kunigami-w6": { latitude: 26.7482, longitude: 128.1767, basis: "辺土名の集落の北の港", sourceUrl: "https://maps.gsi.go.jp/#15/26.7420/128.1780/&base=std&ls=std&disp=1" },
  // 平安座漁港: 26.337, 127.872 から約8.4km
  "henza-gyokou-a11": { latitude: 26.3365, longitude: 127.9558, basis: "与那城平安座の集落の南、浜比嘉大橋の東の港", sourceUrl: "https://maps.gsi.go.jp/#15/26.3370/127.9560/&base=std&ls=std&disp=1" },
  // 日振島: 33.157, 132.373 から約7.6km
  "hiburi-shima-ehime": { latitude: 33.1709, longitude: 132.2931, basis: "日振島・明海の海岸（郵便局の南）", sourceUrl: "https://maps.gsi.go.jp/#14/33.1692/132.2871/&base=std&ls=std&disp=1" },
  // 比井漁港: 33.872, 135.105 から約5.6km
  "hii-gyokou": { latitude: 33.918, longitude: 135.08, basis: "比井の集落の前の港、西の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/33.9180/135.0820/&base=std&ls=std&disp=1" },
  // 日間賀島漁港: 34.685, 136.945 から約5.7km
  "himakajima-gyoko": { latitude: 34.7067, longitude: 137.0015, basis: "日間賀漁港（錨記号）の岸壁、島の北側", sourceUrl: "https://maps.gsi.go.jp/#15/34.7052/137.0056/&base=std&ls=std&disp=1" },
  // 日間賀島 西港: 34.708, 136.915 から約7.5km
  "himakajima-nishi-ko": { latitude: 34.7021, longitude: 136.9963, basis: "日間賀島の西端、西里の南西の港の岸壁（航路の破線が入る）", sourceUrl: "https://maps.gsi.go.jp/#15/34.7052/137.0056/&base=std&ls=std&disp=1" },
  // 日間賀島西港堤防: 34.687, 136.924 から約6.9km
  "himakajima-nishi-teibo": { latitude: 34.7031, longitude: 136.9963, basis: "日間賀島の西端、西里の南西の港（航路の破線が入る）の北側の堤防", sourceUrl: "https://maps.gsi.go.jp/#15/34.7052/137.0056/&base=std&ls=std&disp=1" },
  // 氷見・薮田漁港: 36.848, 136.978 から約5.1km
  "himi-yabuta-gyokou-toyama": { latitude: 36.8894, longitude: 137.0021, basis: "薮田の集落の前の港", sourceUrl: "https://maps.gsi.go.jp/#15/36.8880/136.9990/&base=std&ls=std&disp=1" },
  // 平沢海岸: 39.228, 139.918 から約8.7km
  "hirasawa-beach-a11": { latitude: 39.296, longitude: 139.9671, basis: "平沢漁港の東、琴浦の前の砂浜", sourceUrl: "https://maps.gsi.go.jp/#15/39.2900/139.9550/&base=std&ls=std&disp=1" },
  // 鉾田・大竹海岸南側サーフ: 36.145, 140.635 から約5.0km
  "hokota-otake-south-surf-a13": { latitude: 36.1554, longitude: 140.5806, basis: "大竹の海岸の南側、鹿島灘海浜公園の北", sourceUrl: "https://maps.gsi.go.jp/#14/36.1620/140.5850/&base=std&ls=std&disp=1" },
  // 保戸島漁港: 33.037, 131.983 から約7.7km
  "hotojima-gyokou-a12": { latitude: 33.103, longitude: 132.0063, basis: "保戸島漁港（錨記号）、郵便局前の堤防の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/33.1043/132.0110/&base=std&ls=std&disp=1" },
  // 稲童漁港: 33.735, 131.055 から約4.0km
  "inado-gyokou-a13": { latitude: 33.7036, longitude: 131.0337, basis: "稲童浜の港（灯台の記号）", sourceUrl: "https://maps.gsi.go.jp/#15/33.6969/131.0350/&base=std&ls=std&disp=1" },
  // 石垣島・白保海岸: 24.345, 124.218 から約2.9km
  "ishigaki-shiraho-kaigan": { latitude: 24.3533, longitude: 124.2449, basis: "白保の集落の東の海岸", sourceUrl: "https://maps.gsi.go.jp/#14/24.3700/124.2451/&base=std&ls=std&disp=1" },
  // 地頭方港: 34.6985, 138.1425 から約9.1km
  "jitoukata-port": { latitude: 34.6309, longitude: 138.1994, basis: "地頭方の集落の東の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/34.6365/138.1950/&base=std&ls=std&disp=1" },
  // 海陽町・大里海岸: 33.58, 134.32 から約5.6km
  "kaiyo-osato-kaigan-w6": { latitude: 33.6084, longitude: 134.3699, basis: "大里・松原の前の砂浜（海岸の中ほどの波打ち際）", sourceUrl: "https://maps.gsi.go.jp/#16/33.6110/134.3670/&base=std&ls=std&disp=1" },
  // 香々地漁港: 33.596, 131.549 から約9.1km
  "kakaji-gyokou-a10": { latitude: 33.675, longitude: 131.5231, basis: "香々地漁港（錨記号）、宮岬の東の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/33.6740/131.5250/&base=std&ls=std&disp=1" },
  // 掛川・大須賀海岸: 34.649, 138.047 から約5.1km
  "kakegawa-osuka-kaigan": { latitude: 34.6624, longitude: 137.9936, basis: "掛川市大渕・沖之須の南の海岸（旧大須賀町の海岸の中ほど）", sourceUrl: "https://maps.gsi.go.jp/#14/34.6550/138.0000/&base=std&ls=std&disp=1" },
  // 上川口漁港: 33.025, 133.005 から約5.2km
  "kamikawaguchi-gyokou-a13": { latitude: 33.0387, longitude: 133.058, basis: "上川口港（錨記号）、中央の突堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/33.0370/133.0580/&base=std&ls=std&disp=1" },
  // 鐘崎漁港堤防: 33.812, 130.508 から約8.2km
  "kanezaki-gyoko-teibo": { latitude: 33.8836, longitude: 130.5272, basis: "鐘崎漁港（錨記号）、京泊から南へ出る西側の防波堤の中ほど", sourceUrl: "https://maps.gsi.go.jp/#15/33.8870/130.5260/&base=std&ls=std&disp=1" },
  // 鐘崎漁港: 33.836, 130.491 から約6.1km
  "kanezaki-gyokou": { latitude: 33.8807, longitude: 130.5289, basis: "鐘崎漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/33.8870/130.5260/&base=std&ls=std&disp=1" },
  // 鐘崎漁港西波止: 33.83, 130.493 から約6.9km
  "kanezaki-gyokou-nishi-hato": { latitude: 33.8853, longitude: 130.5268, basis: "鐘崎漁港（錨記号）、京泊から南へ出る西側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/33.8870/130.5260/&base=std&ls=std&disp=1" },
  // 鹿川漁港: 34.185, 132.395 から約4.5km
  "kanogawa-gyokou-a13": { latitude: 34.19, longitude: 132.4439, basis: "鹿川港（錨記号）、能美町鹿川の東岸の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/34.1880/132.4420/&base=std&ls=std&disp=1" },
  // 鹿島灘・下津海岸: 36.052, 140.625 から約8.8km
  "kashimanada-shimotsu-a11": { latitude: 35.9797, longitude: 140.6659, basis: "下津（おりつ）の集落の前の海岸", sourceUrl: "https://maps.gsi.go.jp/#15/35.9799/140.6720/&base=std&ls=std&disp=1" },
  // 神集島: 33.54, 129.91 から約5.1km
  "kashiwajima-saga-w6": { latitude: 33.5379, longitude: 129.9648, basis: "神集島・宮崎（神集島漁港の入口の岬）", sourceUrl: "https://maps.gsi.go.jp/#14/33.5380/129.9650/&base=std&ls=std&disp=1" },
  // 柏崎・荒浜漁港: 37.358, 138.548 から約6.8km
  "kashiwazaki-arahama-gyokou-a13": { latitude: 37.4129, longitude: 138.5811, basis: "荒浜の集落の前の港", sourceUrl: "https://maps.gsi.go.jp/#15/37.4107/138.5904/&base=std&ls=std&disp=1" },
  // 片浜海岸（中田島砂丘）: 34.675, 137.751 から約2.0km
  "katahama-nakatajima": { latitude: 34.6584, longitude: 137.7441, basis: "中田島砂丘の南東の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/34.6720/137.7450/&base=std&ls=std&disp=1" },
  // 川之石港: 33.438, 132.373 から約4.5km
  "kawanoishi-kou-a12": { latitude: 33.4745, longitude: 132.3942, basis: "川之石港（錨記号）、保内町川之石の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/33.4800/132.3950/&base=std&ls=std&disp=1" },
  // 西条・河原津海岸: 33.92, 133.08 から約6.4km
  "kawaratsu-kaigan-w6": { latitude: 33.9757, longitude: 133.0625, basis: "河原津の集落の北の砂浜（海岸の中ほどの波打ち際）", sourceUrl: "https://maps.gsi.go.jp/#16/33.9760/133.0640/&base=std&ls=std&disp=1" },
  // 川棚温泉・川棚港: 34.23, 130.93 から約8.1km
  "kawatana-kou-w6": { latitude: 34.1586, longitude: 130.9123, basis: "豊浦町川棚・松谷の港（川棚川の河口、灯台の記号）", sourceUrl: "https://maps.gsi.go.jp/#15/34.1560/130.9130/&base=std&ls=std&disp=1" },
  // 木更津港: 35.3597, 139.8222 から約9.0km
  "kisarazu-kou": { latitude: 35.3824, longitude: 139.9179, basis: "木更津の内港、富士見三丁目の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/35.3780/139.9120/&base=std&ls=std&disp=1" },
  // 小岩川漁港: 38.638, 139.568 から約5.2km
  "koiwagawa-gyokou6": { latitude: 38.5913, longitude: 139.564, basis: "小岩川の集落の前の港", sourceUrl: "https://maps.gsi.go.jp/#15/38.5861/139.5650/&base=std&ls=std&disp=1" },
  // 蒋淵漁港: 33.147, 132.381 から約6.0km
  "komobuci-gyokou-a12": { latitude: 33.1966, longitude: 132.4068, basis: "蒋淵・豊の浦／宮市の集落の前の岸壁（郵便局のそば）", sourceUrl: "https://maps.gsi.go.jp/#16/33.1980/132.4080/&base=std&ls=std&disp=1" },
  // 金浦漁港: 39.178, 139.903 から約8.8km
  "konoura-gyokou6": { latitude: 39.2572, longitude: 139.9106, basis: "金浦漁港（錨記号）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/39.2580/139.9120/&base=std&ls=std&disp=1" },
  // 河野海岸: 35.81, 135.985 から約7.9km
  "kouno-kaigan-e8": { latitude: 35.8227, longitude: 136.0712, basis: "河野の集落の前の砂浜、河野川の河口の北", sourceUrl: "https://maps.gsi.go.jp/#16/35.8230/136.0710/&base=std&ls=std&disp=1" },
  // 子浦港: 34.634, 138.818 から約4.8km
  "koura-port": { latitude: 34.6678, longitude: 138.7856, basis: "子浦の集落の南端、防波堤の付け根（湾の名前は妻良漁港）", sourceUrl: "https://maps.gsi.go.jp/#15/34.6700/138.7900/&base=std&ls=std&disp=1" },
  // 河和港堤防: 34.755, 136.975 から約5.8km
  "kowa-ko-teibo": { latitude: 34.7756, longitude: 136.9169, basis: "河和港（錨記号）、南の灯台のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/34.7730/136.9130/&base=std&ls=std&disp=1" },
  // 熊本港堤防: 32.788, 130.649 から約6.1km
  "kumamoto-port-breakwater": { latitude: 32.7627, longitude: 130.5914, basis: "熊本港（錨記号）、新港一丁目、熊本港大橋の南の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/32.7647/130.5920/&base=std&ls=std&disp=1" },
  // 国東・富来港: 33.566, 131.618 から約9.9km
  "kunisaki-tomiku-kou-s8": { latitude: 33.6047, longitude: 131.7144, basis: "国東港（富来）（錨記号）、北側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/33.6050/131.7140/&base=std&ls=std&disp=1" },
  // 黒崎の鼻: 35.162, 139.595 から約3.0km
  "kurosaki-no-hana": { latitude: 35.1832, longitude: 139.6146, basis: "黒崎の鼻（地図の表示）の先端", sourceUrl: "https://maps.gsi.go.jp/#15/35.1820/139.6120/&base=std&ls=std&disp=1" },
  // 黒島漁港: 33.983, 133.234 から約10.6km
  "kuroshima-gyokou-niihama-a12": { latitude: 33.9841, longitude: 133.3484, basis: "黒島（二）の集落の南の港、東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/33.9850/133.3480/&base=std&ls=std&disp=1" },
  // 許田漁港: 26.587, 127.972 から約5.2km
  "kyoda-gyokou-a12": { latitude: 26.5412, longitude: 127.9613, basis: "許田ICのそば、湖辺底の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/26.5430/127.9630/&base=std&ls=std&disp=1" },
  // 許田漁港堤防: 26.585, 127.965 から約4.8km
  "kyoda-gyokou-teihou-a13": { latitude: 26.5418, longitude: 127.9619, basis: "許田ICのそば、湖辺底の港の堤防", sourceUrl: "https://maps.gsi.go.jp/#16/26.5430/127.9630/&base=std&ls=std&disp=1" },
  // 松浜漁港: 37.945, 139.075 から約5.6km
  "matsuhama-gyokou-a11": { latitude: 37.9551, longitude: 139.1377, basis: "松浜（七）の前、阿賀野川河口の東岸の船だまり", sourceUrl: "https://maps.gsi.go.jp/#16/37.9570/139.1370/&base=std&ls=std&disp=1" },
  // 三浜漁港: 35.547, 135.487 から約8.2km
  "mihama-gyokou-maizuru-a9": { latitude: 35.5599, longitude: 135.3983, basis: "竜宮浜漁港（錨記号）、三浜寄りの南の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/35.5605/135.3970/&base=std&ls=std&disp=1" },
  // 美浜・早瀬漁港: 35.578, 135.944 から約5.6km
  "mihama-hayase-gyokou": { latitude: 35.6189, longitude: 135.9078, basis: "早瀬漁港（錨記号）、灯台のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/35.6180/135.9040/&base=std&ls=std&disp=1" },
  // 三崎港: 33.35, 132.1 から約4.8km
  "misaki-kou-ehime-w6": { latitude: 33.3907, longitude: 132.118, basis: "三崎港（錨記号）、三崎のアコウの南の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/33.3900/132.1230/&base=std&ls=std&disp=1" },
  // 三隅港: 34.87, 132.01 から約12.2km
  "misumi-kou-shimane-w6": { latitude: 34.7837, longitude: 131.9283, basis: "三隅港（錨記号）、松原の前の埋立地の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/34.7870/131.9250/&base=std&ls=std&disp=1" },
  // 三豊・粟島港: 34.222, 133.615 から約5.3km
  "mitoyo-awashima-kou-c8": { latitude: 34.2678, longitude: 133.6319, basis: "粟島港（錨記号）、西の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/34.2700/133.6330/&base=std&ls=std&disp=1" },
  // 宮海海岸: 38.887, 139.853 から約10.2km
  "miyaumi-beach-a10": { latitude: 38.9778, longitude: 139.8365, basis: "宮海の集落の西の海岸", sourceUrl: "https://maps.gsi.go.jp/#14/38.9653/139.8350/&base=std&ls=std&disp=1" },
  // 紋別港: 44.353, 143.355 から約0.4km
  "monbetsu-port": { latitude: 44.35, longitude: 143.3586, basis: "紋別港（錨記号）の北側、港町の岸壁（紋別海上保安部の前）", sourceUrl: "https://maps.gsi.go.jp/#15/44.3500/143.3600/&base=std&ls=std&disp=1" },
  // 師崎港堤防: 34.6467, 136.9812 から約5.6km
  "morozaki-ko-teibo": { latitude: 34.6969, longitude: 136.9742, basis: "師崎港（錨記号）、羽豆岬のつけ根から北東へ延びる防波堤", sourceUrl: "https://maps.gsi.go.jp/#15/34.6980/136.9750/&base=std&ls=std&disp=1" },
  // 虫明港: 34.649, 134.186 から約4.6km
  "mushiake-kou-c8": { latitude: 34.683, longitude: 134.2142, basis: "虫明漁港（錨記号）、南岸の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/34.6840/134.2165/&base=std&ls=std&disp=1" },
  // 長浜港: 33.52, 132.48 から約10.9km
  "nagahama-kou-ehime-w6": { latitude: 33.6179, longitude: 132.4855, basis: "長浜港（錨記号）、伊予長浜駅の北西の港の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/33.6170/132.4833/&base=std&ls=std&disp=1" },
  // 中浦漁港: 32.945, 132.555 から約6.0km
  "nakaura-gyokou-ainan-a13": { latitude: 32.966, longitude: 132.4959, basis: "中浦漁港（錨記号）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/32.9660/132.4940/&base=std&ls=std&disp=1" },
  // 奈多漁港堤防: 33.6512, 130.4589 から約6.9km
  "nata-port-breakwater": { latitude: 33.6944, longitude: 130.4056, basis: "奈多・三苫の海岸の港（灯台の記号）、西側の堤防の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/33.6940/130.4070/&base=std&ls=std&disp=1" },
  // 新居浜港・黒島: 33.9606, 133.2833 から約6.6km
  "niihama-kou-kuroshima": { latitude: 33.9841, longitude: 133.3484, basis: "黒島（二）の集落の南の港、東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/33.9850/133.3480/&base=std&ls=std&disp=1" },
  // 新居浜・黒島港: 33.95, 133.28 から約7.4km
  "niihama-kuroshima-w6": { latitude: 33.9841, longitude: 133.3484, basis: "黒島（二）の集落の南の港、東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/33.9850/133.3480/&base=std&ls=std&disp=1" },
  // 贄浦漁港: 34.325, 136.612 から約7.4km
  "ninoura-gyokou-a11": { latitude: 34.2792, longitude: 136.5532, basis: "贄浦漁港（錨記号）の西の埋立地の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/34.2795/136.5550/&base=std&ls=std&disp=1" },
  // 贄浦漁港堤防: 34.338, 136.632 から約9.8km
  "ninoura-teihou-a12": { latitude: 34.2783, longitude: 136.5534, basis: "贄浦漁港（錨記号）の西の埋立地の先の堤防の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/34.2795/136.5550/&base=std&ls=std&disp=1" },
  // 能登・曽々木海岸: 37.455, 137.185 から約9.6km
  "noto-sosogi-kaigan-a11": { latitude: 37.4604, longitude: 137.0771, basis: "曽々木海岸（地図の表示）、窓岩の東の水際", sourceUrl: "https://maps.gsi.go.jp/#15/37.4590/137.0780/&base=std&ls=std&disp=1" },
  // 入善 芦崎海岸: 36.922, 137.499 から約6.1km
  "nyuzen-ashizaki-kaigan": { latitude: 36.9274, longitude: 137.4304, basis: "芦崎の集落の前の海岸", sourceUrl: "https://maps.gsi.go.jp/#15/36.9260/137.4270/&base=std&ls=std&disp=1" },
  // 小橋漁港: 35.52, 135.315 から約9.0km
  "obashi-gyoko": { latitude: 35.562, longitude: 135.3998, basis: "竜宮浜漁港（錨記号）、小橋寄りの東の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/35.5605/135.3970/&base=std&ls=std&disp=1" },
  // 男鹿・戸賀漁港: 39.9425, 139.785 から約6.6km
  "oga-toga": { latitude: 39.9597, longitude: 139.7107, basis: "戸賀戸賀の集落の前、戸賀湾の北西の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/39.9590/139.7110/&base=std&ls=std&disp=1" },
  // 大浜漁港: 34.935, 136.878 から約11.6km
  "ohama-gyoko-aichi": { latitude: 34.8716, longitude: 136.9787, basis: "大浜漁港（錨記号）、碧南市", sourceUrl: "https://maps.gsi.go.jp/#16/34.8730/136.9770/&base=std&ls=std&disp=1" },
  // 宿毛・沖の島: 32.71, 132.55 から約0.4km
  "okinoshima-sukumo-w6": { latitude: 32.7115, longitude: 132.5459, basis: "沖の島・弘瀬の西の岬の磯（沖の島漁港（弘瀬）の錨記号の南）", sourceUrl: "https://maps.gsi.go.jp/#16/32.7100/132.5500/&base=std&ls=std&disp=1" },
  // 越喜来漁港: 39.052, 141.793 から約7.3km
  "okirai-gyokou6": { latitude: 39.1142, longitude: 141.8184, basis: "越喜来漁港（本港）（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/39.1130/141.8190/&base=std&ls=std&disp=1" },
  // 重茂漁港: 39.62, 142.07 から約6.1km
  "omoe-gyokou-a9": { latitude: 39.575, longitude: 142.0299, basis: "重茂漁港（錨記号）、重茂川の河口の東", sourceUrl: "https://maps.gsi.go.jp/#14/39.5800/142.0350/&base=std&ls=std&disp=1" },
  // 大井漁港: 34.475, 131.405 から約3.6km
  "ooi-gyokou-hagi-a13": { latitude: 34.4762, longitude: 131.4444, basis: "大井漁港（錨記号）、馬場・湊の港の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/34.4770/131.4450/&base=std&ls=std&disp=1" },
  // 大丹生漁港: 35.515, 135.278 から約6.3km
  "ooniu-gyokou-a11": { latitude: 35.5208, longitude: 135.3467, basis: "大丹生の集落の西の岸壁（突き出した船着き場）", sourceUrl: "https://maps.gsi.go.jp/#16/35.5210/135.3460/&base=std&ls=std&disp=1" },
  // 長部漁港: 39.008, 141.688 から約5.7km
  "osabe-port-a11": { latitude: 38.9944, longitude: 141.625, basis: "長部漁港（錨記号）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/38.9950/141.6250/&base=std&ls=std&disp=1" },
  // 大崎上島・明石漁港: 34.278, 132.932 から約9.6km
  "osakikamijima-akashi-a9": { latitude: 34.2063, longitude: 132.8741, basis: "明石・本浜の港、灯台のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/34.2150/132.8657/&base=std&ls=std&disp=1" },
  // 大竹海岸・鉾田エリア: 36.125, 140.638 から約6.7km
  "otake-kaigan-hokota-a12": { latitude: 36.1617, longitude: 140.5787, basis: "大竹の集落の前の海岸", sourceUrl: "https://maps.gsi.go.jp/#14/36.1620/140.5850/&base=std&ls=std&disp=1" },
  // 大淀港: 34.523, 136.597 から約7.5km
  "oyodo-kou": { latitude: 34.5654, longitude: 136.6611, basis: "大淀漁港（錨記号）、北の灯台のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/34.5700/136.6600/&base=std&ls=std&disp=1" },
  // 佐田岬・三崎港外堤防: 33.358, 132.068 から約5.7km
  "sadamisaki-misaki-kou-soto": { latitude: 33.3904, longitude: 132.115, basis: "三崎港（錨記号）の西側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/33.3900/132.1230/&base=std&ls=std&disp=1" },
  // 佐渡・姫津漁港: 38.033, 138.232 から約5.5km
  "sado-himezu-gyokou": { latitude: 38.0823, longitude: 138.2411, basis: "姫津漁港（錨記号）", sourceUrl: "https://maps.gsi.go.jp/#15/38.0836/138.2428/&base=std&ls=std&disp=1" },
  // 境港・美保関漁港: 35.5725, 133.2345 から約7.1km
  "sakaiminato-mihonoseki": { latitude: 35.56, longitude: 133.3109, basis: "美保関漁港（錨記号）、灯台のある東の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/35.5600/133.3085/&base=std&ls=std&disp=1" },
  // さぬき市・津田港堤防: 34.255, 134.268 から約5.2km
  "sanuki-tsuda-kou-teihou": { latitude: 34.2993, longitude: 134.25, basis: "津田港（錨記号）、津田川河口の灯台のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/34.2870/134.2550/&base=std&ls=std&disp=1" },
  // 山陽小野田・埴生港: 34, 131.1 から約4.1km
  "sanyo-onoda-habu-kou": { latitude: 34.0361, longitude: 131.0933, basis: "埴生港（錨記号）、上市の前の堤防の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/34.0320/131.0900/&base=std&ls=std&disp=1" },
  // 里波見漁港: 35.625, 135.18 から約6.0km
  "satohami-gyoko": { latitude: 35.6267, longitude: 135.2462, basis: "養老漁港（里波見）（錨記号）の岸壁の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/35.6310/135.2420/&base=std&ls=std&disp=1" },
  // 瀬戸内市・虫明港堤防: 34.645, 134.185 から約5.0km
  "setouchi-mushiake-kou": { latitude: 34.683, longitude: 134.2142, basis: "虫明漁港（錨記号）、南岸の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/34.6840/134.2165/&base=std&ls=std&disp=1" },
  // 椎谷漁港（柏崎）: 37.428, 138.578 から約6.5km
  "shiiya-gyokou-kashiwazaki-a12": { latitude: 37.4776, longitude: 138.6177, basis: "椎谷の集落の前の港", sourceUrl: "https://maps.gsi.go.jp/#15/37.4757/138.6200/&base=std&ls=std&disp=1" },
  // 四万十市・下田港堤防: 32.928, 132.928 から約6.4km
  "shimanto-shimoda-kou-teihou": { latitude: 32.9365, longitude: 132.9954, basis: "下田港（錨記号）の外側、青砂島の南の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/32.9400/132.9980/&base=std&ls=std&disp=1" },
  // 下田港: 32.937, 132.931 から約5.6km
  "shimoda-kou-shimanto-a11": { latitude: 32.9401, longitude: 132.9911, basis: "下田港（錨記号）、下田下の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/32.9400/132.9980/&base=std&ls=std&disp=1" },
  // 四万十市・下田港: 32.94, 132.93 から約5.7km
  "shimoda-kou-shimanto-w6": { latitude: 32.9401, longitude: 132.9911, basis: "下田港（錨記号）、下田下の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/32.9400/132.9980/&base=std&ls=std&disp=1" },
  // 下関市・蓋井島港: 34.042, 130.798 から約6.4km
  "shimonoseki-futaoijima-kou": { latitude: 34.0991, longitude: 130.7873, basis: "蓋井島の集落前の港、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/34.1036/130.7867/&base=std&ls=std&disp=1" },
  // 真亀海岸サーフ（真亀海水浴場前）: 35.458, 140.371 から約7.5km
  "shinseki-surf": { latitude: 35.502, longitude: 140.4331, basis: "真亀ICの北東、真亀納屋の前の海岸", sourceUrl: "https://maps.gsi.go.jp/#15/35.5020/140.4330/&base=std&ls=std&disp=1" },
  // 塩江漁港: 35.71, 135.035 から約6.8km
  "shioe-gyoko": { latitude: 35.6758, longitude: 134.9723, basis: "塩江の集落の前の港の岸壁（灯台のある入江）", sourceUrl: "https://maps.gsi.go.jp/#16/35.6720/134.9670/&base=std&ls=std&disp=1" },
  // 白保海岸: 24.328, 124.22 から約3.8km
  "shiraho-kaigan-a11": { latitude: 24.3533, longitude: 124.2449, basis: "白保の集落の東の海岸", sourceUrl: "https://maps.gsi.go.jp/#14/24.3700/124.2451/&base=std&ls=std&disp=1" },
  // 志筑港: 34.455, 134.949 から約4.7km
  "shizuki-kou": { latitude: 34.4322, longitude: 134.9055, basis: "志筑の町の前の港（津名港の内側）、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/34.4330/134.9070/&base=std&ls=std&disp=1" },
  // 周南市・粭島漁港: 33.955, 131.835 から約7.1km
  "shunan-sukukojima-gyokou": { latitude: 33.9816, longitude: 131.7651, basis: "粭島の集落の東の港、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/33.9789/131.7635/&base=std&ls=std&disp=1" },
  // 田烏漁港: 35.505, 135.805 から約4.5km
  "tagarasu-gyoko": { latitude: 35.5386, longitude: 135.8328, basis: "田烏の集落の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/35.5430/135.8340/&base=std&ls=std&disp=1" },
  // 田儀港: 35.337, 132.611 から約7.7km
  "tagi-kou-c8": { latitude: 35.2722, longitude: 132.5798, basis: "田儀港（錨記号）、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/35.2650/132.5850/&base=std&ls=std&disp=1" },
  // 田子漁港: 34.8333, 138.7167 から約5.1km
  "tago-gyokou": { latitude: 34.8055, longitude: 138.7613, basis: "田子漁港（錨記号）、道西の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/34.8060/138.7680/&base=std&ls=std&disp=1" },
  // 玉名・岱明海岸: 32.92, 130.51 から約3.2km
  "taimei-kaigan-w6": { latitude: 32.8966, longitude: 130.4901, basis: "岱明町鍋・鼈頭洲の海岸、大正開漁港（錨記号）のとなり", sourceUrl: "https://maps.gsi.go.jp/#14/32.8950/130.5150/&base=std&ls=std&disp=1" },
  // 平舘漁港: 41.09967, 140.628223 から約6.7km
  "tairadate-gyokou6": { latitude: 41.1596, longitude: 140.6398, basis: "平舘漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/41.1600/140.6400/&base=std&ls=std&disp=1" },
  // 但馬海岸・諸寄港: 35.628, 134.49 から約5.5km
  "tajima-moroyose-kou-k8": { latitude: 35.6236, longitude: 134.4291, basis: "諸寄漁港（錨記号）、西側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/35.6230/134.4320/&base=std&ls=std&disp=1" },
  // 能美島・高田港: 34.18, 132.42 から約6.3km
  "takada-kou-noumi-w6": { latitude: 34.2351, longitude: 132.4358, basis: "能美町高田の集落の前の港、灯台のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/34.2330/132.4360/&base=std&ls=std&disp=1" },
  // 種市漁港: 40.338, 141.718 から約7.6km
  "taneichi-gyokou6": { latitude: 40.4066, longitude: 141.7208, basis: "種市漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#16/40.4065/141.7215/&base=std&ls=std&disp=1" },
  // 大分・田ノ浦ビーチ: 33.26, 131.65 から約9.5km
  "tanoura-beach-oita-w6": { latitude: 33.2564, longitude: 131.5478, basis: "田ノ浦ビーチ（地図の表示）", sourceUrl: "https://maps.gsi.go.jp/#15/33.2560/131.5650/&base=std&ls=std&disp=1" },
  // 多良漁港: 33.055, 130.185 から約3.4km
  "tara-gyokou-a13": { latitude: 33.0246, longitude: 130.1813, basis: "多良駅の東、油津の港、北側の堤防の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/33.0240/130.1810/&base=std&ls=std&disp=1" },
  // 香南市・手結港: 33.55, 133.71 から約4.8km
  "tei-kou-w6": { latitude: 33.5264, longitude: 133.7528, basis: "手結港（錨記号）、西の灯台のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/33.5270/133.7560/&base=std&ls=std&disp=1" },
  // 田牛海岸: 34.632, 138.985 から約6.6km
  "toji-coast": { latitude: 34.6407, longitude: 138.9133, basis: "田牛の集落の前の砂浜", sourceUrl: "https://maps.gsi.go.jp/#15/34.6400/138.9100/&base=std&ls=std&disp=1" },
  // 常呂漁港: 44.13, 143.957 から約11.5km
  "tokoro-gyokou": { latitude: 44.1268, longitude: 144.1003, basis: "常呂漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/44.1270/144.1030/&base=std&ls=std&disp=1" },
  // 富田浜: 33.695, 135.358 から約6.5km
  "tonda-hama-a11": { latitude: 33.6436, longitude: 135.3907, basis: "富田川河口の西の砂浜（地図の表示は「中大浜」）の中ほど", sourceUrl: "https://maps.gsi.go.jp/#16/33.6430/135.3890/&base=std&ls=std&disp=1" },
  // 土佐清水・松尾漁港: 32.78, 132.953 から約6.1km
  "tosashimizu-matsuo-a9": { latitude: 32.7322, longitude: 132.9851, basis: "松尾の集落の東の港、堤防の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/32.7300/132.9830/&base=std&ls=std&disp=1" },
  // 津井漁港: 34.253, 134.645 から約9.3km
  "tsui-gyoko": { latitude: 34.3271, longitude: 134.6915, basis: "津井港（錨記号）、雁子岬の東の港の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/34.3300/134.6950/&base=std&ls=std&disp=1" },
  // 津久見・落ノ浦: 33.069019, 131.990753 から約0.2km
  "tsukumi-ochinoura-s8": { latitude: 33.0693, longitude: 131.9886, basis: "落ノ浦の港の堤防（四浦漁港の錨記号）", sourceUrl: "https://maps.gsi.go.jp/#16/33.0690/131.9900/&base=std&ls=std&disp=1" },
  // 都万港: 36.21, 133.31 から約7.1km
  "tsuma-kou-w6": { latitude: 36.1892, longitude: 133.2352, basis: "都万・釜屋の前の港、灯台のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/36.1896/133.2349/&base=std&ls=std&disp=1" },
  // 津奈木・平国港: 32.274, 130.44 から約0.7km
  "tsunagi-hirakuni-kou-s8": { latitude: 32.2704, longitude: 130.4457, basis: "平国下・平国上・長田の前の港（地図の港名は合串漁港の錨記号）", sourceUrl: "https://maps.gsi.go.jp/#16/32.2700/130.4480/&base=std&ls=std&disp=1" },
  // 常神半島・神子漁港: 35.58, 135.803 から約5.5km
  "tsunekami-miko-gyokou-e8": { latitude: 35.6228, longitude: 135.8344, basis: "神子の集落の西の堤防の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/35.6230/135.8300/&base=std&ls=std&disp=1" },
  // 敦賀・立石漁港: 35.678, 136.078 から約10.4km
  "tsuruga-tateishi-gyokou": { latitude: 35.7603, longitude: 136.0234, basis: "立石の集落の前の港、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/35.7580/136.0220/&base=std&ls=std&disp=1" },
  // 鵜原海岸: 35.131, 140.34 から約5.8km
  "ubara-kaigan-e8": { latitude: 35.1341, longitude: 140.2768, basis: "鵜原の浜の南端から明神岬へ続く岩場の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/35.1360/140.2720/&base=std&ls=std&disp=1" },
  // 内妻海岸: 33.718, 134.437 から約7.2km
  "uchizuma-kaigan-a11": { latitude: 33.66, longitude: 134.4034, basis: "内妻大橋の前の砂浜の中央（内妻川の河口）", sourceUrl: "https://maps.gsi.go.jp/#15/33.6580/134.3980/&base=std&ls=std&disp=1" },
  // 海辺つり公園: 35.2767, 139.6712 から約1.4km
  "umibe-tsuri-park": { latitude: 35.2726, longitude: 139.6859, basis: "平成町三丁目の海に面した約340mの護岸の中ほど", sourceUrl: "https://maps.gsi.go.jp/#17/35.2740/139.6860/&base=std&ls=std&disp=1" },
  // 宇佐美漁港: 34.961, 139.106 から約5.4km
  "usami-gyokou": { latitude: 35.0083, longitude: 139.0905, basis: "宇佐美漁港（錨記号）、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/35.0030/139.0850/&base=std&ls=std&disp=1" },
  // 若狭・世久見漁港: 35.5278, 135.8194 から約5.8km
  "wakasa-segumi-gyokou": { latitude: 35.5744, longitude: 135.8492, basis: "世久見の集落の前の港、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/35.5700/135.8540/&base=std&ls=std&disp=1" },
  // 脇本漁港: 32.056, 130.167 から約2.8km
  "wakimoto-gyokou-a12": { latitude: 32.0773, longitude: 130.1829, basis: "阿久根市脇本の深田の港の岸壁（番所ノ鼻の北）", sourceUrl: "https://maps.gsi.go.jp/#15/32.0780/130.1850/&base=std&ls=std&disp=1" },
  // 横須賀・猿島: 35.282, 139.638 から約5.0km
  "yokosuka-sarushima-a13": { latitude: 35.2852, longitude: 139.693, basis: "猿島（地図の表示）の西岸、桟橋の付け根", sourceUrl: "https://maps.gsi.go.jp/#15/35.2790/139.6840/&base=std&ls=std&disp=1" },
  // 温泉津漁港堤防: 35.115, 132.285 から約6.0km
  "yunotsu-gyokou-teihou-a13": { latitude: 35.0919, longitude: 132.3445, basis: "温泉津漁港（錨記号）、小浜の岸壁の脇の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#16/35.0920/132.3435/&base=std&ls=std&disp=1" },
  // ─── 2027-01-01 名前・住所と地図の位置が合わない釣り場の全国の見直し（docs/spot-location-audit-2027-01-01.md） ───
  // 阿武隈川河口: 38.028, 140.863 から約5.5km
  "abukumagawa-kakou-miyagi6": { latitude: 38.0521, longitude: 140.918, basis: "阿武隈川の河口の北岸、岩沼市寺島の新浜の南", sourceUrl: "https://maps.gsi.go.jp/#14/38.0485/140.9230/&base=std&ls=std&disp=1" },
  // 油戸漁港: 38.778, 139.748 から約5.0km
  "aburadomari-port-a11": { latitude: 38.7451, longitude: 139.7087, basis: "油戸の集落の前の小さな港の岸", sourceUrl: "https://maps.gsi.go.jp/#14/38.7418/139.7152/&base=std&ls=std&disp=1" },
  // 安曇川上流（朽木）: 35.2667, 135.8833 から約2.5km
  "adogawa-upper-kutsuki": { latitude: 35.2894, longitude: 135.8824, basis: "朽木栃生を流れる安曇川の本流の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.2915/135.8402/&base=std&ls=std&disp=1" },
  // 阿賀野川河口: 37.947, 139.123 から約1.5km
  "aganogawa-kakou-niigata": { latitude: 37.9567, longitude: 139.1356, basis: "阿賀野川の河口の東岸、松浜みなとの南の岸", sourceUrl: "https://maps.gsi.go.jp/#14/37.9628/139.1289/&base=std&ls=std&disp=1" },
  // 阿賀野川（新潟県）: 37.8583, 139.2694 から約13.2km
  "aganogawa-niigata": { latitude: 37.74, longitude: 139.2654, basis: "馬下橋の下流側、馬下の前の阿賀野川の左岸", sourceUrl: "https://maps.gsi.go.jp/#14/37.7357/139.3009/&base=std&ls=std&disp=1" },
  // 吾妻川（東吾妻町・原町地区）: 36.575, 138.835 から約0.2km
  "agatsumagawa-higashiagatsuma-haramachi-a12": { latitude: 36.5738, longitude: 138.8365, basis: "原町の東、東橋の下流の吾妻川", sourceUrl: "https://maps.gsi.go.jp/#14/36.5768/138.8210/&base=std&ls=std&disp=1" },
  // 吾妻川渓流: 36.583, 138.833 から約0.3km
  "agatsumagawa-keiryu6": { latitude: 36.5818, longitude: 138.8362, basis: "中之条の市街の南西、四万川との合流点のすぐ下流の吾妻川", sourceUrl: "https://maps.gsi.go.jp/#14/36.5768/138.8210/&base=std&ls=std&disp=1" },
  // 阿木川ダム: 35.406, 137.334 から約8.9km
  "agigawa-dam-gifu": { latitude: 35.4113, longitude: 137.4323, basis: "阿木川湖の西岸、湯壺川橋の南の岸（恵那市の側）", sourceUrl: "https://maps.gsi.go.jp/#14/35.4152/137.4363/&base=std&ls=std&disp=1" },
  // 阿字ヶ浦海岸: 36.408, 140.628 から約2.4km
  "ajigaura-kaigan6": { latitude: 36.3894, longitude: 140.615, basis: "阿字ヶ浦の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/36.3911/140.6089/&base=std&ls=std&disp=1" },
  // 網代漁港: 35.061, 139.088 から約1.3km
  "ajiro-gyokou": { latitude: 35.0492, longitude: 139.0907, basis: "網代漁港の北の防波堤（灯台記号）の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.0413/139.0792/&base=std&ls=std&disp=1" },
  // 網代港: 35.0672, 139.0789 から約2.3km
  "ajiro-port": { latitude: 35.0492, longitude: 139.0907, basis: "網代漁港の北の防波堤（灯台記号）の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.0413/139.0792/&base=std&ls=std&disp=1" },
  // 赤城大沼: 36.558, 139.183 から約0.3km
  "akagi-oonuma6": { latitude: 36.5559, longitude: 139.1801, basis: "赤城大沼（地図の名は大沼）の北東の湖面", sourceUrl: "https://maps.gsi.go.jp/#14/36.5580/139.1830/&base=std&ls=std&disp=1" },
  // 赤城白川渓流: 36.533, 139.153 から約0.4km
  "akagi-shirakawa6": { latitude: 36.5302, longitude: 139.1558, basis: "赤城白川の上流、箕輪の北東", sourceUrl: "https://maps.gsi.go.jp/#14/36.5179/139.1282/&base=std&ls=std&disp=1" },
  // 赤石川: 40.5667, 140.1333 から約6.4km
  "akaishigawa-keiryu": { latitude: 40.6229, longitude: 140.116, basis: "くろくまの滝の入口の南、赤石橋より下流の赤石川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/40.6246/140.1168/&base=std&ls=std&disp=1" },
  // 赤石川（白神山地）: 40.5758, 140.2431 から約14.4km
  "akaishigawa-shirakami": { latitude: 40.4896, longitude: 140.1164, basis: "赤石ダムより上流の赤石川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/40.4921/140.1152/&base=std&ls=std&disp=1" },
  // 赤碕漁港: 35.509, 133.692 から約3.3km
  "akasaki-gyokou-tottori": { latitude: 35.5114, longitude: 133.6556, basis: "赤碕港（錨記号）の西側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.5178/133.6054/&base=std&ls=std&disp=1" },
  // 明石海浜公園護岸: 34.652, 134.905 から約5.0km
  "akashi-kaihin-koen-gogan": { latitude: 34.6932, longitude: 134.8826, basis: "明石海浜公園の海沿いの護岸（人工島の北東側、水路に面した側）", sourceUrl: "https://maps.gsi.go.jp/#14/34.7041/134.8676/&base=std&ls=std&disp=1" },
  // 赤沢港: 34.878, 139.115 から約3.4km
  "akazawa-port": { latitude: 34.8582, longitude: 139.0873, basis: "赤沢の下入谷の海岸、小さい入り江の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.8488/139.0606/&base=std&ls=std&disp=1" },
  // 安岐漁港: 33.48, 131.632 から約9.0km
  "aki-gyokou-a10": { latitude: 33.464, longitude: 131.7269, basis: "安岐漁港（錨記号）の岸壁、安岐町下原", sourceUrl: "https://maps.gsi.go.jp/#14/33.4698/131.7236/&base=std&ls=std&disp=1" },
  // 秋神川（朝日村）: 36.055, 137.355 から約4.6km
  "akigamigawa-asahi-a11": { latitude: 36.0323, longitude: 137.3972, basis: "地理院の地名検索『秋神川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=秋神川" },
  // 秋神川・朝日エリア: 36.012, 137.356 から約5.6km
  "akigamigawa-asahi-gifu": { latitude: 35.9854, longitude: 137.4093, basis: "地理院の地名検索『秋神川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=秋神川" },
  // 秋川渓谷（あきる野）: 35.7333, 139.15 から約4.6km
  "akigawa-keikoku-akiruno": { latitude: 35.7317, longitude: 139.2012, basis: "戸倉の星竹と坂下の間の秋川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/35.7275/139.1842/&base=std&ls=std&disp=1" },
  // 秋川・戸倉渓谷: 35.735, 139.168 から約3.0km
  "akigawa-tokura-keikoku-a13": { latitude: 35.7317, longitude: 139.2012, basis: "戸倉の星竹と坂下の間の秋川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/35.7275/139.1842/&base=std&ls=std&disp=1" },
  // 秋田マリーナ周辺: 39.698, 140.028 から約10.0km
  "akita-marina-a11": { latitude: 39.7876, longitude: 140.0358, basis: "マリーナ秋田の内側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/39.7733/140.0401/&base=std&ls=std&disp=1" },
  // 秋田市雄物川河口右岸: 39.705, 140.028 から約3.3km
  "akita-omono-right-a13": { latitude: 39.6929, longitude: 140.0637, basis: "雄物川の河口の右岸（北側）の岸", sourceUrl: "https://maps.gsi.go.jp/#14/39.6962/140.0666/&base=std&ls=std&disp=1" },
  // 秋田市雄物川河口左岸: 39.695, 140.028 から約3.1km
  "akita-omonogawa-left-a12": { latitude: 39.6897, longitude: 140.0637, basis: "雄物川の河口の左岸（南側）の岸", sourceUrl: "https://maps.gsi.go.jp/#14/39.6962/140.0666/&base=std&ls=std&disp=1" },
  // 秋田下浜海岸: 39.657, 140.001 から約6.7km
  "akita-shimohama-kaigan-e8": { latitude: 39.6192, longitude: 140.0616, basis: "下浜駅の海側の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/39.6197/140.0646/&base=std&ls=std&disp=1" },
  // 太平湖: 39.8611, 140.4517 から約25.6km
  "akita-taiheiko-lake": { latitude: 40.0498, longitude: 140.6232, basis: "太平湖の北の岸、県道のそば", sourceUrl: "https://maps.gsi.go.jp/#14/40.0499/140.6291/&base=std&ls=std&disp=1" },
  // 安芸津港: 34.29, 132.82 から約2.8km
  "akitsu-kou-w6": { latitude: 34.3153, longitude: 132.8171, basis: "安芸津港（錨記号）の奥、灯台記号のある防波堤の付け根、安芸津駅の南", sourceUrl: "https://maps.gsi.go.jp/#14/34.3437/132.8007/&base=std&ls=std&disp=1" },
  // 安芸津港堤防: 34.312599, 132.816152 から約0.3km
  "akitsu-port-breakwater": { latitude: 34.3153, longitude: 132.8171, basis: "安芸津港（錨記号）の奥、灯台記号のある防波堤の付け根、安芸津駅の南", sourceUrl: "https://maps.gsi.go.jp/#14/34.3437/132.8007/&base=std&ls=std&disp=1" },
  // 秋谷漁港: 35.209, 139.587 から約3.1km
  "akiya-gyokou": { latitude: 35.2351, longitude: 139.5997, basis: "秋谷（一）の西、防波堤のある港の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.2216/139.6408/&base=std&ls=std&disp=1" },
  // 秋山川（佐野市・葛生地区）: 36.425, 139.618 から約14.8km
  "akiyamagawa-sano-kuzuu-a11": { latitude: 36.5309, longitude: 139.5182, basis: "地理院の地名検索『秋山川』（秋山町から0.4kmの川の点）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=秋山川" },
  // 安家川河口: 39.888, 141.848 から約18.7km
  "akkagawa-river-a11": { latitude: 40.0562, longitude: 141.8492, basis: "安家川の河口、国道45号の橋の近くの水面", sourceUrl: "https://maps.gsi.go.jp/#14/40.0563/141.8504/&base=std&ls=std&disp=1" },
  // 赤穂御崎: 34.721, 134.378 から約2.9km
  "ako-misaki": { latitude: 34.7269, longitude: 134.4092, basis: "御崎の岬の先、神社の南の磯", sourceUrl: "https://maps.gsi.go.jp/#14/34.7330/134.4010/&base=std&ls=std&disp=1" },
  // 赤穂御崎護岸: 34.719, 134.357 から約4.6km
  "ako-misaki-gogan-a12": { latitude: 34.7288, longitude: 134.4064, basis: "御崎（福浦）の岬の西側の護岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.7330/134.4010/&base=std&ls=std&disp=1" },
  // 天草・白鶴浜海水浴場: 32.359, 129.968 から約3.2km
  "amakusa-hakutsuru-beach-s8": { latitude: 32.377, longitude: 129.9942, basis: "白鶴浜（海岸名）の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/32.3639/129.9984/&base=std&ls=std&disp=1" },
  // 天草五橋・松島: 32.558, 130.431 から約4.4km
  "amakusa-matsushima": { latitude: 32.5188, longitude: 130.4242, basis: "合津港（錨記号）、松島橋の南の岸の小さな防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/32.5306/130.4147/&base=std&ls=std&disp=1" },
  // 天草下田温泉港: 32.335, 130.025 から約9.9km
  "amakusa-shimoda-onsen-a13": { latitude: 32.4227, longitude: 130.0052, basis: "天草港（下田）（錨記号）、灯台のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/32.4249/130.0117/&base=std&ls=std&disp=1" },
  // 天草・富岡港: 32.518, 130.037 から約0.6km
  "amakusa-tomioka-kou-s8": { latitude: 32.5229, longitude: 130.035, basis: "富岡港（錨記号）の南側の岸壁、船の発着所のそば", sourceUrl: "https://maps.gsi.go.jp/#14/32.5247/130.0345/&base=std&ls=std&disp=1" },
  // 天草・通詞島: 32.574, 130.108 から約2.9km
  "amakusa-tsuuji-shima-s8": { latitude: 32.549, longitude: 130.1161, basis: "通詞島の南側の港（二江港の錨記号の上）の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/32.5377/130.0761/&base=std&ls=std&disp=1" },
  // 天津小湊港: 35.1085, 140.203 から約4.2km
  "amatsu-kominato-port": { latitude: 35.1231, longitude: 140.1602, basis: "天津漁港（錨記号）の奥の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.1292/140.1724/&base=std&ls=std&disp=1" },
  // 天面漁港: 34.968, 139.975 から約14.9km
  "amatsura-gyokou": { latitude: 35.0692, longitude: 140.0824, basis: "天面の集落の南の小さな港の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.0757/140.0766/&base=std&ls=std&disp=1" },
  // 雨畑湖: 35.3428, 138.3528 から約7.2km
  "amehata-ko6": { latitude: 35.4042, longitude: 138.3268, basis: "雨畑湖の南西の岸、馬場の集落の近く", sourceUrl: "https://maps.gsi.go.jp/#14/35.3753/138.3223/&base=std&ls=std&disp=1" },
  // 穴吹川: 34.0292, 134.05 から約11.5km
  "anabukigawa-river": { latitude: 34.0447, longitude: 134.1729, basis: "新市場橋の北、穴吹町穴吹を流れる穴吹川", sourceUrl: "https://maps.gsi.go.jp/#14/34.0300/134.1614/&base=std&ls=std&disp=1" },
  // 阿仁川: 39.85, 140.4 から約9.4km
  "anigawa-keiryu": { latitude: 39.9339, longitude: 140.415, basis: "阿仁川（川の名の文字の南）、笑内駅の東の川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/39.9350/140.4133/&base=std&ls=std&disp=1" },
  // 安中・碓氷湖: 36.358, 138.795 から約8.0km
  "annaka-usui-ko-a13": { latitude: 36.3538, longitude: 138.7058, basis: "碓氷湖の湖面", sourceUrl: "https://maps.gsi.go.jp/#14/36.3761/138.6882/&base=std&ls=std&disp=1" },
  // 青森市造道海岸: 40.855, 140.778 から約2.5km
  "aomori-tsukurimichi-beach-a13": { latitude: 40.8323, longitude: 140.7822, basis: "造道（一）の西の端の波打ち際、合浦公園の砂浜のとなり", sourceUrl: "https://maps.gsi.go.jp/#14/40.8375/140.7470/&base=std&ls=std&disp=1" },
  // 荒川ダム（能泉湖）: 35.7328, 138.5218 から約5.7km
  "arakawa-dam-nosen6": { latitude: 35.7616, longitude: 138.5743, basis: "能泉湖（荒川ダムの湖）の水面、北西の岸寄り", sourceUrl: "https://maps.gsi.go.jp/#14/35.7385/138.5624/&base=std&ls=std&disp=1" },
  // 荒川下流（平井大橋）: 35.7012, 139.8383 から約1.8km
  "arakawa-hirai-tenaga": { latitude: 35.7142, longitude: 139.8495, basis: "平井大橋の葛飾区側の荒川の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.7129/139.8473/&base=std&ls=std&disp=1" },
  // 荒川（村上エリア）: 38.2167, 139.5083 から約10.2km
  "arakawa-murakami": { latitude: 38.1477, longitude: 139.4318, basis: "地理院の地名検索『荒川』の「新荒川橋」(荒川にかかる橋)。住所の村上市金屋(38.1345,139.4263)の前", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=荒川" },
  // 荒川（寄居・長瀞）: 36.1, 139.1833 から約6.1km
  "arakawa-yorii-nagatoro": { latitude: 36.0945, longitude: 139.1163, basis: "長瀞駅の東を流れる荒川", sourceUrl: "https://maps.gsi.go.jp/#14/36.0950/139.1023/&base=std&ls=std&disp=1" },
  // 荒雄川（鳴子温泉）: 38.8, 140.6833 から約2.9km
  "araogawa-keiryu": { latitude: 38.8083, longitude: 140.6521, basis: "地理院の地名検索『荒雄川』の川の上の点。最寄りの大字は大崎市鳴子温泉鬼首(2.5km)", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=荒雄川" },
  // 安良里港: 34.8135, 138.7455 から約2.5km
  "arari-port": { latitude: 34.8267, longitude: 138.7672, basis: "安良里漁港（錨記号）の東側の岸、安良里の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.8274/138.7679/&base=std&ls=std&disp=1" },
  // 新屋海岸: 39.708, 140.008 から約4.5km
  "araya-beach-a11": { latitude: 39.7016, longitude: 140.0602, basis: "新屋町の海側（雄物川河口の北、下川原の前）の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/39.6962/140.0666/&base=std&ls=std&disp=1" },
  // 新上五島・有川港: 33.01, 129.12 から約2.7km
  "arikawa-kou-kamigoto-w6": { latitude: 32.987, longitude: 129.1114, basis: "有川港（錨記号）の北東、フェリー発着所の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/32.9857/129.1090/&base=std&ls=std&disp=1" },
  // 有滝堤防: 34.473, 136.735 から約8.1km
  "aritaki-bohatei": { latitude: 34.5442, longitude: 136.7154, basis: "有滝町の砂州の先、豊北漁港（有滝）の外側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.5400/136.6984/&base=std&ls=std&disp=1" },
  // 朝日 宮崎海岸: 36.947, 137.551 から約5.2km
  "asahi-miyazaki-kaigan-toyama": { latitude: 36.975, longitude: 137.5973, basis: "宮崎の東、越中宮崎駅の前の海岸の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/36.9663/137.5938/&base=std&ls=std&disp=1" },
  // 朝日連峰大鳥川: 38.283, 139.783 から約20.0km
  "asahi-ootorigawa6": { latitude: 38.4625, longitude: 139.7694, basis: "地理院の地名検索『西大鳥川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=西大鳥川" },
  // 旭川河口: 34.62, 133.95 から約2.8km
  "asahigawa-kakou-okayama-w6": { latitude: 34.602, longitude: 133.9709, basis: "地理院の地名検索「旭川」（いちばん下流の点。江並から0.9km）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=旭川" },
  // 旭川: 35.0528, 133.7681 から約15.4km
  "asahikawa-river-okayama": { latitude: 35.1873, longitude: 133.729, basis: "下湯原の旭川の水面（青字の「旭川」のそば）", sourceUrl: "https://maps.gsi.go.jp/#14/35.1873/133.7290/&base=std&ls=std&disp=1" },
  // 芦辺漁港: 33.813, 129.763 から約1.1km
  "ashibe-gyokou-a12": { latitude: 33.8032, longitude: 129.7595, basis: "芦辺漁港（錨記号）、芦辺浦の集落の前の船だまりの岸", sourceUrl: "https://maps.gsi.go.jp/#14/33.8012/129.7600/&base=std&ls=std&disp=1" },
  // 芦北・御立岬: 32.307, 130.478 から約6.0km
  "ashikita-otachimisaki-s8": { latitude: 32.3601, longitude: 130.4866, basis: "御立岬の先端", sourceUrl: "https://maps.gsi.go.jp/#14/32.3601/130.4866/&base=std&ls=std&disp=1" },
  // 足羽川: 35.8625, 136.1858 から約14.4km
  "asuwa-river": { latitude: 35.8894, longitude: 136.3419, basis: "稲荷の集落のすぐ西を流れる足羽川", sourceUrl: "https://maps.gsi.go.jp/#14/35.8876/136.3453/&base=std&ls=std&disp=1" },
  // 阿多田島港: 34.224, 132.311 から約3.3km
  "atatajima-kou-a10": { latitude: 34.1944, longitude: 132.3139, basis: "阿多田漁港（錨記号）の南側の岸壁、阿多田の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.1939/132.3148/&base=std&ls=std&disp=1" },
  // 温海温泉海岸: 38.56, 139.567 から約7.4km
  "atsumi-onsen-kaigan": { latitude: 38.6249, longitude: 139.5862, basis: "あつみ温泉駅の海側の岸（不動岩の南）", sourceUrl: "https://maps.gsi.go.jp/#14/38.6316/139.5917/&base=std&ls=std&disp=1" },
  // 淡路島・郡家港: 34.419, 134.813 から約6.8km
  "awaji-gunge-kou-k8": { latitude: 34.4743, longitude: 134.8436, basis: "郡家港（錨記号）の岸壁、郡家川河口の東側", sourceUrl: "https://maps.gsi.go.jp/#14/34.4819/134.8523/&base=std&ls=std&disp=1" },
  // 土生港（淡路島）: 34.27, 134.81 から約7.9km
  "awaji-habu-ko": { latitude: 34.1996, longitude: 134.7975, basis: "灘漁港（錨記号）の岸壁、灘円実の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.2070/134.7812/&base=std&ls=std&disp=1" },
  // 淡路島・丸山漁港: 34.23, 134.687 から約7.3km
  "awaji-maruyama-gyokou-k8": { latitude: 34.292, longitude: 134.6596, basis: "丸山漁港（錨記号）の東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.2687/134.6811/&base=std&ls=std&disp=1" },
  // 綾部・上林川: 35.31, 135.248 から約12.9km
  "ayabe-kanbayashigawa-k8": { latitude: 35.3503, longitude: 135.3818, basis: "睦合町を流れる上林川の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.3507/135.3808/&base=std&ls=std&disp=1" },
  // 梓川（上高地〜松本）: 36.245, 137.8333 から約4.4km
  "azusagawa-kamikochi": { latitude: 36.2091, longitude: 137.8552, basis: "地理院の地名検索『梓川橋』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=梓川橋" },
  // 梓川（上高地入口）: 36.19, 137.705 から約6.9km
  "azusagawa-kamikochi-e8": { latitude: 36.1807, longitude: 137.6286, basis: "地理院の地名検索『梓川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=梓川" },
  // 梓川・上高地入口エリア: 36.194, 137.861 から約10.0km
  "azusagawa-kamikochi-nagano": { latitude: 36.1619, longitude: 137.7568, basis: "地理院の地名検索『梓川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=梓川" },
  // 梓川上流（上高地）: 36.2467, 137.6244 から約3.3km
  "azusagawa-kamikochi-trout": { latitude: 36.2512, longitude: 137.6606, basis: "地理院の地名検索『梓川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=梓川" },
  // 梓川（上高地入口・沢渡地区）: 36.185, 137.735 から約7.5km
  "azusagawa-sawando-a10": { latitude: 36.1638, longitude: 137.6563, basis: "地理院の地名検索『梓川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=梓川" },
  // 別海町走古丹漁港: 43.328, 145.362 から約2.7km
  "betsukai-hashirikotan-port-a12": { latitude: 43.3208, longitude: 145.3307, basis: "走古丹の集落の南の先、風蓮湖側の港の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/43.3342/145.3249/&base=std&ls=std&disp=1" },
  // 美国漁港: 43.335, 140.568 から約5.0km
  "bikuni-gyoko": { latitude: 43.2986, longitude: 140.604, basis: "美国漁港（錨記号）、船澗の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/43.3000/140.6000/&base=std&ls=std&disp=1" },
  // びん沼川（ライギョ釣り場）: 35.8552, 139.5933 から約4.9km
  "binnumagawa-raigyo": { latitude: 35.8875, longitude: 139.5563, basis: "飯田新田の北側を回るびん沼川", sourceUrl: "https://maps.gsi.go.jp/#14/35.8869/139.5554/&base=std&ls=std&disp=1" },
  // 琵琶湖 北湖 海津大崎: 35.457, 136.137 から約4.5km
  "biwako-kaizu-osaki": { latitude: 35.4498, longitude: 136.0876, basis: "海津大崎の岬の先", sourceUrl: "https://maps.gsi.go.jp/#14/35.4654/136.0809/&base=std&ls=std&disp=1" },
  // 琵琶湖南湖おかっぱり: 35.0134, 135.9234 から約5.0km
  "biwako-nanko-shore": { latitude: 35.0111, longitude: 135.8688, basis: "大津港の東、浜大津5丁目の湖岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.0121/135.8657/&base=std&ls=std&disp=1" },
  // 琵琶湖大橋東詰: 35.118, 136.025 から約7.5km
  "biwako-ohashi-east-k8": { latitude: 35.1194, longitude: 135.943, basis: "琵琶湖大橋の東のたもとの湖岸（守山市今浜町）", sourceUrl: "https://maps.gsi.go.jp/#14/35.1232/135.9743/&base=std&ls=std&disp=1" },
  // 琵琶湖・近江舞子内湖: 35.164, 135.925 から約8.2km
  "biwako-omimaiko-naiko-a9": { latitude: 35.2316, longitude: 135.9598, basis: "近江舞子の「内湖」の北側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.2448/135.9339/&base=std&ls=std&disp=1" },
  // 琵琶湖・大溝港: 35.255, 136.036 から約4.7km
  "biwako-omizo-kou-a9": { latitude: 35.295, longitude: 136.0179, basis: "勝野の大溝橋の北東、短い防波堤のある入り江の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.3003/136.0151/&base=std&ls=std&disp=1" },
  // 備前市鹿久居島: 34.718, 134.288 から約0.2km
  "bizen-kakuijima": { latitude: 34.7182, longitude: 134.2863, basis: "鹿久居島の西側、備前日生大橋の南の入り江の奥の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.7172/134.3099/&base=std&ls=std&disp=1" },
  // 望海浜公園: 34.635, 134.94128 から約3.2km
  "bokaihama-koen": { latitude: 34.6441, longitude: 134.9748, basis: "船上町の海岸の砂浜、林崎漁港の東のとなり", sourceUrl: "https://maps.gsi.go.jp/#14/34.6550/134.9631/&base=std&ls=std&disp=1" },
  // 坊津漁港堤防: 31.275, 130.205 から約2.2km
  "bonotsu-gyokou-teihou-a13": { latitude: 31.2679, longitude: 130.2268, basis: "坊津町坊の坊浦の港、下浜の灯台の付け根の岸", sourceUrl: "https://maps.gsi.go.jp/#14/31.2629/130.2416/&base=std&ls=std&disp=1" },
  // 南さつま・坊津漁港: 31.32, 130.23 から約5.8km
  "bonotsu-gyokou-w6": { latitude: 31.2679, longitude: 130.2268, basis: "坊津町坊の坊浦の港、下浜の灯台の付け根の岸", sourceUrl: "https://maps.gsi.go.jp/#14/31.2629/130.2416/&base=std&ls=std&disp=1" },
  // 知夫里島来居港: 36.005, 132.993 から約4.8km
  "chiburijima-kii-a12": { latitude: 36.0234, longitude: 133.0412, basis: "来居港（錨記号）の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/36.0243/133.0424/&base=std&ls=std&disp=1" },
  // 秩父荒川渓流: 36.003, 139.083 から約9.3km
  "chichibu-arakawa-keiryu6": { latitude: 35.9618, longitude: 138.9928, basis: "白久駅の北を流れる荒川（荒川白久）", sourceUrl: "https://maps.gsi.go.jp/#14/35.9406/138.9695/&base=std&ls=std&disp=1" },
  // 筑後川河口: 33.15, 130.36 から約5.6km
  "chikugogawa-kakou-w6": { latitude: 33.1999, longitude: 130.3583, basis: "有明筑後川大橋の下流の筑後川の水面（大川市の側）", sourceUrl: "https://maps.gsi.go.jp/#14/33.1999/130.3583/&base=std&ls=std&disp=1" },
  // 筑後川: 33.3181, 130.75 から約23.7km
  "chikugogawa-river": { latitude: 33.3193, longitude: 130.4946, basis: "筑後川の左岸、久留米市瀬下町の前（長門石橋と豆津橋の間）", sourceUrl: "https://maps.gsi.go.jp/#14/33.3319/130.5167/&base=std&ls=std&disp=1" },
  // 島根半島千酌漁港: 35.564, 133.068 から約6.4km
  "chkumi-port": { latitude: 35.5628, longitude: 133.1392, basis: "千酌港（錨記号）の岸壁、美保関町千酌の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/35.5507/133.1675/&base=std&ls=std&disp=1" },
  // 長者ヶ崎: 35.2528, 139.57 から約0.8km
  "chojagasaki": { latitude: 35.2534, longitude: 139.5786, basis: "長者ヶ崎の陸側の先の磯", sourceUrl: "https://maps.gsi.go.jp/#14/35.2531/139.5767/&base=std&ls=std&disp=1" },
  // 鳥海高原月光川: 38.963, 139.933 から約8.5km
  "chokai-gakkou-gawa6": { latitude: 39.0281, longitude: 139.9853, basis: "地理院の地名検索『月光川ダム』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=月光川ダム" },
  // 銚子川: 34.1417, 136.3325 から約13.3km
  "choshigawa-river-mie": { latitude: 34.1027, longitude: 136.1961, basis: "便ノ山を流れる銚子川の岸、種まき権兵衛の里の南西", sourceUrl: "https://maps.gsi.go.jp/#14/34.1032/136.2028/&base=std&ls=std&disp=1" },
  // 忠別川: 43.5886, 142.7953 から約9.1km
  "chubetsugawa-trout": { latitude: 43.6298, longitude: 142.6975, basis: "上忠別橋の上流の忠別川の水面、忠別湖の東", sourceUrl: "https://maps.gsi.go.jp/#14/43.6292/142.6960/&base=std&ls=std&disp=1" },
  // 大菩薩嶺・日川: 35.735, 138.805 から約11.0km
  "daibosatsu-hikawa-a11": { latitude: 35.6383, longitude: 138.7786, basis: "甲斐大和駅の南を流れる日川（日影の北の境）", sourceUrl: "https://maps.gsi.go.jp/#14/35.6285/138.7682/&base=std&ls=std&disp=1" },
  // 大王崎: 34.272, 136.895 から約0.6km
  "daiozaki-mie": { latitude: 34.2763, longitude: 136.899, basis: "大王埼灯台（灯台記号）の所、岬の陸側の先", sourceUrl: "https://maps.gsi.go.jp/#14/34.2856/136.8738/&base=std&ls=std&disp=1" },
  // 大山町塩津漁港: 35.493, 133.535 から約4.8km
  "daisen-shiotsu-port": { latitude: 35.5291, longitude: 133.5648, basis: "大山町塩津（中尾）の集落の前の逢坂港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.5178/133.6054/&base=std&ls=std&disp=1" },
  // 大雪山系渓流（忠別川源流）: 43.6614, 142.8547 から約5.7km
  "daisetsuzan-keiryu": { latitude: 43.6238, longitude: 142.806, basis: "地理院の地名検索『忠別川』『天人峡』（天人峡温泉43.621656,142.780356の約2km上流の川の上）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=忠別川" },
  // 男女群島: 32.0343, 128.3364 から約6.0km
  "danjo-gunto": { latitude: 32.0425, longitude: 128.3997, basis: "男島の南の入り江、真ノ浦（真浦漁港）の岸", sourceUrl: "https://maps.gsi.go.jp/#14/32.0462/128.3998/&base=std&ls=std&disp=1" },
  // 出戸浜海岸: 39.848, 139.968 から約3.9km
  "detohama-beach-a11": { latitude: 39.84, longitude: 140.0124, basis: "出戸浜駅からの道の突き当たりの砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/39.8513/140.0175/&base=std&ls=std&disp=1" },
  // 越前・甲楽城海岸: 35.948, 135.958 から約15.3km
  "echizen-kaburagikaigan-a13": { latitude: 35.8348, longitude: 136.0545, basis: "甲楽城の南東側、甲楽城川の河口の横の岩の海岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.8418/136.0558/&base=std&ls=std&disp=1" },
  // 越前港: 35.973, 135.944 から約6.8km
  "echizen-kou": { latitude: 35.9295, longitude: 135.9977, basis: "越前漁港の厨の地区の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.9246/136.0121/&base=std&ls=std&disp=1" },
  // 越前・厨漁港: 35.947, 135.944 から約5.2km
  "echizen-kuriya-gyokou": { latitude: 35.9295, longitude: 135.9977, basis: "越前漁港の厨の地区の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.9246/136.0121/&base=std&ls=std&disp=1" },
  // 越前岬: 35.97, 135.942 から約2.0km
  "echizen-misaki-e8": { latitude: 35.982, longitude: 135.9587, basis: "越前岬の陸側の先", sourceUrl: "https://maps.gsi.go.jp/#14/35.9734/135.9767/&base=std&ls=std&disp=1" },
  // 越前・越前岬灯台下: 35.978, 135.938 から約2.0km
  "echizen-misaki-toudai-a13": { latitude: 35.9796, longitude: 135.9597, basis: "越前岬の灯台の下の磯", sourceUrl: "https://maps.gsi.go.jp/#14/35.9734/135.9767/&base=std&ls=std&disp=1" },
  // 越前海岸・大味漁港: 35.995, 136.015 から約6.0km
  "echizen-omi-gyokou-a10": { latitude: 36.0493, longitude: 136.0166, basis: "大味町の集落の前、小さな防波堤のある入り江の岸", sourceUrl: "https://maps.gsi.go.jp/#14/36.0597/136.0313/&base=std&ls=std&disp=1" },
  // 越前・大味漁港: 36.032, 135.968 から約4.8km
  "echizen-oomi-gyokou": { latitude: 36.0493, longitude: 136.0166, basis: "大味町の集落の前、小さな防波堤のある入り江の岸", sourceUrl: "https://maps.gsi.go.jp/#14/36.0597/136.0313/&base=std&ls=std&disp=1" },
  // 越前海岸・鷹巣漁港: 36.125, 136.018 から約3.8km
  "echizen-takasu-gyokou-a12": { latitude: 36.1295, longitude: 136.0594, basis: "鷹巣漁港（錨記号）の岸壁、蓑町の前", sourceUrl: "https://maps.gsi.go.jp/#14/36.1209/136.0733/&base=std&ls=std&disp=1" },
  // 越前・鷹巣海岸: 36.113, 136.024 から約3.3km
  "echizen-takasu-kaigan": { latitude: 36.1285, longitude: 136.0551, basis: "鷹巣漁港の西隣、松蔭町の先の岩の海岸", sourceUrl: "https://maps.gsi.go.jp/#14/36.1209/136.0733/&base=std&ls=std&disp=1" },
  // 越前海岸 梅浦漁港: 35.947, 135.958 から約2.3km
  "echizen-umeura-gyokou": { latitude: 35.9534, longitude: 135.982, basis: "梅浦の集落の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.9734/135.9767/&base=std&ls=std&disp=1" },
  // 江田島切串港堤防: 34.198, 132.476 から約9.7km
  "etajima-kirikushi-port": { latitude: 34.2849, longitude: 132.4731, basis: "切串湾の西側、灯台記号のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.2880/132.4763/&base=std&ls=std&disp=1" },
  // 普代村黒崎漁港: 39.955, 141.878 から約7.0km
  "fudai-kurosaki-port-a12": { latitude: 40.0078, longitude: 141.9232, basis: "岬の黒崎の西、黒崎の集落へ上る道の下の小さな港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/40.0046/141.9129/&base=std&ls=std&disp=1" },
  // 普代村太田名部漁港: 39.928, 141.892 から約9.4km
  "fudai-otanabu-port-a12": { latitude: 40.0121, longitude: 141.9048, basis: "太田名部漁港（錨記号）の西側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/40.0046/141.9129/&base=std&ls=std&disp=1" },
  // 藤江海岸: 34.6367, 134.94 から約2.6km
  "fujie-kaigan": { latitude: 34.6594, longitude: 134.9482, basis: "藤江駅の南の砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/34.6550/134.9631/&base=std&ls=std&disp=1" },
  // 富士川河口: 35.1355, 138.6525 から約2.5km
  "fujikawa-kakou": { latitude: 35.1152, longitude: 138.6414, basis: "地理院の地名検索『富士川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=富士川" },
  // 福島潟: 37.9264, 139.1428 から約9.6km
  "fukushimagata-wetland": { latitude: 37.9122, longitude: 139.2511, basis: "地理院の地名検索『福島潟』。住所の新潟市北区前新田の隣", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=福島潟" },
  // 福山市田島横田港: 34.328, 133.302 から約2.8km
  "fukuyama-tashima-yokota": { latitude: 34.3523, longitude: 133.2926, basis: "横田漁港（錨記号）の田島側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.3719/133.2972/&base=std&ls=std&disp=1" },
  // 福山市横島漁港: 34.342, 133.288 から約1.3km
  "fukuyama-yokoshima-port": { latitude: 34.3534, longitude: 133.2869, basis: "横島の東岸、石堂・向の集落の前の船だまりの岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.3527/133.2863/&base=std&ls=std&disp=1" },
  // 古江漁港: 33.928702, 136.145673 から約7.8km
  "furue-gyoko-owase": { latitude: 33.9769, longitude: 136.2071, basis: "古江漁港（錨記号）の北側の岸壁、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/33.9944/136.1789/&base=std&ls=std&disp=1" },
  // 伊予灘・双海海岸: 33.75, 132.59 から約10.5km
  "futami-kaigan-w6": { latitude: 33.6552, longitude: 132.5885, basis: "下灘駅の前の海岸", sourceUrl: "https://maps.gsi.go.jp/#14/33.6609/132.6051/&base=std&ls=std&disp=1" },
  // 二見港防波堤: 34.6567, 134.9 から約4.2km
  "futami-port-bouhatei": { latitude: 34.693, longitude: 134.8887, basis: "東二見の港の東側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.7041/134.8676/&base=std&ls=std&disp=1" },
  // 月山ダム月山湖: 38.588, 139.983 から約7.4km
  "gassan-dam-gassanko6": { latitude: 38.5744, longitude: 139.8995, basis: "月山ダムの湖（地図の名はあさひ月山湖）の東の岸、国道112号のそば、堤から約1km上流", sourceUrl: "https://maps.gsi.go.jp/#14/38.5829/139.8963/&base=std&ls=std&disp=1" },
  // 五ヶ所漁港: 34.335123, 136.69951 から約1.3km
  "gokasho-gyoko": { latitude: 34.3465, longitude: 136.6987, basis: "五ヶ所浦の集落の先、五ヶ所川河口の西側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.3555/136.7022/&base=std&ls=std&disp=1" },
  // 五島列島・奈留島港: 32.785, 128.903 から約5.3km
  "goto-naru-kou": { latitude: 32.8222, longitude: 128.9386, basis: "奈留島のフェリー発着所の岸壁（泊の集落の前）", sourceUrl: "https://maps.gsi.go.jp/#14/32.8369/128.9373/&base=std&ls=std&disp=1" },
  // 江津市波子漁港: 35.024, 132.217 から約8.7km
  "gotsu-hashigo-port": { latitude: 34.9691, longitude: 132.1494, basis: "波子の集落の北、石見海浜公園の下の船だまりの岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.9622/132.1534/&base=std&ls=std&disp=1" },
  // 江津市・波子港: 35.005, 132.155 から約4.0km
  "gotsu-hashiko-kou": { latitude: 34.9691, longitude: 132.1494, basis: "波子の集落の北、石見海浜公園の下の船だまりの岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.9622/132.1534/&base=std&ls=std&disp=1" },
  // 御座白浜海岸: 34.281, 136.815 から約4.9km
  "goza-shirahama-k8": { latitude: 34.274, longitude: 136.7622, basis: "御座の西側、「白浜」と書かれた砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/34.2695/136.7667/&base=std&ls=std&disp=1" },
  // 郡上・長良川（美並地区）: 35.708, 136.908 から約6.9km
  "gujo-nagarakawa-minami-a13": { latitude: 35.6588, longitude: 136.9541, basis: "美並苅安駅の南、美並町白山の前の長良川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/35.6324/136.9501/&base=std&ls=std&disp=1" },
  // 郡家港: 34.4912, 134.8189 から約2.9km
  "gunge-port": { latitude: 34.4743, longitude: 134.8436, basis: "郡家港（錨記号）の岸壁、郡家川河口の東側", sourceUrl: "https://maps.gsi.go.jp/#14/34.4819/134.8523/&base=std&ls=std&disp=1" },
  // ならまた湖（奥利根）: 36.8647, 139.1178 から約3.9km
  "gunma-naramatako": { latitude: 36.883, longitude: 139.08, basis: "地理院の地名検索『奈良俣ダム』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=奈良俣ダム" },
  // 具志川漁港: 26.368, 127.858 から約1.7km
  "gushikawa-port": { latitude: 26.3713, longitude: 127.8749, basis: "赤野の東の海岸の港の岸壁（天願川の河口の南）", sourceUrl: "https://maps.gsi.go.jp/#14/26.3743/127.8655/&base=std&ls=std&disp=1" },
  // 八丈島・神湊漁港: 33.119, 139.805 から約1.2km
  "hachijojima-kaminato-a9": { latitude: 33.1297, longitude: 139.8052, basis: "神湊漁港（錨記号）の奥の岸", sourceUrl: "https://maps.gsi.go.jp/#14/33.1290/139.8075/&base=std&ls=std&disp=1" },
  // 八丈島底土港: 33.1228, 139.8262 から約0.8km
  "hachijojima-sokodo6": { latitude: 33.1223, longitude: 139.8175, basis: "神湊港（底土港）の桟橋の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/33.1215/139.8181/&base=std&ls=std&disp=1" },
  // 萩市・見島本村港: 34.75, 131.083 から約6.4km
  "hagi-mishima-honmura-kou": { latitude: 34.7606, longitude: 131.1524, basis: "見島漁港（本村）（錨記号）の岸壁、本村の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.7692/131.1469/&base=std&ls=std&disp=1" },
  // 波根海岸: 35.187, 132.505 から約6.4km
  "hakone-kaigan-shimane-w6": { latitude: 35.2416, longitude: 132.5266, basis: "波根駅の北西、中浜の集落の前の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/35.2391/132.5429/&base=std&ls=std&disp=1" },
  // 箱作漁港: 34.324, 135.162 から約4.7km
  "hakozukuri-gyokou-a12": { latitude: 34.343, longitude: 135.2075, basis: "箱作駅の北西、箱作の集落の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.3234/135.2052/&base=std&ls=std&disp=1" },
  // 白山市・松任海岸: 36.489, 136.551 から約5.7km
  "hakusan-matsutou-kaigan": { latitude: 36.5367, longitude: 136.5265, basis: "徳光SICの北、松任海浜公園へ続く砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/36.5326/136.5321/&base=std&ls=std&disp=1" },
  // 浜田市・外ノ浦港: 34.862, 131.985 から約10.3km
  "hamada-tonoura-kou": { latitude: 34.9128, longitude: 132.0788, basis: "外ノ浦町の入り江の北側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.9295/132.0975/&base=std&ls=std&disp=1" },
  // 浜金谷港・南側: 35.156, 139.825 から約1.2km
  "hamakanaya-minami-a9": { latitude: 35.1667, longitude: 139.8209, basis: "浜金谷港の南隣の小さな港の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.1786/139.8420/&base=std&ls=std&disp=1" },
  // 浜金谷堤防: 35.148, 139.815 から約2.4km
  "hamakanaya-teirou-a11": { latitude: 35.1696, longitude: 139.817, basis: "浜金谷港（錨記号）の灯台のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.1786/139.8420/&base=std&ls=std&disp=1" },
  // 浜中町散布漁港: 43.032, 145.135 から約8.6km
  "hamanaka-chirippu-port-a12": { latitude: 43.0296, longitude: 145.0291, basis: "散布漁港（錨記号）、火散布の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/43.0330/145.0172/&base=std&ls=std&disp=1" },
  // 浜荻漁港: 35.004, 139.837 から約30.7km
  "hamaogi-gyokou": { latitude: 35.1188, longitude: 140.144, basis: "浜荻漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.1292/140.1724/&base=std&ls=std&disp=1" },
  // 八峰町滝の間海岸: 40.345, 140.028 から約4.7km
  "happo-takinoma-beach-a13": { latitude: 40.3802, longitude: 139.9972, basis: "滝の間の集落の前の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/40.3832/139.9960/&base=std&ls=std&disp=1" },
  // 榛名湖: 36.478, 138.853 から約0.9km
  "harunako-tsuri6": { latitude: 36.4742, longitude: 138.8615, basis: "榛名湖の西岸寄りの湖面", sourceUrl: "https://maps.gsi.go.jp/#14/36.4780/138.8530/&base=std&ls=std&disp=1" },
  // 初瀬ダム（まほろば湖）: 34.476, 135.91 から約7.8km
  "hase-dam-mahoroba": { latitude: 34.5457, longitude: 135.9124, basis: "地理院の地名検索『まほろば湖』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=まほろば湖" },
  // 階上海岸: 40.506735, 141.607441 から約7.7km
  "hashikami-kaigan6": { latitude: 40.4562, longitude: 141.6705, basis: "階上駅の東、小舟渡漁港の西の岩の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/40.4483/141.6766/&base=std&ls=std&disp=1" },
  // 波子海岸: 35.048, 132.185 から約9.9km
  "hashiko-kaigan-c8": { latitude: 34.9648, longitude: 132.146, basis: "波子駅の西、波子の集落の前の砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/34.9622/132.1534/&base=std&ls=std&disp=1" },
  // 波多津漁港: 33.351, 129.828 から約4.5km
  "hatatsu-gyokou-a12": { latitude: 33.374, longitude: 129.8683, basis: "波多津漁港（錨記号）の東側の岸壁（浦の集落の前）", sourceUrl: "https://maps.gsi.go.jp/#14/33.3797/129.8743/&base=std&ls=std&disp=1" },
  // 八丁浜海岸: 35.695, 135.015 から約1.0km
  "hatchohama-kaigan-a13": { latitude: 35.6896, longitude: 135.0242, basis: "「八丁浜」と書かれた砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/35.6950/135.0150/&base=std&ls=std&disp=1" },
  // 早川（南アルプス）: 35.365, 138.35 から約24.1km
  "hayakawa-minamialps-e8": { latitude: 35.5773, longitude: 138.2988, basis: "奈良田の集落のすぐ西を流れる早川", sourceUrl: "https://maps.gsi.go.jp/#14/35.6032/138.2766/&base=std&ls=std&disp=1" },
  // 早川 奈良田エリア: 35.473, 138.324 から約11.8km
  "hayakawa-narada": { latitude: 35.5773, longitude: 138.2988, basis: "奈良田の集落のすぐ西を流れる早川", sourceUrl: "https://maps.gsi.go.jp/#14/35.6032/138.2766/&base=std&ls=std&disp=1" },
  // 早戸川（宮ヶ瀬湖上流）: 35.4883, 139.2283 から約6.2km
  "hayatogawa-miyagase": { latitude: 35.4967, longitude: 139.1609, basis: "地理院の地名検索『早戸川』の川の上の点。相模原市緑区鳥屋の中", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=早戸川" },
  // 早月川: 36.75, 137.3417 から約6.0km
  "hayatsukigawa-river": { latitude: 36.7793, longitude: 137.3988, basis: "地理院の地名検索『早月川』。大字「魚津市吉野」の点から0.84km", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=早月川" },
  // 幡豆・東幡豆漁港: 34.788, 137.068 から約7.3km
  "hazu-higashihazu-gyokou-a13": { latitude: 34.7848, longitude: 137.1474, basis: "東幡豆港（錨記号）の東側、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.7844/137.1398/&base=std&ls=std&disp=1" },
  // 辺戸岬: 26.874, 128.253 から約1.2km
  "hedo-misaki-s8": { latitude: 26.8721, longitude: 128.2652, basis: "辺戸岬の先端", sourceUrl: "https://maps.gsi.go.jp/#14/26.8719/128.2657/&base=std&ls=std&disp=1" },
  // 閉伊川: 39.5886, 141.7933 から約3.1km
  "heigawa-ayu": { latitude: 39.6158, longitude: 141.8022, basis: "茂市駅の南東、廻立の東の閉伊川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/39.6229/141.8145/&base=std&ls=std&disp=1" },
  // 日振島・喜路港: 33.184, 132.272 から約5.0km
  "hiburijima-kiro-a11": { latitude: 33.1512, longitude: 132.3082, basis: "喜路漁港（錨記号）の南側の岸壁、喜路の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/33.1516/132.3065/&base=std&ls=std&disp=1" },
  // 東二見漁港: 34.658, 134.905 から約4.3km
  "higashi-futami-gyoko": { latitude: 34.6935, longitude: 134.8867, basis: "東二見の集落の前、人工島へ渡る橋の東の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.7041/134.8676/&base=std&ls=std&disp=1" },
  // 東二見人工島: 34.668, 134.892 から約2.9km
  "higashi-futami-jinkoto": { latitude: 34.6875, longitude: 134.8704, basis: "二見町南二見の人工島、南岸の中ほどの護岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.7041/134.8676/&base=std&ls=std&disp=1" },
  // 東二見人工島南テトラ: 34.653, 134.902 から約4.8km
  "higashi-futami-south-tetra": { latitude: 34.6875, longitude: 134.8704, basis: "二見町南二見の人工島、南岸の中ほどの護岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.7041/134.8676/&base=std&ls=std&disp=1" },
  // 東扇島西公園: 35.4612, 139.7378 から約2.8km
  "higashi-ogishima-nishi-park": { latitude: 35.4861, longitude: 139.7444, basis: "東扇島の南西の端、園路のような形がある角の護岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.4972/139.7540/&base=std&ls=std&disp=1" },
  // 東通村尻労漁港: 41.355, 141.335 から約9.8km
  "higashidori-shiriroh-port-a13": { latitude: 41.3735, longitude: 141.45, basis: "尻労の集落の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/41.3643/141.4235/&base=std&ls=std&disp=1" },
  // 東浜海水浴場: 35.619, 134.41 から約4.7km
  "higashihama-beach-tottori-w6": { latitude: 35.6012, longitude: 134.3633, basis: "東浜駅の前の砂浜の波打ち際（陸上）", sourceUrl: "https://maps.gsi.go.jp/#14/35.5993/134.4035/&base=std&ls=std&disp=1" },
  // 東幡豆港: 34.775, 137.07 から約7.2km
  "higashihazu-kou": { latitude: 34.7848, longitude: 137.1474, basis: "東幡豆港（錨記号）の東側、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.7844/137.1398/&base=std&ls=std&disp=1" },
  // 東広島市安芸津漁港堤防: 34.302, 132.882 から約6.1km
  "higashihiroshima-akitsu-teibo": { latitude: 34.3153, longitude: 132.8171, basis: "安芸津港（錨記号）の奥、灯台記号のある防波堤の付け根、安芸津駅の南", sourceUrl: "https://maps.gsi.go.jp/#14/34.3437/132.8007/&base=std&ls=std&disp=1" },
  // 聖湖: 36.441, 138.011 から約7.2km
  "hijiriko-nagano": { latitude: 36.4882, longitude: 138.0667, basis: "地理院の地名検索『聖湖』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=聖湖" },
  // 聖湖（麻績村）: 36.435, 138.015 から約7.5km
  "hijirilake-omi-a11": { latitude: 36.4882, longitude: 138.0667, basis: "地理院の地名検索『聖湖』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=聖湖" },
  // 日置川: 33.6917, 135.5708 から約5.9km
  "hikigawa-river": { latitude: 33.6653, longitude: 135.5156, basis: "地理院の地名検索『日置川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=日置川" },
  // 姫路市立遊漁センター: 34.766, 134.632 から約9.3km
  "himeji-yugyo-center": { latitude: 34.7673, longitude: 134.7335, basis: "的形町福泊の埋立地の先、南へ延びる細い突堤（桟橋の形）の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.7728/134.7341/&base=std&ls=std&disp=1" },
  // 姫川（小谷村）: 36.835, 137.905 から約8.0km
  "himekawa-otari-a11": { latitude: 36.7634, longitude: 137.9029, basis: "千国駅のすぐ東を流れる姫川", sourceUrl: "https://maps.gsi.go.jp/#14/36.7609/137.8834/&base=std&ls=std&disp=1" },
  // 姫川: 36.7019, 137.8608 から約1.7km
  "himekawa-river": { latitude: 36.7029, longitude: 137.8798, basis: "白馬駅の東、大出の北東を流れる姫川の岸（白馬村北城）", sourceUrl: "https://maps.gsi.go.jp/#14/36.7084/137.8386/&base=std&ls=std&disp=1" },
  // 日野川河口: 35.092, 136.068 から約7.1km
  "hinogawa-kakou-a12": { latitude: 35.1464, longitude: 136.0273, basis: "琵琶湖に注ぐ日野川の河口、日野川大橋の西のたもと（佐波江町側）", sourceUrl: "https://maps.gsi.go.jp/#15/35.1464/136.0273/&base=std&ls=std&disp=1" },
  // 平戸・春日港: 33.25, 129.45 から約10.3km
  "hirado-kasuga-kou-w6": { latitude: 33.3423, longitude: 129.4421, basis: "春日町の集落の下、小さな港の岸（防波堤の内側）", sourceUrl: "https://maps.gsi.go.jp/#14/33.3250/129.4783/&base=std&ls=std&disp=1" },
  // 広川・唐尾漁港: 34.031812, 135.170873 から約3.9km
  "hirogawa-karao-gyokou": { latitude: 34.0056, longitude: 135.1434, basis: "唐尾の集落の前の港の岸壁、灯台のある防波堤の内側", sourceUrl: "https://maps.gsi.go.jp/#14/33.9846/135.1185/&base=std&ls=std&disp=1" },
  // 洋野町角の浜漁港外堤防: 40.352, 141.758 から約11.8km
  "hirono-kadonohama-outer-a12": { latitude: 40.4437, longitude: 141.6888, basis: "角の浜駅の東、渋谷の海側の港の外側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/40.4483/141.6766/&base=std&ls=std&disp=1" },
  // 洋野町種市漁港南堤防: 40.378, 141.718 から約2.9km
  "hirono-taneichi-south-breakwater-a11": { latitude: 40.4035, longitude: 141.7216, basis: "種市漁港（錨記号）の南側の突堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/40.4105/141.7153/&base=std&ls=std&disp=1" },
  // 洋野町八木港: 40.388, 141.735 から約5.0km
  "hirono-yagi-port-a12": { latitude: 40.3497, longitude: 141.7652, basis: "八木港（錨記号）の北側の岸壁、八木北町の前", sourceUrl: "https://maps.gsi.go.jp/#14/40.3477/141.7660/&base=std&ls=std&disp=1" },
  // 広島港（丸亀沖）: 34.357, 133.749 から約2.9km
  "hiroshima-kou-marugame-a12": { latitude: 34.3631, longitude: 133.7186, basis: "江の浦港（錨記号）の東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.3700/133.7083/&base=std&ls=std&disp=1" },
  // 広田半島黒崎磯: 38.978, 141.748 から約3.4km
  "hirota-kurosaki-rocky-a11": { latitude: 38.9519, longitude: 141.7275, basis: "広田町の黒崎の先の磯", sourceUrl: "https://maps.gsi.go.jp/#14/38.9502/141.6833/&base=std&ls=std&disp=1" },
  // 北郷・広渡川: 31.68, 131.28 から約9.1km
  "hirotogawa-kitago-w6": { latitude: 31.6933, longitude: 131.375, basis: "北郷町郷之原、日南北郷ICの西の道路橋（広渡川の本流）", sourceUrl: "https://maps.gsi.go.jp/#14/31.7196/131.3774/&base=std&ls=std&disp=1" },
  // 日立港（日立会瀬港）: 36.526, 140.635 から約6.2km
  "hitachi-ko-aise": { latitude: 36.5787, longitude: 140.6591, basis: "会瀬町・相賀町の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/36.5769/140.6554/&base=std&ls=std&disp=1" },
  // 肥前町・駄竹港: 33.492, 129.814 から約3.5km
  "hizen-datake-kou-s8": { latitude: 33.4611, longitude: 129.807, basis: "駄竹の集落の前の港の岸（防波堤の内側）", sourceUrl: "https://maps.gsi.go.jp/#14/33.4778/129.8427/&base=std&ls=std&disp=1" },
  // 箒川（矢板・塩原）: 36.85, 139.8333 から約14.0km
  "hokigawa-yaita-shiobara": { latitude: 36.9751, longitude: 139.8176, basis: "地理院の地名検索『箒川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=箒川" },
  // 尻別川上流（ニセコ）: 42.8706, 140.5447 から約13.5km
  "hokkaido-shiribetsugawa-upper-stream": { latitude: 42.8164, longitude: 140.6928, basis: "地理院の地名検索『尻別川』（ニセコ町の市街に近い川の上の点）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=尻別川" },
  // 北川漁港: 34.836, 139.086 から約1.2km
  "hokkawa-gyokou": { latitude: 34.8288, longitude: 139.0756, basis: "北川温泉の南、北川の集落の前の小さい港の岸（短い防波堤あり）", sourceUrl: "https://maps.gsi.go.jp/#14/34.8488/139.0606/&base=std&ls=std&disp=1" },
  // 北杜・大武川: 35.778, 138.348 から約1.2km
  "hokuto-obukawa-a13": { latitude: 35.7889, longitude: 138.3482, basis: "武川町柳澤の北を流れる大武川", sourceUrl: "https://maps.gsi.go.jp/#14/35.7749/138.3654/&base=std&ls=std&disp=1" },
  // 本庄漁港: 35.665, 135.255 から約8.0km
  "honjo-gyoko-ine": { latitude: 35.7354, longitude: 135.2743, basis: "本庄浜の港の北側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.7488/135.2401/&base=std&ls=std&disp=1" },
  // 豊北町・特牛港: 34.335, 130.878 から約2.5km
  "houhoku-kottoi-kou": { latitude: 34.3162, longitude: 130.8936, basis: "特牛港（錨記号）の南側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.3174/130.8927/&base=std&ls=std&disp=1" },
  // 宝亀漁港: 33.355, 129.445 から約8.5km
  "houki-gyokou-a13": { latitude: 33.3016, longitude: 129.5108, basis: "宝亀の集落の南の港、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/33.3250/129.4783/&base=std&ls=std&disp=1" },
  // 箒川: 36.883, 139.801 から約10.3km
  "houkigawa": { latitude: 36.9751, longitude: 139.8176, basis: "地理院の地名検索『箒川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=箒川" },
  // 箒川・那須塩原市: 36.923, 139.824 から約5.8km
  "houkigawa-nasushiobara-a9": { latitude: 36.9751, longitude: 139.8176, basis: "地理院の地名検索『箒川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=箒川" },
  // 伊毘漁港: 34.228, 134.662 から約3.4km
  "ibi-gyoko": { latitude: 34.2568, longitude: 134.6751, basis: "伊毘の集落の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.2687/134.6811/&base=std&ls=std&disp=1" },
  // 揖斐川: 35.3917, 136.5889 から約9.0km
  "ibigawa-river": { latitude: 35.4722, longitude: 136.5833, basis: "地理院の地名検索『揖斐川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=揖斐川" },
  // 揖斐川上流・坂内: 35.625, 136.448 から約8.4km
  "ibigawa-sakauchi": { latitude: 35.6277, longitude: 136.3555, basis: "地理院の地名検索『坂内川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=坂内川" },
  // 市原海釣り施設（オリジナルメーカー海づり公園）: 35.468, 140.081 から約8.5km
  "ichihara-sea-fishing": { latitude: 35.5425, longitude: 140.0604, basis: "養老川臨海公園の北西の角、沖の桟橋へ渡る橋の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.5409/140.0621/&base=std&ls=std&disp=1" },
  // 居組港: 35.617, 134.404 から約1.5km
  "igumi-kou-w7": { latitude: 35.6142, longitude: 134.3876, basis: "居組の集落の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.5993/134.4035/&base=std&ls=std&disp=1" },
  // 飯田・天竜川（天竜峡）: 35.408, 137.808 から約3.6km
  "iida-tenryugawa-tenryukyo-a13": { latitude: 35.439, longitude: 137.8205, basis: "天龍峡の天竜川の水面、姑射橋の下流", sourceUrl: "https://maps.gsi.go.jp/#14/35.4390/137.8204/&base=std&ls=std&disp=1" },
  // 飯岡港: 35.7112, 140.7717 から約4.2km
  "iioka-port": { latitude: 35.6928, longitude: 140.7315, basis: "下永井の海側の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.6940/140.7293/&base=std&ls=std&disp=1" },
  // 石鏡漁港: 34.458, 136.895 から約2.6km
  "ijika-gyokou-a12": { latitude: 34.4459, longitude: 136.9189, basis: "石鏡町の集落の東の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.4373/136.9095/&base=std&ls=std&disp=1" },
  // 伊自良湖: 35.595, 136.785 から約8.2km
  "ijirako-fishing-a11": { latitude: 35.5649, longitude: 136.7023, basis: "地理院の地名検索『伊自良湖』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=伊自良湖" },
  // 五十里湖: 36.96, 139.745 から約5.2km
  "ikari-lake-a12": { latitude: 36.9374, longitude: 139.6939, basis: "地理院の地名検索『五十里湖』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=五十里湖" },
  // 池原ダム: 34.164, 135.888 から約15.0km
  "ikehara-dam": { latitude: 34.0522, longitude: 135.9801, basis: "地理院の地名検索『池原貯水池』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=池原貯水池" },
  // 池原ダム上池原ワンド: 34.155, 135.875 から約15.0km
  "ikehara-kamiikehara-wand-a13": { latitude: 34.0522, longitude: 135.9801, basis: "地理院の地名検索『池原貯水池』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=池原貯水池" },
  // 伊計島: 26.387, 127.948 から約5.3km
  "ikei-island": { latitude: 26.3918, longitude: 128.0014, basis: "伊計島の東海岸の中ほどの岸", sourceUrl: "https://maps.gsi.go.jp/#14/26.3915/127.9953/&base=std&ls=std&disp=1" },
  // 池間漁港: 24.935, 125.215 から約3.6km
  "ikema-gyokou-a13": { latitude: 24.9239, longitude: 125.2487, basis: "池間漁港（錨記号）の南側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/24.9242/125.2467/&base=std&ls=std&disp=1" },
  // 壱岐・芦辺港: 33.750263, 129.783873 から約7.1km
  "iki-ashibe-kou-s8": { latitude: 33.8093, longitude: 129.7536, basis: "芦辺港のフェリー発着所の岸壁（芦辺漁港の錨記号の西）", sourceUrl: "https://maps.gsi.go.jp/#14/33.8012/129.7600/&base=std&ls=std&disp=1" },
  // 今別町袰月海岸: 41.185, 140.512 から約4.7km
  "imabetsu-horotsuki-beach-a12": { latitude: 41.2202, longitude: 140.5421, basis: "袰月の集落の前の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/41.2197/140.5425/&base=std&ls=std&disp=1" },
  // 伊那・三峰川（高遠ダム下流）: 35.838, 138.058 から約0.4km
  "ina-mibugawa-takato-dam-a13": { latitude: 35.8352, longitude: 138.0551, basis: "高遠ダムから約900m下流の三峰川、高遠町本町の南", sourceUrl: "https://maps.gsi.go.jp/#14/35.8380/138.0580/&base=std&ls=std&disp=1" },
  // 猪苗代湖長浜: 37.488, 140.088 から約5.3km
  "inawashiroko-nagahama-a12": { latitude: 37.5238, longitude: 140.0479, basis: "猪苗代湖の「長浜」と書かれた浜（翁島港の北）", sourceUrl: "https://maps.gsi.go.jp/#14/37.5218/140.0486/&base=std&ls=std&disp=1" },
  // 猪苗代湖志田浜: 37.485, 140.125 から約2.7km
  "inawashiroko-shidahama-a13": { latitude: 37.5039, longitude: 140.1442, basis: "地理院の地名検索『志田浜』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=志田浜" },
  // 猪苗代湖（天神浜）: 37.5167, 140.0833 から約2.8km
  "inawashiroko-wakasagi": { latitude: 37.5191, longitude: 140.1151, basis: "地理院の地名検索『天神浜』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=天神浜" },
  // 印旛沼: 35.7667, 140.1833 から約3.0km
  "inbanuma-bass": { latitude: 35.7401, longitude: 140.1881, basis: "臼井田の前の印旛沼の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.7399/140.1891/&base=std&ls=std&disp=1" },
  // 犬島: 34.55, 134.06 から約4.5km
  "inujima-okayama-w6": { latitude: 34.5661, longitude: 134.1047, basis: "犬島港の船着き場の岸壁（島の北東）", sourceUrl: "https://maps.gsi.go.jp/#14/34.5679/134.1003/&base=std&ls=std&disp=1" },
  // 伊良部島長山港: 24.8112, 125.1717 から約3.1km
  "irabu-nagayama-port": { latitude: 24.804, longitude: 125.2012, basis: "長山港の西の岸壁、南東へ伸びる長い防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/24.7966/125.2069/&base=std&ls=std&disp=1" },
  // 入間川（豊水橋付近）: 35.835, 139.462 から約7.3km
  "iruma-river-hosui-bridge": { latitude: 35.8513, longitude: 139.3831, basis: "国道の豊水橋（入間川、北側が狭山市根岸）", sourceUrl: "https://maps.gsi.go.jp/#14/35.8580/139.3628/&base=std&ls=std&disp=1" },
  // 石田フィッシャリーナ: 36.738, 137.21 から約23.1km
  "ishida-fisherina-toyama": { latitude: 36.8659, longitude: 137.4146, basis: "黒部市石田の新町の前、防波堤に囲まれた船だまりの桟橋の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/36.8671/137.4152/&base=std&ls=std&disp=1" },
  // 石垣島名蔵湾: 24.367, 124.121 から約4.3km
  "ishigaki-nagura-bay": { latitude: 24.4019, longitude: 124.1402, basis: "名蔵大橋の南のたもとの浜、名蔵湾の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/24.4076/124.1561/&base=std&ls=std&disp=1" },
  // 石狩浜海水浴場周辺サーフ: 43.258, 141.315 から約2.9km
  "ishikari-hama-surf-a13": { latitude: 43.2474, longitude: 141.3476, basis: "弁天町の前の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/43.2468/141.3480/&base=std&ls=std&disp=1" },
  // 石狩川上流（上川エリア）: 43.7647, 142.3795 から約31.7km
  "ishikarigawa-kamikawa": { latitude: 43.8438, longitude: 142.7596, basis: "地理院の地名検索『石狩川』（上川町の市街の横。上川層雲峡IC43.8407,142.7606から約350m）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=石狩川" },
  // 石狩川上流（層雲峡）: 43.7167, 143.1333 から約14.2km
  "ishikarigawa-upper-trout": { latitude: 43.7256, longitude: 142.9572, basis: "層雲峡温泉の東、層雲橋の上流の石狩川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/43.7255/142.9648/&base=std&ls=std&disp=1" },
  // 手取川上流（白山市）: 36.3917, 136.6364 から約29.5km
  "ishikawa-tedorigawa-upper-stream": { latitude: 36.1273, longitude: 136.6647, basis: "百万貫岩の下（南東）、「手取川」の文字のある所の川の上", sourceUrl: "https://maps.gsi.go.jp/#14/36.1318/136.6869/&base=std&ls=std&disp=1" },
  // 石巻市十八成浜漁港: 38.328, 141.538 から約4.7km
  "ishinomaki-kugunarihama-port-a11": { latitude: 38.309, longitude: 141.4902, basis: "十八成の集落の前の岸（西側の突堤のそば）", sourceUrl: "https://maps.gsi.go.jp/#14/38.3101/141.4936/&base=std&ls=std&disp=1" },
  // 石巻市牡鹿半島給分浜漁港: 38.302, 141.538 から約6.4km
  "ishinomaki-kyubunhama-port-a12": { latitude: 38.3282, longitude: 141.4727, basis: "給分浜の集落の前の岸壁（十一面観音の東）", sourceUrl: "https://maps.gsi.go.jp/#14/38.3101/141.4936/&base=std&ls=std&disp=1" },
  // 石津漁港: 34.541, 135.454 から約1.9km
  "ishizu-gyokou-a12": { latitude: 34.5558, longitude: 135.4445, basis: "石津川河口の南側、灯台のある防波堤に囲まれた小さい港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.5665/135.4402/&base=std&ls=std&disp=1" },
  // 磯漁港: 35.713, 135.05 から約5.6km
  "iso-gyoko-amino": { latitude: 35.6906, longitude: 134.995, basis: "網野町磯の集落の前の小さい港（島へ延びる防波堤の付け根）", sourceUrl: "https://maps.gsi.go.jp/#14/35.6741/134.9849/&base=std&ls=std&disp=1" },
  // 板取川: 35.706, 136.871 から約6.8km
  "itadorigawa-gifu": { latitude: 35.7117, longitude: 136.7962, basis: "地理院の地名検索『板取川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=板取川" },
  // 板取川・洞戸付近: 35.661, 136.844 から約4.6km
  "itadorigawa-horado-a9": { latitude: 35.6241, longitude: 136.8217, basis: "洞戸尾倉の前の板取川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/35.6241/136.8217/&base=std&ls=std&disp=1" },
  // 板取川（板取地区）: 35.735, 136.855 から約5.9km
  "itadorigawa-itadori-a10": { latitude: 35.7117, longitude: 136.7962, basis: "地理院の地名検索『板取川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=板取川" },
  // 五浦海岸磯: 36.808, 140.795 から約3.0km
  "itsura-kaigan-iso-a11": { latitude: 36.8341, longitude: 140.8031, basis: "五浦の六角堂の下の磯", sourceUrl: "https://maps.gsi.go.jp/#14/36.8291/140.7988/&base=std&ls=std&disp=1" },
  // 岩城島: 34.25, 133.13 から約1.7km
  "iwagijima-ehime-w6": { latitude: 34.2451, longitude: 133.147, basis: "岩城の集落の前、航路の線が着く港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.2610/133.1487/&base=std&ls=std&disp=1" },
  // 岩井海岸: 35.0428, 139.845 から約5.7km
  "iwai-kaigan6": { latitude: 35.0935, longitude: 139.8407, basis: "久枝の前の岩井海岸の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/35.0938/139.8408/&base=std&ls=std&disp=1" },
  // 岩井袋漁港: 35.101768, 139.831421 から約0.2km
  "iwaibukuro-gyokou": { latitude: 35.102, longitude: 139.8296, basis: "岩井袋の集落の入り江の奥の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.1018/139.8314/&base=std&ls=std&disp=1" },
  // いわき市江名港南堤防: 36.935, 140.888 から約7.0km
  "iwaki-ena-south-breakwater-a13": { latitude: 36.9653, longitude: 140.9573, basis: "江名港の南側、岸浦から東へ出て北へ折れる防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/36.9633/140.9555/&base=std&ls=std&disp=1" },
  // いわき小浜漁港: 36.866, 140.844 から約5.1km
  "iwaki-kohama-gyokou-e8": { latitude: 36.9114, longitude: 140.8358, basis: "小浜町（渚）の小さな港の西側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/36.9253/140.8810/&base=std&ls=std&disp=1" },
  // 岩城港: 39.448, 140.023 から約10.7km
  "iwaki-kou-akita6": { latitude: 39.5422, longitude: 140.0479, basis: "道の駅の沖の港（橋でつながる島の形）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/39.5531/140.0562/&base=std&ls=std&disp=1" },
  // いわき市三崎公園下磯: 36.925, 140.855 から約6.0km
  "iwaki-misaki-park-rocky-a13": { latitude: 36.9347, longitude: 140.921, basis: "いわきマリンタワーの南、三崎の岬の磯", sourceUrl: "https://maps.gsi.go.jp/#14/36.9253/140.8810/&base=std&ls=std&disp=1" },
  // いわき永崎海岸: 36.923, 140.895 から約5.1km
  "iwaki-nagasaki-kaigan-e8": { latitude: 36.9533, longitude: 140.9385, basis: "永崎（川畑・大平）の前の浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/36.9554/140.9372/&base=std&ls=std&disp=1" },
  // いわき市中之作港内堤防: 36.928, 140.905 から約5.6km
  "iwaki-nakanosaku-inner-a12": { latitude: 36.9614, longitude: 140.9528, basis: "中之作港の北側、折戸の岸壁から港の中へ延びる堤防の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/36.9633/140.9555/&base=std&ls=std&disp=1" },
  // いわき市中之作港岸壁: 36.948, 140.895 から約5.0km
  "iwaki-nakanosaku-quay-a13": { latitude: 36.9582, longitude: 140.9502, basis: "中之作港（錨記号）の西側の岸壁、須賀の前", sourceUrl: "https://maps.gsi.go.jp/#14/36.9633/140.9555/&base=std&ls=std&disp=1" },
  // いわき市勿来港堤防: 36.808, 140.808 から約5.9km
  "iwaki-nakoso-breakwater-a12": { latitude: 36.8597, longitude: 140.792, basis: "勿来漁港（錨記号）の東側の突堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/36.8722/140.7880/&base=std&ls=std&disp=1" },
  // いわき市勿来港: 36.856, 140.819 から約2.5km
  "iwaki-nakoso-port": { latitude: 36.8594, longitude: 140.7908, basis: "勿来漁港（錨記号）の南側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/36.8722/140.7880/&base=std&ls=std&disp=1" },
  // いわき市勿来海岸磯: 36.818, 140.818 から約5.5km
  "iwaki-nakoso-rocky-a12": { latitude: 36.8625, longitude: 140.7907, basis: "勿来の浜の南の端、勿来漁港の北どなりの岩場", sourceUrl: "https://maps.gsi.go.jp/#14/36.8722/140.7880/&base=std&ls=std&disp=1" },
  // いわき市沼之内漁港: 37.064, 140.966 から約6.0km
  "iwaki-numanouchi-port-a10": { latitude: 37.0107, longitude: 140.9789, basis: "富神崎の北側の港の防波堤の付け根（沼ノ内の浜街の南どなり）", sourceUrl: "https://maps.gsi.go.jp/#14/37.0095/140.9720/&base=std&ls=std&disp=1" },
  // いわき市小浜海岸磯: 36.968, 140.918 から約9.9km
  "iwaki-obama-rocky-a11": { latitude: 36.9114, longitude: 140.8321, basis: "小浜の砂浜の西の端の岩場（竜宮岬の付け根）", sourceUrl: "https://maps.gsi.go.jp/#14/36.9253/140.8810/&base=std&ls=std&disp=1" },
  // いわき市鮫川河口サーフ: 36.835, 140.828 から約7.4km
  "iwaki-samegawa-surf-a12": { latitude: 36.8985, longitude: 140.8049, basis: "鮫川の河口の南、錦町須賀の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/36.9042/140.8115/&base=std&ls=std&disp=1" },
  // いわき新舞子海岸: 37.053, 140.913 から約6.2km
  "iwaki-shinmaiko6": { latitude: 37.0729, longitude: 140.9779, basis: "「新舞子」と書かれた海岸の波打ち際。夏井川の河口から約2km北", sourceUrl: "https://maps.gsi.go.jp/#14/37.0833/140.9813/&base=std&ls=std&disp=1" },
  // 岩木川: 40.8133, 140.4247 から約20.7km
  "iwakigawa-ayu": { latitude: 40.6308, longitude: 140.4715, basis: "船水と清野袋の間の岩木川の水面、城北大橋の下流", sourceUrl: "https://maps.gsi.go.jp/#14/40.6329/140.4713/&base=std&ls=std&disp=1" },
  // 岩木川河口: 41.008, 140.378 から約0.8km
  "iwakigawa-river-a11": { latitude: 41.011, longitude: 140.3694, basis: "岩木川が十三湖に注ぐ河口の水面", sourceUrl: "https://maps.gsi.go.jp/#14/41.0138/140.3637/&base=std&ls=std&disp=1" },
  // 岩洞湖: 39.8072, 141.2661 から約8.1km
  "iwate-gandoko-lake": { latitude: 39.8196, longitude: 141.3597, basis: "岩洞湖の東の岸、国道455号のそば", sourceUrl: "https://maps.gsi.go.jp/#14/39.8154/141.3386/&base=std&ls=std&disp=1" },
  // 閉伊川上流（川井村）: 39.5011, 141.5342 から約16.7km
  "iwate-heigawa-kawai-stream": { latitude: 39.5991, longitude: 141.6819, basis: "地理院の地名検索『閉伊川』の川の上の点。最寄りの大字は宮古市川井(2.1km)", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=閉伊川" },
  // 伊予市双海シーサイド: 33.685, 132.593 から約3.8km
  "iyo-futami-seaside": { latitude: 33.6856, longitude: 132.6343, basis: "道の駅の前の砂浜、伊予上灘駅の北", sourceUrl: "https://maps.gsi.go.jp/#14/33.6609/132.6051/&base=std&ls=std&disp=1" },
  // 伊予市・森漁港: 33.7556, 132.6583 から約2.3km
  "iyo-mori-gyokou": { latitude: 33.7444, longitude: 132.679, basis: "伊予総合公園の西、森の川の河口の北の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.7394/132.6836/&base=std&ls=std&disp=1" },
  // 出雲市・河下港堤防: 35.365, 132.715 から約10.0km
  "izumo-kawashimo-kou": { latitude: 35.451, longitude: 132.7468, basis: "河下港（錨記号）の北西の角、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.4593/132.7409/&base=std&ls=std&disp=1" },
  // 出雲市大社漁港: 35.381, 132.639 から約3.5km
  "izumo-taisha-port": { latitude: 35.4025, longitude: 132.6673, basis: "大社漁港（錨記号）の東側の岸壁の付け根、稲佐の西", sourceUrl: "https://maps.gsi.go.jp/#14/35.3853/132.6768/&base=std&ls=std&disp=1" },
  // 廿日市・地御前港: 34.32, 132.34 から約2.6km
  "jigozen-kou-w6": { latitude: 34.3373, longitude: 132.3211, basis: "地御前漁港（錨記号）の岸壁、地御前駅の南東", sourceUrl: "https://maps.gsi.go.jp/#14/34.3327/132.3199/&base=std&ls=std&disp=1" },
  // 上越・谷浜海岸: 37.108, 138.158 から約6.3km
  "joetsu-tanihama-kaigan-a13": { latitude: 37.1632, longitude: 138.1729, basis: "谷浜駅の前の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/37.1643/138.1331/&base=std&ls=std&disp=1" },
  // 上下浜海岸: 37.155, 138.275 から約12.4km
  "jogehama-kaigan-a11": { latitude: 37.2498, longitude: 138.3489, basis: "柿崎区上下浜の集落の北西の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/37.2456/138.3557/&base=std&ls=std&disp=1" },
  // 常願寺川河口: 36.764, 137.271 から約2.4km
  "jouganji-kakou-toyama": { latitude: 36.7566, longitude: 137.2963, basis: "常願寺川の河口、今川橋の下流の東岸（水橋辻ヶ堂の側）", sourceUrl: "https://maps.gsi.go.jp/#14/36.7572/137.2949/&base=std&ls=std&disp=1" },
  // 長崎・樺島: 32.57, 129.78 から約0.5km
  "kabashima-nagasaki-w6": { latitude: 32.5677, longitude: 129.7843, basis: "樺島漁港（錨記号）の西側の岸、古町の前", sourceUrl: "https://maps.gsi.go.jp/#14/32.5607/129.7825/&base=std&ls=std&disp=1" },
  // 角の浜漁港: 40.408, 141.728 から約5.1km
  "kadonohama-port-a11": { latitude: 40.4427, longitude: 141.6884, basis: "角の浜駅の東、渋谷の海側の小さな港の岸", sourceUrl: "https://maps.gsi.go.jp/#14/40.4483/141.6766/&base=std&ls=std&disp=1" },
  // 加江田川河口: 31.845, 131.435 から約3.7km
  "kaedagawa-kakou-a13": { latitude: 31.8168, longitude: 131.4552, basis: "加江田川の河口の北側の砂州の先（運動公園の南の端）", sourceUrl: "https://maps.gsi.go.jp/#14/31.7997/131.4303/&base=std&ls=std&disp=1" },
  // 加賀橋立漁港: 36.334, 136.224 から約8.6km
  "kaga-hashitate-gyokou": { latitude: 36.3534, longitude: 136.317, basis: "橋立漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/36.3504/136.3109/&base=std&ls=std&disp=1" },
  // 加賀橋立港: 36.321, 136.246 から約7.4km
  "kaga-hashitate-port": { latitude: 36.3535, longitude: 136.3185, basis: "橋立漁港（錨記号）の東寄り、田尻町側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/36.3504/136.3109/&base=std&ls=std&disp=1" },
  // 加賀・塩屋漁港: 36.325, 136.335 から約8.7km
  "kaga-shioya-gyokou-a11": { latitude: 36.2962, longitude: 136.2444, basis: "塩屋港（錨記号）、大聖寺川の河口の北側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/36.2964/136.2489/&base=std&ls=std&disp=1" },
  // 錦江湾・牛根麓漁港: 31.5576, 130.7615 から約3.3km
  "kagoshima-ushinefumoto-port-bulk": { latitude: 31.5576, longitude: 130.7267, basis: "牛根麓漁港（錨記号）の下、麓の集落の西の突堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/31.5576/130.7616/&base=std&ls=std&disp=1" },
  // 甲斐・御岳昇仙峡・荒川上流: 35.738, 138.528 から約3.8km
  "kai-mitake-shosenkyo-arakawa-a12": { latitude: 35.755, longitude: 138.5644, basis: "仙娥滝より上流の荒川、猪狩町の東", sourceUrl: "https://maps.gsi.go.jp/#14/35.7385/138.5624/&base=std&ls=std&disp=1" },
  // 海南港: 34.1596, 135.1556 から約4.8km
  "kainan-ko-add3": { latitude: 34.1518, longitude: 135.2072, basis: "海南市築地の南側の岸壁、海南港の一番奥", sourceUrl: "https://maps.gsi.go.jp/#14/34.1525/135.2083/&base=std&ls=std&disp=1" },
  // 梶賀漁港: 34.025, 136.225 から約6.7km
  "kajika-gyoko": { latitude: 33.9651, longitude: 136.2171, basis: "梶賀町の入り江の奥、集落の前の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.9609/136.2168/&base=std&ls=std&disp=1" },
  // 掛川・菊川河口: 34.66, 138.105 から約4.2km
  "kakegawa-kikugawa-kakou-e8": { latitude: 34.647, longitude: 138.0623, basis: "地理院の地名検索『菊川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=菊川" },
  // 磐田・太田川河口: 34.678, 137.948 から約4.5km
  "kakegawa-ootagawa-kakou-a13": { latitude: 34.6709, longitude: 137.8992, basis: "太田川の河口の東岸、福田漁港の西の導流堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.6651/137.9008/&base=std&ls=std&disp=1" },
  // 合角ダム（西秩父桃湖）: 35.9833, 139.0167 から約9.4km
  "kakkaku-dam": { latitude: 36.0565, longitude: 138.965, basis: "合角ダムのすぐ上の湖面（秩父市上吉田側）", sourceUrl: "https://maps.gsi.go.jp/#14/36.0649/138.9659/&base=std&ls=std&disp=1" },
  // 加古川上流（西脇）: 34.9917, 134.9667 から約3.5km
  "kakogawa-upper-nishiwaki": { latitude: 35.0173, longitude: 134.9891, basis: "黒田庄駅の南西、津万井を流れる加古川の岸（畑瀬橋の下流）", sourceUrl: "https://maps.gsi.go.jp/#14/34.9917/134.9667/&base=std&ls=std&disp=1" },
  // 加古川尻一文字: 34.718, 134.83 から約2.1km
  "kakogawajiri-hitomoji": { latitude: 34.7236, longitude: 134.8084, basis: "加古川河口の沖へ南に延びる長い堤防の中ほど", sourceUrl: "https://maps.gsi.go.jp/#15/34.7236/134.8084/&base=std&ls=std&disp=1" },
  // 角田浜: 37.757, 138.838 から約4.8km
  "kakuda-hama-niigata": { latitude: 37.7991, longitude: 138.8264, basis: "角田浜の集落の南西、妙光寺の前の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/37.8038/138.8381/&base=std&ls=std&disp=1" },
  // 蒲刈漁港: 34.147, 132.682 から約7.8km
  "kamagari-gyokou-hiroshima": { latitude: 34.181, longitude: 132.7563, basis: "上蒲刈島の東、大浦トンネルの北の港の奥の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.1838/132.7210/&base=std&ls=std&disp=1" },
  // 蒲刈島・向港: 34.171, 132.699 から約2.3km
  "kamagari-mukai-kou-c8": { latitude: 34.189, longitude: 132.6875, basis: "蒲刈港（錨記号）の岸壁、蒲刈町向の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.1838/132.7210/&base=std&ls=std&disp=1" },
  // 蒲入漁港: 35.752, 135.277 から約2.3km
  "kamairi-gyokou": { latitude: 35.7546, longitude: 135.2519, basis: "蒲入の集落の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.7488/135.2401/&base=std&ls=std&disp=1" },
  // 釜石市小白浜海岸サーフ: 39.238, 141.925 から約6.1km
  "kamaishi-koshirahama-surf-a13": { latitude: 39.2063, longitude: 141.867, basis: "小白浜の集落の前の海岸（小白浜漁港の西寄りの水際）", sourceUrl: "https://maps.gsi.go.jp/#14/39.2057/141.8711/&base=std&ls=std&disp=1" },
  // 釜石市唐丹町本郷漁港: 39.198, 141.865 から約2.4km
  "kamaishi-toni-hongo-port-a12": { latitude: 39.2088, longitude: 141.8887, basis: "本郷の前、唐丹漁港（錨記号）の西側の岸壁の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/39.2057/141.8711/&base=std&ls=std&disp=1" },
  // 上天草・樋合漁港: 32.544, 130.458 から約5.2km
  "kamiamakusa-hiai-gyokou": { latitude: 32.536, longitude: 130.4033, basis: "樋合島の南東の港、外側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/32.5306/130.4147/&base=std&ls=std&disp=1" },
  // 大台ヶ原・上北山川: 34.2156, 136.0189 から約9.4km
  "kamikitayama-keiryu": { latitude: 34.1325, longitude: 136.0015, basis: "河合の集落の前、村役場のすぐ下流の北山川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/34.1249/136.0013/&base=std&ls=std&disp=1" },
  // 中土佐・上ノ加江港: 33.276448, 133.245287 から約0.3km
  "kaminokae-kou-w6": { latitude: 33.2761, longitude: 133.2425, basis: "上ノ加江港（錨記号）の西側の岸壁、上ノ加江の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/33.2853/133.2191/&base=std&ls=std&disp=1" },
  // 上関港: 33.826, 132.109 から約1.0km
  "kaminoseki-kou-yamaguchi": { latitude: 33.8351, longitude: 132.1107, basis: "上関漁港（上関）（錨記号）の東側の岸壁、長島側", sourceUrl: "https://maps.gsi.go.jp/#14/33.8345/132.1100/&base=std&ls=std&disp=1" },
  // 上関・室津港: 33.82, 132.11 から約1.9km
  "kaminoseki-murotsu-w6": { latitude: 33.836, longitude: 132.1168, basis: "室津港（錨記号）の東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.8362/132.1138/&base=std&ls=std&disp=1" },
  // 神栖市日川浜: 35.853, 140.783 から約4.3km
  "kamisu-nikkawahama6": { latitude: 35.8697, longitude: 140.7404, basis: "日川浜の集落の前の砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/35.8571/140.6900/&base=std&ls=std&disp=1" },
  // 金谷港（金谷漁港）: 35.158, 139.821 から約1.3km
  "kanaya-ko": { latitude: 35.1695, longitude: 139.8183, basis: "浜金谷港（錨記号）の奥の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.1701/139.8175/&base=std&ls=std&disp=1" },
  // 金田漁港: 35.168, 139.673 から約1.2km
  "kaneda-gyokou": { latitude: 35.1587, longitude: 139.6659, basis: "南下浦町金田の東、金田湾に面した漁港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.1763/139.6338/&base=std&ls=std&disp=1" },
  // 神流川（上野村地区）: 36.025, 138.825 から約7.7km
  "kanna-river-ueno-a10": { latitude: 36.0827, longitude: 138.7782, basis: "上野村の役場のそば（乙母・川和）の神流川", sourceUrl: "https://maps.gsi.go.jp/#14/36.0794/138.7482/&base=std&ls=std&disp=1" },
  // 神流川（藤岡・鬼石地区）: 36.148, 139.068 から約1.6km
  "kannagawa-fujioka-onishi-a12": { latitude: 36.1615, longitude: 139.0623, basis: "鬼石の市街の東、渡戸橋のすぐ下流の神流川", sourceUrl: "https://maps.gsi.go.jp/#14/36.1528/139.0311/&base=std&ls=std&disp=1" },
  // 神流川（上野村・万場）: 36.066, 138.899 から約5.5km
  "kannagawa-uenomura": { latitude: 36.1138, longitude: 138.9144, basis: "神流町万場の集落の前を流れる神流川", sourceUrl: "https://maps.gsi.go.jp/#14/36.1316/138.9121/&base=std&ls=std&disp=1" },
  // 神流湖（下久保ダム）: 36.093, 139.01 から約4.9km
  "kannako-shimokubo-dam": { latitude: 36.1369, longitude: 139.0144, basis: "神流湖の湖面、北岸寄り（下久保ダムのすぐ西）", sourceUrl: "https://maps.gsi.go.jp/#14/36.1528/139.0311/&base=std&ls=std&disp=1" },
  // 鹿屋市古江港: 31.349, 130.726 から約7.2km
  "kanoya-furue-port": { latitude: 31.4035, longitude: 130.7675, basis: "鹿屋港（錨記号）、古江町の前の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/31.4074/130.7692/&base=std&ls=std&disp=1" },
  // 鹿沼市黒川渓流: 36.653, 139.533 から約14.1km
  "kanuma-kurokawa6": { latitude: 36.638, longitude: 139.6898, basis: "板荷の宮内の南の黒川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/36.6384/139.6886/&base=std&ls=std&disp=1" },
  // 唐泊漁港堤防: 33.638, 130.262 から約2.6km
  "karadomari-gyoko-teibo": { latitude: 33.6439, longitude: 130.2345, basis: "唐泊漁港（錨記号）の外側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/33.6589/130.2552/&base=std&ls=std&disp=1" },
  // 唐桑半島 大理石海岸: 38.944, 141.635 から約0.6km
  "karakuwa-dairiseki-kaigan": { latitude: 38.9485, longitude: 141.6388, basis: "大理石海岸の磯、唐桑町岩井沢の東の岬", sourceUrl: "https://maps.gsi.go.jp/#14/38.9502/141.6833/&base=std&ls=std&disp=1" },
  // 唐津東の浜海水浴場: 33.461, 130.005 から約2.0km
  "karatsu-higashinohama": { latitude: 33.4504, longitude: 129.9873, basis: "東唐津の町の北側の砂浜の波打ち際（松浦潟の西の端）", sourceUrl: "https://maps.gsi.go.jp/#14/33.4470/130.0036/&base=std&ls=std&disp=1" },
  // 笠戸島大城岬: 33.905, 131.825 から約7.1km
  "kasadojima-oshiromisaki-a12": { latitude: 33.9668, longitude: 131.8432, basis: "大城岬の先端", sourceUrl: "https://maps.gsi.go.jp/#14/33.9668/131.8418/&base=std&ls=std&disp=1" },
  // 笠岡市白石島漁港: 34.438, 133.478 から約4.8km
  "kasaoka-shiraishijima-port": { latitude: 34.4094, longitude: 133.5173, basis: "白石島漁港（錨記号）の西側の岸壁、築出の集落", sourceUrl: "https://maps.gsi.go.jp/#14/34.4046/133.5138/&base=std&ls=std&disp=1" },
  // 笠沙大当港: 31.385, 130.206 から約5.3km
  "kasasa-otokou": { latitude: 31.4223, longitude: 130.1706, basis: "大当の集落の前の小さな港、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/31.4110/130.1730/&base=std&ls=std&disp=1" },
  // 鹿島サーフ: 35.97, 140.7 から約7.5km
  "kashima-surf-e8": { latitude: 36.0199, longitude: 140.6435, basis: "荒野の集落の前の砂浜。南北の突堤（ヘッドランド）の間", sourceUrl: "https://maps.gsi.go.jp/#14/36.0212/140.6320/&base=std&ls=std&disp=1" },
  // 鹿島灘海岸サーフ（大竹海岸）: 36.128, 140.629 から約5.9km
  "kashimanada-ohtake-surf": { latitude: 36.1616, longitude: 140.5785, basis: "大竹の集落の前の砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/36.1598/140.5744/&base=std&ls=std&disp=1" },
  // 鹿島灘サーフ（大竹海岸）: 36.13, 140.64 から約6.5km
  "kashimanada-otake-surf-a10": { latitude: 36.1616, longitude: 140.5785, basis: "大竹の集落の前の砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/36.1598/140.5744/&base=std&ls=std&disp=1" },
  // 霞ヶ浦周辺田園水路: 36.0212, 140.3483 から約12.5km
  "kasumi-tanbo-dojou": { latitude: 36.0633, longitude: 140.2197, basis: "地理院の地名検索『霞ヶ浦総合公園』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=霞ヶ浦総合公園" },
  // 霞ヶ浦・歩崎公園前: 36.035, 140.242 から約12.9km
  "kasumigaura-ayumizaki-a12": { latitude: 36.0756, longitude: 140.3765, basis: "地理院の地名検索『歩崎』（歩崎観音）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=歩崎" },
  // 賀田漁港: 33.957, 136.203 から約1.9km
  "kata-gyokou-owase-a9": { latitude: 33.9717, longitude: 136.1933, basis: "賀田港（錨記号）の西側の埋立地の岸壁、賀田駅の東", sourceUrl: "https://maps.gsi.go.jp/#14/33.9944/136.1789/&base=std&ls=std&disp=1" },
  // 形原漁港: 34.789, 137.083 から約9.7km
  "katahara-gyokou": { latitude: 34.7918, longitude: 137.189, basis: "形原漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.7870/137.1871/&base=std&ls=std&disp=1" },
  // 鶴岡市堅苔沢磯: 38.708, 139.678 から約5.3km
  "katanosawa-rocky-a11": { latitude: 38.6846, longitude: 139.6254, basis: "堅苔沢の宮田の西、波渡崎の南の岩場", sourceUrl: "https://maps.gsi.go.jp/#14/38.6820/139.6354/&base=std&ls=std&disp=1" },
  // 片品川: 36.7339, 139.3203 から約11.6km
  "katashina-river": { latitude: 36.8147, longitude: 139.2384, basis: "土出の集落の前を流れる片品川", sourceUrl: "https://maps.gsi.go.jp/#14/36.8234/139.2303/&base=std&ls=std&disp=1" },
  // 河口湖・大石公園前: 35.528, 138.758 から約1.5km
  "kawaguchiko-oishi-park-a12": { latitude: 35.5209, longitude: 138.7443, basis: "河口湖の北岸、大石の集落の前の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.5205/138.7493/&base=std&ls=std&disp=1" },
  // 河口湖: 35.517, 138.753 から約0.4km
  "kawaguchiko-tsuri": { latitude: 35.513, longitude: 138.7537, basis: "河口湖の南岸、小立・船津の側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.5205/138.7493/&base=std&ls=std&disp=1" },
  // 川治ダム湖: 36.897, 139.723 から約4.4km
  "kawaji-damuko": { latitude: 36.9105, longitude: 139.6762, basis: "地理院の地名検索『八汐湖』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=八汐湖" },
  // 川俣湖: 36.883, 139.633 から約11.2km
  "kawamata-ko6": { latitude: 36.8821, longitude: 139.5066, basis: "地理院の地名検索『川俣湖』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=川俣湖" },
  // 河原子海岸: 36.493, 140.648 から約5.3km
  "kawarago-kaigan-e8": { latitude: 36.5405, longitude: 140.6408, basis: "河原子港のすぐ南の砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/36.5450/140.6430/&base=std&ls=std&disp=1" },
  // 川内漁港: 41.188317, 140.990705 から約1.2km
  "kawauchi-gyokou6": { latitude: 41.1983, longitude: 140.9859, basis: "川内港（錨記号の港名、川内の市街の前）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/41.1883/140.9907/&base=std&ls=std&disp=1" },
  // 川内港: 41.192, 140.956 から約2.6km
  "kawauchi-kou": { latitude: 41.1983, longitude: 140.9859, basis: "川内港（錨記号の港名、川内の市街の前）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/41.1883/140.9907/&base=std&ls=std&disp=1" },
  // 通漁港堤防: 34.415, 131.215 から約3.5km
  "kayoi-gyokou-teihou-a13": { latitude: 34.4236, longitude: 131.2522, basis: "通漁港の東の港、灯台記号のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.4245/131.2553/&base=std&ls=std&disp=1" },
  // 長門・通漁港: 34.37, 131.12 から約13.7km
  "kayoi-gyokou-w6": { latitude: 34.4233, longitude: 131.2542, basis: "通漁港（錨記号）の東の港、通の集落の西側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.4245/131.2553/&base=std&ls=std&disp=1" },
  // 臼杵・風成港: 33.126486, 131.81053 から約3.5km
  "kazenari-kou-usuki-w6": { latitude: 33.1149, longitude: 131.8451, basis: "風成の集落の前の港の岸、南側", sourceUrl: "https://maps.gsi.go.jp/#14/33.1157/131.8481/&base=std&ls=std&disp=1" },
  // 気比堤防: 35.64, 134.795 から約3.6km
  "kehi-teitou": { latitude: 35.6462, longitude: 134.8343, basis: "気比の浜の北の端から出る長い防波堤（先に灯台記号）の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.6305/134.8427/&base=std&ls=std&disp=1" },
  // 気仙川: 39.15, 141.6667 から約12.7km
  "kesengawa-keiryu": { latitude: 39.0512, longitude: 141.5931, basis: "地理院の地名検索『気仙川』の川の上の点。最寄りの大字は陸前高田市竹駒町(1.4km)・横田町(3.4km)", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=気仙川" },
  // 気田川: 35.0311, 137.845 から約9.3km
  "ketagawa-river": { latitude: 34.9619, longitude: 137.902, basis: "堀之内の平尾の西、明野の前の気田川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/34.9792/137.8982/&base=std&ls=std&disp=1" },
  // 紀伊長島港堤防: 34.162, 136.284 から約6.6km
  "kiinagashima-ko-teibo": { latitude: 34.2008, longitude: 136.3382, basis: "長島港（錨記号）の西側の岸壁、長島の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.1996/136.3426/&base=std&ls=std&disp=1" },
  // 木岐漁港: 33.762, 134.513 から約5.4km
  "kiki-gyokou-a12": { latitude: 33.7629, longitude: 134.5713, basis: "木岐の集落の前の港の西側の岸壁、木岐駅の南東", sourceUrl: "https://maps.gsi.go.jp/#14/33.7558/134.5644/&base=std&ls=std&disp=1" },
  // 菊間漁港: 34.011, 132.943 から約10.1km
  "kikuma-gyokou-a9": { latitude: 34.0359, longitude: 132.8381, basis: "菊間港（錨記号）の東側の岸壁、菊間駅の北西", sourceUrl: "https://maps.gsi.go.jp/#14/34.0364/132.8479/&base=std&ls=std&disp=1" },
  // 君津・亀山湖: 35.168, 140.085 から約6.5km
  "kimitsu-kameyamako-a13": { latitude: 35.2263, longitude: 140.0848, basis: "地理院の地名検索『亀山湖』。君津市川俣・豊田の大字の点の隣で住所と合う", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=亀山湖" },
  // 金華山沖堤防: 38.308, 141.561 から約4.7km
  "kinkazan-breakwater-a10": { latitude: 38.2954, longitude: 141.5094, basis: "鮎川漁港（錨記号）の東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/38.3101/141.4936/&base=std&ls=std&disp=1" },
  // 男鹿川（上三依地区）: 36.978, 139.76 から約4.9km
  "kinugawa-kamimiyori-a12": { latitude: 37.0147, longitude: 139.7293, basis: "上三依の集落の前の男鹿川、上三依塩原温泉口駅の東", sourceUrl: "https://maps.gsi.go.jp/#14/37.0388/139.7222/&base=std&ls=std&disp=1" },
  // 鬼怒川（栃木県）: 36.7333, 139.7167 から約12.4km
  "kinugawa-keiryu": { latitude: 36.8448, longitude: 139.7232, basis: "鬼怒川温泉滝の上滝の下流、鬼怒川公園駅の北の鬼怒川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/36.8716/139.7015/&base=std&ls=std&disp=1" },
  // 鬼怒川（佐貫地区）: 36.5833, 139.8667 から約17.7km
  "kinugawa-sanuki": { latitude: 36.738, longitude: 139.821, basis: "地理院の地名検索『鬼怒川』（塩谷町佐貫から1.9kmの川の点）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=鬼怒川" },
  // 鬼怒川: 36.78, 139.71 から約5.0km
  "kinugawa-tochigi-e8": { latitude: 36.8245, longitude: 139.7117, basis: "鬼怒川温泉駅の北西、立岩橋の鬼怒川", sourceUrl: "https://maps.gsi.go.jp/#14/36.8225/139.7167/&base=std&ls=std&disp=1" },
  // 鬼怒川（宇都宮周辺）: 36.54, 139.915 から約6.8km
  "kinugawa-utsunomiya": { latitude: 36.5826, longitude: 139.9704, basis: "板戸大橋の下の鬼怒川、板戸町の側の流れ", sourceUrl: "https://maps.gsi.go.jp/#14/36.5930/139.9830/&base=std&ls=std&disp=1" },
  // 吉良サンライズパーク護岸: 34.836, 137.076 から約6.5km
  "kira-sunrise-park": { latitude: 34.7789, longitude: 137.0936, basis: "吉良町宮崎の漁港の東側の埋立地の護岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.7822/137.1054/&base=std&ls=std&disp=1" },
  // 吉良川漁港: 33.427, 134.023 から約13.5km
  "kiragawa-gyokou-a12": { latitude: 33.3258, longitude: 134.1039, basis: "吉良川の集落の南東、傍士の前の漁港の岸壁（港の形あり、港名の表示はなし）", sourceUrl: "https://maps.gsi.go.jp/#15/33.3258/134.1039/&base=std&ls=std&disp=1" },
  // 桐生川（梅田湖上流）: 36.5, 139.3167 から約8.3km
  "kiryugawa-umeda": { latitude: 36.4953, longitude: 139.4097, basis: "梅田湖の上流、梅田町五丁目を流れる桐生川", sourceUrl: "https://maps.gsi.go.jp/#14/36.5043/139.4040/&base=std&ls=std&disp=1" },
  // 北泊漁港: 34.209, 134.553 から約4.7km
  "kitadomari-gyokou-tokushima": { latitude: 34.2387, longitude: 134.5894, basis: "瀬戸漁港（北泊）（錨記号）の岸壁、北泊の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.2318/134.5767/&base=std&ls=std&disp=1" },
  // 北上川追波湾: 38.962, 141.553 から約44.1km
  "kitakami-oppa-wan6": { latitude: 38.5737, longitude: 141.4499, basis: "北上川の河口の北岸、十三浜の月浜の前", sourceUrl: "https://maps.gsi.go.jp/#14/38.5740/141.4544/&base=std&ls=std&disp=1" },
  // 北上川上流: 39.3333, 141.1 から約5.3km
  "kitakamigawa-upper-keiryu": { latitude: 39.3738, longitude: 141.1317, basis: "花巻の桜町の東、銀河南大橋の上流の北上川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/39.3744/141.1316/&base=std&ls=std&disp=1" },
  // 北浦・鉾田市付近: 36.105, 140.49 から約4.2km
  "kitaura-hokota-a9": { latitude: 36.116, longitude: 140.5343, basis: "北浦湖畔駅の南西、北浦の東の岸", sourceUrl: "https://maps.gsi.go.jp/#14/36.1204/140.5365/&base=std&ls=std&disp=1" },
  // 北山川 瀞峡エリア: 33.987, 135.778 から約13.0km
  "kitayamagawa-dorokyo": { latitude: 33.9059, longitude: 135.8797, basis: "地理院の地名検索『瀞八丁』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=瀞八丁" },
  // 北山川上流域: 34.194, 135.958 から約7.9km
  "kitayamagawa-jouryuuiki-a9": { latitude: 34.1325, longitude: 136.0015, basis: "河合の集落の前、村役場のすぐ下流の北山川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/34.1249/136.0013/&base=std&ls=std&disp=1" },
  // 北山川（下北山村）: 34.05, 135.8833 から約9.8km
  "kitayamagawa-shimokitayama": { latitude: 34.0283, longitude: 135.9861, basis: "地理院の地名検索『北山川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=北山川" },
  // 北山川下北山エリア: 34.128, 135.871 から約15.3km
  "kitayamagawa-shimokitayama-a12": { latitude: 34.0283, longitude: 135.9861, basis: "地理院の地名検索『北山川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=北山川" },
  // 杵築・奈多漁港: 33.399, 131.625 から約9.6km
  "kitsuki-nata-gyokou": { latitude: 33.4426, longitude: 131.7144, basis: "奈多の海岸の北側、防波堤で囲った小さな港の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/33.4340/131.7050/&base=std&ls=std&disp=1" },
  // 室戸市・室戸岬漁港: 33.24358, 134.176834 から約2.8km
  "kochi-muroto-misaki-gyokou-bulk": { latitude: 33.2663, longitude: 134.1634, basis: "室戸岬漁港（錨記号）の北側の岸壁、津呂の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/33.2639/134.1667/&base=std&ls=std&disp=1" },
  // 室戸市・椎名漁港: 33.336, 134.178 から約2.0km
  "kochi-muroto-shiina-bulk": { latitude: 33.3276, longitude: 134.1973, basis: "椎名漁港（錨記号）の船だまりの岸", sourceUrl: "https://maps.gsi.go.jp/#14/33.3173/134.1814/&base=std&ls=std&disp=1" },
  // 土佐市・宇佐漁港: 33.4307, 133.4405 から約2.3km
  "kochi-tosa-usa-bulk": { latitude: 33.451, longitude: 133.4471, basis: "宇佐漁港（錨記号）、宇佐町宇佐の前の掘り込みの岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.4508/133.4354/&base=std&ls=std&disp=1" },
  // 小串漁港: 34.17, 130.9 から約2.7km
  "kogushi-gyokou-w6": { latitude: 34.1756, longitude: 130.9286, basis: "小串漁港（錨記号）の奥の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.1706/130.9295/&base=std&ls=std&disp=1" },
  // 倉敷市児島琴浦港: 34.418, 133.782 から約7.8km
  "kojima-kotoura-port": { latitude: 34.4717, longitude: 133.837, basis: "児島田の口（七）の西、灯台記号のある防波堤に囲まれた港の東の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.4711/133.8431/&base=std&ls=std&disp=1" },
  // 児島・田の口港: 34.4312, 133.8189 から約4.8km
  "kojima-tanokuchi": { latitude: 34.4717, longitude: 133.837, basis: "児島田の口（七）の西、灯台記号のある防波堤に囲まれた港の東の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.4711/133.8431/&base=std&ls=std&disp=1" },
  // 小貝川: 36.353, 140.033 から約3.1km
  "kokaigawa-tsuri6": { latitude: 36.3791, longitude: 140.0199, basis: "反町の南東の小貝川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/36.3721/140.0565/&base=std&ls=std&disp=1" },
  // 小松 安宅海岸: 36.366, 136.427 から約6.1km
  "komatsu-ataka-kaigan": { latitude: 36.4204, longitude: 136.4165, basis: "安宅町の梯川の河口の南、灯台の西の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/36.4192/136.4187/&base=std&ls=std&disp=1" },
  // 米神漁港: 35.218, 139.143 から約0.3km
  "komenogi-gyokou": { latitude: 35.2152, longitude: 139.1419, basis: "米神の集落の前の海岸、小さな突堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.2095/139.1197/&base=std&ls=std&disp=1" },
  // 小湊港: 35.1015, 140.1885 から約2.3km
  "kominato-port-chiba": { latitude: 35.121, longitude: 140.1973, basis: "小湊漁港（祓）の岸壁、北の突堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.1292/140.1724/&base=std&ls=std&disp=1" },
  // 越戸突堤: 34.595, 137.087 から約6.4km
  "koshido-tottei": { latitude: 34.594, longitude: 137.1568, basis: "越戸町の海岸の突堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.5947/137.1515/&base=std&ls=std&disp=1" },
  // 小袖漁港: 40.208, 141.823 から約4.9km
  "kosode-gyokou6": { latitude: 40.1684, longitude: 141.8495, basis: "小袖の集落の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/40.1662/141.8508/&base=std&ls=std&disp=1" },
  // 小袖海岸: 40.209, 141.818 から約5.3km
  "kosode-kaigan-rocky-a10": { latitude: 40.1688, longitude: 141.8526, basis: "小袖の港の防波堤の付け根の東の磯", sourceUrl: "https://maps.gsi.go.jp/#14/40.1787/141.8286/&base=std&ls=std&disp=1" },
  // 琴浦町逢束漁港: 35.467, 133.645 から約7.0km
  "kotoura-outtsuka-port": { latitude: 35.5075, longitude: 133.7038, basis: "逢束の集落の前の突堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.4946/133.7282/&base=std&ls=std&disp=1" },
  // 特牛港: 34.31, 130.88 から約1.4km
  "kottoi-kou-w6": { latitude: 34.3162, longitude: 130.8936, basis: "特牛港（錨記号）の南側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.3174/130.8927/&base=std&ls=std&disp=1" },
  // 小沢見海岸: 35.488, 134.068 から約5.4km
  "kozawami-kaigan": { latitude: 35.5252, longitude: 134.1059, basis: "小沢見の集落の北の砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/35.5191/134.0958/&base=std&ls=std&disp=1" },
  // 久慈漁港: 36.558, 140.653 から約6.7km
  "kuji-gyokou-ibaraki6": { latitude: 36.5011, longitude: 140.6279, basis: "久慈町の東、日立港区の北どなりの漁港の形をした港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/36.4960/140.6201/&base=std&ls=std&disp=1" },
  // 久慈川河口: 36.48, 140.635 から約1.9km
  "kujigawa-kakou": { latitude: 36.4816, longitude: 140.6139, basis: "地理院の地名検索『久慈川』（河口の点）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=久慈川" },
  // 九十九里・本須賀海岸: 35.552, 140.508 から約3.2km
  "kujukuri-honssuga-kaigan-a12": { latitude: 35.5509, longitude: 140.4727, basis: "本須賀納屋の前の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/35.5609/140.4577/&base=std&ls=std&disp=1" },
  // 九十九里浜（片貝エリア）: 35.516, 140.51 から約5.2km
  "kujukuri-katakai-e8": { latitude: 35.5297, longitude: 140.4548, basis: "片貝漁港の南の波打ち際（片貝）", sourceUrl: "https://maps.gsi.go.jp/#14/35.5277/140.4522/&base=std&ls=std&disp=1" },
  // 九十九里浜片貝海岸: 35.4856, 140.4562 から約4.7km
  "kujukurihama-katakai6": { latitude: 35.5279, longitude: 140.4527, basis: "片貝の集落の前の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/35.5277/140.4522/&base=std&ls=std&disp=1" },
  // 久喜漁港: 40.318, 141.708 から約23.7km
  "kuki-port-a11": { latitude: 40.1343, longitude: 141.8497, basis: "久喜漁港（錨記号）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/40.1340/141.8440/&base=std&ls=std&disp=1" },
  // 菊池川上流（菊池渓谷）: 33.0506, 131.0547 から約11.6km
  "kumamoto-kikuchigawa-upper-stream": { latitude: 33.0033, longitude: 130.944, basis: "地理院の地名検索『菊池渓谷』、位置参照情報『菊池市原』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=菊池渓谷" },
  // 水俣・湯堂港: 32.192617, 130.374313 から約1.0km
  "kumamoto-minamata-yudo-bulk": { latitude: 32.1834, longitude: 130.3764, basis: "湯堂の集落の南、袋湾に面した小さな港の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/32.1850/130.3793/&base=std&ls=std&disp=1" },
  // 水俣・湯の児フィッシングパーク: 32.271447, 130.450539 から約5.1km
  "kumamoto-minamata-yunoko-fishingpark-bulk": { latitude: 32.2348, longitude: 130.4177, basis: "湯の児の海岸、湯の児橋のたもと（湯の児島の向かい）", sourceUrl: "https://maps.gsi.go.jp/#14/32.2331/130.4175/&base=std&ls=std&disp=1" },
  // 久米島・はての浜沖磯: 26.368, 126.853 から約4.1km
  "kumejima-hatenohama-iso": { latitude: 26.3458, longitude: 126.8862, basis: "ハテノ浜（砂州の名）の西寄りの広い所の北側の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#15/26.3458/126.8862/&base=std&ls=std&disp=1" },
  // 雲出川: 34.6797, 136.3592 から約9.4km
  "kumozugawa-river": { latitude: 34.6615, longitude: 136.4592, basis: "一志町其村の東を流れる雲出川の岸（小戸木橋の下流）", sourceUrl: "https://maps.gsi.go.jp/#14/34.6601/136.4551/&base=std&ls=std&disp=1" },
  // 杵築・奈多漁港: 33.584, 131.56 から約21.3km
  "kunisaki-nata-gyokou-s8": { latitude: 33.4426, longitude: 131.7144, basis: "奈多の海岸の北側、防波堤で囲った小さな港の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/33.4340/131.7050/&base=std&ls=std&disp=1" },
  // 倉橋島・桂浜: 34.087, 132.53 から約2.2km
  "kurahashijima-katsurahama-w6": { latitude: 34.1004, longitude: 132.5121, basis: "倉橋の桂浜（神社の南東の砂浜）の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/34.1014/132.5130/&base=std&ls=std&disp=1" },
  // 呉市・倉橋島鹿老渡港: 34.088, 132.51 から約4.1km
  "kure-kurashiki-karouto-kou": { latitude: 34.0705, longitude: 132.5495, basis: "鹿老渡の集落の南の船だまりの岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.0880/132.5100/&base=std&ls=std&disp=1" },
  // 来間漁港: 24.726, 125.254 から約0.3km
  "kurima-gyokou-a11": { latitude: 24.7241, longitude: 125.256, basis: "来間島の北東の港（来間・前浜港の来間側）の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/24.7295/125.2608/&base=std&ls=std&disp=1" },
  // 栗山川河口: 35.6435, 140.5725 から約5.2km
  "kuriyamagawa-kakou": { latitude: 35.6086, longitude: 140.5343, basis: "地理院の地名検索『栗山川』の一番下流の点。横芝光町屋形の大字の点(35.6159,140.5212)の南東の海側で、住所と合う", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=栗山川" },
  // 黒部ダム下流域: 36.566, 137.736 から約6.3km
  "kurobegawa-karyo-nagano": { latitude: 36.5762, longitude: 137.6668, basis: "地理院の地名検索『黒部川』『黒部ダム』、富山県公式", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=黒部川" },
  // 黒部川: 36.8244, 137.4406 から約9.7km
  "kurobegawa-river": { latitude: 36.8733, longitude: 137.5311, basis: "地理院の地名検索『黒部川』。住所の大字「宇奈月町浦山」の点から1.55km", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=黒部川" },
  // 黒部川上流: 36.8139, 137.5483 から約3.9km
  "kurobegawa-upper": { latitude: 36.8021, longitude: 137.5895, basis: "地理院の地名検索『黒部川』の川の上の点。名前・交通(宇奈月温泉駅)・説明が宇奈月を指す。住所の入善町五郎八は下流の平野", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=黒部川" },
  // 黒川（那須高原）: 37.015, 139.965 から約15.1km
  "kurokawa-nasu-kogen-a11": { latitude: 37.1268, longitude: 140.0621, basis: "地理院の地名検索『黒川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=黒川" },
  // 黒島（片泊港）: 30.836279, 129.957727 から約5.0km
  "kuroshima-katatomari": { latitude: 30.831, longitude: 129.9062, basis: "片泊港（錨記号）の防波堤の付け根、島の西側", sourceUrl: "https://maps.gsi.go.jp/#14/30.8339/129.9470/&base=std&ls=std&disp=1" },
  // 黒島（大里港）: 30.8144, 129.9639 から約2.5km
  "kuroshima-osato": { latitude: 30.8363, longitude: 129.9572, basis: "大里港（錨記号）の岸壁、大里の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/30.8339/129.9470/&base=std&ls=std&disp=1" },
  // 櫛田川上流: 34.4167, 136.2667 から約8.7km
  "kushidagawa-upper": { latitude: 34.4181, longitude: 136.1723, basis: "飯高町加波を流れる櫛田川の川筋（中加波の西）", sourceUrl: "https://maps.gsi.go.jp/#14/34.4131/136.1709/&base=std&ls=std&disp=1" },
  // 釧路町昆布森漁港: 42.978, 144.582 から約5.2km
  "kushiro-konbumori-port-a13": { latitude: 42.9512, longitude: 144.5294, basis: "昆布森漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/42.9522/144.5280/&base=std&ls=std&disp=1" },
  // 釧路川: 43.1283, 144.4072 から約9.2km
  "kushirogawa-trout": { latitude: 43.1914, longitude: 144.4807, basis: "「釧路川」の文字の横の川の上、茅沼駅の南西", sourceUrl: "https://maps.gsi.go.jp/#14/43.1988/144.4792/&base=std&ls=std&disp=1" },
  // 朽木渓流: 35.245, 135.895 から約12.1km
  "kutsuki-keiryu-a13": { latitude: 35.3521, longitude: 135.9184, basis: "朽木市場の道の駅の東を流れる安曇川の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.3585/135.9158/&base=std&ls=std&disp=1" },
  // 国崎港: 34.399, 136.935 から約1.9km
  "kuzaki-kou": { latitude: 34.4125, longitude: 136.9232, basis: "国崎町の集落の南、鎧崎の西の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.4056/136.9084/&base=std&ls=std&disp=1" },
  // 経ヶ岬漁港: 35.784, 135.258 から約5.8km
  "kyogamisaki-gyokou": { latitude: 35.7646, longitude: 135.1978, basis: "袖志の集落の西の港の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.7488/135.2401/&base=std&ls=std&disp=1" },
  // 経ヶ岬: 35.778, 135.257 から約3.0km
  "kyogamisaki-kyoto": { latitude: 35.7769, longitude: 135.2234, basis: "経ヶ岬の先、灯台記号の所", sourceUrl: "https://maps.gsi.go.jp/#14/35.7488/135.2401/&base=std&ls=std&disp=1" },
  // 馬渡島: 33.57, 129.78 から約1.7km
  "madoshima-saga-w6": { latitude: 33.5644, longitude: 129.763, basis: "馬渡島の南東の岬、名馬ノ鼻の磯", sourceUrl: "https://maps.gsi.go.jp/#14/33.5728/129.7570/&base=std&ls=std&disp=1" },
  // 恩納村・前兼久漁港: 26.45, 127.78 から約2.3km
  "maekaneoku-gyokou-onna-w6": { latitude: 26.4467, longitude: 127.8032, basis: "前兼久の集落の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/26.4475/127.8077/&base=std&ls=std&disp=1" },
  // 舞鶴親海公園: 35.4867, 135.3214 から約3.7km
  "maizuru-shinkai-park": { latitude: 35.5141, longitude: 135.3439, basis: "千歳の集落の北西、桟橋のある埋立地の護岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.5235/135.3220/&base=std&ls=std&disp=1" },
  // 巻漁港: 37.8, 138.87 から約3.3km
  "maki-gyokou-e8": { latitude: 37.8089, longitude: 138.8342, basis: "越前浜の南西、防波堤に囲まれた港の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/37.8038/138.8381/&base=std&ls=std&disp=1" },
  // 真鍋島: 34.37, 133.55 から約3.2km
  "manabeshima-okayama-w6": { latitude: 34.3484, longitude: 133.5734, basis: "真鍋島の南の岬、尾鼻の磯", sourceUrl: "https://maps.gsi.go.jp/#14/34.3476/133.6002/&base=std&ls=std&disp=1" },
  // 真野川河口: 37.638, 141.008 から約5.4km
  "manogawa-river-a11": { latitude: 37.6862, longitude: 141.0132, basis: "地理院の地名検索『真野川』（河口の点）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=真野川" },
  // 丸亀市・広島港堤防: 34.378, 133.788 から約6.6km
  "marugame-hiroshima-kou": { latitude: 34.3631, longitude: 133.7186, basis: "江の浦港（錨記号）の東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.3700/133.7083/&base=std&ls=std&disp=1" },
  // 丸沼: 36.783, 139.333 から約5.1km
  "marunuma-tsuri6": { latitude: 36.8275, longitude: 139.3447, basis: "地理院の地名検索『丸沼』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=丸沼" },
  // 丸山港: 34.178, 134.653 から約12.7km
  "maruyama-kou-awaji": { latitude: 34.292, longitude: 134.6596, basis: "丸山漁港（錨記号）の東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#15/34.2920/134.6596/&base=std&ls=std&disp=1" },
  // 円山川河口: 35.554, 134.808 から約10.7km
  "maruyamagawa-kakou-k8": { latitude: 35.6481, longitude: 134.8345, basis: "地理院の地名検索『円山川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=円山川" },
  // 円山川: 35.3947, 134.8256 から約2.2km
  "maruyamagawa-river": { latitude: 35.3781, longitude: 134.8126, basis: "養父市場と大塚の間の円山川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/35.3781/134.8126/&base=std&ls=std&disp=1" },
  // 益田市飯浦漁港: 34.647, 131.781 から約7.9km
  "masuda-iinoura-port": { latitude: 34.6738, longitude: 131.701, basis: "飯浦漁港（錨記号）の西側の岸壁、飯浦町の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.6692/131.7219/&base=std&ls=std&disp=1" },
  // 益田・高津川河口: 34.91, 131.832 から約23.8km
  "masuda-takatsugawa-kakou-w7": { latitude: 34.6966, longitude: 131.8206, basis: "地理院の地名検索「高津川」（河口側の点）。高津七丁目から0.7km", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=高津川" },
  // 益田市戸田漁港: 34.888, 131.782 から約24.3km
  "masuda-toda-port": { latitude: 34.675, longitude: 131.7238, basis: "小浜町（西小浜）の港の岸壁、戸田小浜駅の西", sourceUrl: "https://maps.gsi.go.jp/#14/34.6692/131.7219/&base=std&ls=std&disp=1" },
  // 豊後高田・真玉海岸: 33.594824, 131.423117 から約5.5km
  "matama-kaigan-w6": { latitude: 33.6209, longitude: 131.4736, basis: "臼野と真玉の間の干潟の海岸、国道の下の岸", sourceUrl: "https://maps.gsi.go.jp/#14/33.6263/131.4928/&base=std&ls=std&disp=1" },
  // 馬渡島漁港: 33.575, 129.827 から約6.0km
  "matarajima-port": { latitude: 33.5666, longitude: 129.7632, basis: "馬渡島の宮の本の集落の前、灯台のある防波堤の内側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/33.5728/129.7570/&base=std&ls=std&disp=1" },
  // 松原湖: 36.059, 138.485 から約2.6km
  "matsubarako-nagano": { latitude: 36.0539, longitude: 138.4568, basis: "松原湖の北の岸寄りの水面", sourceUrl: "https://maps.gsi.go.jp/#14/36.0838/138.4295/&base=std&ls=std&disp=1" },
  // 松川湖（奥野ダム）: 34.94, 139.031 から約3.3km
  "matsukawako-okuno-dam": { latitude: 34.9365, longitude: 139.067, basis: "地理院の地名検索『松川湖』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=松川湖" },
  // 松島海岸桂島: 38.334, 141.106 から約1.4km
  "matsushima-katsurashima": { latitude: 38.3361, longitude: 141.0899, basis: "桂島漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/38.3353/141.1268/&base=std&ls=std&disp=1" },
  // 松浦・御厨港: 33.349, 129.733 から約6.3km
  "matsuura-mikuriya-kou-s8": { latitude: 33.3653, longitude: 129.6685, basis: "御厨町里免の海岸の港の岸壁（御厨駅の東）", sourceUrl: "https://maps.gsi.go.jp/#14/33.3658/129.6625/&base=std&ls=std&disp=1" },
  // 松山市・興居島泊港: 33.865, 132.678 から約1.9km
  "matsuyama-gogoshima-tomari-kou": { latitude: 33.8823, longitude: 132.6806, basis: "泊の集落の前の、航路の線が着く岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.8858/132.6731/&base=std&ls=std&disp=1" },
  // 間瀬港: 37.708, 138.812 から約4.0km
  "maze-kou-niigata": { latitude: 37.7417, longitude: 138.7963, basis: "間瀬漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/37.7282/138.8050/&base=std&ls=std&disp=1" },
  // 馬瀬川・下呂市: 35.864, 137.156 から約2.4km
  "mazegawa-gero-a9": { latitude: 35.8787, longitude: 137.1754, basis: "馬瀬名丸の馬瀬川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/35.8789/137.1746/&base=std&ls=std&disp=1" },
  // 馬瀬川: 35.88, 137.115 から約5.4km
  "mazegawa-gifu": { latitude: 35.8787, longitude: 137.1754, basis: "馬瀬名丸の馬瀬川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/35.8789/137.1746/&base=std&ls=std&disp=1" },
  // 見高磯: 34.795, 139.042 から約4.6km
  "midaka-iso": { latitude: 34.7567, longitude: 139.0227, basis: "見高の長野の東側の磯（見高の海岸の東寄り）", sourceUrl: "https://maps.gsi.go.jp/#14/34.7772/139.0044/&base=std&ls=std&disp=1" },
  // みどり・草木ダム下流（渡良瀬川）: 36.618, 139.372 から約10.7km
  "midori-kusaki-dam-shimoryuu-a13": { latitude: 36.5293, longitude: 139.3254, basis: "花輪の三ヶ郷の前を流れる渡良瀬川", sourceUrl: "https://maps.gsi.go.jp/#14/36.5541/139.3240/&base=std&ls=std&disp=1" },
  // 緑川: 32.7278, 130.8833 から約10.9km
  "midorikawa-river": { latitude: 32.6414, longitude: 130.8273, basis: "甲佐町上揚と東寒野の間の緑川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/32.6414/130.8273/&base=std&ls=std&disp=1" },
  // 三重漁港: 32.758, 129.786 から約8.0km
  "mie-gyokou-nagasaki": { latitude: 32.8222, longitude: 129.7474, basis: "三重浦の港の岸壁、三重の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/32.8311/129.7442/&base=std&ls=std&disp=1" },
  // 釣り堀 正徳丸: 34.197659, 136.361343 から約0.3km
  "mie-kihoku-higashinagashima-syoutokumaru": { latitude: 34.1988, longitude: 136.3587, basis: "城ノ浜の砂浜から海に出る突堤（桟橋の形）の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.1996/136.3426/&base=std&ls=std&disp=1" },
  // 美浜漁港: 35.582, 135.915 から約3.8km
  "mihama-gyoko-fukui": { latitude: 35.6121, longitude: 135.8942, basis: "日向漁港（錨記号）の奥の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.5927/135.9122/&base=std&ls=std&disp=1" },
  // 美浜・久々子湖: 35.578, 135.898 から約3.0km
  "mihama-kugushi-ko-a13": { latitude: 35.6026, longitude: 135.9111, basis: "久々子湖の東岸、久々子の集落の西", sourceUrl: "https://maps.gsi.go.jp/#14/35.5927/135.9122/&base=std&ls=std&disp=1" },
  // 三保灯台下護岸: 35.0005, 138.548 から約1.8km
  "miho-todai-shita": { latitude: 35.0098, longitude: 138.5314, basis: "三保松原の北、吹合ノ岬の南の灯台記号の海側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.0292/138.5207/&base=std&ls=std&disp=1" },
  // 都城・御池: 31.88, 130.92 から約4.8km
  "miike-miyakonojo-w6": { latitude: 31.8837, longitude: 130.9705, basis: "地理院の地名検索「御池」。国土交通省の観光多言語データベースで所在地は都城市夏尾町", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=御池" },
  // 三方・水月湖: 35.568, 135.868 から約3.0km
  "mikata-suigetsuko-a13": { latitude: 35.586, longitude: 135.8922, basis: "水月湖の東岸、切追の西の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.5927/135.9122/&base=std&ls=std&disp=1" },
  // 三木里海岸: 33.99, 136.242 から約3.0km
  "mikisato-kaigan": { latitude: 34.0007, longitude: 136.2122, basis: "三木里町の前、三木里港の北西の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/33.9944/136.1789/&base=std&ls=std&disp=1" },
  // みなかみ・赤谷川: 36.785, 138.952 から約7.8km
  "minakami-akayagawa-a13": { latitude: 36.7312, longitude: 138.895, basis: "猿ヶ京温泉・宮野の東を流れる赤谷川（赤谷湖の上流）", sourceUrl: "https://maps.gsi.go.jp/#14/36.7287/138.8831/&base=std&ls=std&disp=1" },
  // みなかみ・藤原湖: 36.852, 139.108 から約6.6km
  "minakami-fujiwarako-a13": { latitude: 36.8151, longitude: 139.0503, basis: "地理院の地名検索『藤原湖』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=藤原湖" },
  // 南三陸町寄木漁港: 38.658, 141.488 から約6.2km
  "minamisanriku-yoriki-port-a12": { latitude: 38.7077, longitude: 141.5203, basis: "寄木の集落の前の入り江の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/38.7051/141.5376/&base=std&ls=std&disp=1" },
  // 南相馬市鹿島港堤防: 37.658, 141.018 から約3.1km
  "minamisoma-kashima-breakwater-a12": { latitude: 37.6857, longitude: 141.0136, basis: "真野川漁港（錨記号）の、河口南側の堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/37.6835/141.0108/&base=std&ls=std&disp=1" },
  // 南相馬鹿島漁港: 37.636, 141.005 から約5.2km
  "minamisoma-kashima-e8": { latitude: 37.6824, longitude: 141.0093, basis: "真野川漁港（錨記号）の、烏崎の船だまりの岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/37.6835/141.0108/&base=std&ls=std&disp=1" },
  // 唐津・湊漁港: 33.46, 130.02 から約9.3km
  "minato-gyokou-karatsu-w6": { latitude: 33.5243, longitude: 129.9559, basis: "湊浜漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.5149/129.9511/&base=std&ls=std&disp=1" },
  // 三尾漁港: 35.657, 134.578 から約6.8km
  "mio-gyokou-k8": { latitude: 35.6562, longitude: 134.5029, basis: "三尾の集落の西側、灯台のある小さい港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.6538/134.5491/&base=std&ls=std&disp=1" },
  // 佐田岬半島 三崎漁港: 33.368, 132.09 から約3.7km
  "misaki-gyokou-sadamisaki": { latitude: 33.3899, longitude: 132.1197, basis: "三崎の集落の前の岸壁（三崎港）", sourceUrl: "https://maps.gsi.go.jp/#14/33.3818/132.1080/&base=std&ls=std&disp=1" },
  // 見島: 34.76, 131.13 から約0.6km
  "mishima-yamaguchi-w6": { latitude: 34.7586, longitude: 131.1368, basis: "見島の南西の端、鯨浦の海岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.7692/131.1469/&base=std&ls=std&disp=1" },
  // 三島湖: 35.2133, 139.975 から約5.2km
  "mishimako-herabuna": { latitude: 35.2172, longitude: 140.0319, basis: "地理院の地名検索『三島湖』。君津市正木の大字の点(35.2161,140.0339)の隣で住所と合う", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=三島湖" },
  // 美鈴湖: 36.24, 138.049 から約3.9km
  "misuzuko-nagano": { latitude: 36.2624, longitude: 138.0152, basis: "地理院の地名検索『美鈴湖』、松本市公式観光サイト", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=美鈴湖" },
  // 三種町釜谷浜海岸: 40.028, 139.958 から約8.0km
  "mitane-kamayahama-beach-a11": { latitude: 40.1003, longitude: 139.9609, basis: "釜谷の集落の海側の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/40.1026/139.9665/&base=std&ls=std&disp=1" },
  // 三豊市荘内半島漁港: 34.182, 133.592 から約7.8km
  "mitoyo-shonai-hanto-port": { latitude: 34.2498, longitude: 133.6126, basis: "詫間町積の海沿い、南柳の北の小さな防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.2507/133.5971/&base=std&ls=std&disp=1" },
  // 三津漁港: 33.365, 134.165 から約8.2km
  "mitsu-gyokou-muroto-a13": { latitude: 33.2932, longitude: 134.1864, basis: "三津漁港（錨記号）の掘り込みの西側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/33.3173/134.1814/&base=std&ls=std&disp=1" },
  // 宮川上流（大台町）: 34.3778, 136.3833 から約12.4km
  "miyagawa-upper-odai": { latitude: 34.3299, longitude: 136.2618, basis: "滝谷の里中の前を流れる宮川の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.3372/136.2261/&base=std&ls=std&disp=1" },
  // 釜房ダム（釜房湖）: 38.2233, 140.5847 から約9.7km
  "miyagi-kamafusa-dam-lake": { latitude: 38.1976, longitude: 140.6912, basis: "釜房湖の岸、釜房大橋の西のたもと", sourceUrl: "https://maps.gsi.go.jp/#14/38.1994/140.6892/&base=std&ls=std&disp=1" },
  // 鳴瀬川上流（加美町）: 38.5872, 140.6089 から約3.8km
  "miyagi-narusegawa-kami-stream": { latitude: 38.5813, longitude: 140.6517, basis: "地理院の地名検索『鳴瀬川』の川の上の点。最寄りの大字は加美町字漆沢(0.1km)", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=鳴瀬川" },
  // 宮古島来間大橋下: 24.728, 125.251 から約2.0km
  "miyako-kurima-bridge": { latitude: 24.7301, longitude: 125.271, basis: "来間大橋の宮古島側（北東）の橋詰の岸", sourceUrl: "https://maps.gsi.go.jp/#14/24.7254/125.2628/&base=std&ls=std&disp=1" },
  // 串間市・志布志湾（高松）: 31.543, 131.128 から約10.9km
  "miyakonojo-shibushi-bay": { latitude: 31.4562, longitude: 131.1806, basis: "高松の集落の東、長浜の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/31.4624/131.1737/&base=std&ls=std&disp=1" },
  // 串間・都井漁港: 31.4061, 131.3021 から約1.9km
  "miyazaki-kushima-toi-port-bulk": { latitude: 31.389, longitude: 131.3056, basis: "都井漁港（錨記号）の西側の港の岸壁（立宇津の前）", sourceUrl: "https://maps.gsi.go.jp/#14/31.4061/131.3021/&base=std&ls=std&disp=1" },
  // 耳川上流（椎葉村）: 32.4567, 131.1128 から約7.3km
  "miyazaki-mimikawa-shiiba-stream": { latitude: 32.4699, longitude: 131.1887, basis: "地理院の地名検索「耳川」の川の点。大字の代表点（位置参照情報）では下福良が最寄り", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=耳川" },
  // 宮崎・サンマリンスタジアム前海岸: 31.871, 131.457 から約4.6km
  "miyazaki-sunmarine-kaigan-s8": { latitude: 31.8302, longitude: 131.453, basis: "サンマリンスタジアムの東の砂浜の波打ち際（県総合運動公園の前）", sourceUrl: "https://maps.gsi.go.jp/#14/31.8330/131.4419/&base=std&ls=std&disp=1" },
  // 宮崎・内海漁港: 31.7423, 131.4718 から約1.8km
  "miyazaki-uchiumi-port-bulk": { latitude: 31.7586, longitude: 131.4748, basis: "内海港（錨記号）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/31.7496/131.4725/&base=std&ls=std&disp=1" },
  // 水橋漁港: 36.783, 137.307 から約2.9km
  "mizuhashi-gyokou-toyama": { latitude: 36.7575, longitude: 137.2994, basis: "水橋漁港（錨記号）、水橋辻ヶ堂の北の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/36.7488/137.2961/&base=std&ls=std&disp=1" },
  // 水島港: 34.473, 133.726 から約2.9km
  "mizushima-kou-c8": { latitude: 34.4986, longitude: 133.7335, basis: "水島港（錨記号）の北、水島海岸通（五）の南の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.4945/133.7369/&base=std&ls=std&disp=1" },
  // 用宗港堤防: 34.942, 138.415 から約4.8km
  "mochimune-ko-teibo": { latitude: 34.9212, longitude: 138.3691, basis: "用宗漁港（錨記号）の港口の西側、堤防の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.9258/138.3656/&base=std&ls=std&disp=1" },
  // 門司港大里護岸: 33.945, 130.955 から約4.6km
  "moji-dairi-gogan-a13": { latitude: 33.9081, longitude: 130.9315, basis: "大里本町の海岸の護岸（門司駅の北西、灯台のそば）", sourceUrl: "https://maps.gsi.go.jp/#14/33.9090/130.9026/&base=std&ls=std&disp=1" },
  // 森吉山麓阿仁川: 39.883, 140.383 から約13.0km
  "moriyoshi-anigawa6": { latitude: 39.9991, longitude: 140.3997, basis: "阿仁合駅の西の阿仁川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/40.0000/140.4014/&base=std&ls=std&disp=1" },
  // 諸寄漁港: 35.629898, 134.430625 から約1.1km
  "moroyose-gyoko": { latitude: 35.6203, longitude: 134.4303, basis: "諸寄漁港（錨記号）の岸壁、諸寄の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/35.5993/134.4035/&base=std&ls=std&disp=1" },
  // 師崎港・外側堤防: 34.681, 136.917 から約5.5km
  "morozaki-soto-teihou-a9": { latitude: 34.6965, longitude: 136.9736, basis: "師崎の南の港（羽豆岬の北）の外側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.6991/136.9737/&base=std&ls=std&disp=1" },
  // 茂師漁港: 39.958, 141.918 から約15.1km
  "moshi-port-a11": { latitude: 39.8303, longitude: 141.9786, basis: "茂師の集落の南の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/39.8341/141.9780/&base=std&ls=std&disp=1" },
  // 本栖湖: 35.4518, 138.5878 から約1.6km
  "motosuko6": { latitude: 35.4612, longitude: 138.6011, basis: "本栖湖の東岸、本栖の集落の側", sourceUrl: "https://maps.gsi.go.jp/#14/35.4504/138.6171/&base=std&ls=std&disp=1" },
  // 六口島: 34.41, 133.79 から約3.0km
  "muguchijima-okayama-w6": { latitude: 34.4248, longitude: 133.7623, basis: "六口島の西岸、象岩の記号の前の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.4291/133.7925/&base=std&ls=std&disp=1" },
  // 武庫川尻一文字: 34.689, 135.362 から約1.5km
  "mukogawajiri-ichimonji-osaka": { latitude: 34.6764, longitude: 135.3548, basis: "武庫川河口の沖の一文字の防波堤、東寄りの曲がり角", sourceUrl: "https://maps.gsi.go.jp/#14/34.6890/135.3620/&base=std&ls=std&disp=1" },
  // 宗像大島: 33.88, 130.43 から約0.8km
  "munakata-oshima-w6": { latitude: 33.887, longitude: 130.4286, basis: "大島の南の岬、曽根鼻の磯", sourceUrl: "https://maps.gsi.go.jp/#14/33.9012/130.4226/&base=std&ls=std&disp=1" },
  // 室蘭崎守ふ頭: 42.343, 141.005 から約7.6km
  "muroran-sakimori-futo": { latitude: 42.3696, longitude: 140.9194, basis: "崎守町の海側、崎守駅の南西にあるふ頭の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/42.3774/140.9228/&base=std&ls=std&disp=1" },
  // 室戸岬港: 33.249, 134.176 から約2.3km
  "muroto-misaki-port": { latitude: 33.2663, longitude: 134.1634, basis: "室戸岬漁港（錨記号）の北側の岸壁、津呂の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/33.2639/134.1667/&base=std&ls=std&disp=1" },
  // 室津港: 34.298, 130.884 から約18.0km
  "murotsu-kou-yamaguchi-c8": { latitude: 34.1358, longitude: 130.8864, basis: "室津下の集落の前の港の岸壁、甲山の南東", sourceUrl: "https://maps.gsi.go.jp/#14/34.1354/130.8853/&base=std&ls=std&disp=1" },
  // むつ市川内港: 41.165, 140.855 から約11.6km
  "mutsu-kawauchi-port-a13": { latitude: 41.1983, longitude: 140.9859, basis: "川内港（錨記号の港名、川内の市街の前）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/41.1883/140.9907/&base=std&ls=std&disp=1" },
  // 名張川・月ヶ瀬梅渓付近: 34.747, 136.066 から約5.2km
  "nabarigawa-tsukigase-baikei-a9": { latitude: 34.7067, longitude: 136.037, basis: "月ヶ瀬尾山の梅林の南、月ヶ瀬橋の東の名張川の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.7113/136.0478/&base=std&ls=std&disp=1" },
  // 名田漁港: 33.855, 135.135 から約5.4km
  "nada-gyokou-gobo-a13": { latitude: 33.8274, longitude: 135.1835, basis: "名田町上野の港、上野川河口の西側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.8405/135.1898/&base=std&ls=std&disp=1" },
  // 名立漁港: 37.157, 138.136 から約4.4km
  "nadachi-gyokou": { latitude: 37.1655, longitude: 138.0873, basis: "名立漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/37.1643/138.1331/&base=std&ls=std&disp=1" },
  // 名立港: 37.145, 138.148 から約5.8km
  "nadachi-kou-niigata": { latitude: 37.1655, longitude: 138.0873, basis: "名立漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/37.1643/138.1331/&base=std&ls=std&disp=1" },
  // 長浜海岸: 35.083, 139.089 から約3.5km
  "nagahama-beach-atami": { latitude: 35.0562, longitude: 139.0693, basis: "伊豆多賀駅の南の砂浜（上多賀と下多賀の間）", sourceUrl: "https://maps.gsi.go.jp/#14/35.0413/139.0792/&base=std&ls=std&disp=1" },
  // 長井漁港: 33.712, 131.056 から約3.1km
  "nagai-gyokou-yukuhashi-a12": { latitude: 33.7205, longitude: 131.0245, basis: "長井の集落の前、二区の突堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/33.7162/131.0197/&base=std&ls=std&disp=1" },
  // 平谷湖フィッシングスポット: 35.2247, 137.5953 から約13.0km
  "nagano-hirayako-fishing-spot": { latitude: 35.3337, longitude: 137.6461, basis: "平谷村靭（うつぼ）の国道153号の脇、柳川沿いの小さな水面", sourceUrl: "https://maps.gsi.go.jp/#14/35.3375/137.6527/&base=std&ls=std&disp=1" },
  // 八千穂レイク管理釣り場: 36.1146, 138.4158 から約4.6km
  "nagano-sakuho-yachiho-lake-fishing": { latitude: 36.0775, longitude: 138.3927, basis: "八千穂レイクの東の岸", sourceUrl: "https://maps.gsi.go.jp/#14/36.0838/138.4295/&base=std&ls=std&disp=1" },
  // 北志賀フィッシングパーク 清流の里: 36.7827, 138.4411 から約0.4km
  "nagano-yamanouchi-kitashiga-seiryu-no-sato": { latitude: 36.7864, longitude: 138.441, basis: "夜間瀬の乗廻、倉下川の岸に並ぶ四角い池（釣り堀の形）", sourceUrl: "https://maps.gsi.go.jp/#14/36.7848/138.4664/&base=std&ls=std&disp=1" },
  // 長良川（関・美濃地区）: 35.51, 136.92 から約4.4km
  "nagarakawa-seki-mino-a10": { latitude: 35.5474, longitude: 136.9032, basis: "地理院の地名検索『長良川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=長良川" },
  // 長崎鼻海岸: 33.625, 131.585 から約8.7km
  "nagasakibana-kaigan-a13": { latitude: 33.6839, longitude: 131.5225, basis: "長崎鼻の先端", sourceUrl: "https://maps.gsi.go.jp/#14/33.6839/131.5224/&base=std&ls=std&disp=1" },
  // 長沢海岸: 35.204, 139.697 から約1.4km
  "nagasawa-kaigan": { latitude: 35.2045, longitude: 139.6813, basis: "京急長沢駅の東、長沢の前の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/35.2216/139.6408/&base=std&ls=std&disp=1" },
  // 長島港: 34.195, 136.351 から約1.3km
  "nagashima-kou-a10": { latitude: 34.2008, longitude: 136.3382, basis: "長島港（錨記号）の西側の岸壁、長島の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.1996/136.3426/&base=std&ls=std&disp=1" },
  // 長島蔵之元港: 32.205, 130.167 から約6.3km
  "nagashima-kuranomoto-port": { latitude: 32.188, longitude: 130.1029, basis: "蔵之元のフェリー乗り場の岸（福泊、航路の点線の着く所）", sourceUrl: "https://maps.gsi.go.jp/#14/32.1801/130.1170/&base=std&ls=std&disp=1" },
  // 長門市青海島通漁港: 34.412, 131.212 から約4.1km
  "nagato-omijima-kayoi-port": { latitude: 34.4233, longitude: 131.2542, basis: "通漁港（錨記号）の東の港、通の集落の西側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.4245/131.2553/&base=std&ls=std&disp=1" },
  // 名栗湖: 35.869, 139.176 から約0.3km
  "naguri-ko": { latitude: 35.8715, longitude: 139.174, basis: "名栗湖（有間ダムのすぐ上の湖面）", sourceUrl: "https://maps.gsi.go.jp/#14/35.8686/139.1629/&base=std&ls=std&disp=1" },
  // 名栗川（入間川上流）: 35.8667, 139.1833 から約0.3km
  "nagurigawa-keiryu": { latitude: 35.8684, longitude: 139.1853, basis: "下名栗・新シの下を流れる入間川", sourceUrl: "https://maps.gsi.go.jp/#14/35.8686/139.1629/&base=std&ls=std&disp=1" },
  // 阿南市中林漁港: 33.895, 134.668 から約2.4km
  "nakabayashi-gyokou-anan": { latitude: 33.903, longitude: 134.6919, basis: "中林漁港（錨記号）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.9075/134.6899/&base=std&ls=std&disp=1" },
  // 中林漁港: 33.85, 134.69 から約5.9km
  "nakabayashi-gyokou-w6": { latitude: 33.903, longitude: 134.6919, basis: "中林漁港（錨記号）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.9075/134.6899/&base=std&ls=std&disp=1" },
  // 中城湾: 26.241, 127.812 から約2.3km
  "nakagusuku-bay": { latitude: 26.2519, longitude: 127.792, basis: "中城村奥間の前の海岸（浜の集落の南の水際）", sourceUrl: "https://maps.gsi.go.jp/#14/26.2562/127.7844/&base=std&ls=std&disp=1" },
  // 中島・大浦港: 33.96, 132.58 から約4.9km
  "nakajima-ooura-ehime-w6": { latitude: 33.9728, longitude: 132.6304, basis: "中島大浦の集落の前、航路の線が着く岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.9782/132.6239/&base=std&ls=std&disp=1" },
  // 中之作港: 36.918, 140.934 から約4.7km
  "nakanosaku-kou": { latitude: 36.9582, longitude: 140.9502, basis: "中之作港（錨記号）の西側の岸壁、須賀の前", sourceUrl: "https://maps.gsi.go.jp/#14/36.9633/140.9555/&base=std&ls=std&disp=1" },
  // 中土佐町久礼漁港: 33.326354, 133.238945 から約0.5km
  "nakatosa-kure-port": { latitude: 33.3226, longitude: 133.2353, basis: "久礼湾の南の港の岸壁、道の駅のすぐ北", sourceUrl: "https://maps.gsi.go.jp/#14/33.3372/133.2115/&base=std&ls=std&disp=1" },
  // 中津川（秩父）: 35.975, 138.91 から約9.6km
  "nakatsugawa-chichibu-e8": { latitude: 35.9997, longitude: 138.8072, basis: "中津川の集落の前を流れる中津川", sourceUrl: "https://maps.gsi.go.jp/#14/35.9903/138.7847/&base=std&ls=std&disp=1" },
  // 中津川: 35.5081, 139.2758 から約2.5km
  "nakatsugawa-river-kanagawa": { latitude: 35.525, longitude: 139.2948, basis: "田代の下河内の前、平山大橋の下流の中津川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/35.5266/139.3082/&base=std&ls=std&disp=1" },
  // 中海・大根島周辺: 35.467, 133.185 から約2.3km
  "nakaumi-daikonshima-w7": { latitude: 35.487, longitude: 133.1774, basis: "大根島の南岸、波入港（錨記号）の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.5039/133.2128/&base=std&ls=std&disp=1" },
  // 勿来漁港・南側: 36.872, 140.823 から約3.2km
  "nakoso-gyokou-minami-a9": { latitude: 36.8594, longitude: 140.7908, basis: "勿来漁港（錨記号）の南側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/36.8722/140.7880/&base=std&ls=std&disp=1" },
  // 勿来漁港: 36.838, 140.818 から約3.4km
  "nakoso-port-a11": { latitude: 36.8594, longitude: 140.7908, basis: "勿来漁港（錨記号）の南側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/36.8722/140.7880/&base=std&ls=std&disp=1" },
  // 七色ダム: 34.128, 135.862 から約18.2km
  "nanairo-dam": { latitude: 34.0108, longitude: 136.0001, basis: "七色貯水池の上流側、小口橋の東の北岸（奈良県下北山村の側）", sourceUrl: "https://maps.gsi.go.jp/#14/33.9913/136.0048/&base=std&ls=std&disp=1" },
  // 七色ダム（詳細）: 34.1189, 135.9278 から約13.7km
  "nanairo-dam-detail": { latitude: 34.0108, longitude: 136.0001, basis: "七色貯水池の上流側、小口橋の東の北岸（奈良県下北山村の側）", sourceUrl: "https://maps.gsi.go.jp/#14/33.9913/136.0048/&base=std&ls=std&disp=1" },
  // 日南・南郷港: 31.52, 131.39 から約2.4km
  "nango-kou-nichinan-w6": { latitude: 31.5411, longitude: 131.3853, basis: "目井津漁港（錨記号）、港の駅の前の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/31.5425/131.3756/&base=std&ls=std&disp=1" },
  // 南湖ボートエリア: 35.05, 135.93 から約4.7km
  "nanko-boat-area-k8": { latitude: 35.0628, longitude: 135.881, basis: "下阪本4丁目の湖岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.0637/135.8773/&base=std&ls=std&disp=1" },
  // 奈良田湖（早川町）: 35.455, 138.325 から約13.3km
  "narada-lake-hayakawa-a11": { latitude: 35.5732, longitude: 138.3005, basis: "奈良田湖の北の端の水面", sourceUrl: "https://maps.gsi.go.jp/#14/35.6032/138.2766/&base=std&ls=std&disp=1" },
  // 奈良井川: 36.143, 137.885 から約8.7km
  "naraigawa-nagano": { latitude: 36.0658, longitude: 137.8976, basis: "宗賀の本山の西を流れる奈良井川", sourceUrl: "https://maps.gsi.go.jp/#14/36.0722/137.9215/&base=std&ls=std&disp=1" },
  // 奈良尾港: 32.895, 129.06 から約5.7km
  "narao-kou": { latitude: 32.8436, longitude: 129.0629, basis: "奈良尾漁港（錨記号）の北側、フェリー発着所の前の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/32.8478/129.0748/&base=std&ls=std&disp=1" },
  // 鳴瀬川: 38.5456, 141.0367 から約2.9km
  "narusegawa-ayu": { latitude: 38.528, longitude: 141.0615, basis: "松山千石の北、野田橋の下流の鳴瀬川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/38.5281/141.0625/&base=std&ls=std&disp=1" },
  // 鳴瀬川河口: 38.358, 141.153 から約2.6km
  "narusegawa-kakou6": { latitude: 38.3757, longitude: 141.1727, basis: "鳴瀬川の河口の西岸、野蒜の新町の南", sourceUrl: "https://maps.gsi.go.jp/#14/38.3743/141.1732/&base=std&ls=std&disp=1" },
  // 奈留島・奈留港: 32.862, 128.926 から約4.6km
  "narushima-naru-kou-a11": { latitude: 32.8222, longitude: 128.9386, basis: "奈留島のフェリー発着所の岸壁（泊の集落の前）", sourceUrl: "https://maps.gsi.go.jp/#14/32.8369/128.9373/&base=std&ls=std&disp=1" },
  // 鳴門・北泊港: 34.232575, 134.641471 から約4.8km
  "naruto-kitatomari-c8": { latitude: 34.2387, longitude: 134.5894, basis: "瀬戸漁港（北泊）（錨記号）の岸壁、北泊の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.2318/134.5767/&base=std&ls=std&disp=1" },
  // 那須・余笹川上流: 36.985, 140.045 から約15.6km
  "nasu-yozasagawa-jouryu-a13": { latitude: 37.1215, longitude: 140.0031, basis: "北温泉の下流の余笹川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/37.1195/140.0215/&base=std&ls=std&disp=1" },
  // 奈多漁港: 33.675, 130.377 から約3.5km
  "nata-port-fukuoka": { latitude: 33.6942, longitude: 130.4068, basis: "奈多の集落の北西、玄界灘側の港の岸（灯台と防波堤のある港）", sourceUrl: "https://maps.gsi.go.jp/#15/33.6942/130.4068/&base=std&ls=std&disp=1" },
  // 名取川上流: 38.2, 140.65 から約7.6km
  "natorigawa-keiryu": { latitude: 38.2683, longitude: 140.6412, basis: "地理院の地名検索『名取川』の川の上の点。最寄りの大字は仙台市太白区秋保町長袋(1.2km)", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=名取川" },
  // 夏泊半島椿山海岸: 40.978, 140.974 から約6.3km
  "natsudomari-tsubakiyama": { latitude: 41.0049, longitude: 140.9073, basis: "椿神社の前の海岸（ツバキ自生北限地帯の海側）", sourceUrl: "https://maps.gsi.go.jp/#14/41.0039/140.9060/&base=std&ls=std&disp=1" },
  // 夏井川渓谷: 37.088, 140.753 から約12.4km
  "natsuigawa-keikoku6": { latitude: 37.1917, longitude: 140.8051, basis: "地理院の地名検索『夏井川渓谷』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=夏井川渓谷" },
  // 根室市歯舞漁港: 43.262, 145.683 から約10.5km
  "nemuro-habomai-port-a12": { latitude: 43.34, longitude: 145.7563, basis: "歯舞漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/43.3407/145.7544/&base=std&ls=std&disp=1" },
  // 根室市落石岬: 43.153, 145.518 から約1.9km
  "nemuro-ochiishi-misaki-rocky-a12": { latitude: 43.1596, longitude: 145.4959, basis: "落石岬の先の陸側", sourceUrl: "https://maps.gsi.go.jp/#14/43.1744/145.5111/&base=std&ls=std&disp=1" },
  // 根尾川（本巣）: 35.5833, 136.6833 から約5.5km
  "neogawa-motosu": { latitude: 35.6034, longitude: 136.6279, basis: "根尾高尾、高尾駅のそばの根尾川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/35.6039/136.6266/&base=std&ls=std&disp=1" },
  // 鼠ヶ関港: 38.558, 139.528 から約1.7km
  "nezugaseki-kou-murakami-a12": { latitude: 38.5592, longitude: 139.5478, basis: "鼠ヶ関港（錨記号）の南東の岸", sourceUrl: "https://maps.gsi.go.jp/#14/38.5570/139.5465/&base=std&ls=std&disp=1" },
  // 日南海岸・鵜戸神宮下: 31.59, 131.415 から約8.3km
  "nichinan-udo-jingu-shita-s8": { latitude: 31.6505, longitude: 131.4669, basis: "鵜戸神宮の海側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/31.6505/131.4668/&base=std&ls=std&disp=1" },
  // 新潟東港: 37.963, 139.107 から約10.6km
  "niigata-higashi-kou": { latitude: 37.9819, longitude: 139.2251, basis: "新潟東港の航路の西側、太郎代の東の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/37.9952/139.2316/&base=std&ls=std&disp=1" },
  // 新潟東港第2東防波堤: 37.965, 139.135 から約10.4km
  "niigata-higashiko-dai2-bohatei": { latitude: 38.0069, longitude: 139.2413, basis: "聖籠町東港（一）の北の角から沖へ出る長い防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/37.9952/139.2316/&base=std&ls=std&disp=1" },
  // 新潟東港第2防波堤: 37.975, 139.142 から約9.4km
  "niigata-higashikou-dai2-bouhatei": { latitude: 38.0069, longitude: 139.2413, basis: "聖籠町東港（一）の北の角から沖へ出る長い防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/37.9952/139.2316/&base=std&ls=std&disp=1" },
  // 新潟東港・第二東防波堤: 37.968, 139.135 から約10.3km
  "niigata-higashikou-daini-bohatei-a12": { latitude: 38.0069, longitude: 139.2413, basis: "聖籠町東港（一）の北の角から沖へ出る長い防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/37.9952/139.2316/&base=std&ls=std&disp=1" },
  // 新潟西港: 37.9346, 139.0197 から約4.8km
  "niigata-nishi-port": { latitude: 37.9482, longitude: 139.0721, basis: "信濃川の河口の東側、臨港町のふ頭の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/37.9474/139.0744/&base=std&ls=std&disp=1" },
  // 奥只見湖（銀山湖）: 37.1153, 139.2581 から約2.8km
  "niigata-okutadami-lake": { latitude: 37.1307, longitude: 139.2333, basis: "地理院の地名検索『奥只見湖』。魚沼市観光協会のページの住所(魚沼市湯之谷芋川字大鳥)は今の住所と同じ", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=奥只見湖" },
  // 新島・前浜海岸: 34.366, 139.29 から約3.6km
  "niijima-maehama-a9": { latitude: 34.3781, longitude: 139.2533, basis: "本村の西の前浜の海岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.3781/139.2533/&base=std&ls=std&disp=1" },
  // 二丈岳海岸: 33.535, 130.082 から約5.1km
  "nijo-dake-kaigan-s8": { latitude: 33.5174, longitude: 130.1333, basis: "深江海岸（海岸名）の波打ち際、二丈深江の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/33.5067/130.1356/&base=std&ls=std&disp=1" },
  // 二丈漁港: 33.562, 130.138 から約4.6km
  "nijo-gyokou-a12": { latitude: 33.521, longitude: 130.1343, basis: "二丈深江の集落の北、川口の南岸の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.5067/130.1356/&base=std&ls=std&disp=1" },
  // にかほ市平沢漁港堤防: 39.238, 139.928 から約6.7km
  "nikaho-hirasawa-breakwater-a12": { latitude: 39.2929, longitude: 139.9613, basis: "平沢漁港（錨記号）の東側の防波堤の付け根の近くの岸", sourceUrl: "https://maps.gsi.go.jp/#14/39.2739/139.9308/&base=std&ls=std&disp=1" },
  // にかほ市金浦漁港外堤防: 39.198, 139.908 から約6.8km
  "nikaho-konoura-outer-a12": { latitude: 39.2588, longitude: 139.9102, basis: "金浦漁港（錨記号）の外側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/39.2739/139.9308/&base=std&ls=std&disp=1" },
  // にかほ市飛漁港: 39.205, 139.928 から約6.5km
  "nikaho-tobi-port-a13": { latitude: 39.2622, longitude: 139.9124, basis: "飛の集落の前の小さな港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/39.2739/139.9308/&base=std&ls=std&disp=1" },
  // 日原川（奥多摩・日原地区）: 35.838, 139.075 から約3.1km
  "nipparagawa-okutama-nippara-a12": { latitude: 35.8394, longitude: 139.0401, basis: "地理院の地名検索『日原川』の川の上の点。奥多摩町日原の下流側", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=日原川" },
  // 西浜海岸: 38.98, 139.85 から約9.6km
  "nishihama-kaigan-yamagata": { latitude: 39.0649, longitude: 139.8706, basis: "西浜の前、吹浦の港の南どなりの砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/39.0765/139.8727/&base=std&ls=std&disp=1" },
  // 西伊豆・土肥港: 34.908, 138.778 から約1.1km
  "nishiizu-toi-kou-a12": { latitude: 34.9123, longitude: 138.7892, basis: "土肥港の防波堤（灯台のある堤防）の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.9112/138.7876/&base=std&ls=std&disp=1" },
  // 西目漁港: 39.328, 139.963 から約2.9km
  "nishime-gyokou6": { latitude: 39.3383, longitude: 139.9942, basis: "西目町出戸の海岸の港の岸、出戸の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/39.3333/139.9993/&base=std&ls=std&disp=1" },
  // 仁科漁港: 34.801, 138.755 から約3.1km
  "nishina-gyokou": { latitude: 34.7757, longitude: 138.7685, basis: "仁科の沢田と浜の間の入り江の港、北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.7707/138.7754/&base=std&ls=std&disp=1" },
  // 西ノ島・浦郷港: 36.085, 133.013 から約1.6km
  "nishinoshima-urago-w7": { latitude: 36.091, longitude: 132.997, basis: "浦郷の集落（浦の谷）の前の岸壁、浦郷漁港の湾の奥", sourceUrl: "https://maps.gsi.go.jp/#14/36.0760/132.9739/&base=std&ls=std&disp=1" },
  // 西尾・寺部海岸: 34.778, 137.028 から約9.3km
  "nishio-terabe-kaigan-a13": { latitude: 34.7827, longitude: 137.1294, basis: "寺部町の南、小浜の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/34.7822/137.1054/&base=std&ls=std&disp=1" },
  // 西浦漁港堤防: 33.629, 130.242 から約4.0km
  "nishiura-gyoko-teibo-fukuoka": { latitude: 33.6497, longitude: 130.2071, basis: "西浦漁港（錨記号）の外側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/33.6589/130.2552/&base=std&ls=std&disp=1" },
  // 西崎漁港: 26.125, 127.655 から約0.9km
  "nishizaki-gyokou-a13": { latitude: 26.1329, longitude: 127.6539, basis: "糸満漁港（錨記号）の西崎町側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/26.1319/127.6527/&base=std&ls=std&disp=1" },
  // 土佐湾・仁淀川河口: 33.51, 133.42 から約7.8km
  "niyodogawa-kakou-w6": { latitude: 33.4588, longitude: 133.4781, basis: "仁淀川河口大橋の西詰の海側、西岸（土佐市新居の側）", sourceUrl: "https://maps.gsi.go.jp/#14/33.4587/133.4795/&base=std&ls=std&disp=1" },
  // 仁淀川: 33.5272, 133.1722 から約23.2km
  "niyodogawa-river": { latitude: 33.5447, longitude: 133.4217, basis: "地理院の地名検索「仁淀川」（いの町の市街の前の川の上）、位置参照情報の大字代表点「いの町波川」", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=仁淀川" },
  // 登別漁港: 42.425, 141.193 から約3.0km
  "noboribetsu-gyoko": { latitude: 42.4512, longitude: 141.1867, basis: "登別漁港（錨記号）の岸壁、登別港町一丁目の海側", sourceUrl: "https://maps.gsi.go.jp/#14/42.4563/141.2006/&base=std&ls=std&disp=1" },
  // 野田村玉川漁港: 40.105, 141.828 から約2.7km
  "noda-tamakawa-port-a12": { latitude: 40.0809, longitude: 141.831, basis: "野田玉川駅の南東、玉川の集落の前の港の岸", sourceUrl: "https://maps.gsi.go.jp/#14/40.0828/141.8292/&base=std&ls=std&disp=1" },
  // 野辺地町有戸海岸: 40.885, 141.088 から約9.2km
  "noheji-arito-beach-a13": { latitude: 40.9176, longitude: 141.189, basis: "有戸の集落の前の波打ち際、有戸駅の北西", sourceUrl: "https://maps.gsi.go.jp/#14/40.9214/141.1929/&base=std&ls=std&disp=1" },
  // 野島崎: 34.9014, 139.8862 から約0.2km
  "nojima-zaki6": { latitude: 34.9003, longitude: 139.8878, basis: "野島崎の灯台の南の磯", sourceUrl: "https://maps.gsi.go.jp/#14/34.9014/139.8862/&base=std&ls=std&disp=1" },
  // 野尻湖: 36.826, 138.214 から約0.5km
  "nojiriko-nagano": { latitude: 36.8258, longitude: 138.2089, basis: "野尻湖の西側、大崎の前の水面", sourceUrl: "https://maps.gsi.go.jp/#14/36.8378/138.1603/&base=std&ls=std&disp=1" },
  // 能古島漁港: 33.655, 130.325 から約5.1km
  "nokonoshima-gyokou-a13": { latitude: 33.6109, longitude: 130.309, basis: "能古の渡船場の港の西側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.6228/130.3059/&base=std&ls=std&disp=1" },
  // 能古島渡船場周辺: 33.637, 130.349 から約4.5km
  "nokonoshima-tosen-s8": { latitude: 33.6123, longitude: 130.3107, basis: "能古島の渡船場（航路の点線の着く桟橋の付け根）", sourceUrl: "https://maps.gsi.go.jp/#14/33.6228/130.3059/&base=std&ls=std&disp=1" },
  // 福岡・能古島: 33.64, 130.34 から約4.1km
  "nokoshima-fukuoka-w6": { latitude: 33.6123, longitude: 130.3107, basis: "能古島の渡船場の港の岸（江ノ口・浜崎の東）", sourceUrl: "https://maps.gsi.go.jp/#14/33.6228/130.3059/&base=std&ls=std&disp=1" },
  // 野見漁港: 33.384, 133.269 から約4.3km
  "nomi-gyokou-a10": { latitude: 33.3795, longitude: 133.3149, basis: "野見漁港（錨記号）、野見の集落の東の船だまりの岸", sourceUrl: "https://maps.gsi.go.jp/#14/33.3661/133.3137/&base=std&ls=std&disp=1" },
  // 金沢・犀川河口: 36.577, 136.612 から約3.4km
  "nonoichi-saigawa-kakou": { latitude: 36.6, longitude: 136.5877, basis: "犀川の河口、左岸の護岸（普正寺町の側）", sourceUrl: "https://maps.gsi.go.jp/#14/36.6018/136.5863/&base=std&ls=std&disp=1" },
  // 能代市落合海岸: 40.185, 140.012 から約5.2km
  "noshiro-ochiai-surf-a12": { latitude: 40.2312, longitude: 140.0066, basis: "落合の海側の砂浜の波打ち際（米代川の河口の北）", sourceUrl: "https://maps.gsi.go.jp/#14/40.2310/140.0122/&base=std&ls=std&disp=1" },
  // 能登・小木港: 37.278, 137.204 から約3.4km
  "noto-ogi-kou-ishikawa": { latitude: 37.2988, longitude: 137.232, basis: "小木港（錨記号）の内側、小木の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/37.3006/137.2233/&base=std&ls=std&disp=1" },
  // 能登島・長崎鼻: 37.128, 137.068 から約2.7km
  "notojima-nagasakibana-a12": { latitude: 37.1433, longitude: 137.0438, basis: "能登島長崎町の集落の前に突き出た岬の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/37.1424/137.0341/&base=std&ls=std&disp=1" },
  // 能登島: 37.075, 136.993 から約8.7km
  "notojima-tsuri": { latitude: 37.1379, longitude: 136.9352, basis: "能登島閨町の北の入江、小さな船だまりの岸", sourceUrl: "https://maps.gsi.go.jp/#14/37.1362/136.9362/&base=std&ls=std&disp=1" },
  // 沼島漁港: 34.182, 134.848 から約3.0km
  "nushima-gyoko": { latitude: 34.1689, longitude: 134.8199, basis: "沼島漁港（錨記号）の奥の岸壁、沼島の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.1680/134.8252/&base=std&ls=std&disp=1" },
  // 入善漁港: 36.914, 137.507 から約7.1km
  "nyuzen-gyokou-toyama": { latitude: 36.9253, longitude: 137.4286, basis: "芦崎の西、灯台のある港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/36.9242/137.4316/&base=std&ls=std&disp=1" },
  // 大芦川（鹿沼地区）: 36.645, 139.705 から約11.0km
  "oashigawa-kanuma-upper-a10": { latitude: 36.6412, longitude: 139.5816, basis: "地理院の地名検索『大芦川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=大芦川" },
  // 大芦川渓流: 36.623, 139.593 から約2.3km
  "oashigawa-keiryu6": { latitude: 36.6412, longitude: 139.5816, basis: "地理院の地名検索『大芦川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=大芦川" },
  // 小浜漁港（福島）: 36.881, 140.857 から約3.9km
  "obama-fukushima-port-a10": { latitude: 36.9114, longitude: 140.8358, basis: "小浜町（渚）の小さな港の西側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/36.9253/140.8810/&base=std&ls=std&disp=1" },
  // 大畠漁港: 34.434317, 133.816615 から約0.7km
  "obatake-gyokou-okayama-w6": { latitude: 34.4406, longitude: 133.8147, basis: "大畠漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.4291/133.7925/&base=std&ls=std&disp=1" },
  // 大血川渓流観光釣場: 35.9333, 138.95 から約2.0km
  "ochigawa-keiryuu-tsuriba": { latitude: 35.9223, longitude: 138.9682, basis: "大血川の集落の前を流れる大血川", sourceUrl: "https://maps.gsi.go.jp/#14/35.9406/138.9695/&base=std&ls=std&disp=1" },
  // 大田市仁摩漁港: 35.151, 132.306 から約8.6km
  "oda-nima-port": { latitude: 35.1565, longitude: 132.4006, basis: "仁万漁港（錨記号）の岸壁、仁摩町仁万の港の集落", sourceUrl: "https://maps.gsi.go.jp/#14/35.1522/132.4082/&base=std&ls=std&disp=1" },
  // 大台ヶ原・北山川: 34.2, 135.98 から約1.7km
  "odaigahara-kitayamagawa-k8": { latitude: 34.1927, longitude: 135.9963, basis: "地理院の地名検索『北山川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=北山川" },
  // 大台ヶ原・大杉谷渓谷: 34.1833, 136.1167 から約4.5km
  "odaigahara-osugi": { latitude: 34.2129, longitude: 136.1508, basis: "大杉谷、桃ノ木小屋のすぐ南の川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/34.2135/136.1496/&base=std&ls=std&disp=1" },
  // 小田原港（早川港）: 35.277747, 139.206528 から約6.9km
  "odawara-hayakawa-kou-e8": { latitude: 35.2399, longitude: 139.1465, basis: "小田原漁港（錨記号）の早川駅側、内側の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.2412/139.1484/&base=std&ls=std&disp=1" },
  // 男鹿半島西海岸帆掛島: 39.905, 139.685 から約8.2km
  "oga-hokakeijima-rocky-a13": { latitude: 39.8592, longitude: 139.7597, basis: "帆掛島の付け根の磯、潮瀬崎の東隣", sourceUrl: "https://maps.gsi.go.jp/#14/39.8576/139.7579/&base=std&ls=std&disp=1" },
  // 男鹿半島潮瀬崎: 39.835, 139.688 から約6.3km
  "oga-shiosezaki-rocky-a11": { latitude: 39.8581, longitude: 139.7558, basis: "潮瀬崎の灯台のそばの磯", sourceUrl: "https://maps.gsi.go.jp/#14/39.8576/139.7579/&base=std&ls=std&disp=1" },
  // 男鹿港椿漁港: 39.887, 139.743 から約4.1km
  "oga-tsubaki-gyoko": { latitude: 39.8629, longitude: 139.7796, basis: "椿漁港（船川港）（錨記号）の内側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/39.8750/139.8213/&base=std&ls=std&disp=1" },
  // 男鹿半島椿漁港: 39.904, 139.837 から約6.7km
  "oga-tsubaki-port-a10": { latitude: 39.8629, longitude: 139.7796, basis: "椿漁港（船川港）（錨記号）の内側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/39.8750/139.8213/&base=std&ls=std&disp=1" },
  // 大潟村西部承水路: 39.938, 139.948 から約5.5km
  "ogata-shosui-river-a11": { latitude: 39.9862, longitude: 139.932, basis: "地理院の地名検索『西部承水路』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=西部承水路" },
  // 小国川: 38.6869, 140.3356 から約2.3km
  "ogunigawa-ayu": { latitude: 38.6933, longitude: 140.3101, basis: "舟形の街の西、西堀の北の小国川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/38.6930/140.3096/&base=std&ls=std&disp=1" },
  // 大飯・あかぐり海岸: 35.481304, 135.633563 から約5.7km
  "ohi-akaguri-kaigan-fukui": { latitude: 35.5259, longitude: 135.6636, basis: "赤礁崎の西側、海に突き出た桟橋の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.5273/135.6338/&base=std&ls=std&disp=1" },
  // 大飛島漁港: 34.385, 133.445 から約7.2km
  "ohishima-gyokou-a13": { latitude: 34.3395, longitude: 133.5013, basis: "大飛島港（錨記号）の北側、沖浦の船だまりの岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.3382/133.4991/&base=std&ls=std&disp=1" },
  // 大野港: 35.454, 135.593 から約9.2km
  "ohno-port-fukui": { latitude: 35.5258, longitude: 135.644, basis: "大島漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.5273/135.6338/&base=std&ls=std&disp=1" },
  // 大井川港: 34.827, 138.299 から約4.7km
  "oigawa-ko-shizuoka": { latitude: 34.7847, longitude: 138.2922, basis: "大井川港（錨記号）の北の奥の岸壁、飯淵の側", sourceUrl: "https://maps.gsi.go.jp/#14/34.7777/138.2945/&base=std&ls=std&disp=1" },
  // 大井川上流（寸又峡）: 35.1183, 138.1697 から約7.7km
  "oigawa-upper-sumatakyo": { latitude: 35.179, longitude: 138.1297, basis: "地理院の地名検索『寸又川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=寸又川" },
  // おいらせ町百石漁港北堤防: 40.558, 141.425 から約6.3km
  "oirase-momoishi-north-breakwater-a12": { latitude: 40.6066, longitude: 141.4635, basis: "川口の北、奥入瀬川の河口の北側にある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/40.6038/141.4584/&base=std&ls=std&disp=1" },
  // 奥入瀬川河口: 40.568, 141.388 から約7.4km
  "oirasegawa-kakou": { latitude: 40.6031, longitude: 141.4627, basis: "地理院の地名検索『奥入瀬川』の河口側の端の点。最寄りの大字はおいらせ町東下川原(0.1km)", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=奥入瀬川" },
  // 奥入瀬川: 40.5722, 141.0833 から約5.4km
  "oirasegawa-keiryu": { latitude: 40.5861, longitude: 141.022, basis: "奥瀬の栃久保の西を流れる奥入瀬川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/40.5816/141.0736/&base=std&ls=std&disp=1" },
  // 日出・大神港: 33.365419, 131.536885 から約5.0km
  "oita-hiji-ogami-port-bulk": { latitude: 33.3487, longitude: 131.5872, basis: "大神漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.3711/131.5809/&base=std&ls=std&disp=1" },
  // 蒲江・波当津港: 32.839637, 132.004218 から約15.2km
  "oita-kamae-hatozu-port-bulk": { latitude: 32.7549, longitude: 131.8762, basis: "波当津の湾の北側、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/32.7500/131.8593/&base=std&ls=std&disp=1" },
  // 大野川上流（竹田市）: 32.9753, 131.3867 から約6.0km
  "oita-onogawa-taketa-stream": { latitude: 32.928, longitude: 131.3562, basis: "竹田市岩本の集落のそばの川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/32.9279/131.3562/&base=std&ls=std&disp=1" },
  // 大分港・大在ふ頭: 33.222, 131.69 から約5.7km
  "oita-ozai-futo-s8": { latitude: 33.249, longitude: 131.7421, basis: "大在の埋め立て地の北側の岸壁（大在ふ頭）", sourceUrl: "https://maps.gsi.go.jp/#14/33.2486/131.7404/&base=std&ls=std&disp=1" },
  // 男鹿川: 36.901, 139.645 から約9.8km
  "ojikagawa": { latitude: 36.9809, longitude: 139.6907, basis: "地理院の地名検索『男鹿川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=男鹿川" },
  // 大川港: 34.853, 139.098 から約2.4km
  "okawa-port": { latitude: 34.8405, longitude: 139.0768, basis: "大川の集落の海側、伊豆大川駅の南東の小さい防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.8488/139.0606/&base=std&ls=std&disp=1" },
  // 岡山市旭川河口護岸: 34.602, 133.948 から約2.1km
  "okayama-asahigawa-kakou": { latitude: 34.602, longitude: 133.9709, basis: "地理院の地名検索「旭川」（いちばん下流の点。江並から0.9km）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=旭川" },
  // 大岐海岸: 32.782, 132.967 から約4.5km
  "oki-kaigan-a12": { latitude: 32.8196, longitude: 132.9506, basis: "大岐海岸の文字の前の砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/32.8215/132.9462/&base=std&ls=std&disp=1" },
  // 隠岐・西ノ島別府港: 36.085, 133.002 から約4.4km
  "oki-nishinoshima-beppu-kou": { latitude: 36.1074, longitude: 133.0427, basis: "別府港（錨記号）の西の突き出た岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/36.1069/133.0448/&base=std&ls=std&disp=1" },
  // 越喜来崎浜漁港: 39.112, 141.823 から約3.5km
  "okirai-sakihama-port-a10": { latitude: 39.1022, longitude: 141.8612, basis: "崎浜漁港（錨記号）の東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/39.1044/141.8613/&base=std&ls=std&disp=1" },
  // 置賜白川: 38, 139.8833 から約9.1km
  "okitama-shirakawa-keiryu": { latitude: 37.918, longitude: 139.8827, basis: "地理院の地名検索『白川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=白川" },
  // 興津港: 35.0415, 138.5465 から約3.1km
  "okitsu-port-shizuoka": { latitude: 35.0439, longitude: 138.5127, basis: "清水港の興津埠頭の付け根、清見寺町の海側", sourceUrl: "https://maps.gsi.go.jp/#14/35.0292/138.5207/&base=std&ls=std&disp=1" },
  // 奥鬼怒川渓流: 36.913, 139.553 から約11.1km
  "oku-kinugawa-keiryu6": { latitude: 36.8789, longitude: 139.4358, basis: "地理院の地名検索『鬼怒川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=鬼怒川" },
  // 奥多摩・日原川: 35.827, 139.05 から約1.6km
  "okutama-nipparagawa-e8": { latitude: 35.8394, longitude: 139.0401, basis: "地理院の地名検索『日原川』の川の上の点。奥多摩町日原の下流側", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=日原川" },
  // 大間町奥戸漁港: 41.512, 140.875 から約3.4km
  "oma-okudo-port-a13": { latitude: 41.4927, longitude: 140.9074, basis: "奥戸の集落の前の港の東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/41.4674/140.9238/&base=std&ls=std&disp=1" },
  // 御前崎サーフ: 34.6025, 138.2385 から約0.5km
  "omaezaki-surf": { latitude: 34.6044, longitude: 138.2335, basis: "マリンパーク御前崎の東側の砂浜（ウミガメ産卵地の表示の所）", sourceUrl: "https://maps.gsi.go.jp/#14/34.6038/138.2334/&base=std&ls=std&disp=1" },
  // 近江舞子: 35.176, 135.938 から約6.6km
  "omimaiko-k8": { latitude: 35.2319, longitude: 135.9622, basis: "「近江舞子」と書かれた湖岸の砂浜（内湖の東側）", sourceUrl: "https://maps.gsi.go.jp/#14/35.2448/135.9339/&base=std&ls=std&disp=1" },
  // 小美玉・霞ヶ浦南岸: 36.021, 140.345 から約13.1km
  "omitama-kasumigaura-south-a13": { latitude: 36.1391, longitude: 140.3452, basis: "小美玉市下玉里（平山）の南の岸の護岸", sourceUrl: "https://maps.gsi.go.jp/#14/36.1512/140.3429/&base=std&ls=std&disp=1" },
  // 重茂半島姉吉漁港: 39.553, 142.072 から約2.8km
  "omoe-aneyoshi-gyokou6": { latitude: 39.5331, longitude: 142.0527, basis: "姉吉の沢の出口の小さな港、北側の突堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/39.5404/142.0291/&base=std&ls=std&disp=1" },
  // 重茂半島の磯: 39.625, 142.07 から約8.8km
  "omoe-hanto-iso-e8": { latitude: 39.5461, longitude: 142.0711, basis: "魹ヶ崎の灯台のそばの岩場", sourceUrl: "https://maps.gsi.go.jp/#14/39.5404/142.0291/&base=std&ls=std&disp=1" },
  // 面河川: 33.7625, 133.05 から約6.4km
  "omogogawa-river": { latitude: 33.7319, longitude: 133.1089, basis: "面河溪の川の水面（下流に仁淀川（面河川）の名）", sourceUrl: "https://maps.gsi.go.jp/#14/33.7319/133.1089/&base=std&ls=std&disp=1" },
  // 雄物川: 39.3989, 140.4347 から約12.2km
  "omonogawa-ayu": { latitude: 39.2902, longitude: 140.4117, basis: "深井の北、中島の西の雄物川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/39.2908/140.4113/&base=std&ls=std&disp=1" },
  // 表浜海岸（小松原地区）: 34.635, 137.405 から約4.8km
  "omotehama-komatsubara-a10": { latitude: 34.6675, longitude: 137.4393, basis: "小松原町の南の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/34.6702/137.4379/&base=std&ls=std&disp=1" },
  // 音戸港堤防: 34.221, 132.509 から約3.2km
  "ondo-port-breakwater": { latitude: 34.1982, longitude: 132.5307, basis: "音戸漁港（錨記号・北側）の防波堤の付け根、音戸ノ瀬戸の北の入口の西", sourceUrl: "https://maps.gsi.go.jp/#14/34.1976/132.5293/&base=std&ls=std&disp=1" },
  // 大丹生漁港: 36.048, 135.965 から約6.1km
  "oniyu-gyoko": { latitude: 36.0736, longitude: 136.0254, basis: "大丹生町の集落の前、防波堤の内側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/36.0597/136.0313/&base=std&ls=std&disp=1" },
  // 御宿岩和田港: 35.165, 140.36 から約1.7km
  "onjuku-iwawada-kou-e8": { latitude: 35.1797, longitude: 140.3664, basis: "岩和田漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.1888/140.3756/&base=std&ls=std&disp=1" },
  // 恩納村ムーンビーチ前: 26.484, 127.823 から約4.2km
  "onna-moon-beach": { latitude: 26.4509, longitude: 127.8019, basis: "前兼久の西、ムーンビーチの波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/26.4509/127.8019/&base=std&ls=std&disp=1" },
  // 小野川湖: 37.693, 140.033 から約5.8km
  "onogawako-tsuri6": { latitude: 37.6682, longitude: 140.0912, basis: "地理院の地名検索『小野川湖』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=小野川湖" },
  // 大堂津港: 31.594, 131.399 から約4.2km
  "oodotsu-kou": { latitude: 31.5581, longitude: 131.3842, basis: "大堂津漁港（錨記号）の西側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/31.5425/131.3756/&base=std&ls=std&disp=1" },
  // 大井川下流（島田〜焼津）: 34.7983, 138.2341 から約3.3km
  "ooigawa-lower-unagi": { latitude: 34.7882, longitude: 138.2685, basis: "地理院の地名検索『大井川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=大井川" },
  // 折居漁港: 34.851, 131.976 から約2.8km
  "orii-gyokou-a12": { latitude: 34.8264, longitude: 131.984, basis: "折居の集落の前の小さな防波堤の付け根、折居駅の西", sourceUrl: "https://maps.gsi.go.jp/#14/34.8209/131.9852/&base=std&ls=std&disp=1" },
  // 相差漁港: 34.378, 136.835 から約6.8km
  "osatsu-gyoko": { latitude: 34.3871, longitude: 136.9078, basis: "相差町の南東、鯨崎の付け根の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.4056/136.9084/&base=std&ls=std&disp=1" },
  // 牡鹿半島黒崎: 38.305, 141.538 から約3.9km
  "oshika-kurosaki6": { latitude: 38.272, longitude: 141.5235, basis: "牡鹿半島の南端、黒崎の磯", sourceUrl: "https://maps.gsi.go.jp/#14/38.2717/141.5236/&base=std&ls=std&disp=1" },
  // 牡鹿半島荻浜漁港: 38.328, 141.508 から約7.5km
  "oshika-ogihama-port-a12": { latitude: 38.3762, longitude: 141.4479, basis: "荻浜港（錨記号）の岸壁、荻浜の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/38.3755/141.4459/&base=std&ls=std&disp=1" },
  // 大島漁港堤防: 33.909709, 130.408621 から約3.0km
  "oshima-gyoko-teibo-munakata": { latitude: 33.899, longitude: 130.4381, basis: "大島漁港（錨記号）、郵便局の東の外側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/33.9012/130.4226/&base=std&ls=std&disp=1" },
  // 音海大波止: 35.545, 135.555 から約5.4km
  "otomi-oohato": { latitude: 35.5395, longitude: 135.496, basis: "音海の西の端（蔕ヶ崎）から灯台へ出る防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.5259/135.5376/&base=std&ls=std&disp=1" },
  // 大月柏島漁港: 32.762, 132.581 から約4.5km
  "otsuki-kashiwajima-a12": { latitude: 32.7706, longitude: 132.6282, basis: "柏島の集落の南、郵便局の前の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/32.7667/132.6348/&base=std&ls=std&disp=1" },
  // 大月町・柏島赤灯台堤防: 32.768, 132.658 から約2.8km
  "otsuki-kashiwajima-akatoudai": { latitude: 32.773, longitude: 132.6291, basis: "柏島の集落の北東の角、灯台記号の所の岸", sourceUrl: "https://maps.gsi.go.jp/#14/32.7667/132.6348/&base=std&ls=std&disp=1" },
  // 宇土・網田漁港: 32.662242, 130.522698 から約1.6km
  "ouda-gyokou-uto-w6": { latitude: 32.666, longitude: 130.5396, basis: "戸口町の川口の船だまりの岸、灯台のある防波堤の付け根（網田駅の西）", sourceUrl: "https://maps.gsi.go.jp/#14/32.6789/130.5577/&base=std&ls=std&disp=1" },
  // 唐津・相賀漁港: 33.4, 129.97 から約11.7km
  "ouka-gyokou-w6": { latitude: 33.505, longitude: 129.9597, basis: "相賀の集落の南の港の岸壁（防波堤の付け根）", sourceUrl: "https://maps.gsi.go.jp/#14/33.5149/129.9511/&base=std&ls=std&disp=1" },
  // 礼文島船泊港: 45.364, 141.058 から約9.5km
  "rebun-funadomari-port-a12": { latitude: 45.4481, longitude: 141.0357, basis: "香深港（船泊分港）（錨記号）の岸壁、船泊湾の東側", sourceUrl: "https://maps.gsi.go.jp/#14/45.4400/141.0300/&base=std&ls=std&disp=1" },
  // 礼文香深港: 45.302, 141.042 から約0.5km
  "rebun-kafuka-kou": { latitude: 45.3002, longitude: 141.0475, basis: "香深港の岸壁、フェリー発着所の北", sourceUrl: "https://maps.gsi.go.jp/#14/45.3020/141.0425/&base=std&ls=std&disp=1" },
  // 礼文島香深港: 45.302, 141.043 から約0.4km
  "rebun-kafuka-port-a12": { latitude: 45.3002, longitude: 141.0475, basis: "香深港の岸壁、フェリー発着所の北", sourceUrl: "https://maps.gsi.go.jp/#14/45.3020/141.0425/&base=std&ls=std&disp=1" },
  // 苓北町富岡半島: 32.522, 130.002 から約3.0km
  "reihoku-tomioka-hanto": { latitude: 32.5247, longitude: 130.0338, basis: "富岡港（錨記号）の小さな防波堤の付け根、富岡半島の湾の内側", sourceUrl: "https://maps.gsi.go.jp/#14/32.5377/130.0761/&base=std&ls=std&disp=1" },
  // 陸前高田広田漁港: 38.983, 141.673 から約3.5km
  "rikuzentakata-hirota6": { latitude: 38.9552, longitude: 141.692, basis: "広田漁港（錨記号）の東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/38.9618/141.7057/&base=std&ls=std&disp=1" },
  // 陸前高田市脇之沢漁港: 38.985, 141.655 から約2.3km
  "rikuzentakata-wakinosawa-port-a13": { latitude: 39.0054, longitude: 141.6573, basis: "米崎町脇の沢の前、米ヶ崎の西の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/39.0093/141.6602/&base=std&ls=std&disp=1" },
  // 利尻鴛泊港: 45.241732, 141.230304 から約0.2km
  "rishiri-oshidomari-kou": { latitude: 45.2414, longitude: 141.2284, basis: "鴛泊港（錨記号）の港町の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/45.2399/141.2327/&base=std&ls=std&disp=1" },
  // 利尻島鴛泊港: 45.238, 141.235 から約0.6km
  "rishiri-oshidomari-port-a12": { latitude: 45.2414, longitude: 141.2284, basis: "鴛泊港（錨記号）の港町の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/45.2399/141.2327/&base=std&ls=std&disp=1" },
  // 六ヶ所村泊漁港: 40.958, 141.363 から約16.5km
  "rokkasho-tomari-gyokou6": { latitude: 41.1044, longitude: 141.3943, basis: "泊の集落の北、中山崎の西側の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/41.0855/141.3870/&base=std&ls=std&disp=1" },
  // 六ヶ所村泊漁港外堤防: 40.958, 141.362 から約16.6km
  "rokkasho-tomari-outer-breakwater-a12": { latitude: 41.1054, longitude: 141.3958, basis: "泊の集落の北の港、外側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/41.0855/141.3870/&base=std&ls=std&disp=1" },
  // 佐田岬: 33.35, 132.01 から約0.9km
  "sadamisaki-ehime-w6": { latitude: 33.3428, longitude: 132.0146, basis: "佐田岬の先端、灯台のそば", sourceUrl: "https://maps.gsi.go.jp/#14/33.3428/132.0146/&base=std&ls=std&disp=1" },
  // 佐田岬・三崎港: 33.361, 132.09 から約4.2km
  "sadamisaki-misaki-kou-c8": { latitude: 33.3899, longitude: 132.1197, basis: "三崎の集落の前の岸壁（三崎港）", sourceUrl: "https://maps.gsi.go.jp/#14/33.3818/132.1080/&base=std&ls=std&disp=1" },
  // 佐田岬半島三崎港: 33.353, 132.087 から約5.1km
  "sadamisaki-misaki-port": { latitude: 33.3899, longitude: 132.1197, basis: "三崎の集落の前の岸壁（三崎港）", sourceUrl: "https://maps.gsi.go.jp/#14/33.3818/132.1080/&base=std&ls=std&disp=1" },
  // 唐津・湊浜漁港: 33.469644, 129.963617 から約6.1km
  "saga-karatsu-minatohama-bulk": { latitude: 33.5243, longitude: 129.9559, basis: "湊浜漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.5149/129.9511/&base=std&ls=std&disp=1" },
  // 佐賀市・嘉瀬川河口: 33.224, 130.265 から約1.3km
  "saga-kasegawa-kakou-s8": { latitude: 33.2196, longitude: 130.2519, basis: "嘉瀬川の久保田橋の下、嘉瀬町十五の側（河口の約2.5km上流）", sourceUrl: "https://maps.gsi.go.jp/#14/33.2194/130.2560/&base=std&ls=std&disp=1" },
  // 寒河江川: 38.3731, 140.1494 から約11.3km
  "sagaegawa-ayu": { latitude: 38.4004, longitude: 140.2745, basis: "地理院の地名検索『寒河江川』の点のうち寒河江市の市街の北の点", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=寒河江川" },
  // 佐井漁港: 41.431, 140.849 から約0.5km
  "sai-gyokou": { latitude: 41.4318, longitude: 140.8554, basis: "佐井（大佐井）の集落の前、弁天島の南の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/41.4038/140.8829/&base=std&ls=std&disp=1" },
  // 犀川 安曇野エリア: 36.337, 137.902 から約7.2km
  "saigawa-azumino": { latitude: 36.2826, longitude: 137.9455, basis: "地理院の地名検索『梓川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=梓川" },
  // 犀川・安曇野市明科付近: 36.354, 137.992 から約6.5km
  "saigawa-azumino-akashina-a9": { latitude: 36.3508, longitude: 137.9196, basis: "地理院の地名検索『犀川橋』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=犀川橋" },
  // 西海・大瀬戸港: 32.95, 129.58 から約5.6km
  "saikai-oseto-kou-w6": { latitude: 32.9396, longitude: 129.6388, basis: "瀬戸港（錨記号）の東側の岸壁、瀬戸板浦郷", sourceUrl: "https://maps.gsi.go.jp/#14/32.9386/129.6363/&base=std&ls=std&disp=1" },
  // 境水道・美保関: 35.567304, 133.325491 から約11.1km
  "sakai-suido-mihonoseki": { latitude: 35.5409, longitude: 133.2066, basis: "美保関町森山の集落の前、境水道に面した岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.5507/133.1675/&base=std&ls=std&disp=1" },
  // 境水道: 35.535, 133.243 から約3.4km
  "sakai-suido-shimane": { latitude: 35.5409, longitude: 133.2066, basis: "美保関町森山の集落の前、境水道に面した岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.5507/133.1675/&base=std&ls=std&disp=1" },
  // 遊佐町十六羅漢岩磯: 39.025, 139.888 から約5.6km
  "sakata-jurokurakangan-rocky-a13": { latitude: 39.0732, longitude: 139.8684, basis: "十六羅漢岩の磯", sourceUrl: "https://maps.gsi.go.jp/#14/39.0729/139.8680/&base=std&ls=std&disp=1" },
  // 酒津漁港: 35.506, 133.67 から約37.8km
  "sakatsu-gyokou-tottori-w6": { latitude: 35.524, longitude: 134.0874, basis: "気高町酒津の集落の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.5191/134.0958/&base=std&ls=std&disp=1" },
  // 天草・崎津漁港: 32.31, 130.05 から約2.2km
  "sakitsu-gyokou-w6": { latitude: 32.3123, longitude: 130.0263, basis: "﨑津漁港（錨記号）、﨑津天主堂の前の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/32.3149/130.0258/&base=std&ls=std&disp=1" },
  // 今治・桜井海岸: 34.02, 133.07 から約2.2km
  "sakurai-kaigan-imabari-w6": { latitude: 34.0204, longitude: 133.0465, basis: "志島ヶ原の文字の東の海岸、桜井（六）の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.0187/133.0439/&base=std&ls=std&disp=1" },
  // 桜島フェリーターミナル護岸: 31.584, 130.657 から約5.5km
  "sakurajima-ferry-gogan-a12": { latitude: 31.5928, longitude: 130.5995, basis: "桜島港（錨記号）の南東の岸壁、道の駅の北側", sourceUrl: "https://maps.gsi.go.jp/#14/31.5945/130.5968/&base=std&ls=std&disp=1" },
  // 早明浦ダム: 33.8167, 133.4167 から約12.4km
  "sameura-dam": { latitude: 33.7558, longitude: 133.5292, basis: "さめうら湖、上吉野川橋の南詰の岸（土佐町の側）", sourceUrl: "https://maps.gsi.go.jp/#14/33.7568/133.5468/&base=std&ls=std&disp=1" },
  // 三段壁周辺磯: 33.668, 135.328 から約0.5km
  "sandanpeki-iso": { latitude: 33.6663, longitude: 135.3332, basis: "三段壁の崖の海ぎわ", sourceUrl: "https://maps.gsi.go.jp/#14/33.6691/135.3334/&base=std&ls=std&disp=1" },
  // さぬき市・津田漁港: 34.294, 134.287 から約3.6km
  "sanuki-tsuda-gyokou-a9": { latitude: 34.2965, longitude: 134.248, basis: "旭町の北の港の奥の岸壁、灯台記号のある防波堤の内側", sourceUrl: "https://maps.gsi.go.jp/#14/34.3060/134.2405/&base=std&ls=std&disp=1" },
  // さぬき市津田の松原海岸: 34.302, 134.282 から約2.9km
  "sanuki-tsuda-matsubara": { latitude: 34.288, longitude: 134.2551, basis: "津田の松原の文字の前の砂浜、讃岐津田駅の東", sourceUrl: "https://maps.gsi.go.jp/#14/34.3060/134.2405/&base=std&ls=std&disp=1" },
  // 三瀬海岸: 38.7369, 139.6986 から約4.4km
  "sanze-kaigan": { latitude: 38.7078, longitude: 139.6635, basis: "三瀬（宮ノ前）の前の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/38.7133/139.6753/&base=std&ls=std&disp=1" },
  // 笹川流れ: 38.333, 139.493 から約5.3km
  "sasagawa-nagare": { latitude: 38.37, longitude: 139.4543, basis: "桑川の集落の南、海に出た岩場の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/38.3752/139.4585/&base=std&ls=std&disp=1" },
  // 佐世保・相浦港: 33.167133, 129.722997 から約6.8km
  "sasebo-ainoura-kou-s8": { latitude: 33.191, longitude: 129.6555, basis: "相浦駅のすぐ西の入り江の岸壁（相浦町）", sourceUrl: "https://maps.gsi.go.jp/#14/33.1923/129.6574/&base=std&ls=std&disp=1" },
  // 佐敷漁港: 32.331, 130.543 から約7.0km
  "sashiki-gyokou-a12": { latitude: 32.3009, longitude: 130.4779, basis: "佐敷港（錨記号）の北側、計石西の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/32.2999/130.4795/&base=std&ls=std&disp=1" },
  // 甑島・里港: 31.84, 129.93 から約0.9km
  "sato-kou-koshikishima-w6": { latitude: 31.843, longitude: 129.9212, basis: "里港（錨記号）の南西の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/31.8444/129.9224/&base=std&ls=std&disp=1" },
  // 砂原漁港: 42.066, 140.697 から約6.7km
  "sawara-gyokou-hokkaido": { latitude: 42.1255, longitude: 140.6829, basis: "砂原漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/42.1186/140.6896/&base=std&ls=std&disp=1" },
  // 聖籠海岸: 37.992, 139.213 から約6.1km
  "seiro-kaigan-niigata": { latitude: 38.02, longitude: 139.2729, basis: "次第浜の集落の北西の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/38.0152/139.2794/&base=std&ls=std&disp=1" },
  // 聖籠・新発田東港: 37.965, 139.205 から約3.0km
  "seiro-shibata-higashi-kou-a11": { latitude: 37.9767, longitude: 139.2353, basis: "新潟東港の航路の東側、聖籠町東港（三）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/37.9952/139.2316/&base=std&ls=std&disp=1" },
  // 仙台市井土浜海岸: 38.138, 140.938 から約7.8km
  "sendai-idohama-beach-a12": { latitude: 38.2018, longitude: 140.975, basis: "井土の集落の海側の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/38.1855/140.9626/&base=std&ls=std&disp=1" },
  // 仙台貞山運河: 38.215, 140.955 から約2.2km
  "sendai-teizanunga-e8": { latitude: 38.2138, longitude: 140.9797, basis: "地理院の地名検索『貞山堀』の堀の上の点。最寄りの大字は仙台市若林区荒浜(0.4km)", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=貞山" },
  // 千畳敷周辺: 33.674, 135.321 から約1.0km
  "senjojiki-shuhen-a10": { latitude: 33.6708, longitude: 135.3309, basis: "千畳敷の西、瀬戸崎の岩場", sourceUrl: "https://maps.gsi.go.jp/#14/33.6691/135.3334/&base=std&ls=std&disp=1" },
  // 積丹美国漁港: 43.235, 140.562 から約7.8km
  "shakotan-bikuni-gyokou6": { latitude: 43.2986, longitude: 140.604, basis: "美国漁港（錨記号）、船澗の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/43.3000/140.6000/&base=std&ls=std&disp=1" },
  // 積丹半島神威岬磯: 43.325, 140.355 から約1.1km
  "shakotan-kamui-rocky-a11": { latitude: 43.3333, longitude: 140.347, basis: "神威岬の先端の磯、灯台の西", sourceUrl: "https://maps.gsi.go.jp/#14/43.3338/140.3463/&base=std&ls=std&disp=1" },
  // 積丹町余別漁港: 43.326, 140.358 から約1.8km
  "shakotan-yobetsu-gyoko": { latitude: 43.3296, longitude: 140.3793, basis: "余別漁港（錨記号）の岸壁、余別町の側", sourceUrl: "https://maps.gsi.go.jp/#14/43.3055/140.3785/&base=std&ls=std&disp=1" },
  // 柴山漁港: 35.653, 134.59 から約6.4km
  "shibayama-gyokou-hyogo": { latitude: 35.6555, longitude: 134.6612, basis: "柴山港（錨記号）の西側の岸壁、沖浦と上計の間", sourceUrl: "https://maps.gsi.go.jp/#14/35.6597/134.6558/&base=std&ls=std&disp=1" },
  // 七里御浜: 33.8647, 136.0808 から約4.3km
  "shichiri-mihama": { latitude: 33.8304, longitude: 136.0587, basis: "下市木の前の七里御浜の波打ち際（紀伊市木駅の海側）", sourceUrl: "https://maps.gsi.go.jp/#14/33.8298/136.0499/&base=std&ls=std&disp=1" },
  // 七里長浜: 40.958, 140.233 から約9.8km
  "shichiri-nagahama6": { latitude: 40.8814, longitude: 140.291, basis: "七里長浜の砂浜の波打ち際、平滝沼の西", sourceUrl: "https://maps.gsi.go.jp/#14/40.8819/140.2913/&base=std&ls=std&disp=1" },
  // 志賀 福浦港: 37.044, 136.717 から約4.4km
  "shika-fukuura-kou": { latitude: 37.0831, longitude: 136.7256, basis: "福浦港（錨記号）の奥の入江の南西の岸", sourceUrl: "https://maps.gsi.go.jp/#14/37.0806/136.7378/&base=std&ls=std&disp=1" },
  // 鹿部漁港: 42.039, 140.811 から約1.3km
  "shikabe-gyokou6": { latitude: 42.0322, longitude: 140.8237, basis: "鹿部漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/42.0111/140.8196/&base=std&ls=std&disp=1" },
  // 志賀島漁港: 33.67, 130.35 から約3.7km
  "shikanoshima-gyokou-w6": { latitude: 33.6611, longitude: 130.3119, basis: "志賀島漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.6751/130.3513/&base=std&ls=std&disp=1" },
  // 志賀島弘漁港堤防: 33.682, 130.468 から約16.3km
  "shikanoshima-hiroshi-port": { latitude: 33.6677, longitude: 130.2924, basis: "弘の集落の南の港の岸壁（灯台のある防波堤の内側）", sourceUrl: "https://maps.gsi.go.jp/#14/33.6589/130.2552/&base=std&ls=std&disp=1" },
  // 食見海岸: 35.568, 135.82 から約1.8km
  "shikimi-kaigan": { latitude: 35.5627, longitude: 135.839, basis: "食見の集落の前の浜", sourceUrl: "https://maps.gsi.go.jp/#14/35.5587/135.8271/&base=std&ls=std&disp=1" },
  // 四国中央市・三島川之江港: 34.016, 133.532 から約3.3km
  "shikokuchuo-mishima-c8": { latitude: 33.9865, longitude: 133.5384, basis: "三島中央の港の奥、三島中央（二）と（一）の間の入り江の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.9864/133.5408/&base=std&ls=std&disp=1" },
  // 支笏湖: 42.7842, 141.3512 から約4.3km
  "shikotsuko-trout": { latitude: 42.774, longitude: 141.4017, basis: "支笏湖温泉の前の支笏湖の岸", sourceUrl: "https://maps.gsi.go.jp/#14/42.7726/141.3965/&base=std&ls=std&disp=1" },
  // 四万川（四万温泉）: 36.655, 138.815 から約4.5km
  "shimagawa-shima-onsen-a11": { latitude: 36.6826, longitude: 138.7786, basis: "四万温泉・山口の前を流れる四万川", sourceUrl: "https://maps.gsi.go.jp/#14/36.6892/138.7650/&base=std&ls=std&disp=1" },
  // 松江市・雲津漁港: 35.5579, 133.0773 から約18.5km
  "shimane-matsue-kumozu-bulk": { latitude: 35.5714, longitude: 133.2806, basis: "美保関町雲津の入り江の奥の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.5688/133.2815/&base=std&ls=std&disp=1" },
  // 島野浦漁港: 32.654, 131.743 から約6.5km
  "shimanoura-gyokou-a12": { latitude: 32.6655, longitude: 131.811, basis: "島野浦漁港（錨記号）の奥の岸壁、郵便局の前", sourceUrl: "https://maps.gsi.go.jp/#14/32.6647/131.8210/&base=std&ls=std&disp=1" },
  // 四万十川河口平野: 32.938, 132.924 から約6.7km
  "shimanto-hirano-a12": { latitude: 32.9537, longitude: 132.993, basis: "平野の浜の砂浜、平野の集落の東", sourceUrl: "https://maps.gsi.go.jp/#14/32.9544/132.9903/&base=std&ls=std&disp=1" },
  // 四万十川中流（江川崎〜口屋内）: 33.1328, 132.8903 から約7.8km
  "shimantogawa-mid-ekawasaki": { latitude: 33.1337, longitude: 132.8066, basis: "地理院の地名検索「四万十川（渡川）」。江川崎と口屋内のあいだの川の上", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=四万十川" },
  // 下北山スポーツ公園（前鬼川）: 34.1667, 135.8833 から約15.3km
  "shimokitayama-sports-park": { latitude: 34.0451, longitude: 135.96, basis: "下北山のスポーツ公園の南西の端、上池原を流れる川の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.0691/135.9436/&base=std&ls=std&disp=1" },
  // 伊予市・下灘港: 33.76, 132.61 から約12.2km
  "shimonada-kou-w6": { latitude: 33.653, longitude: 132.5802, basis: "豊田漁港（錨記号）の東側の岸壁、下灘駅の西", sourceUrl: "https://maps.gsi.go.jp/#14/33.6609/132.6051/&base=std&ls=std&disp=1" },
  // 下関市六連島漁港: 33.982, 130.868 から約0.8km
  "shimonoseki-mutsure-port": { latitude: 33.9748, longitude: 130.8666, basis: "六連島の東側の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.9743/130.8650/&base=std&ls=std&disp=1" },
  // 下関市安岡漁港: 34.002, 130.888 から約3.3km
  "shimonoseki-yasuoka-port": { latitude: 34.0245, longitude: 130.9114, basis: "安岡漁港（錨記号）の東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.0265/130.9068/&base=std&ls=std&disp=1" },
  // 倉敷市下津井田之浦漁港: 34.392, 133.768 から約6.0km
  "shimotsui-tanoura-port": { latitude: 34.4362, longitude: 133.8051, basis: "下津井田之浦の前の船だまりの岸壁、瀬戸大橋の西側", sourceUrl: "https://maps.gsi.go.jp/#14/34.4291/133.7925/&base=std&ls=std&disp=1" },
  // 新門司マリーナ: 33.96, 131.025 から約8.1km
  "shin-moji-marina-s8": { latitude: 33.8901, longitude: 131.0019, basis: "新門司北の北東の角、防波堤で囲った小さな港の岸", sourceUrl: "https://maps.gsi.go.jp/#14/33.8889/130.9986/&base=std&ls=std&disp=1" },
  // 新地町釣師浜堤防: 37.888, 140.992 から約5.1km
  "shinchi-tsurushihama-breakwater-a12": { latitude: 37.8757, longitude: 140.936, basis: "釣師浜漁港（錨記号）の北側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/37.8746/140.9344/&base=std&ls=std&disp=1" },
  // 新地町釣師浜海岸サーフ: 37.885, 140.958 から約2.2km
  "shinchi-tsurushihama-surf-a13": { latitude: 37.8771, longitude: 140.9347, basis: "釣師浜漁港のすぐ北の砂浜（釣師・浜畑の前）", sourceUrl: "https://maps.gsi.go.jp/#14/37.8746/140.9344/&base=std&ls=std&disp=1" },
  // 松江 宍道湖: 35.442, 132.902 から約13.4km
  "shinji-ko-shimane": { latitude: 35.455, longitude: 133.0492, basis: "宍道湖の東岸、袖師ヶ浦の文字の前の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.4553/133.0503/&base=std&ls=std&disp=1" },
  // 宍道湖畔・松江市内: 35.45, 132.9667 から約7.5km
  "shinjiko-matsue-shinai": { latitude: 35.455, longitude: 133.0492, basis: "宍道湖の東岸、袖師ヶ浦の文字の前の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.4553/133.0503/&base=std&ls=std&disp=1" },
  // 宍道湖・松江側岸: 35.449, 132.976 から約6.7km
  "shinjiko-matsue-w7": { latitude: 35.455, longitude: 133.0492, basis: "宍道湖の東岸、袖師ヶ浦の文字の前の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.4553/133.0503/&base=std&ls=std&disp=1" },
  // 新門司マリーナ堤防: 33.968, 130.992 から約8.8km
  "shinmoji-marina-teibo": { latitude: 33.8895, longitude: 131.0039, basis: "新門司北の北東の角、防波堤で囲った小さな港の堤防の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/33.8889/130.9986/&base=std&ls=std&disp=1" },
  // 篠島漁港: 34.678, 136.968 から約3.5km
  "shinojima-gyoko": { latitude: 34.6795, longitude: 137.006, basis: "篠島漁港（錨記号）の奥の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.6761/137.0039/&base=std&ls=std&disp=1" },
  // 塩釜港: 38.2858, 141.0122 から約4.1km
  "shiogama-ko": { latitude: 38.3195, longitude: 141.0315, basis: "塩釜の港の港町一丁目の岸壁、本塩釜駅の東", sourceUrl: "https://maps.gsi.go.jp/#14/38.3208/141.0565/&base=std&ls=std&disp=1" },
  // 塩釜市浦戸諸島桂島漁港: 38.308, 141.078 から約3.3km
  "shiogama-urato-katsurashima-port-a12": { latitude: 38.3361, longitude: 141.0899, basis: "桂島漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/38.3353/141.1268/&base=std&ls=std&disp=1" },
  // 塩釜市浦戸桂島磯: 38.305, 141.088 から約2.9km
  "shiogama-urato-katsurashima-rocky-a13": { latitude: 38.3315, longitude: 141.0876, basis: "桂島の南西の端、外海側の岩場", sourceUrl: "https://maps.gsi.go.jp/#14/38.3353/141.1268/&base=std&ls=std&disp=1" },
  // 塩屋漁港: 34.636, 135.105 から約2.2km
  "shioya-gyoko": { latitude: 34.6317, longitude: 135.082, basis: "塩屋駅の南西、塩屋町1丁目の小さい港の岸壁（灯台のある防波堤の付け根）", sourceUrl: "https://maps.gsi.go.jp/#14/34.6301/135.0636/&base=std&ls=std&disp=1" },
  // 白浜海岸: 34.665, 138.978 から約2.8km
  "shirahama-coast-shimoda": { latitude: 34.6898, longitude: 138.9732, basis: "白浜海岸の砂浜（原田の南）の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/34.6913/138.9732/&base=std&ls=std&disp=1" },
  // 白浜町日置: 33.6217, 135.3694 から約8.4km
  "shirahama-hiki": { latitude: 33.5676, longitude: 135.4321, basis: "日置の海岸の磯「村島磯」の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/33.5618/135.4637/&base=std&ls=std&disp=1" },
  // 白石島: 34.42, 133.54 から約2.7km
  "shiraishijima-okayama-w6": { latitude: 34.3992, longitude: 133.5242, basis: "白石島の南東の岬、宮ノ鼻の磯", sourceUrl: "https://maps.gsi.go.jp/#14/34.4046/133.5138/&base=std&ls=std&disp=1" },
  // 白糠町恋問海岸: 42.958, 144.075 から約8.2km
  "shiranuka-koitoi-surf-a12": { latitude: 42.9845, longitude: 144.1696, basis: "恋問（六）の前の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/42.9811/144.1501/&base=std&ls=std&disp=1" },
  // 白崎海岸: 33.927, 135.08 から約5.5km
  "shirasaki-kaigan-k8": { latitude: 33.9761, longitude: 135.0725, basis: "白崎の岬の付け根、白崎海洋公園の南側の岩場", sourceUrl: "https://maps.gsi.go.jp/#14/33.9846/135.1185/&base=std&ls=std&disp=1" },
  // 尻別川河口サーフ: 42.895, 140.338 から約2.7km
  "shiribetsu-river-surf-a11": { latitude: 42.881, longitude: 140.3648, basis: "尻別川の河口の北東、港町の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/42.8783/140.3644/&base=std&ls=std&disp=1" },
  // 尻別川: 42.8747, 140.5781 から約6.7km
  "shiribetsugawa-trout": { latitude: 42.8163, longitude: 140.5581, basis: "地理院の地名検索『尻別川』（蘭越町の市街に近い川の上の点）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=尻別川" },
  // 白石川: 38.0333, 140.5167 から約8.3km
  "shiroishigawa-keiryu": { latitude: 38.0057, longitude: 140.605, basis: "地理院の地名検索『白石川』の点のうち白石市西益岡町に近い点", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=白石川" },
  // 白鳥漁港: 34.22, 134.4 から約4.4km
  "shirotori-gyokou-w6": { latitude: 34.2548, longitude: 134.3772, basis: "白鳥港（錨記号）の東、小松原の防波堤に囲まれた港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.2500/134.3805/&base=std&ls=std&disp=1" },
  // 雫石川: 39.7558, 140.8803 から約11.0km
  "shizukuishigawa-keiryu": { latitude: 39.6852, longitude: 140.9698, basis: "地理院の地名検索『雫石川』の川の上の点。最寄りの大字は雫石町根堀(0.4km)", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=雫石川" },
  // 小豆島大部港: 34.522, 134.222 から約6.2km
  "shodoshima-obu-port": { latitude: 34.5464, longitude: 134.2826, basis: "大部港（錨記号）の奥の岸壁、向町の北", sourceUrl: "https://maps.gsi.go.jp/#14/34.5359/134.2777/&base=std&ls=std&disp=1" },
  // 小豆島安田漁港: 34.442, 134.312 から約3.7km
  "shodoshima-yasuda-port": { latitude: 34.4756, longitude: 134.3125, basis: "安田の集落の南西、内海湾の奥の川の河口の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.4957/134.3256/&base=std&ls=std&disp=1" },
  // 庄川: 36.635, 136.966 から約10.1km
  "shogawa-tsuri": { latitude: 36.5515, longitude: 137.0098, basis: "地理院の地名検索『庄川』の川の上の点。住所の砺波市庄川町小牧(36.5566,137.0037)の前", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=庄川" },
  // 庄川上流（砺波）: 36.5167, 136.9333 から約8.8km
  "shogawa-upper": { latitude: 36.5812, longitude: 136.99, basis: "地理院の地名検索『庄川』の川の上の点。住所の砺波市庄川町青島(36.5819,136.9818)の前", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=庄川" },
  // 荘内半島・箱漁港: 34.223, 133.581 から約3.9km
  "shonai-hako-gyokou-a11": { latitude: 34.2577, longitude: 133.5889, basis: "箱浦港（錨記号）の突堤の付け根、箱の集落の北", sourceUrl: "https://maps.gsi.go.jp/#14/34.2507/133.5971/&base=std&ls=std&disp=1" },
  // 庄内浜中海岸: 38.888, 139.808 から約7.3km
  "shonai-nakaumi-beach-a11": { latitude: 38.8277, longitude: 139.7757, basis: "浜中の集落の正面の砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/38.8219/139.7854/&base=std&ls=std&disp=1" },
  // 庄内砂丘サーフ: 38.933, 139.813 から約12.6km
  "shonai-sakyu-surf6": { latitude: 38.8236, longitude: 139.7733, basis: "浜中の集落の南西の砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/38.8219/139.7854/&base=std&ls=std&disp=1" },
  // 荘内半島・箱: 34.2, 133.58 から約6.8km
  "shounai-hako-w6": { latitude: 34.2606, longitude: 133.5907, basis: "箱崎の先の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.2507/133.5971/&base=std&ls=std&disp=1" },
  // 朱鞠内湖: 44.2897, 142.2642 から約6.1km
  "shumarinai-trout": { latitude: 44.3278, longitude: 142.2083, basis: "地理院の地名検索『朱鞠内湖』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=朱鞠内湖" },
  // 袖ケ浦海浜公園: 35.4252, 139.9235 から約4.2km
  "sodegaura-seaside-park": { latitude: 35.4556, longitude: 139.9514, basis: "袖ケ浦海浜公園の北西の岸（南袖）", sourceUrl: "https://maps.gsi.go.jp/#14/35.4493/139.9588/&base=std&ls=std&disp=1" },
  // 新地町釣師浜海岸: 37.86, 140.98 から約4.4km
  "soma-tsurishihama-e8": { latitude: 37.8771, longitude: 140.9347, basis: "釣師浜漁港のすぐ北の砂浜（釣師・浜畑の前）", sourceUrl: "https://maps.gsi.go.jp/#14/37.8746/140.9344/&base=std&ls=std&disp=1" },
  // 大村湾・彼杵港: 33.02, 129.9 から約2.3km
  "sonogi-kou-w6": { latitude: 33.0383, longitude: 129.9106, basis: "彼杵港（錨記号）の北東側、浜崎の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.0367/129.9084/&base=std&ls=std&disp=1" },
  // 外ヶ浜町蟹田港外堤防: 41.072, 140.578 から約6.3km
  "sotogahama-kanita-outer-breakwater-a12": { latitude: 41.0492, longitude: 140.6462, basis: "蟹田漁港（錨記号）の北側、外側の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/41.0402/140.6442/&base=std&ls=std&disp=1" },
  // 菅沼: 36.835, 139.428 から約5.7km
  "suganuma-lake-a11": { latitude: 36.8283, longitude: 139.3647, basis: "地理院の地名検索『菅沼』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=菅沼" },
  // 菅島漁港: 34.485, 136.915 から約2.1km
  "sugashima-gyokou-a13": { latitude: 34.4991, longitude: 136.9003, basis: "菅島漁港（錨記号）の奥の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.4899/136.8882/&base=std&ls=std&disp=1" },
  // 住吉漁港: 32.658, 130.627 から約6.5km
  "sumiyoshi-gyokou-uto-a10": { latitude: 32.7082, longitude: 130.592, basis: "住吉漁港（錨記号）、住吉神社の東側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/32.7036/130.5940/&base=std&ls=std&disp=1" },
  // 周防大島・外入漁港: 33.905, 132.378 から約4.8km
  "suooshima-tonyu-a9": { latitude: 33.8861, longitude: 132.3316, basis: "白木漁港（外入）（錨記号）の北の奥の岸壁、外入の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/33.8862/132.3344/&base=std&ls=std&disp=1" },
  // 周防大島久賀港堤防: 33.928, 132.182 から約8.3km
  "suou-oshima-kuka-port": { latitude: 33.9492, longitude: 132.2682, basis: "久賀港（錨記号）の東側、防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/33.9489/132.2661/&base=std&ls=std&disp=1" },
  // 須佐漁港: 34.62698, 131.598033 から約0.6km
  "susa-gyokou-yamaguchi-w6": { latitude: 34.6225, longitude: 131.6008, basis: "須佐漁港（錨記号）の南側の岸壁、須佐駅の西", sourceUrl: "https://maps.gsi.go.jp/#14/34.6239/131.6237/&base=std&ls=std&disp=1" },
  // すさみ漁港: 33.553, 135.502 から約1.1km
  "susami-gyoko-detail": { latitude: 33.5491, longitude: 135.4914, basis: "周参見漁港（錨記号）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.5618/135.4637/&base=std&ls=std&disp=1" },
  // 周参見（すさみ）川河口: 33.557, 135.5 から約1.2km
  "susami-kawakakou": { latitude: 33.5479, longitude: 135.493, basis: "地理院の地名検索『周参見』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=周参見" },
  // すさみ港: 33.5467, 135.4967 から約0.6km
  "susami-port": { latitude: 33.5491, longitude: 135.4914, basis: "周参見漁港（錨記号）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.5618/135.4637/&base=std&ls=std&disp=1" },
  // 裾花川・戸隠エリア: 36.731, 138.082 から約6.9km
  "susobana-togakushi-nagano": { latitude: 36.6692, longitude: 138.0717, basis: "戸隠祖山の裾花川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/36.6688/138.0711/&base=std&ls=std&disp=1" },
  // 珠洲・見附島海岸: 37.458, 137.268 から約7.1km
  "suzu-mitsukejima-kaigan-a13": { latitude: 37.3969, longitude: 137.2443, basis: "見附島の正面の浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/37.4014/137.2409/&base=std&ls=std&disp=1" },
  // 鈴鹿港堤防: 34.9189, 136.5812 から約6.0km
  "suzuka-ko-teibo": { latitude: 34.8858, longitude: 136.6333, basis: "鈴鹿漁港（錨記号）の西側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.8800/136.6290/&base=std&ls=std&disp=1" },
  // 立谷沢川: 38.733, 139.953 から約12.6km
  "tachiyazawagawa6": { latitude: 38.6307, longitude: 140.0156, basis: "地理院の地名検索『立谷沢川』の点のうち大字立谷沢の点", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=立谷沢川" },
  // 只見川（只見・金山）: 37.35, 139.5833 から約24.1km
  "tadamigawa-tadami": { latitude: 37.3419, longitude: 139.3109, basis: "地理院の地名検索『只見川公園』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=只見川" },
  // 只見川: 37.353, 139.683 から約31.1km
  "tadamigawa-tsuri6": { latitude: 37.3757, longitude: 139.3322, basis: "地理院の地名検索『只見川』（只見町の点）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=只見川" },
  // 大樹町旭浜海岸: 42.465, 143.309 から約8.3km
  "taiki-asahihama-surf-a10": { latitude: 42.4237, longitude: 143.3938, basis: "旭浜の集落の前、旭浜の港のすぐ北の砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/42.4339/143.3969/&base=std&ls=std&disp=1" },
  // 大樹町歴舟川河口: 42.485, 143.278 から約11.7km
  "taiki-rekifune-river-a12": { latitude: 42.4438, longitude: 143.4093, basis: "地図の歴舟橋から下った川の河口", sourceUrl: "https://maps.gsi.go.jp/#14/42.4339/143.3969/&base=std&ls=std&disp=1" },
  // 間人漁港: 35.746, 135.08 から約1.4km
  "taiza-gyokou-kyoto": { latitude: 35.7397, longitude: 135.0935, basis: "間人漁港（錨記号）の東側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.7290/135.0940/&base=std&ls=std&disp=1" },
  // 田島・横島（内海大橋付近）: 34.327, 133.326 から約5.1km
  "tajima-yokoshima-utsumi-c8": { latitude: 34.3726, longitude: 133.3189, basis: "内海大橋の南の橋詰（内海町の田島側、幸崎）の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.3767/133.3214/&base=std&ls=std&disp=1" },
  // 田島・横島: 34.33, 133.32 から約2.1km
  "tajima-yokoshima-w6": { latitude: 34.3427, longitude: 133.3024, basis: "田島の南の岬の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.3719/133.2972/&base=std&ls=std&disp=1" },
  // 高梁川下流（倉敷〜総社）: 34.5683, 133.7541 から約7.6km
  "takahashigawa-lower-unagi": { latitude: 34.6319, longitude: 133.7243, basis: "地理院の地名検索「高梁川橋」。総社市清音古地から1.0km", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=高梁川" },
  // 高松市女木島港: 34.372, 134.032 から約2.7km
  "takamatsu-megijima-port": { latitude: 34.3893, longitude: 134.0527, basis: "女木港（錨記号）の岸壁、東浦の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.4098/134.0547/&base=std&ls=std&disp=1" },
  // 高松市男木島港: 34.402, 134.012 から約4.4km
  "takamatsu-ogijima-port": { latitude: 34.4204, longitude: 134.0544, basis: "男木港（錨記号）の岸壁、男木町の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.4098/134.0547/&base=std&ls=std&disp=1" },
  // 高見島周辺護岸: 34.246, 133.71 から約7.5km
  "takamijima-gogan-kagawa": { latitude: 34.3096, longitude: 133.6822, basis: "高見港（錨記号）の岸壁、浜の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.3100/133.6816/&base=std&ls=std&disp=1" },
  // 高砂港曽根護岸: 34.732, 134.802 から約4.8km
  "takasago-sone-gogan-a12": { latitude: 34.7613, longitude: 134.7638, basis: "東播磨港（曽根）（錨記号）の北側、曽根町の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.7602/134.7612/&base=std&ls=std&disp=1" },
  // 高島漁港: 32.644, 129.754 から約1.5km
  "takashima-gyokou-nagasaki": { latitude: 32.6569, longitude: 129.7566, basis: "高島港（錨記号）の西側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/32.6575/129.7601/&base=std&ls=std&disp=1" },
  // 鷹巣漁港: 36.082, 135.973 から約9.4km
  "takasu-gyoko-fukui": { latitude: 36.1295, longitude: 136.0594, basis: "鷹巣漁港（錨記号）の岸壁、蓑町の前", sourceUrl: "https://maps.gsi.go.jp/#14/36.1209/136.0733/&base=std&ls=std&disp=1" },
  // 鷹巣海水浴場横堤防: 36.102, 136.008 から約6.3km
  "takasu-teibou": { latitude: 36.1328, longitude: 136.0674, basis: "浜住町の砂浜の西の端", sourceUrl: "https://maps.gsi.go.jp/#14/36.1209/136.0733/&base=std&ls=std&disp=1" },
  // 竹岡港: 35.1812, 139.8155 から約4.0km
  "takeoka-port": { latitude: 35.2085, longitude: 139.8444, basis: "竹岡の集落の前の港の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.1786/139.8420/&base=std&ls=std&disp=1" },
  // 多古鼻: 35.56, 133.01 から約8.2km
  "takonohana-shimane-w6": { latitude: 35.6016, longitude: 133.0847, basis: "多古鼻の西の先", sourceUrl: "https://maps.gsi.go.jp/#14/35.6017/133.0844/&base=std&ls=std&disp=1" },
  // 多摩川 丸子橋付近: 35.587, 139.663 から約0.6km
  "tamagawa-maruko-bashi": { latitude: 35.585, longitude: 139.6697, basis: "丸子橋のすぐ下流、多摩川の東京側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.5843/139.6674/&base=std&ls=std&disp=1" },
  // 玉原湖（たんばらダム湖）: 36.798, 139.088 から約3.1km
  "tambarako-dam-a12": { latitude: 36.7799, longitude: 139.0622, basis: "玉原湖の東岸寄りの湖面", sourceUrl: "https://maps.gsi.go.jp/#14/36.7980/139.0880/&base=std&ls=std&disp=1" },
  // 太良町竹崎漁港: 33.027, 130.194 から約8.4km
  "tara-takezaki-gyokou": { latitude: 32.9541, longitude: 130.2185, basis: "道越漁港（竹崎）（錨記号）の岸壁、大浦甲", sourceUrl: "https://maps.gsi.go.jp/#14/32.9557/130.2193/&base=std&ls=std&disp=1" },
  // 田老漁港: 39.753545, 141.99982 から約2.8km
  "taro-gyokou6": { latitude: 39.7356, longitude: 141.9763, basis: "田老漁港（錨記号）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/39.7401/141.9778/&base=std&ls=std&disp=1" },
  // 垂水漁港: 34.631, 135.052 から約0.5km
  "tarumi-gyoko": { latitude: 34.6269, longitude: 135.0544, basis: "垂水漁港（錨記号）の奥の岸壁、平磯側", sourceUrl: "https://maps.gsi.go.jp/#14/34.6301/135.0636/&base=std&ls=std&disp=1" },
  // 田島・横島海岸: 34.335, 133.329 から約2.6km
  "tashima-yokoshima-kaigan": { latitude: 34.3427, longitude: 133.3024, basis: "田島の南の岬の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.3719/133.2972/&base=std&ls=std&disp=1" },
  // 南会津・舘岩川: 37.15, 139.6333 から約10.4km
  "tateiwa-gawa-minamiaizu": { latitude: 37.0882, longitude: 139.5457, basis: "地理院の地名検索『舘岩川』（旧舘岩村の中心に近い戸中・松戸原の間の点）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=舘岩川" },
  // 蓼科湖: 36.078, 138.298 から約4.8km
  "tateshinako-fishing-a12": { latitude: 36.0504, longitude: 138.2575, basis: "地理院の地名検索『蓼科湖』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=蓼科湖" },
  // 竜串漁港: 32.785, 132.825 から約3.9km
  "tatsukushi-gyokou-a13": { latitude: 32.7864, longitude: 132.8665, basis: "竜串の集落の南東、灯台記号のある防波堤の内側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/32.7889/132.8707/&base=std&ls=std&disp=1" },
  // 俵ヶ浦漁港: 33.145, 129.655 から約3.4km
  "tawaregaura-gyokou-a13": { latitude: 33.1173, longitude: 129.671, basis: "俵ヶ浦の湾の奥の西側、小さな港の岸", sourceUrl: "https://maps.gsi.go.jp/#14/33.1163/129.6751/&base=std&ls=std&disp=1" },
  // 天川・洞川渓流: 34.251, 135.843 から約4.3km
  "tenkawa-dorogawa-keiryu-a11": { latitude: 34.2684, longitude: 135.8843, basis: "洞川の集落の東を流れる山上川の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.2483/135.9177/&base=std&ls=std&disp=1" },
  // 天王グリーンランド周辺海岸: 39.824, 139.984 から約3.6km
  "tenno-greenland-beach-a10": { latitude: 39.8547, longitude: 139.9989, basis: "天王グリーンランドの海側の砂浜の波打ち際（東北自然歩道が海に出る所）", sourceUrl: "https://maps.gsi.go.jp/#14/39.8513/140.0175/&base=std&ls=std&disp=1" },
  // 男鹿川（日光市）: 36.9267, 139.7481 から約7.9km
  "tochigi-ojikagawa-stream": { latitude: 36.9809, longitude: 139.6907, basis: "地理院の地名検索『男鹿川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=男鹿川" },
  // 戸口港護岸: 32.655, 130.605 から約6.3km
  "toguchi-kou-gogan-a13": { latitude: 32.6671, longitude: 130.5398, basis: "戸口町の川口の北側の護岸、船だまりの入口", sourceUrl: "https://maps.gsi.go.jp/#14/32.6789/130.5577/&base=std&ls=std&disp=1" },
  // 土肥港: 34.9167, 138.7833 から約0.7km
  "toi-kou": { latitude: 34.9123, longitude: 138.7892, basis: "土肥港の防波堤（灯台のある堤防）の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.9112/138.7876/&base=std&ls=std&disp=1" },
  // 串間・都井岬: 31.37, 131.32 から約2.6km
  "toimisaki-kushima-w6": { latitude: 31.364, longitude: 131.3466, basis: "都井岬の先端、都井岬灯台の南側の海ぎわ", sourceUrl: "https://maps.gsi.go.jp/#14/31.3670/131.3457/&base=std&ls=std&disp=1" },
  // 穴吹川上流: 33.9689, 134.0342 から約11.6km
  "tokushima-anabukigawa-upper-stream": { latitude: 34.0068, longitude: 134.1514, basis: "穴吹町口山（宮内）を流れる穴吹川", sourceUrl: "https://maps.gsi.go.jp/#14/34.0300/134.1614/&base=std&ls=std&disp=1" },
  // 北浅川恩方ます釣場: 35.66272, 139.227768 から約1.2km
  "tokyo-hachioji-kitaasakawa-ongata-masu-tsuriba": { latitude: 35.6703, longitude: 139.2183, basis: "上恩方町の中心部、浅川が曲がる所の河川敷（川沿いに小さな池と水路の形がある）", sourceUrl: "https://maps.gsi.go.jp/#14/35.6715/139.2169/&base=std&ls=std&disp=1" },
  // 苫小牧東港フェリーターミナル周辺: 42.613, 141.802 から約1.6km
  "tomakomai-east-ferry": { latitude: 42.605, longitude: 141.8186, basis: "「フェリー発着所」の文字がある岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/42.6119/141.8672/&base=std&ls=std&disp=1" },
  // 苫小牧東港: 42.635, 141.754 から約6.3km
  "tomakomai-higashi-ko": { latitude: 42.605, longitude: 141.8186, basis: "東港の浜厚真側、フェリー発着所の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/42.6119/141.8672/&base=std&ls=std&disp=1" },
  // 苫小牧西港: 42.6289, 141.7181 から約7.0km
  "tomakomai-nishi-port": { latitude: 42.637, longitude: 141.6337, basis: "苫小牧港の西港、入船町一丁目の岸壁、フェリー発着所の西", sourceUrl: "https://maps.gsi.go.jp/#14/42.6321/141.6284/&base=std&ls=std&disp=1" },
  // 苫小牧勇払マリーナ周辺: 42.628, 141.745 から約1.1km
  "tomakomai-yufutsu-marina-a13": { latitude: 42.6225, longitude: 141.7334, basis: "勇払の市街の南東、勇払橋の西にある港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/42.6386/141.7065/&base=std&ls=std&disp=1" },
  // 泊港: 35.505, 134.019 から約7.5km
  "tomari-kou-tottori-w6": { latitude: 35.5143, longitude: 133.9365, basis: "泊漁港（錨記号）の南側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.5131/133.9425/&base=std&ls=std&disp=1" },
  // 富海漁港: 34.023, 131.617 から約3.5km
  "tominoumi-gyokou-a11": { latitude: 34.0466, longitude: 131.6418, basis: "富海駅の東、西町の前の突堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.0485/131.6389/&base=std&ls=std&disp=1" },
  // 利根大堰（行田・邑楽地区）: 36.198, 139.528 から約5.0km
  "tone-ozeki-gyoda-ora-a12": { latitude: 36.1877, longitude: 139.4736, basis: "須加の武蔵大橋に沿って川をせき止める堰の、行田市側の端", sourceUrl: "https://maps.gsi.go.jp/#14/36.1837/139.4858/&base=std&ls=std&disp=1" },
  // 唐丹漁港: 39.208, 141.865 から約2.3km
  "toni-gyokou6": { latitude: 39.2086, longitude: 141.8913, basis: "唐丹漁港（錨記号）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/39.2057/141.8711/&base=std&ls=std&disp=1" },
  // 鳥飼漁港: 34.285, 134.635 から約14.5km
  "torikai-gyoko": { latitude: 34.3746, longitude: 134.7503, basis: "五色町鳥飼浦の二重の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.3670/134.7557/&base=std&ls=std&disp=1" },
  // 土佐清水市・足摺港堤防: 32.728, 132.955 から約4.9km
  "tosashimizu-ashizuri-kou": { latitude: 32.723, longitude: 133.007, basis: "足摺岬の集落の南西、灯台記号のある小さな港の岸壁（長碆の東）", sourceUrl: "https://maps.gsi.go.jp/#14/32.7266/133.0117/&base=std&ls=std&disp=1" },
  // 答志島漁港: 34.528, 136.845 から約5.2km
  "toshijima-gyoko": { latitude: 34.5313, longitude: 136.9019, basis: "答志漁港（錨記号）の岸壁、答志町の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.5212/136.8832/&base=std&ls=std&disp=1" },
  // 答志島桃取漁港: 34.529, 136.852 から約1.7km
  "toshijima-momotori-a10": { latitude: 34.5138, longitude: 136.8525, basis: "桃取漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.5212/136.8832/&base=std&ls=std&disp=1" },
  // 土々呂漁港: 32.578, 131.683 から約7.5km
  "totoro-gyokou-a10": { latitude: 32.5105, longitude: 131.6837, basis: "土々呂漁港（錨記号）、土々呂町三丁目の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/32.5120/131.6823/&base=std&ls=std&disp=1" },
  // 十津川・瀞峡エリア: 33.979, 135.743 から約15.0km
  "totsukawa-dorokyo-a11": { latitude: 33.9059, longitude: 135.8797, basis: "地理院の地名検索『瀞八丁』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=瀞八丁" },
  // 十津川・瀞峡: 34.103, 135.726 から約26.1km
  "totsukawa-dorokyo-k8": { latitude: 33.9059, longitude: 135.8797, basis: "地理院の地名検索『瀞八丁』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=瀞八丁" },
  // 十津川 上湯川エリア: 34.096, 135.712 から約19.4km
  "totsukawa-kamiyukawa": { latitude: 33.9281, longitude: 135.6561, basis: "上湯川の集落のすぐ南の上湯川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/33.9278/135.7061/&base=std&ls=std&disp=1" },
  // 十津川: 34.105, 135.725 から約17.2km
  "totsukawa-nara-add3": { latitude: 33.961, longitude: 135.7943, basis: "地理院の地名検索『十津川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=十津川" },
  // 十津川折立渓谷: 34.065, 135.735 から約12.8km
  "totsukawa-oridate-a13": { latitude: 33.961, longitude: 135.7943, basis: "地理院の地名検索『十津川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=十津川" },
  // 十津川（熊野川上流）: 34.0978, 135.7156 から約16.9km
  "totsukawa-river": { latitude: 33.961, longitude: 135.7943, basis: "地理院の地名検索『十津川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=十津川" },
  // 十和田湖（子ノ口）: 40.4539, 140.8711 から約6.1km
  "towadako-west-konokuchi": { latitude: 40.4788, longitude: 140.9358, basis: "地理院の地名検索『子ノ口』(子ノ口港 140.9358,40.4788)", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=子ノ口" },
  // 有峰湖: 36.4722, 137.3953 から約3.9km
  "toyama-arimine-lake": { latitude: 36.4704, longitude: 137.4391, basis: "地理院の地名検索『有峰湖』。富山県公式観光サイトで有峰ダムは富山市有峰", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=有峰湖" },
  // 遠山川・南信濃エリア: 35.314, 137.932 から約1.0km
  "toyamagawa-minamishinshu": { latitude: 35.315, longitude: 137.9207, basis: "地理院の地名検索『遠山川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=遠山川" },
  // 豊川上流（鳳来峡）: 34.9667, 137.5833 から約5.4km
  "toyogawa-upper-horai": { latitude: 34.9224, longitude: 137.5584, basis: "長篠城跡の南、宇連川との合流点のすぐ上の豊川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/34.9586/137.5490/&base=std&ls=std&disp=1" },
  // 豊橋・前芝漁港: 34.738, 137.308 から約5.5km
  "toyohashi-maeshiba-gyokou-a13": { latitude: 34.7809, longitude: 137.3378, basis: "前芝町の南、豊川河口の小さい船だまりの岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.7808/137.3318/&base=std&ls=std&disp=1" },
  // 豊平川: 43.0083, 141.1667 から約4.8km
  "toyohiragawa-trout": { latitude: 42.965, longitude: 141.1628, basis: "定山渓温泉の温泉街を流れる豊平川", sourceUrl: "https://maps.gsi.go.jp/#14/42.9655/141.1600/&base=std&ls=std&disp=1" },
  // 椿泊港: 33.83, 134.73 から約2.1km
  "tsubakidomari-kou-w6": { latitude: 33.8436, longitude: 134.7136, basis: "椿泊の集落の前の岸壁、郵便局の南", sourceUrl: "https://maps.gsi.go.jp/#14/33.8447/134.7089/&base=std&ls=std&disp=1" },
  // 津保川・美濃加茂エリア: 35.489, 137.028 から約8.3km
  "tsubogawa-minokamo-gifu": { latitude: 35.4672, longitude: 136.9405, basis: "地理院の地名検索『津保川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=津保川" },
  // 付知川: 35.661, 137.381 から約5.8km
  "tsukechigawa-gifu": { latitude: 35.6416, longitude: 137.44, basis: "道の駅のそば、若宮大橋の付知川の水面（付知町）", sourceUrl: "https://maps.gsi.go.jp/#14/35.6329/137.4505/&base=std&ls=std&disp=1" },
  // 付知川（中津川地区）: 35.625, 137.425 から約2.3km
  "tsukechigawa-nakatsugawa-a11": { latitude: 35.6416, longitude: 137.44, basis: "道の駅のそば、若宮大橋の付知川の水面（付知町）", sourceUrl: "https://maps.gsi.go.jp/#14/35.6329/137.4505/&base=std&ls=std&disp=1" },
  // 筑波山麓桜川: 36.273, 140.103 から約10.1km
  "tsukuba-sakuragawa6": { latitude: 36.3633, longitude: 140.109, basis: "岩瀬の街の桜川、岩瀬駅の北の橋", sourceUrl: "https://maps.gsi.go.jp/#14/36.3721/140.0565/&base=std&ls=std&disp=1" },
  // つくば・牛久沼西岸: 35.972, 140.068 から約5.2km
  "tsukuba-ushikunuma-west-a13": { latitude: 35.9513, longitude: 140.1193, basis: "つくば市富士見台の前の牛久沼の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.9505/140.1170/&base=std&ls=std&disp=1" },
  // 爪木崎: 34.642, 138.978 から約2.0km
  "tsumekizaki": { latitude: 34.6583, longitude: 138.9869, basis: "爪木崎の灯台の南、岬の先の磯", sourceUrl: "https://maps.gsi.go.jp/#14/34.6576/138.9867/&base=std&ls=std&disp=1" },
  // 常石港護岸: 34.368, 133.285 から約2.0km
  "tsuneishi-kou-gogan-a13": { latitude: 34.3841, longitude: 133.2952, basis: "常石造船所と東の造船所の間、西組の小さな港の護岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.3719/133.2972/&base=std&ls=std&disp=1" },
  // 敦賀色浜: 35.718, 136.052 から約2.2km
  "tsuruga-irohama-fukui": { latitude: 35.7312, longitude: 136.0341, basis: "色浜の集落の前の岸、寺と神社の北の小さな突堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.7161/136.0272/&base=std&ls=std&disp=1" },
  // 敦賀・手港: 35.738, 136.062 から約3.5km
  "tsuruga-te-kou": { latitude: 35.7125, longitude: 136.0394, basis: "手の集落の前の船着き場の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.7161/136.0272/&base=std&ls=std&disp=1" },
  // 鶴見漁港: 33.026, 131.934 から約8.9km
  "tsurumi-gyokou-saiki-a12": { latitude: 32.9498, longitude: 131.9628, basis: "松浦漁港（錨記号）、沖松浦の北ノ浦の防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/32.9455/131.9651/&base=std&ls=std&disp=1" },
  // 鶴見半島梶寄港: 33.012, 132.005 から約9.5km
  "tsurumi-kajiyose-port": { latitude: 32.9451, longitude: 132.0676, basis: "梶寄の集落の前の港の岸壁（灯台のある防波堤の内側）", sourceUrl: "https://maps.gsi.go.jp/#14/32.9429/132.0709/&base=std&ls=std&disp=1" },
  // 鶴岡市加茂港南堤防: 38.768, 139.702 から約2.4km
  "tsuruoka-kamo-south-breakwater-a12": { latitude: 38.7636, longitude: 139.7292, basis: "加茂港の南側（今泉の側）から北へ延びる防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/38.7679/139.7280/&base=std&ls=std&disp=1" },
  // 鶴岡市小波渡漁港堤防: 38.725, 139.655 から約3.8km
  "tsuruoka-kobato-breakwater-a12": { latitude: 38.6919, longitude: 139.6433, basis: "小波渡の集落の西の港の堤防の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/38.6820/139.6354/&base=std&ls=std&disp=1" },
  // 酒田市大山川河口（赤川合流点）: 38.825, 139.758 から約5.1km
  "tsuruoka-oyamagawa-river-a12": { latitude: 38.8396, longitude: 139.8136, basis: "大山川が赤川に合流する所、小浜の東の水面", sourceUrl: "https://maps.gsi.go.jp/#14/38.8409/139.8120/&base=std&ls=std&disp=1" },
  // 鶴岡市由良海岸堤防: 38.758, 139.712 から約4.8km
  "tsuruoka-yura-breakwater-a12": { latitude: 38.7206, longitude: 139.6841, basis: "由良漁港（錨記号）の東の奥の岸。白山島を望む小さな堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/38.7133/139.6753/&base=std&ls=std&disp=1" },
  // 鶴岡市由良海岸: 38.768, 139.723 から約5.9km
  "tsuruoka-yura-coast": { latitude: 38.7224, longitude: 139.6876, basis: "白山島の東側、由良の集落の前の砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/38.7133/139.6753/&base=std&ls=std&disp=1" },
  // 津和野川: 34.57, 131.773 から約11.3km
  "tsuwanogawa-shimane-w7": { latitude: 34.4686, longitude: 131.7773, basis: "津和野の町なか、後田の東を流れる川", sourceUrl: "https://maps.gsi.go.jp/#14/34.4673/131.7709/&base=std&ls=std&disp=1" },
  // 鵜原海岸（理想郷磯）: 35.137, 140.3275 から約4.8km
  "ubara-coast": { latitude: 35.1325, longitude: 140.2754, basis: "鵜原の明神岬の磯", sourceUrl: "https://maps.gsi.go.jp/#14/35.1441/140.2761/&base=std&ls=std&disp=1" },
  // 宇部市床波漁港: 33.942, 131.342 から約3.4km
  "ube-tokonami-port": { latitude: 33.9494, longitude: 131.3065, basis: "床波漁港（錨記号）の西側の岸壁、床波駅の南東", sourceUrl: "https://maps.gsi.go.jp/#14/33.9513/131.3075/&base=std&ls=std&disp=1" },
  // 内海港: 31.756815, 131.473253 から約0.2km
  "uchiumi-kou-miyazaki": { latitude: 31.7586, longitude: 131.4748, basis: "内海港（錨記号）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/31.7496/131.4725/&base=std&ls=std&disp=1" },
  // 日南・鵜戸漁港: 31.59, 131.44 から約6.6km
  "udo-gyokou-nichinan-w6": { latitude: 31.6467, longitude: 131.4604, basis: "鵜戸の集落の東の小さな港の岸（鵜戸崎の西側）", sourceUrl: "https://maps.gsi.go.jp/#14/31.6505/131.4668/&base=std&ls=std&disp=1" },
  // 有家漁港: 40.348, 141.708 から約7.2km
  "uge-port-a11": { latitude: 40.3155, longitude: 141.7812, basis: "有家川の河口の北側の小さな港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/40.3181/141.7650/&base=std&ls=std&disp=1" },
  // 宇久井漁港: 33.625, 135.942 から約4.5km
  "ugui-gyokou-a12": { latitude: 33.6562, longitude: 135.9726, basis: "宇久井港（錨記号）の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/33.6607/135.9661/&base=std&ls=std&disp=1" },
  // 梅田湖: 36.458, 139.293 から約11.3km
  "umedako-tsuri6": { latitude: 36.4831, longitude: 139.4149, basis: "梅田湖の湖面", sourceUrl: "https://maps.gsi.go.jp/#14/36.5043/139.4040/&base=std&ls=std&disp=1" },
  // 魚住漁港: 34.647, 134.918 から約4.4km
  "uozumi-gyoko": { latitude: 34.6841, longitude: 134.9006, basis: "魚住町中尾、住吉神社の南の小さい港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.7041/134.8676/&base=std&ls=std&disp=1" },
  // 十六島鼻磯: 35.481, 132.724 から約1.3km
  "uppurui-iso-a11": { latitude: 35.4696, longitude: 132.7278, basis: "十六島鼻の西の先端、灯台のそば", sourceUrl: "https://maps.gsi.go.jp/#14/35.4593/132.7409/&base=std&ls=std&disp=1" },
  // 十六島風車公園下: 35.428, 132.71 から約4.9km
  "upurui-fusha-shimane-w7": { latitude: 35.4665, longitude: 132.7352, basis: "十六島町の岬（十六島鼻）の南側の海岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.4657/132.7481/&base=std&ls=std&disp=1" },
  // 裏磐梯桧原湖南岸: 37.688, 140.058 から約4.4km
  "urabandai-hibarako-south-a12": { latitude: 37.6482, longitude: 140.0587, basis: "桧原湖の南端の岸、国道459号の北", sourceUrl: "https://maps.gsi.go.jp/#14/37.6550/140.0600/&base=std&ls=std&disp=1" },
  // うるま市海中道路: 26.352, 127.879 から約5.1km
  "uruma-kaichu-road": { latitude: 26.3317, longitude: 127.9252, basis: "海中道路の中ほどの道路の岸", sourceUrl: "https://maps.gsi.go.jp/#14/26.3322/127.9252/&base=std&ls=std&disp=1" },
  // 牛堀地区・霞ヶ浦: 35.977, 140.429 から約7.3km
  "ushibori-kasumigaura-a9": { latitude: 35.962, longitude: 140.5081, basis: "北利根橋の北、牛堀側の霞ヶ浦の出口の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.9612/140.5162/&base=std&ls=std&disp=1" },
  // 牛久沼（茨城県）: 35.9712, 140.1183 から約2.9km
  "ushikunuma-raigyo": { latitude: 35.9462, longitude: 140.1284, basis: "地理院の地名検索『牛久沼』（龍ケ崎市佐貫町から0.1km）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=牛久沼" },
  // 牛久沼: 35.933, 140.083 から約4.6km
  "ushikunuma-tsuri6": { latitude: 35.9381, longitude: 140.1335, basis: "牛久沼の南東の岸、佐貫町の北の水際", sourceUrl: "https://maps.gsi.go.jp/#14/35.9462/140.1284/&base=std&ls=std&disp=1" },
  // 後潟漁港: 40.948, 140.685 から約2.3km
  "ushirogata-port-a11": { latitude: 40.9327, longitude: 140.6657, basis: "後潟漁港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/40.9338/140.6641/&base=std&ls=std&disp=1" },
  // 碓氷川（安中）: 36.3333, 138.8833 から約15.5km
  "usuigawa-annaka": { latitude: 36.3544, longitude: 138.7123, basis: "坂本の碓氷川（碓氷湖の坂本ダムの下流）", sourceUrl: "https://maps.gsi.go.jp/#14/36.3761/138.6882/&base=std&ls=std&disp=1" },
  // 歌津泊漁港: 38.756, 141.522 から約6.6km
  "utatsu-tomari-port-a10": { latitude: 38.7032, longitude: 141.558, basis: "泊漁港（歌津）（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/38.7051/141.5376/&base=std&ls=std&disp=1" },
  // 宇土長浜港: 32.682, 130.634 から約6.8km
  "uto-nagahama-kou-a12": { latitude: 32.6938, longitude: 130.5623, basis: "長浜漁港（錨記号）の岸壁、長浜の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/32.6789/130.5577/&base=std&ls=std&disp=1" },
  // 美ヶ原高原・三城牧場付近の渓流: 36.208, 138.118 から約1.4km
  "utsukushigahara-sanjo-keiryuu-a12": { latitude: 36.2097, longitude: 138.1031, basis: "三城牧場の北を流れる沢、道が渡る所", sourceUrl: "https://maps.gsi.go.jp/#14/36.2073/138.1046/&base=std&ls=std&disp=1" },
  // 内海大橋下護岸: 34.353, 133.263 から約5.6km
  "utsumi-ohashi-gogan-a11": { latitude: 34.3728, longitude: 133.3194, basis: "内海大橋の田島側のたもとの岸、幸崎の北", sourceUrl: "https://maps.gsi.go.jp/#14/34.3719/133.2972/&base=std&ls=std&disp=1" },
  // 内海港堤防: 34.691, 136.952 から約9.9km
  "utumi-ko-teibo": { latitude: 34.7382, longitude: 136.8606, basis: "千鳥ヶ浜の西端、内海の船だまりの防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.7347/136.8660/&base=std&ls=std&disp=1" },
  // 和田漁港: 35.525, 135.53 から約5.3km
  "wada-gyoko-takahama": { latitude: 35.4961, longitude: 135.5772, basis: "和田港（錨記号）の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.4958/135.5836/&base=std&ls=std&disp=1" },
  // 和田長浜海岸: 35.173, 139.592 から約2.9km
  "wadanagahama": { latitude: 35.1892, longitude: 139.6165, basis: "三浦ふれあいの村の南、円徳寺の西の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/35.1763/139.6338/&base=std&ls=std&disp=1" },
  // 和田浦漁港: 34.9688, 139.992 から約7.7km
  "wadaura-gyoko6": { latitude: 35.0362, longitude: 140.0131, basis: "和田漁港（錨記号）の奥の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.0434/140.0169/&base=std&ls=std&disp=1" },
  // 若狭・田烏漁港: 35.528, 135.778 から約5.1km
  "wakasa-tagarasu-gyokou-a13": { latitude: 35.5386, longitude: 135.8331, basis: "田烏の集落の前、入り江の北側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.5587/135.8271/&base=std&ls=std&disp=1" },
  // 若狭高浜海釣り公園: 35.52, 135.535 から約3.0km
  "wakasa-takahama-umizuri": { latitude: 35.4944, longitude: 135.5464, basis: "高浜町塩土の北の角、鷹島の方へ出る防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/35.4958/135.5836/&base=std&ls=std&disp=1" },
  // 日高川: 33.9267, 135.4408 から約12.0km
  "wakayama-hidakagawa-river": { latitude: 33.9612, longitude: 135.5642, basis: "龍神温泉のすぐ上流の日高川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/33.9611/135.5650/&base=std&ls=std&disp=1" },
  // 脇野沢漁港: 41.1448, 140.8267 から約0.3km
  "wakinosawa-gyoko": { latitude: 41.1431, longitude: 140.8233, basis: "脇野沢漁港の岸壁、脇野沢の市街の前", sourceUrl: "https://maps.gsi.go.jp/#14/41.1448/140.8267/&base=std&ls=std&disp=1" },
  // 脇田漁港: 33.915, 130.693 から約3.9km
  "wakita-gyokou": { latitude: 33.9343, longitude: 130.7289, basis: "脇田の集落の港の北側、灯台のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/33.9277/130.7194/&base=std&ls=std&disp=1" },
  // 渡良瀬遊水地水路: 36.2212, 139.7183 から約4.2km
  "watarase-canal-dojou": { latitude: 36.2394, longitude: 139.6771, basis: "渡良瀬遊水地の中、谷中湖の北の水路", sourceUrl: "https://maps.gsi.go.jp/#14/36.2389/139.6772/&base=std&ls=std&disp=1" },
  // 渡良瀬遊水地: 36.2333, 139.7 から約2.1km
  "watarase-yusuichi": { latitude: 36.2389, longitude: 139.6772, basis: "地理院の地名検索『渡良瀬遊水地』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=渡良瀬遊水地" },
  // 渡漁港: 35.518, 133.275 から約6.2km
  "watari-gyokou-sakaiminato-a13": { latitude: 35.5143, longitude: 133.2069, basis: "境港市渡町の集落の前、中海に面した船だまりの岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.5039/133.2128/&base=std&ls=std&disp=1" },
  // 養父・大屋川: 35.334, 134.764 から約11.0km
  "yabu-oyagawa-k8": { latitude: 35.3274, longitude: 134.6432, basis: "地理院の地名検索『大屋川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=大屋川" },
  // 矢作川河口堤防: 34.824, 137.001 から約2.8km
  "yahagigawa-kakou-teibo": { latitude: 34.8274, longitude: 136.9708, basis: "矢作川の河口の西岸、碧南市川口町の南の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.8207/136.9707/&base=std&ls=std&disp=1" },
  // 矢作川: 34.9556, 137.1722 から約10.4km
  "yahagigawa-river": { latitude: 35.0487, longitude: 137.1801, basis: "山室橋のすぐ下流の矢作川の水面（豊田市室町のそば）", sourceUrl: "https://maps.gsi.go.jp/#14/35.0487/137.1801/&base=std&ls=std&disp=1" },
  // 八幡野港: 34.895, 139.129 から約3.8km
  "yahawano-port": { latitude: 34.8689, longitude: 139.1022, basis: "八幡野の集落の前の港の岸壁、灯台のある防波堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/34.8934/139.1095/&base=std&ls=std&disp=1" },
  // 月山湖（寒河江ダム）: 38.3267, 140.0089 から約14.5km
  "yamagata-gassan-dam": { latitude: 38.4553, longitude: 140.0351, basis: "地理院の地名検索『寒河江ダム』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=寒河江ダム" },
  // 小国川（最上町）: 38.7372, 140.3006 から約12.8km
  "yamagata-ogunigawa-mogami-stream": { latitude: 38.7622, longitude: 140.4451, basis: "大堀の鵜杉の南の小国川の水面、鵜杉駅の近く", sourceUrl: "https://maps.gsi.go.jp/#14/38.7630/140.4443/&base=std&ls=std&disp=1" },
  // 山口市秋穂漁港: 33.972, 131.482 から約6.4km
  "yamaguchi-aio-port": { latitude: 34.0094, longitude: 131.4297, basis: "秋穂漁港（錨記号）の東側の岸壁、秋穂浦の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/34.0148/131.4529/&base=std&ls=std&disp=1" },
  // 山中湖・旭日丘ワンド: 35.412, 138.868 から約0.4km
  "yamanakako-asahigaoka-wand-a13": { latitude: 35.4091, longitude: 138.8703, basis: "山中湖の南岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.4246/138.8918/&base=std&ls=std&disp=1" },
  // 富士五湖・山中湖（バス釣り）: 35.4117, 138.8717 から約0.3km
  "yamanakako-bass": { latitude: 35.4089, longitude: 138.8717, basis: "山中湖の南岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.4246/138.8918/&base=std&ls=std&disp=1" },
  // 柳瀬川清瀬地区: 35.773, 139.513 から約1.6km
  "yanasegawa-kiyose6": { latitude: 35.7872, longitude: 139.5137, basis: "清瀬市中里の柳瀬川（市境の東岸側）", sourceUrl: "https://maps.gsi.go.jp/#14/35.7890/139.5237/&base=std&ls=std&disp=1" },
  // 野洲市吉川護岸: 35.068, 136.034 から約8.8km
  "yasu-yoshikawa-gogan-a12": { latitude: 35.1342, longitude: 135.9802, basis: "野洲市吉川の西側の湖岸（中主吉川公園の西）", sourceUrl: "https://maps.gsi.go.jp/#14/35.1232/135.9743/&base=std&ls=std&disp=1" },
  // 安田川: 33.525, 134.0167 から約10.4km
  "yasudagawa-river": { latitude: 33.4354, longitude: 133.9828, basis: "地理院の地名検索「安田川大橋」「安田川」、位置参照情報（安田町安田まで0.5km）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=安田川" },
  // 四日市港霞ふ頭護岸: 34.978, 136.601 から約5.1km
  "yokkaichi-kasumi-futo": { latitude: 34.992, longitude: 136.6546, basis: "四日市港の霞ふ頭、霞2丁目の霞大橋側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.9925/136.6590/&base=std&ls=std&disp=1" },
  // 横瀬川渓流: 35.978, 139.083 から約2.7km
  "yokozegawa-keiryu6": { latitude: 35.9781, longitude: 139.1133, basis: "横瀬の四番・二番のあたりを流れる横瀬川", sourceUrl: "https://maps.gsi.go.jp/#14/35.9687/139.1076/&base=std&ls=std&disp=1" },
  // 米子漁港: 39.067, 139.853 から約52.7km
  "yonago-yamagata-port-a10": { latitude: 38.6387, longitude: 139.5936, basis: "米子の集落の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/38.6316/139.5917/&base=std&ls=std&disp=1" },
  // 米代川上流: 40.2167, 140.4833 から約24.9km
  "yoneshirogawa-upper-trout": { latitude: 40.2134, longitude: 140.7768, basis: "地理院の地名検索『米代川』の点のうち鹿角市花輪の点", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=米代川" },
  // 養老川河口: 35.4348, 140.0312 から約12.3km
  "yorogawa-kakko6": { latitude: 35.5414, longitude: 140.0688, basis: "地理院の地名検索『養老川』の一番下流の点。市原市五井海岸・五井南海岸の隣で住所と合う", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=養老川" },
  // 鎧港: 35.655, 134.65 から約6.7km
  "yoroi-ko": { latitude: 35.6526, longitude: 134.5756, basis: "香住区鎧の入り江の港の岸壁、鎧駅の下", sourceUrl: "https://maps.gsi.go.jp/#14/35.6538/134.5491/&base=std&ls=std&disp=1" },
  // 余笹川: 37.02, 139.92 から約14.8km
  "yosasagawa-e8": { latitude: 37.1153, longitude: 140.0362, basis: "清森亭の東の余笹川の水面", sourceUrl: "https://maps.gsi.go.jp/#14/37.1195/140.0215/&base=std&ls=std&disp=1" },
  // 下関・吉母漁港: 34.08, 130.84 から約3.4km
  "yoshimo-gyokou-w6": { latitude: 34.0897, longitude: 130.8746, basis: "吉母の集落の西の端、黒島との間の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/34.0910/130.8775/&base=std&ls=std&disp=1" },
  // 吉野川（徳島県）: 34.0667, 134.0667 から約9.6km
  "yoshinogawa-ayu": { latitude: 34.0561, longitude: 134.17, basis: "穴吹橋の下の吉野川、穴吹駅の北東", sourceUrl: "https://maps.gsi.go.jp/#14/34.0582/134.1774/&base=std&ls=std&disp=1" },
  // 吉野川下流（徳島市〜石井町）: 34.0683, 134.5441 から約10.9km
  "yoshinogawa-lower-unagi": { latitude: 34.1049, longitude: 134.4346, basis: "地理院の地名検索『吉野川』の「吉野川」の点のうち、住所の高瀬に最も近いもの（高瀬の大字の点から1.6km、石井町藍畑から0.7km）", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=吉野川" },
  // 吉野川（徳島）: 33.9292, 133.9667 から約18.4km
  "yoshinogawa-tokushima": { latitude: 34.033, longitude: 133.811, basis: "地理院の地名検索『吉野川』の「吉野川」の点のうち、池田町マチのすぐ北（大字の点から0.6km）のもの", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=吉野川" },
  // 余笹川（那須町・伊王野地区）: 36.965, 140.065 から約6.3km
  "yozasagawa-nasu-iouno-a12": { latitude: 36.9514, longitude: 140.1342, basis: "沼野井の前の余笹川の水面、伊王野の西", sourceUrl: "https://maps.gsi.go.jp/#14/36.9675/140.1200/&base=std&ls=std&disp=1" },
  // 湧別漁港: 44.173, 143.568 から約7.8km
  "yubetsu-port-a10": { latitude: 44.2306, longitude: 143.6244, basis: "湧別漁港（錨記号）の岸壁、港町", sourceUrl: "https://maps.gsi.go.jp/#14/44.2298/143.6209/&base=std&ls=std&disp=1" },
  // 湯川（戦場ヶ原）: 36.785, 139.465 から約2.7km
  "yukawa-senjogahara-a11": { latitude: 36.7768, longitude: 139.436, basis: "地理院の地名検索『湯川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=湯川" },
  // 遊木漁港: 33.901, 136.158 から約3.0km
  "yuki-gyokou-kumano-a9": { latitude: 33.9255, longitude: 136.1724, basis: "遊木漁港（錨記号）の奥の岸、遊木町の集落の前", sourceUrl: "https://maps.gsi.go.jp/#14/33.9257/136.1794/&base=std&ls=std&disp=1" },
  // 弓ヶ浜: 34.612, 138.958 から約6.7km
  "yumigahama-beach": { latitude: 34.6344, longitude: 138.8905, basis: "弓ヶ浜の砂浜の中央、湊の前の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/34.6343/138.8902/&base=std&ls=std&disp=1" },
  // 弓ヶ浜海岸（南伊豆）: 34.618, 138.938 から約4.7km
  "yumigahama-kaigan-minamiizu-a12": { latitude: 34.6344, longitude: 138.8905, basis: "弓ヶ浜の砂浜の中央、湊の前の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/34.6343/138.8902/&base=std&ls=std&disp=1" },
  // 弓ヶ浜海岸: 35.499, 133.28 から約2.6km
  "yumigahama-kaigan-w7": { latitude: 35.5096, longitude: 133.255, basis: "弓ヶ浜（夜見ヶ浜）の文字の前の砂浜、境港市麦垣町の東", sourceUrl: "https://maps.gsi.go.jp/#14/35.5039/133.2128/&base=std&ls=std&disp=1" },
  // 弓ヶ浜海岸（境港側）: 35.509, 133.268 から約1.2km
  "yumigahama-sakaiminato": { latitude: 35.5096, longitude: 133.255, basis: "弓ヶ浜（夜見ヶ浜）の文字の前の砂浜、境港市麦垣町の東", sourceUrl: "https://maps.gsi.go.jp/#14/35.5039/133.2128/&base=std&ls=std&disp=1" },
  // 弓ヶ浜: 35.51, 133.33 から約6.3km
  "yumigahama-tottori-w6": { latitude: 35.4589, longitude: 133.3597, basis: "皆生温泉（四）の前の砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/35.4584/133.3576/&base=std&ls=std&disp=1" },
  // 湯西川: 36.9333, 139.6167 から約4.3km
  "yunishigawa": { latitude: 36.9701, longitude: 139.6007, basis: "地理院の地名検索『湯西川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=湯西川" },
  // 湯西川（湯西川温泉）: 36.931, 139.608 から約4.4km
  "yunishigawa-onsen": { latitude: 36.9701, longitude: 139.6007, basis: "地理院の地名検索『湯西川』", sourceUrl: "https://msearch.gsi.go.jp/address-search/AddressSearch?q=湯西川" },
  // 湯の児温泉護岸: 32.177, 130.392 から約6.6km
  "yunoko-onsen-gogan-a11": { latitude: 32.2331, longitude: 130.4155, basis: "湯の児温泉の温泉街の前の護岸", sourceUrl: "https://maps.gsi.go.jp/#14/32.2331/130.4175/&base=std&ls=std&disp=1" },
  // 由良漁港: 34.264, 134.94 から約3.1km
  "yura-gyokou-awaji-a11": { latitude: 34.2914, longitude: 134.9466, basis: "由良2丁目の前の岸壁、由良港（錨記号）の西側", sourceUrl: "https://maps.gsi.go.jp/#14/34.2927/134.9440/&base=std&ls=std&disp=1" },
  // 由良漁港: 35.514, 133.791 から約3.6km
  "yura-gyokou-hokuei-a11": { latitude: 35.4979, longitude: 133.7561, basis: "由良川の河口、由良宿の対岸寄りの船着き場", sourceUrl: "https://maps.gsi.go.jp/#14/35.4946/133.7282/&base=std&ls=std&disp=1" },
  // 由良漁港（鳥取）: 35.493, 133.823 から約6.1km
  "yura-port-tottori": { latitude: 35.4979, longitude: 133.7561, basis: "由良川の河口、由良宿の対岸寄りの船着き場", sourceUrl: "https://maps.gsi.go.jp/#14/35.4946/133.7282/&base=std&ls=std&disp=1" },
  // 由良川: 35.2981, 135.2456 から約1.8km
  "yuragawa-river": { latitude: 35.2995, longitude: 135.2651, basis: "綾部駅の東、丹波大橋の西のたもとの由良川の岸", sourceUrl: "https://maps.gsi.go.jp/#14/35.2981/135.2456/&base=std&ls=std&disp=1" },
  // 湯梨浜町泊漁港: 35.49, 133.862 から約7.3km
  "yurihama-tomari-port": { latitude: 35.5143, longitude: 133.9365, basis: "泊漁港（錨記号）の南側の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/35.5131/133.9425/&base=std&ls=std&disp=1" },
  // 由利本荘市松ヶ崎漁港: 39.438, 140.018 から約7.8km
  "yurihonjo-matsugasaki-port-a11": { latitude: 39.5048, longitude: 140.0458, basis: "松ヶ崎の海側の港の内側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/39.4966/140.0587/&base=std&ls=std&disp=1" },
  // 由利本荘市道川海岸: 39.408, 139.992 から約17.7km
  "yurihonjo-michikawa-beach-a12": { latitude: 39.5599, longitude: 140.0542, basis: "道川駅の海側の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/39.5531/140.0562/&base=std&ls=std&disp=1" },
  // 由利本荘市西目海岸サーフ: 39.328, 139.958 から約4.6km
  "yurihonjo-nishime-surf-a12": { latitude: 39.3525, longitude: 140.0018, basis: "西目町出戸（上高屋）の海側の砂浜の波打ち際", sourceUrl: "https://maps.gsi.go.jp/#14/39.3729/140.0103/&base=std&ls=std&disp=1" },
  // 由宇漁港: 34.051, 132.267 から約4.6km
  "yuu-gyokou-a10": { latitude: 34.0414, longitude: 132.218, basis: "由宇港（錨記号）の南側の岸", sourceUrl: "https://maps.gsi.go.jp/#14/34.0512/132.2195/&base=std&ls=std&disp=1" },
  // 遊佐町吹浦西浜サーフ: 39.065, 139.848 から約2.0km
  "yuza-fukura-nishihama-surf-a12": { latitude: 39.0649, longitude: 139.8706, basis: "西浜の前、吹浦の港の南どなりの砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/39.0765/139.8727/&base=std&ls=std&disp=1" },
  // 遊佐十六羅漢の磯: 39.04, 139.845 から約4.2km
  "yuza-jurokuarakan-iso-e8": { latitude: 39.0732, longitude: 139.8684, basis: "十六羅漢岩の磯", sourceUrl: "https://maps.gsi.go.jp/#14/39.0729/139.8680/&base=std&ls=std&disp=1" },
  // 遊佐女鹿漁港: 39.025, 139.852 から約9.2km
  "yuza-mega-gyokou-e8": { latitude: 39.105, longitude: 139.8779, basis: "女鹿の集落の前の小さな突堤の付け根", sourceUrl: "https://maps.gsi.go.jp/#14/39.1038/139.8790/&base=std&ls=std&disp=1" },
  // 遊佐西浜漁港: 39.046, 139.847 から約3.4km
  "yuza-nishihama-gyokou-e8": { latitude: 39.0695, longitude: 139.8727, basis: "月光川河口の左岸、西浜の前の港の岸壁", sourceUrl: "https://maps.gsi.go.jp/#14/39.0765/139.8727/&base=std&ls=std&disp=1" },
  // 遊佐町西浜サーフ: 39.003, 139.823 から約8.0km
  "yuza-nishihama-surf6": { latitude: 39.0649, longitude: 139.8706, basis: "西浜の前、吹浦の港の南どなりの砂浜", sourceUrl: "https://maps.gsi.go.jp/#14/39.0765/139.8727/&base=std&ls=std&disp=1" },
  // 播磨町新島: 34.718, 134.868 から約3.1km
  "harima-niijima": { latitude: 34.6952, longitude: 134.8481, basis: "新島（地図の表示）の南側の護岸", sourceUrl: "https://maps.gsi.go.jp/#15/34.6990/134.8500/&base=std&ls=std&disp=1" },
  // 本荘人工島（播磨新島）: 34.71, 134.86 から約2.0km
  "honjo-jinkoutou": { latitude: 34.6952, longitude: 134.8481, basis: "新島（地図の表示）の南側の護岸", sourceUrl: "https://maps.gsi.go.jp/#15/34.6990/134.8500/&base=std&ls=std&disp=1" },
};
