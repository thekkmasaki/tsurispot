/**
 * 地図の位置が数km以上ずれていた釣り場の座標を直す表（2026-12-26）。
 *
 * 全スポットの座標と住所（大字）の位置を比べ、海の釣り場で住所から10km以上離れていたものなどを
 * 国土地理院の地図（地理院地図）で1か所ずつ確かめた。市役所の位置や沖合・隣の市になっていたものが多い。
 * 「ナビで行く」はこの座標を使うので、ずれたままだと別の場所に案内してしまう。
 *
 * - 重複統合後の slug に対して spots.ts の applyRegionOverrides で適用する（統合の判定には影響しない）
 * - 座標は港・海岸の代表点（岸側、目安は約200m以内）。地図で名前と住所の両方に合う場所を特定できたものだけを書く
 * - 特定できなかった釣り場は直さず docs/spot-location-audit-2026-12-26.md と docs/spot-location-audit-2026-12-31.md に理由つきで残した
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
};
