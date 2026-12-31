# 釣り場の位置の確認 その3（2027-01-01）

「釣り場の名前と、地図の場所が合っていない掲載」を全国で洗い出し、直した記録です。前回までは [2026-12-26](spot-location-audit-2026-12-26.md) と [2026-12-31](spot-location-audit-2026-12-31.md)。
前回までは海の釣り場の大きなずれが中心で、今回は**川・湖と、数kmのずれ**まで広げました。

## 調べ方

1. 公開中の5,559か所すべてで、名前に入っている地名、住所（大字）、地図の点、説明と交通の4つを突き合わせ、食い違いのある1,199か所を取り出した（ほかに、別の点検で見つかった本荘人工島の2ページも直した）（位置参照情報をもとにした Geolonia 住所データ、水産庁「漁港一覧」の港名と市町村）。
2. 1か所ずつ、国土地理院の地名検索と、市町村・県・漁協・水産庁などの公式の資料で、正しい場所を確かめた。
3. 国土地理院の地図（地理院地図）を開き、港は岸壁か防波堤の付け根、浜は波打ち際、川は水面の上に点を置いた。
4. 名前・住所・説明が割れて**決められないものは動かさず**、下の一覧に調べた先と候補を残した。
5. 反映した後の点を、最寄りの大字の市町村と全件突き合わせ、残った30件は理由（県境・湖の中など）を1件ずつ見た。無作為に選んだ5か所は地図でもう一度開き、5か所とも合っていた。

Google マップ、OpenStreetMap、ほかの釣りサイトの座標は使っていません。国土数値情報の漁港・河川データは非商用の条件があるため使っていません。

| 結果 | 件数 |
|---|---|
| 地図の点を直した | 889 |
| 　うち10km以上動いた | 129 |
| 　うち3〜10km | 522 |
| 　うち3km未満 | 238 |
| 住所を直した | 155 |
| 県・エリアを直した（県が変わったのは9） | 217 |
| 名前を直した | 12 |
| 説明文・交通を直した | 93 |
| 決められず、変えなかった | 225 |

（1つの釣り場で重なるものがあります。どれか1つでも直したのは911か所、調べた結果そのままで正しかったのは67か所です）

## 場所から決まる表示

- 近くの釣り場、潮、天気、風、市区町村ページは、直した点と住所から自動で決まる。
- 20m等深線までの距離は、0.5km以上動かした釣り場の分を消した（測り直すまで出さない）。
- 「風を避けられる釣り場」は、地形を計算し直すまで動かした釣り場が候補から外れる（1,040 → 1,000か所）。
- エリアを直すと市区町村ページの代表のURLが入れ替わるため、`area-page-pins.ts` で今のURLを固定した。使う釣り場が無くなったエリアのURL10件は、市区町村の代表ページへ転送する。
- 居組港は兵庫県の港なので、鳥取県の漁港の立入の注意を外した。鼠ヶ関港は住所が新潟県になっていたが、港は山形県鶴岡市で、県が港内の釣りを禁止しているため「釣り禁止」にした。

## 名前を直した釣り場

| 前 | 後 | 住所 |
|---|---|---|
| 十和田湖（西湖畔・子ノ口）（`towadako-west-konokuchi`） | 十和田湖（子ノ口） | 青森県十和田市奥瀬十和田湖畔 |
| 酒田市十六羅漢岩磯（`sakata-jurokurakangan-rocky-a13`） | 遊佐町十六羅漢岩磯 | 山形県飽海郡遊佐町吹浦 |
| 鶴岡市大山川河口（`tsuruoka-oyamagawa-river-a12`） | 酒田市大山川河口（赤川合流点） | 山形県酒田市浜中 |
| 相馬釣師浜海岸（`soma-tsurishihama-e8`） | 新地町釣師浜海岸 | 福島県相馬郡新地町谷地小屋 |
| 鬼怒川（上三依地区）（`kinugawa-kamimiyori-a12`） | 男鹿川（上三依地区） | 栃木県日光市上三依 |
| 鼠ヶ関港（村上）（`nezugaseki-kou-murakami-a12`） | 鼠ヶ関港 | 山形県鶴岡市鼠ケ関 |
| 野々市・犀川河口（`nonoichi-saigawa-kakou`） | 金沢・犀川河口 | 石川県金沢市普正寺町 |
| 海津・長良川河口堰付近（`kaizu-nagarakawa-kakouzeki-a13`） | 桑名・長良川河口堰付近 | 三重県桑名市長島町 |
| 掛川・太田川河口（`kakegawa-ootagawa-kakou-a13`） | 磐田・太田川河口 | 静岡県磐田市豊浜 |
| 国東・奈多漁港（`kunisaki-nata-gyokou-s8`） | 杵築・奈多漁港 | 大分県杵築市奈多 |
| 都城市志布志湾（`miyakonojo-shibushi-bay`） | 串間市・志布志湾（高松） | 宮崎県串間市高松1481-3 |
| 大崎上島金華山（`kinkazan-tsuri6`） | 金華山 | 宮城県石巻市鮎川浜 |

## 県が変わった釣り場

| 釣り場 | 前 | 後 |
|---|---|---|
| 菅沼（`suganuma-lake-a11`） | 栃木県 | 群馬県 |
| 利根大堰（行田・邑楽地区）（`tone-ozeki-gyoda-ora-a12`） | 群馬県 | 埼玉県 |
| 柳瀬川清瀬地区（`yanasegawa-kiyose6`） | 埼玉県 | 東京都 |
| 鼠ヶ関港（`nezugaseki-kou-murakami-a12`） | 新潟県 | 山形県 |
| 黒部ダム下流域（`kurobegawa-karyo-nagano`） | 長野県 | 富山県 |
| 桑名・長良川河口堰付近（`kaizu-nagarakawa-kakouzeki-a13`） | 岐阜県 | 三重県 |
| 武庫川尻一文字（`mukogawajiri-ichimonji-osaka`） | 大阪府 | 兵庫県 |
| 大台ヶ原・大杉谷渓谷（`odaigahara-osugi`） | 奈良県 | 三重県 |
| 居組港（`igumi-kou-w7`） | 鳥取県 | 兵庫県 |

## 地図の点を直した釣り場

| 釣り場 | 直す前 | 直した後 | ずれ | 地図で読んだ場所 | 根拠 |
|---|---|---|---|---|---|
| 米子漁港（山形県、`yonago-yamagata-port-a10`） | 39.067, 139.853 | 38.6387, 139.5936 | 52.7km | 米子の集落の前の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/38.6316/139.5917/&base=std&ls=std&disp=1) |
| 北上川追波湾（宮城県、`kitakami-oppa-wan6`） | 38.962, 141.553 | 38.5737, 141.4499 | 44.1km | 北上川の河口の北岸、十三浜の月浜の前 | [地図](https://maps.gsi.go.jp/#14/38.5740/141.4544/&base=std&ls=std&disp=1) |
| 酒津漁港（鳥取県、`sakatsu-gyokou-tottori-w6`） | 35.506, 133.67 | 35.524, 134.0874 | 37.8km | 気高町酒津の集落の前の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.5191/134.0958/&base=std&ls=std&disp=1) |
| 石狩川上流（上川エリア）（北海道、`ishikarigawa-kamikawa`） | 43.7647, 142.3795 | 43.8438, 142.7596 | 31.7km | 地理院の地名検索『石狩川』（上川町の市街の横。上川層雲峡IC43.8407,142.7606から約350m） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=石狩川) |
| 只見川（福島県、`tadamigawa-tsuri6`） | 37.353, 139.683 | 37.3757, 139.3322 | 31.1km | 地理院の地名検索『只見川』（只見町の点） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=只見川) |
| 浜荻漁港（千葉県、`hamaogi-gyokou`） | 35.004, 139.837 | 35.1188, 140.144 | 30.7km | 浜荻漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.1292/140.1724/&base=std&ls=std&disp=1) |
| 手取川上流（白山市）（石川県、`ishikawa-tedorigawa-upper-stream`） | 36.3917, 136.6364 | 36.1273, 136.6647 | 29.5km | 百万貫岩の下（南東）、「手取川」の文字のある所の川の上 | [地図](https://maps.gsi.go.jp/#14/36.1318/136.6869/&base=std&ls=std&disp=1) |
| 十津川・瀞峡（奈良県、`totsukawa-dorokyo-k8`） | 34.103, 135.726 | 33.9059, 135.8797 | 26.1km | 地理院の地名検索『瀞八丁』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=瀞八丁) |
| 太平湖（秋田県、`akita-taiheiko-lake`） | 39.8611, 140.4517 | 40.0498, 140.6232 | 25.6km | 太平湖の北の岸、県道のそば | [地図](https://maps.gsi.go.jp/#14/40.0499/140.6291/&base=std&ls=std&disp=1) |
| 米代川上流（秋田県、`yoneshirogawa-upper-trout`） | 40.2167, 140.4833 | 40.2134, 140.7768 | 24.9km | 地理院の地名検索『米代川』の点のうち鹿角市花輪の点 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=米代川) |
| 益田市戸田漁港（島根県、`masuda-toda-port`） | 34.888, 131.782 | 34.675, 131.7238 | 24.3km | 小浜町（西小浜）の港の岸壁、戸田小浜駅の西 | [地図](https://maps.gsi.go.jp/#14/34.6692/131.7219/&base=std&ls=std&disp=1) |
| 只見川（只見・金山）（福島県、`tadamigawa-tadami`） | 37.35, 139.5833 | 37.3419, 139.3109 | 24.1km | 地理院の地名検索『只見川公園』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=只見川) |
| 早川（南アルプス）（山梨県、`hayakawa-minamialps-e8`） | 35.365, 138.35 | 35.5773, 138.2988 | 24.1km | 奈良田の集落のすぐ西を流れる早川 | [地図](https://maps.gsi.go.jp/#14/35.6032/138.2766/&base=std&ls=std&disp=1) |
| 益田・高津川河口（島根県、`masuda-takatsugawa-kakou-w7`） | 34.91, 131.832 | 34.6966, 131.8206 | 23.8km | 地理院の地名検索「高津川」（河口側の点）。高津七丁目から0.7km | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=高津川) |
| 筑後川（福岡県、`chikugogawa-river`） | 33.3181, 130.75 | 33.3193, 130.4946 | 23.7km | 筑後川の左岸、久留米市瀬下町の前（長門石橋と豆津橋の間） | [地図](https://maps.gsi.go.jp/#14/33.3319/130.5167/&base=std&ls=std&disp=1) |
| 久喜漁港（岩手県、`kuki-port-a11`） | 40.318, 141.708 | 40.1343, 141.8497 | 23.7km | 久喜漁港（錨記号）の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/40.1340/141.8440/&base=std&ls=std&disp=1) |
| 仁淀川（高知県、`niyodogawa-river`） | 33.5272, 133.1722 | 33.5447, 133.4217 | 23.2km | 地理院の地名検索「仁淀川」（いの町の市街の前の川の上）、位置参照情報の大字代表点「いの町波川」 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=仁淀川) |
| 石田フィッシャリーナ（富山県、`ishida-fisherina-toyama`） | 36.738, 137.21 | 36.8659, 137.4146 | 23.1km | 黒部市石田の新町の前、防波堤に囲まれた船だまりの桟橋の付け根 | [地図](https://maps.gsi.go.jp/#14/36.8671/137.4152/&base=std&ls=std&disp=1) |
| 杵築・奈多漁港（大分県、`kunisaki-nata-gyokou-s8`） | 33.584, 131.56 | 33.4426, 131.7144 | 21.3km | 奈多の海岸の北側、防波堤で囲った小さな港の付け根 | [地図](https://maps.gsi.go.jp/#14/33.4340/131.7050/&base=std&ls=std&disp=1) |
| 岩木川（青森県、`iwakigawa-ayu`） | 40.8133, 140.4247 | 40.6308, 140.4715 | 20.7km | 船水と清野袋の間の岩木川の水面、城北大橋の下流 | [地図](https://maps.gsi.go.jp/#14/40.6329/140.4713/&base=std&ls=std&disp=1) |
| 朝日連峰大鳥川（山形県、`asahi-ootorigawa6`） | 38.283, 139.783 | 38.4625, 139.7694 | 20.0km | 地理院の地名検索『西大鳥川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=西大鳥川) |
| 十津川 上湯川エリア（奈良県、`totsukawa-kamiyukawa`） | 34.096, 135.712 | 33.9281, 135.6561 | 19.4km | 上湯川の集落のすぐ南の上湯川の水面 | [地図](https://maps.gsi.go.jp/#14/33.9278/135.7061/&base=std&ls=std&disp=1) |
| 安家川河口（岩手県、`akkagawa-river-a11`） | 39.888, 141.848 | 40.0562, 141.8492 | 18.7km | 安家川の河口、国道45号の橋の近くの水面 | [地図](https://maps.gsi.go.jp/#14/40.0563/141.8504/&base=std&ls=std&disp=1) |
| 松江市・雲津漁港（島根県、`shimane-matsue-kumozu-bulk`） | 35.5579, 133.0773 | 35.5714, 133.2806 | 18.5km | 美保関町雲津の入り江の奥の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.5688/133.2815/&base=std&ls=std&disp=1) |
| 吉野川（徳島）（徳島県、`yoshinogawa-tokushima`） | 33.9292, 133.9667 | 34.033, 133.811 | 18.4km | 地理院の地名検索『吉野川』の「吉野川」の点のうち、池田町マチのすぐ北（大字の点から0.6km）のもの | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=吉野川) |
| 七色ダム（奈良県、`nanairo-dam`） | 34.128, 135.862 | 34.0108, 136.0001 | 18.2km | 七色貯水池の上流側、小口橋の東の北岸（奈良県下北山村の側） | [地図](https://maps.gsi.go.jp/#14/33.9913/136.0048/&base=std&ls=std&disp=1) |
| 室津港（山口県、`murotsu-kou-yamaguchi-c8`） | 34.298, 130.884 | 34.1358, 130.8864 | 18.0km | 室津下の集落の前の港の岸壁、甲山の南東 | [地図](https://maps.gsi.go.jp/#14/34.1354/130.8853/&base=std&ls=std&disp=1) |
| 由利本荘市道川海岸（秋田県、`yurihonjo-michikawa-beach-a12`） | 39.408, 139.992 | 39.5599, 140.0542 | 17.7km | 道川駅の海側の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/39.5531/140.0562/&base=std&ls=std&disp=1) |
| 鬼怒川（佐貫地区）（栃木県、`kinugawa-sanuki`） | 36.5833, 139.8667 | 36.738, 139.821 | 17.7km | 地理院の地名検索『鬼怒川』（塩谷町佐貫から1.9kmの川の点） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=鬼怒川) |
| 十津川（奈良県、`totsukawa-nara-add3`） | 34.105, 135.725 | 33.961, 135.7943 | 17.2km | 地理院の地名検索『十津川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=十津川) |
| 十津川（熊野川上流）（奈良県、`totsukawa-river`） | 34.0978, 135.7156 | 33.961, 135.7943 | 16.9km | 地理院の地名検索『十津川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=十津川) |
| 閉伊川上流（川井村）（岩手県、`iwate-heigawa-kawai-stream`） | 39.5011, 141.5342 | 39.5991, 141.6819 | 16.7km | 地理院の地名検索『閉伊川』の川の上の点。最寄りの大字は宮古市川井(2.1km) | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=閉伊川) |
| 六ヶ所村泊漁港外堤防（青森県、`rokkasho-tomari-outer-breakwater-a12`） | 40.958, 141.362 | 41.1054, 141.3958 | 16.6km | 泊の集落の北の港、外側の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/41.0855/141.3870/&base=std&ls=std&disp=1) |
| 六ヶ所村泊漁港（青森県、`rokkasho-tomari-gyokou6`） | 40.958, 141.363 | 41.1044, 141.3943 | 16.5km | 泊の集落の北、中山崎の西側の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/41.0855/141.3870/&base=std&ls=std&disp=1) |
| 志賀島弘漁港堤防（福岡県、`shikanoshima-hiroshi-port`） | 33.682, 130.468 | 33.6677, 130.2924 | 16.3km | 弘の集落の南の港の岸壁（灯台のある防波堤の内側） | [地図](https://maps.gsi.go.jp/#14/33.6589/130.2552/&base=std&ls=std&disp=1) |
| 那須・余笹川上流（栃木県、`nasu-yozasagawa-jouryu-a13`） | 36.985, 140.045 | 37.1215, 140.0031 | 15.6km | 北温泉の下流の余笹川の水面 | [地図](https://maps.gsi.go.jp/#14/37.1195/140.0215/&base=std&ls=std&disp=1) |
| 碓氷川（安中）（群馬県、`usuigawa-annaka`） | 36.3333, 138.8833 | 36.3544, 138.7123 | 15.5km | 坂本の碓氷川（碓氷湖の坂本ダムの下流） | [地図](https://maps.gsi.go.jp/#14/36.3761/138.6882/&base=std&ls=std&disp=1) |
| 旭川（岡山県、`asahikawa-river-okayama`） | 35.0528, 133.7681 | 35.1873, 133.729 | 15.4km | 下湯原の旭川の水面（青字の「旭川」のそば） | [地図](https://maps.gsi.go.jp/#14/35.1873/133.7290/&base=std&ls=std&disp=1) |
| 北山川下北山エリア（奈良県、`kitayamagawa-shimokitayama-a12`） | 34.128, 135.871 | 34.0283, 135.9861 | 15.3km | 地理院の地名検索『北山川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=北山川) |
| 越前・甲楽城海岸（福井県、`echizen-kaburagikaigan-a13`） | 35.948, 135.958 | 35.8348, 136.0545 | 15.3km | 甲楽城の南東側、甲楽城川の河口の横の岩の海岸 | [地図](https://maps.gsi.go.jp/#14/35.8418/136.0558/&base=std&ls=std&disp=1) |
| 下北山スポーツ公園（前鬼川）（奈良県、`shimokitayama-sports-park`） | 34.1667, 135.8833 | 34.0451, 135.96 | 15.3km | 下北山のスポーツ公園の南西の端、上池原を流れる川の岸 | [地図](https://maps.gsi.go.jp/#14/34.0691/135.9436/&base=std&ls=std&disp=1) |
| 蒲江・波当津港（大分県、`oita-kamae-hatozu-port-bulk`） | 32.839637, 132.004218 | 32.7549, 131.8762 | 15.2km | 波当津の湾の北側、防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/32.7500/131.8593/&base=std&ls=std&disp=1) |
| 黒川（那須高原）（栃木県、`kurokawa-nasu-kogen-a11`） | 37.015, 139.965 | 37.1268, 140.0621 | 15.1km | 地理院の地名検索『黒川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=黒川) |
| 茂師漁港（岩手県、`moshi-port-a11`） | 39.958, 141.918 | 39.8303, 141.9786 | 15.1km | 茂師の集落の南の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/39.8341/141.9780/&base=std&ls=std&disp=1) |
| 池原ダム（奈良県、`ikehara-dam`） | 34.164, 135.888 | 34.0522, 135.9801 | 15.0km | 地理院の地名検索『池原貯水池』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=池原貯水池) |
| 十津川・瀞峡エリア（奈良県、`totsukawa-dorokyo-a11`） | 33.979, 135.743 | 33.9059, 135.8797 | 15.0km | 地理院の地名検索『瀞八丁』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=瀞八丁) |
| 池原ダム上池原ワンド（奈良県、`ikehara-kamiikehara-wand-a13`） | 34.155, 135.875 | 34.0522, 135.9801 | 15.0km | 地理院の地名検索『池原貯水池』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=池原貯水池) |
| 天面漁港（千葉県、`amatsura-gyokou`） | 34.968, 139.975 | 35.0692, 140.0824 | 14.9km | 天面の集落の南の小さな港の岸 | [地図](https://maps.gsi.go.jp/#14/35.0757/140.0766/&base=std&ls=std&disp=1) |
| 余笹川（栃木県、`yosasagawa-e8`） | 37.02, 139.92 | 37.1153, 140.0362 | 14.8km | 清森亭の東の余笹川の水面 | [地図](https://maps.gsi.go.jp/#14/37.1195/140.0215/&base=std&ls=std&disp=1) |
| 秋山川（佐野市・葛生地区）（栃木県、`akiyamagawa-sano-kuzuu-a11`） | 36.425, 139.618 | 36.5309, 139.5182 | 14.8km | 地理院の地名検索『秋山川』（秋山町から0.4kmの川の点） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=秋山川) |
| 鳥飼漁港（兵庫県、`torikai-gyoko`） | 34.285, 134.635 | 34.3746, 134.7503 | 14.5km | 五色町鳥飼浦の二重の前の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.3670/134.7557/&base=std&ls=std&disp=1) |
| 月山湖（寒河江ダム）（山形県、`yamagata-gassan-dam`） | 38.3267, 140.0089 | 38.4553, 140.0351 | 14.5km | 地理院の地名検索『寒河江ダム』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=寒河江ダム) |
| 足羽川（福井県、`asuwa-river`） | 35.8625, 136.1858 | 35.8894, 136.3419 | 14.4km | 稲荷の集落のすぐ西を流れる足羽川 | [地図](https://maps.gsi.go.jp/#14/35.8876/136.3453/&base=std&ls=std&disp=1) |
| 赤石川（白神山地）（青森県、`akaishigawa-shirakami`） | 40.5758, 140.2431 | 40.4896, 140.1164 | 14.4km | 赤石ダムより上流の赤石川の水面 | [地図](https://maps.gsi.go.jp/#14/40.4921/140.1152/&base=std&ls=std&disp=1) |
| 石狩川上流（層雲峡）（北海道、`ishikarigawa-upper-trout`） | 43.7167, 143.1333 | 43.7256, 142.9572 | 14.2km | 層雲峡温泉の東、層雲橋の上流の石狩川の水面 | [地図](https://maps.gsi.go.jp/#14/43.7255/142.9648/&base=std&ls=std&disp=1) |
| 鹿沼市黒川渓流（栃木県、`kanuma-kurokawa6`） | 36.653, 139.533 | 36.638, 139.6898 | 14.1km | 板荷の宮内の南の黒川の水面 | [地図](https://maps.gsi.go.jp/#14/36.6384/139.6886/&base=std&ls=std&disp=1) |
| 箒川（矢板・塩原）（栃木県、`hokigawa-yaita-shiobara`） | 36.85, 139.8333 | 36.9751, 139.8176 | 14.0km | 地理院の地名検索『箒川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=箒川) |
| 七色ダム（詳細）（奈良県、`nanairo-dam-detail`） | 34.1189, 135.9278 | 34.0108, 136.0001 | 13.7km | 七色貯水池の上流側、小口橋の東の北岸（奈良県下北山村の側） | [地図](https://maps.gsi.go.jp/#14/33.9913/136.0048/&base=std&ls=std&disp=1) |
| 長門・通漁港（山口県、`kayoi-gyokou-w6`） | 34.37, 131.12 | 34.4233, 131.2542 | 13.7km | 通漁港（錨記号）の東の港、通の集落の西側の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.4245/131.2553/&base=std&ls=std&disp=1) |
| 吉良川漁港（高知県、`kiragawa-gyokou-a12`） | 33.427, 134.023 | 33.3258, 134.1039 | 13.5km | 吉良川の集落の南東、傍士の前の漁港の岸壁（港の形あり、港名の表示はなし） | [地図](https://maps.gsi.go.jp/#15/33.3258/134.1039/&base=std&ls=std&disp=1) |
| 尻別川上流（ニセコ）（北海道、`hokkaido-shiribetsugawa-upper-stream`） | 42.8706, 140.5447 | 42.8164, 140.6928 | 13.5km | 地理院の地名検索『尻別川』（ニセコ町の市街に近い川の上の点） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=尻別川) |
| 松江 宍道湖（島根県、`shinji-ko-shimane`） | 35.442, 132.902 | 35.455, 133.0492 | 13.4km | 宍道湖の東岸、袖師ヶ浦の文字の前の岸 | [地図](https://maps.gsi.go.jp/#14/35.4553/133.0503/&base=std&ls=std&disp=1) |
| 奈良田湖（早川町）（山梨県、`narada-lake-hayakawa-a11`） | 35.455, 138.325 | 35.5732, 138.3005 | 13.3km | 奈良田湖の北の端の水面 | [地図](https://maps.gsi.go.jp/#14/35.6032/138.2766/&base=std&ls=std&disp=1) |
| 銚子川（三重県、`choshigawa-river-mie`） | 34.1417, 136.3325 | 34.1027, 136.1961 | 13.3km | 便ノ山を流れる銚子川の岸、種まき権兵衛の里の南西 | [地図](https://maps.gsi.go.jp/#14/34.1032/136.2028/&base=std&ls=std&disp=1) |
| 阿賀野川（新潟県）（新潟県、`aganogawa-niigata`） | 37.8583, 139.2694 | 37.74, 139.2654 | 13.2km | 馬下橋の下流側、馬下の前の阿賀野川の左岸 | [地図](https://maps.gsi.go.jp/#14/37.7357/139.3009/&base=std&ls=std&disp=1) |
| 小美玉・霞ヶ浦南岸（茨城県、`omitama-kasumigaura-south-a13`） | 36.021, 140.345 | 36.1391, 140.3452 | 13.1km | 小美玉市下玉里（平山）の南の岸の護岸 | [地図](https://maps.gsi.go.jp/#14/36.1512/140.3429/&base=std&ls=std&disp=1) |
| 北山川 瀞峡エリア（奈良県、`kitayamagawa-dorokyo`） | 33.987, 135.778 | 33.9059, 135.8797 | 13.0km | 地理院の地名検索『瀞八丁』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=瀞八丁) |
| 森吉山麓阿仁川（秋田県、`moriyoshi-anigawa6`） | 39.883, 140.383 | 39.9991, 140.3997 | 13.0km | 阿仁合駅の西の阿仁川の水面 | [地図](https://maps.gsi.go.jp/#14/40.0000/140.4014/&base=std&ls=std&disp=1) |
| 平谷湖フィッシングスポット（長野県、`nagano-hirayako-fishing-spot`） | 35.2247, 137.5953 | 35.3337, 137.6461 | 13.0km | 平谷村靭（うつぼ）の国道153号の脇、柳川沿いの小さな水面 | [地図](https://maps.gsi.go.jp/#14/35.3375/137.6527/&base=std&ls=std&disp=1) |
| 綾部・上林川（京都府、`ayabe-kanbayashigawa-k8`） | 35.31, 135.248 | 35.3503, 135.3818 | 12.9km | 睦合町を流れる上林川の岸 | [地図](https://maps.gsi.go.jp/#14/35.3507/135.3808/&base=std&ls=std&disp=1) |
| 霞ヶ浦・歩崎公園前（茨城県、`kasumigaura-ayumizaki-a12`） | 36.035, 140.242 | 36.0756, 140.3765 | 12.9km | 地理院の地名検索『歩崎』（歩崎観音） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=歩崎) |
| 小国川（最上町）（山形県、`yamagata-ogunigawa-mogami-stream`） | 38.7372, 140.3006 | 38.7622, 140.4451 | 12.8km | 大堀の鵜杉の南の小国川の水面、鵜杉駅の近く | [地図](https://maps.gsi.go.jp/#14/38.7630/140.4443/&base=std&ls=std&disp=1) |
| 十津川折立渓谷（奈良県、`totsukawa-oridate-a13`） | 34.065, 135.735 | 33.961, 135.7943 | 12.8km | 地理院の地名検索『十津川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=十津川) |
| 気仙川（岩手県、`kesengawa-keiryu`） | 39.15, 141.6667 | 39.0512, 141.5931 | 12.7km | 地理院の地名検索『気仙川』の川の上の点。最寄りの大字は陸前高田市竹駒町(1.4km)・横田町(3.4km) | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=気仙川) |
| 丸山港（兵庫県、`maruyama-kou-awaji`） | 34.178, 134.653 | 34.292, 134.6596 | 12.7km | 丸山漁港（錨記号）の東側の岸壁 | [地図](https://maps.gsi.go.jp/#15/34.2920/134.6596/&base=std&ls=std&disp=1) |
| 庄内砂丘サーフ（山形県、`shonai-sakyu-surf6`） | 38.933, 139.813 | 38.8236, 139.7733 | 12.6km | 浜中の集落の南西の砂浜 | [地図](https://maps.gsi.go.jp/#14/38.8219/139.7854/&base=std&ls=std&disp=1) |
| 立谷沢川（山形県、`tachiyazawagawa6`） | 38.733, 139.953 | 38.6307, 140.0156 | 12.6km | 地理院の地名検索『立谷沢川』の点のうち大字立谷沢の点 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=立谷沢川) |
| 霞ヶ浦周辺田園水路（茨城県、`kasumi-tanbo-dojou`） | 36.0212, 140.3483 | 36.0633, 140.2197 | 12.5km | 地理院の地名検索『霞ヶ浦総合公園』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=霞ヶ浦総合公園) |
| 夏井川渓谷（福島県、`natsuigawa-keikoku6`） | 37.088, 140.753 | 37.1917, 140.8051 | 12.4km | 地理院の地名検索『夏井川渓谷』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=夏井川渓谷) |
| 鬼怒川（栃木県）（栃木県、`kinugawa-keiryu`） | 36.7333, 139.7167 | 36.8448, 139.7232 | 12.4km | 鬼怒川温泉滝の上滝の下流、鬼怒川公園駅の北の鬼怒川の水面 | [地図](https://maps.gsi.go.jp/#14/36.8716/139.7015/&base=std&ls=std&disp=1) |
| 上下浜海岸（新潟県、`jogehama-kaigan-a11`） | 37.155, 138.275 | 37.2498, 138.3489 | 12.4km | 柿崎区上下浜の集落の北西の波打ち際 | [地図](https://maps.gsi.go.jp/#14/37.2456/138.3557/&base=std&ls=std&disp=1) |
| 早明浦ダム（高知県、`sameura-dam`） | 33.8167, 133.4167 | 33.7558, 133.5292 | 12.4km | さめうら湖、上吉野川橋の南詰の岸（土佐町の側） | [地図](https://maps.gsi.go.jp/#14/33.7568/133.5468/&base=std&ls=std&disp=1) |
| 宮川上流（大台町）（三重県、`miyagawa-upper-odai`） | 34.3778, 136.3833 | 34.3299, 136.2618 | 12.4km | 滝谷の里中の前を流れる宮川の岸 | [地図](https://maps.gsi.go.jp/#14/34.3372/136.2261/&base=std&ls=std&disp=1) |
| 養老川河口（千葉県、`yorogawa-kakko6`） | 35.4348, 140.0312 | 35.5414, 140.0688 | 12.3km | 地理院の地名検索『養老川』の一番下流の点。市原市五井海岸・五井南海岸の隣で住所と合う | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=養老川) |
| 雄物川（秋田県、`omonogawa-ayu`） | 39.3989, 140.4347 | 39.2902, 140.4117 | 12.2km | 深井の北、中島の西の雄物川の水面 | [地図](https://maps.gsi.go.jp/#14/39.2908/140.4113/&base=std&ls=std&disp=1) |
| 伊予市・下灘港（愛媛県、`shimonada-kou-w6`） | 33.76, 132.61 | 33.653, 132.5802 | 12.2km | 豊田漁港（錨記号）の東側の岸壁、下灘駅の西 | [地図](https://maps.gsi.go.jp/#14/33.6609/132.6051/&base=std&ls=std&disp=1) |
| 朽木渓流（滋賀県、`kutsuki-keiryu-a13`） | 35.245, 135.895 | 35.3521, 135.9184 | 12.1km | 朽木市場の道の駅の東を流れる安曇川の岸 | [地図](https://maps.gsi.go.jp/#14/35.3585/135.9158/&base=std&ls=std&disp=1) |
| 日高川（和歌山県、`wakayama-hidakagawa-river`） | 33.9267, 135.4408 | 33.9612, 135.5642 | 12.0km | 龍神温泉のすぐ上流の日高川の水面 | [地図](https://maps.gsi.go.jp/#14/33.9611/135.5650/&base=std&ls=std&disp=1) |
| 早川 奈良田エリア（山梨県、`hayakawa-narada`） | 35.473, 138.324 | 35.5773, 138.2988 | 11.8km | 奈良田の集落のすぐ西を流れる早川 | [地図](https://maps.gsi.go.jp/#14/35.6032/138.2766/&base=std&ls=std&disp=1) |
| 洋野町角の浜漁港外堤防（岩手県、`hirono-kadonohama-outer-a12`） | 40.352, 141.758 | 40.4437, 141.6888 | 11.8km | 角の浜駅の東、渋谷の海側の港の外側の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/40.4483/141.6766/&base=std&ls=std&disp=1) |
| 唐津・相賀漁港（佐賀県、`ouka-gyokou-w6`） | 33.4, 129.97 | 33.505, 129.9597 | 11.7km | 相賀の集落の南の港の岸壁（防波堤の付け根） | [地図](https://maps.gsi.go.jp/#14/33.5149/129.9511/&base=std&ls=std&disp=1) |
| 大樹町歴舟川河口（北海道、`taiki-rekifune-river-a12`） | 42.485, 143.278 | 42.4438, 143.4093 | 11.7km | 地図の歴舟橋から下った川の河口 | [地図](https://maps.gsi.go.jp/#14/42.4339/143.3969/&base=std&ls=std&disp=1) |
| 穴吹川上流（徳島県、`tokushima-anabukigawa-upper-stream`） | 33.9689, 134.0342 | 34.0068, 134.1514 | 11.6km | 穴吹町口山（宮内）を流れる穴吹川 | [地図](https://maps.gsi.go.jp/#14/34.0300/134.1614/&base=std&ls=std&disp=1) |
| 菊池川上流（菊池渓谷）（熊本県、`kumamoto-kikuchigawa-upper-stream`） | 33.0506, 131.0547 | 33.0033, 130.944 | 11.6km | 地理院の地名検索『菊池渓谷』、位置参照情報『菊池市原』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=菊池渓谷) |
| 片品川（群馬県、`katashina-river`） | 36.7339, 139.3203 | 36.8147, 139.2384 | 11.6km | 土出の集落の前を流れる片品川 | [地図](https://maps.gsi.go.jp/#14/36.8234/139.2303/&base=std&ls=std&disp=1) |
| むつ市川内港（青森県、`mutsu-kawauchi-port-a13`） | 41.165, 140.855 | 41.1983, 140.9859 | 11.6km | 川内港（錨記号の港名、川内の市街の前）の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/41.1883/140.9907/&base=std&ls=std&disp=1) |
| 穴吹川（徳島県、`anabukigawa-river`） | 34.0292, 134.05 | 34.0447, 134.1729 | 11.5km | 新市場橋の北、穴吹町穴吹を流れる穴吹川 | [地図](https://maps.gsi.go.jp/#14/34.0300/134.1614/&base=std&ls=std&disp=1) |
| 寒河江川（山形県、`sagaegawa-ayu`） | 38.3731, 140.1494 | 38.4004, 140.2745 | 11.3km | 地理院の地名検索『寒河江川』の点のうち寒河江市の市街の北の点 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=寒河江川) |
| 津和野川（島根県、`tsuwanogawa-shimane-w7`） | 34.57, 131.773 | 34.4686, 131.7773 | 11.3km | 津和野の町なか、後田の東を流れる川 | [地図](https://maps.gsi.go.jp/#14/34.4673/131.7709/&base=std&ls=std&disp=1) |
| 梅田湖（群馬県、`umedako-tsuri6`） | 36.458, 139.293 | 36.4831, 139.4149 | 11.3km | 梅田湖の湖面 | [地図](https://maps.gsi.go.jp/#14/36.5043/139.4040/&base=std&ls=std&disp=1) |
| 川俣湖（栃木県、`kawamata-ko6`） | 36.883, 139.633 | 36.8821, 139.5066 | 11.2km | 地理院の地名検索『川俣湖』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=川俣湖) |
| 境水道・美保関（島根県、`sakai-suido-mihonoseki`） | 35.567304, 133.325491 | 35.5409, 133.2066 | 11.1km | 美保関町森山の集落の前、境水道に面した岸 | [地図](https://maps.gsi.go.jp/#14/35.5507/133.1675/&base=std&ls=std&disp=1) |
| 奥鬼怒川渓流（栃木県、`oku-kinugawa-keiryu6`） | 36.913, 139.553 | 36.8789, 139.4358 | 11.1km | 地理院の地名検索『鬼怒川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=鬼怒川) |
| 大芦川（鹿沼地区）（栃木県、`oashigawa-kanuma-upper-a10`） | 36.645, 139.705 | 36.6412, 139.5816 | 11.0km | 地理院の地名検索『大芦川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=大芦川) |
| 大菩薩嶺・日川（山梨県、`daibosatsu-hikawa-a11`） | 35.735, 138.805 | 35.6383, 138.7786 | 11.0km | 甲斐大和駅の南を流れる日川（日影の北の境） | [地図](https://maps.gsi.go.jp/#14/35.6285/138.7682/&base=std&ls=std&disp=1) |
| 養父・大屋川（兵庫県、`yabu-oyagawa-k8`） | 35.334, 134.764 | 35.3274, 134.6432 | 11.0km | 地理院の地名検索『大屋川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=大屋川) |
| 雫石川（岩手県、`shizukuishigawa-keiryu`） | 39.7558, 140.8803 | 39.6852, 140.9698 | 11.0km | 地理院の地名検索『雫石川』の川の上の点。最寄りの大字は雫石町根堀(0.4km) | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=雫石川) |
| 緑川（熊本県、`midorikawa-river`） | 32.7278, 130.8833 | 32.6414, 130.8273 | 10.9km | 甲佐町上揚と東寒野の間の緑川の水面 | [地図](https://maps.gsi.go.jp/#14/32.6414/130.8273/&base=std&ls=std&disp=1) |
| 吉野川下流（徳島市〜石井町）（徳島県、`yoshinogawa-lower-unagi`） | 34.0683, 134.5441 | 34.1049, 134.4346 | 10.9km | 地理院の地名検索『吉野川』の「吉野川」の点のうち、住所の高瀬に最も近いもの（高瀬の大字の点から1.6km、石井町藍畑から0.7km） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=吉野川) |
| 串間市・志布志湾（高松）（宮崎県、`miyakonojo-shibushi-bay`） | 31.543, 131.128 | 31.4562, 131.1806 | 10.9km | 高松の集落の東、長浜の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/31.4624/131.1737/&base=std&ls=std&disp=1) |
| 円山川河口（兵庫県、`maruyamagawa-kakou-k8`） | 35.554, 134.808 | 35.6481, 134.8345 | 10.7km | 地理院の地名検索『円山川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=円山川) |
| みどり・草木ダム下流（渡良瀬川）（群馬県、`midori-kusaki-dam-shimoryuu-a13`） | 36.618, 139.372 | 36.5293, 139.3254 | 10.7km | 花輪の三ヶ郷の前を流れる渡良瀬川 | [地図](https://maps.gsi.go.jp/#14/36.5541/139.3240/&base=std&ls=std&disp=1) |
| 岩城港（秋田県、`iwaki-kou-akita6`） | 39.448, 140.023 | 39.5422, 140.0479 | 10.7km | 道の駅の沖の港（橋でつながる島の形）の岸壁 | [地図](https://maps.gsi.go.jp/#14/39.5531/140.0562/&base=std&ls=std&disp=1) |
| 新潟東港（新潟県、`niigata-higashi-kou`） | 37.963, 139.107 | 37.9819, 139.2251 | 10.6km | 新潟東港の航路の西側、太郎代の東の岸壁 | [地図](https://maps.gsi.go.jp/#14/37.9952/139.2316/&base=std&ls=std&disp=1) |
| 伊予灘・双海海岸（愛媛県、`futami-kaigan-w6`） | 33.75, 132.59 | 33.6552, 132.5885 | 10.5km | 下灘駅の前の海岸 | [地図](https://maps.gsi.go.jp/#14/33.6609/132.6051/&base=std&ls=std&disp=1) |
| 根室市歯舞漁港（北海道、`nemuro-habomai-port-a12`） | 43.262, 145.683 | 43.34, 145.7563 | 10.5km | 歯舞漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/43.3407/145.7544/&base=std&ls=std&disp=1) |
| 安田川（高知県、`yasudagawa-river`） | 33.525, 134.0167 | 33.4354, 133.9828 | 10.4km | 地理院の地名検索「安田川大橋」「安田川」、位置参照情報（安田町安田まで0.5km） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=安田川) |
| 新潟東港第2東防波堤（新潟県、`niigata-higashiko-dai2-bohatei`） | 37.965, 139.135 | 38.0069, 139.2413 | 10.4km | 聖籠町東港（一）の北の角から沖へ出る長い防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/37.9952/139.2316/&base=std&ls=std&disp=1) |
| 矢作川（愛知県、`yahagigawa-river`） | 34.9556, 137.1722 | 35.0487, 137.1801 | 10.4km | 山室橋のすぐ下流の矢作川の水面（豊田市室町のそば） | [地図](https://maps.gsi.go.jp/#14/35.0487/137.1801/&base=std&ls=std&disp=1) |
| 南会津・舘岩川（福島県、`tateiwa-gawa-minamiaizu`） | 37.15, 139.6333 | 37.0882, 139.5457 | 10.4km | 地理院の地名検索『舘岩川』（旧舘岩村の中心に近い戸中・松戸原の間の点） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=舘岩川) |
| 箒川（栃木県、`houkigawa`） | 36.883, 139.801 | 36.9751, 139.8176 | 10.3km | 地理院の地名検索『箒川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=箒川) |
| 平戸・春日港（長崎県、`hirado-kasuga-kou-w6`） | 33.25, 129.45 | 33.3423, 129.4421 | 10.3km | 春日町の集落の下、小さな港の岸（防波堤の内側） | [地図](https://maps.gsi.go.jp/#14/33.3250/129.4783/&base=std&ls=std&disp=1) |
| 新潟東港・第二東防波堤（新潟県、`niigata-higashikou-daini-bohatei-a12`） | 37.968, 139.135 | 38.0069, 139.2413 | 10.3km | 聖籠町東港（一）の北の角から沖へ出る長い防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/37.9952/139.2316/&base=std&ls=std&disp=1) |
| 浜田市・外ノ浦港（島根県、`hamada-tonoura-kou`） | 34.862, 131.985 | 34.9128, 132.0788 | 10.3km | 外ノ浦町の入り江の北側の岸 | [地図](https://maps.gsi.go.jp/#14/34.9295/132.0975/&base=std&ls=std&disp=1) |
| 荒川（村上エリア）（新潟県、`arakawa-murakami`） | 38.2167, 139.5083 | 38.1477, 139.4318 | 10.2km | 地理院の地名検索『荒川』の「新荒川橋」(荒川にかかる橋)。住所の村上市金屋(38.1345,139.4263)の前 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=荒川) |
| 庄川（富山県、`shogawa-tsuri`） | 36.635, 136.966 | 36.5515, 137.0098 | 10.1km | 地理院の地名検索『庄川』の川の上の点。住所の砺波市庄川町小牧(36.5566,137.0037)の前 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=庄川) |
| 菊間漁港（愛媛県、`kikuma-gyokou-a9`） | 34.011, 132.943 | 34.0359, 132.8381 | 10.1km | 菊間港（錨記号）の東側の岸壁、菊間駅の北西 | [地図](https://maps.gsi.go.jp/#14/34.0364/132.8479/&base=std&ls=std&disp=1) |
| 筑波山麓桜川（茨城県、`tsukuba-sakuragawa6`） | 36.273, 140.103 | 36.3633, 140.109 | 10.1km | 岩瀬の街の桜川、岩瀬駅の北の橋 | [地図](https://maps.gsi.go.jp/#14/36.3721/140.0565/&base=std&ls=std&disp=1) |
| 梓川・上高地入口エリア（長野県、`azusagawa-kamikochi-nagano`） | 36.194, 137.861 | 36.1619, 137.7568 | 10.0km | 地理院の地名検索『梓川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=梓川) |
| 出雲市・河下港堤防（島根県、`izumo-kawashimo-kou`） | 35.365, 132.715 | 35.451, 132.7468 | 10.0km | 河下港（錨記号）の北西の角、防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/35.4593/132.7409/&base=std&ls=std&disp=1) |
| 秋田マリーナ周辺（秋田県、`akita-marina-a11`） | 39.698, 140.028 | 39.7876, 140.0358 | 10.0km | マリーナ秋田の内側の岸壁 | [地図](https://maps.gsi.go.jp/#14/39.7733/140.0401/&base=std&ls=std&disp=1) |
| 天草下田温泉港（熊本県、`amakusa-shimoda-onsen-a13`） | 32.335, 130.025 | 32.4227, 130.0052 | 9.9km | 天草港（下田）（錨記号）、灯台のある防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/32.4249/130.0117/&base=std&ls=std&disp=1) |
| 波子海岸（島根県、`hashiko-kaigan-c8`） | 35.048, 132.185 | 34.9648, 132.146 | 9.9km | 波子駅の西、波子の集落の前の砂浜 | [地図](https://maps.gsi.go.jp/#14/34.9622/132.1534/&base=std&ls=std&disp=1) |
| いわき市小浜海岸磯（福島県、`iwaki-obama-rocky-a11`） | 36.968, 140.918 | 36.9114, 140.8321 | 9.9km | 小浜の砂浜の西の端の岩場（竜宮岬の付け根） | [地図](https://maps.gsi.go.jp/#14/36.9253/140.8810/&base=std&ls=std&disp=1) |
| 内海港堤防（愛知県、`utumi-ko-teibo`） | 34.691, 136.952 | 34.7382, 136.8606 | 9.9km | 千鳥ヶ浜の西端、内海の船だまりの防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.7347/136.8660/&base=std&ls=std&disp=1) |
| 東通村尻労漁港（青森県、`higashidori-shiriroh-port-a13`） | 41.355, 141.335 | 41.3735, 141.45 | 9.8km | 尻労の集落の前の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/41.3643/141.4235/&base=std&ls=std&disp=1) |
| 七里長浜（青森県、`shichiri-nagahama6`） | 40.958, 140.233 | 40.8814, 140.291 | 9.8km | 七里長浜の砂浜の波打ち際、平滝沼の西 | [地図](https://maps.gsi.go.jp/#14/40.8819/140.2913/&base=std&ls=std&disp=1) |
| 北山川（下北山村）（奈良県、`kitayamagawa-shimokitayama`） | 34.05, 135.8833 | 34.0283, 135.9861 | 9.8km | 地理院の地名検索『北山川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=北山川) |
| 男鹿川（栃木県、`ojikagawa`） | 36.901, 139.645 | 36.9809, 139.6907 | 9.8km | 地理院の地名検索『男鹿川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=男鹿川) |
| 釜房ダム（釜房湖）（宮城県、`miyagi-kamafusa-dam-lake`） | 38.2233, 140.5847 | 38.1976, 140.6912 | 9.7km | 釜房湖の岸、釜房大橋の西のたもと | [地図](https://maps.gsi.go.jp/#14/38.1994/140.6892/&base=std&ls=std&disp=1) |
| 黒部川（富山県、`kurobegawa-river`） | 36.8244, 137.4406 | 36.8733, 137.5311 | 9.7km | 地理院の地名検索『黒部川』。住所の大字「宇奈月町浦山」の点から1.55km | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=黒部川) |
| 形原漁港（愛知県、`katahara-gyokou`） | 34.789, 137.083 | 34.7918, 137.189 | 9.7km | 形原漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.7870/137.1871/&base=std&ls=std&disp=1) |
| 江田島切串港堤防（広島県、`etajima-kirikushi-port`） | 34.198, 132.476 | 34.2849, 132.4731 | 9.7km | 切串湾の西側、灯台記号のある防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.2880/132.4763/&base=std&ls=std&disp=1) |
| 中津川（秩父）（埼玉県、`nakatsugawa-chichibu-e8`） | 35.975, 138.91 | 35.9997, 138.8072 | 9.6km | 中津川の集落の前を流れる中津川 | [地図](https://maps.gsi.go.jp/#14/35.9903/138.7847/&base=std&ls=std&disp=1) |
| 福島潟（新潟県、`fukushimagata-wetland`） | 37.9264, 139.1428 | 37.9122, 139.2511 | 9.6km | 地理院の地名検索『福島潟』。住所の新潟市北区前新田の隣 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=福島潟) |
| 杵築・奈多漁港（大分県、`kitsuki-nata-gyokou`） | 33.399, 131.625 | 33.4426, 131.7144 | 9.6km | 奈多の海岸の北側、防波堤で囲った小さな港の付け根 | [地図](https://maps.gsi.go.jp/#14/33.4340/131.7050/&base=std&ls=std&disp=1) |
| 西浜海岸（山形県、`nishihama-kaigan-yamagata`） | 38.98, 139.85 | 39.0649, 139.8706 | 9.6km | 西浜の前、吹浦の港の南どなりの砂浜 | [地図](https://maps.gsi.go.jp/#14/39.0765/139.8727/&base=std&ls=std&disp=1) |
| 吉野川（徳島県）（徳島県、`yoshinogawa-ayu`） | 34.0667, 134.0667 | 34.0561, 134.17 | 9.6km | 穴吹橋の下の吉野川、穴吹駅の北東 | [地図](https://maps.gsi.go.jp/#14/34.0582/134.1774/&base=std&ls=std&disp=1) |
| 礼文島船泊港（北海道、`rebun-funadomari-port-a12`） | 45.364, 141.058 | 45.4481, 141.0357 | 9.5km | 香深港（船泊分港）（錨記号）の岸壁、船泊湾の東側 | [地図](https://maps.gsi.go.jp/#14/45.4400/141.0300/&base=std&ls=std&disp=1) |
| 鶴見半島梶寄港（大分県、`tsurumi-kajiyose-port`） | 33.012, 132.005 | 32.9451, 132.0676 | 9.5km | 梶寄の集落の前の港の岸壁（灯台のある防波堤の内側） | [地図](https://maps.gsi.go.jp/#14/32.9429/132.0709/&base=std&ls=std&disp=1) |
| 阿仁川（秋田県、`anigawa-keiryu`） | 39.85, 140.4 | 39.9339, 140.415 | 9.4km | 阿仁川（川の名の文字の南）、笑内駅の東の川の水面 | [地図](https://maps.gsi.go.jp/#14/39.9350/140.4133/&base=std&ls=std&disp=1) |
| 普代村太田名部漁港（岩手県、`fudai-otanabu-port-a12`） | 39.928, 141.892 | 40.0121, 141.9048 | 9.4km | 太田名部漁港（錨記号）の西側の岸壁 | [地図](https://maps.gsi.go.jp/#14/40.0046/141.9129/&base=std&ls=std&disp=1) |
| 新潟東港第2防波堤（新潟県、`niigata-higashikou-dai2-bouhatei`） | 37.975, 139.142 | 38.0069, 139.2413 | 9.4km | 聖籠町東港（一）の北の角から沖へ出る長い防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/37.9952/139.2316/&base=std&ls=std&disp=1) |
| 鷹巣漁港（福井県、`takasu-gyoko-fukui`） | 36.082, 135.973 | 36.1295, 136.0594 | 9.4km | 鷹巣漁港（錨記号）の岸壁、蓑町の前 | [地図](https://maps.gsi.go.jp/#14/36.1209/136.0733/&base=std&ls=std&disp=1) |
| 大台ヶ原・上北山川（奈良県、`kamikitayama-keiryu`） | 34.2156, 136.0189 | 34.1325, 136.0015 | 9.4km | 河合の集落の前、村役場のすぐ下流の北山川の水面 | [地図](https://maps.gsi.go.jp/#14/34.1249/136.0013/&base=std&ls=std&disp=1) |
| 合角ダム（西秩父桃湖）（埼玉県、`kakkaku-dam`） | 35.9833, 139.0167 | 36.0565, 138.965 | 9.4km | 合角ダムのすぐ上の湖面（秩父市上吉田側） | [地図](https://maps.gsi.go.jp/#14/36.0649/138.9659/&base=std&ls=std&disp=1) |
| 雲出川（三重県、`kumozugawa-river`） | 34.6797, 136.3592 | 34.6615, 136.4592 | 9.4km | 一志町其村の東を流れる雲出川の岸（小戸木橋の下流） | [地図](https://maps.gsi.go.jp/#14/34.6601/136.4551/&base=std&ls=std&disp=1) |
| 秩父荒川渓流（埼玉県、`chichibu-arakawa-keiryu6`） | 36.003, 139.083 | 35.9618, 138.9928 | 9.3km | 白久駅の北を流れる荒川（荒川白久） | [地図](https://maps.gsi.go.jp/#14/35.9406/138.9695/&base=std&ls=std&disp=1) |
| 唐津・湊漁港（佐賀県、`minato-gyokou-karatsu-w6`） | 33.46, 130.02 | 33.5243, 129.9559 | 9.3km | 湊浜漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.5149/129.9511/&base=std&ls=std&disp=1) |
| 気田川（静岡県、`ketagawa-river`） | 35.0311, 137.845 | 34.9619, 137.902 | 9.3km | 堀之内の平尾の西、明野の前の気田川の水面 | [地図](https://maps.gsi.go.jp/#14/34.9792/137.8982/&base=std&ls=std&disp=1) |
| 西尾・寺部海岸（愛知県、`nishio-terabe-kaigan-a13`） | 34.778, 137.028 | 34.7827, 137.1294 | 9.3km | 寺部町の南、小浜の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/34.7822/137.1054/&base=std&ls=std&disp=1) |
| 姫路市立遊漁センター（兵庫県、`himeji-yugyo-center`） | 34.766, 134.632 | 34.7673, 134.7335 | 9.3km | 的形町福泊の埋立地の先、南へ延びる細い突堤（桟橋の形）の付け根 | [地図](https://maps.gsi.go.jp/#14/34.7728/134.7341/&base=std&ls=std&disp=1) |
| 野辺地町有戸海岸（青森県、`noheji-arito-beach-a13`） | 40.885, 141.088 | 40.9176, 141.189 | 9.2km | 有戸の集落の前の波打ち際、有戸駅の北西 | [地図](https://maps.gsi.go.jp/#14/40.9214/141.1929/&base=std&ls=std&disp=1) |
| 大野港（福井県、`ohno-port-fukui`） | 35.454, 135.593 | 35.5258, 135.644 | 9.2km | 大島漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.5273/135.6338/&base=std&ls=std&disp=1) |
| 釧路川（北海道、`kushirogawa-trout`） | 43.1283, 144.4072 | 43.1914, 144.4807 | 9.2km | 「釧路川」の文字の横の川の上、茅沼駅の南西 | [地図](https://maps.gsi.go.jp/#14/43.1988/144.4792/&base=std&ls=std&disp=1) |
| 遊佐女鹿漁港（山形県、`yuza-mega-gyokou-e8`） | 39.025, 139.852 | 39.105, 139.8779 | 9.2km | 女鹿の集落の前の小さな突堤の付け根 | [地図](https://maps.gsi.go.jp/#14/39.1038/139.8790/&base=std&ls=std&disp=1) |
| 置賜白川（山形県、`okitama-shirakawa-keiryu`） | 38, 139.8833 | 37.918, 139.8827 | 9.1km | 地理院の地名検索『白川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=白川) |
| 忠別川（北海道、`chubetsugawa-trout`） | 43.5886, 142.7953 | 43.6298, 142.6975 | 9.1km | 上忠別橋の上流の忠別川の水面、忠別湖の東 | [地図](https://maps.gsi.go.jp/#14/43.6292/142.6960/&base=std&ls=std&disp=1) |
| 北郷・広渡川（宮崎県、`hirotogawa-kitago-w6`） | 31.68, 131.28 | 31.6933, 131.375 | 9.1km | 北郷町郷之原、日南北郷ICの西の道路橋（広渡川の本流） | [地図](https://maps.gsi.go.jp/#14/31.7196/131.3774/&base=std&ls=std&disp=1) |
| 安岐漁港（大分県、`aki-gyokou-a10`） | 33.48, 131.632 | 33.464, 131.7269 | 9.0km | 安岐漁港（錨記号）の岸壁、安岐町下原 | [地図](https://maps.gsi.go.jp/#14/33.4698/131.7236/&base=std&ls=std&disp=1) |
| 揖斐川（岐阜県、`ibigawa-river`） | 35.3917, 136.5889 | 35.4722, 136.5833 | 9.0km | 地理院の地名検索『揖斐川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=揖斐川) |
| 阿木川ダム（岐阜県、`agigawa-dam-gifu`） | 35.406, 137.334 | 35.4113, 137.4323 | 8.9km | 阿木川湖の西岸、湯壺川橋の南の岸（恵那市の側） | [地図](https://maps.gsi.go.jp/#14/35.4152/137.4363/&base=std&ls=std&disp=1) |
| 鶴見漁港（大分県、`tsurumi-gyokou-saiki-a12`） | 33.026, 131.934 | 32.9498, 131.9628 | 8.9km | 松浦漁港（錨記号）、沖松浦の北ノ浦の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/32.9455/131.9651/&base=std&ls=std&disp=1) |
| 野洲市吉川護岸（滋賀県、`yasu-yoshikawa-gogan-a12`） | 35.068, 136.034 | 35.1342, 135.9802 | 8.8km | 野洲市吉川の西側の湖岸（中主吉川公園の西） | [地図](https://maps.gsi.go.jp/#14/35.1232/135.9743/&base=std&ls=std&disp=1) |
| 新門司マリーナ堤防（福岡県、`shinmoji-marina-teibo`） | 33.968, 130.992 | 33.8895, 131.0039 | 8.8km | 新門司北の北東の角、防波堤で囲った小さな港の堤防の付け根 | [地図](https://maps.gsi.go.jp/#14/33.8889/130.9986/&base=std&ls=std&disp=1) |
| 庄川上流（砺波）（富山県、`shogawa-upper`） | 36.5167, 136.9333 | 36.5812, 136.99 | 8.8km | 地理院の地名検索『庄川』の川の上の点。住所の砺波市庄川町青島(36.5819,136.9818)の前 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=庄川) |
| 重茂半島の磯（岩手県、`omoe-hanto-iso-e8`） | 39.625, 142.07 | 39.5461, 142.0711 | 8.8km | 魹ヶ崎の灯台のそばの岩場 | [地図](https://maps.gsi.go.jp/#14/39.5404/142.0291/&base=std&ls=std&disp=1) |
| 長崎鼻海岸（大分県、`nagasakibana-kaigan-a13`） | 33.625, 131.585 | 33.6839, 131.5225 | 8.7km | 長崎鼻の先端 | [地図](https://maps.gsi.go.jp/#14/33.6839/131.5224/&base=std&ls=std&disp=1) |
| 加賀・塩屋漁港（石川県、`kaga-shioya-gyokou-a11`） | 36.325, 136.335 | 36.2962, 136.2444 | 8.7km | 塩屋港（錨記号）、大聖寺川の河口の北側の岸 | [地図](https://maps.gsi.go.jp/#14/36.2964/136.2489/&base=std&ls=std&disp=1) |
| 能登島（石川県、`notojima-tsuri`） | 37.075, 136.993 | 37.1379, 136.9352 | 8.7km | 能登島閨町の北の入江、小さな船だまりの岸 | [地図](https://maps.gsi.go.jp/#14/37.1362/136.9362/&base=std&ls=std&disp=1) |
| 江津市波子漁港（島根県、`gotsu-hashigo-port`） | 35.024, 132.217 | 34.9691, 132.1494 | 8.7km | 波子の集落の北、石見海浜公園の下の船だまりの岸壁 | [地図](https://maps.gsi.go.jp/#14/34.9622/132.1534/&base=std&ls=std&disp=1) |
| 櫛田川上流（三重県、`kushidagawa-upper`） | 34.4167, 136.2667 | 34.4181, 136.1723 | 8.7km | 飯高町加波を流れる櫛田川の川筋（中加波の西） | [地図](https://maps.gsi.go.jp/#14/34.4131/136.1709/&base=std&ls=std&disp=1) |
| 奈良井川（長野県、`naraigawa-nagano`） | 36.143, 137.885 | 36.0658, 137.8976 | 8.7km | 宗賀の本山の西を流れる奈良井川 | [地図](https://maps.gsi.go.jp/#14/36.0722/137.9215/&base=std&ls=std&disp=1) |
| 大田市仁摩漁港（島根県、`oda-nima-port`） | 35.151, 132.306 | 35.1565, 132.4006 | 8.6km | 仁万漁港（錨記号）の岸壁、仁摩町仁万の港の集落 | [地図](https://maps.gsi.go.jp/#14/35.1522/132.4082/&base=std&ls=std&disp=1) |
| 浜中町散布漁港（北海道、`hamanaka-chirippu-port-a12`） | 43.032, 145.135 | 43.0296, 145.0291 | 8.6km | 散布漁港（錨記号）、火散布の岸壁 | [地図](https://maps.gsi.go.jp/#14/43.0330/145.0172/&base=std&ls=std&disp=1) |
| 加賀橋立漁港（石川県、`kaga-hashitate-gyokou`） | 36.334, 136.224 | 36.3534, 136.317 | 8.6km | 橋立漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/36.3504/136.3109/&base=std&ls=std&disp=1) |
| 鳥海高原月光川（山形県、`chokai-gakkou-gawa6`） | 38.963, 139.933 | 39.0281, 139.9853 | 8.5km | 地理院の地名検索『月光川ダム』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=月光川ダム) |
| 宝亀漁港（長崎県、`houki-gyokou-a13`） | 33.355, 129.445 | 33.3016, 129.5108 | 8.5km | 宝亀の集落の南の港、防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/33.3250/129.4783/&base=std&ls=std&disp=1) |
| 市原海釣り施設（オリジナルメーカー海づり公園）（千葉県、`ichihara-sea-fishing`） | 35.468, 140.081 | 35.5425, 140.0604 | 8.5km | 養老川臨海公園の北西の角、沖の桟橋へ渡る橋の付け根 | [地図](https://maps.gsi.go.jp/#14/35.5409/140.0621/&base=std&ls=std&disp=1) |
| 太良町竹崎漁港（佐賀県、`tara-takezaki-gyokou`） | 33.027, 130.194 | 32.9541, 130.2185 | 8.4km | 道越漁港（竹崎）（錨記号）の岸壁、大浦甲 | [地図](https://maps.gsi.go.jp/#14/32.9557/130.2193/&base=std&ls=std&disp=1) |
| 揖斐川上流・坂内（岐阜県、`ibigawa-sakauchi`） | 35.625, 136.448 | 35.6277, 136.3555 | 8.4km | 地理院の地名検索『坂内川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=坂内川) |
| 白浜町日置（和歌山県、`shirahama-hiki`） | 33.6217, 135.3694 | 33.5676, 135.4321 | 8.4km | 日置の海岸の磯「村島磯」の付け根 | [地図](https://maps.gsi.go.jp/#14/33.5618/135.4637/&base=std&ls=std&disp=1) |
| 大樹町旭浜海岸（北海道、`taiki-asahihama-surf-a10`） | 42.465, 143.309 | 42.4237, 143.3938 | 8.3km | 旭浜の集落の前、旭浜の港のすぐ北の砂浜 | [地図](https://maps.gsi.go.jp/#14/42.4339/143.3969/&base=std&ls=std&disp=1) |
| 日南海岸・鵜戸神宮下（宮崎県、`nichinan-udo-jingu-shita-s8`） | 31.59, 131.415 | 31.6505, 131.4669 | 8.3km | 鵜戸神宮の海側の岸 | [地図](https://maps.gsi.go.jp/#14/31.6505/131.4668/&base=std&ls=std&disp=1) |
| 桐生川（梅田湖上流）（群馬県、`kiryugawa-umeda`） | 36.5, 139.3167 | 36.4953, 139.4097 | 8.3km | 梅田湖の上流、梅田町五丁目を流れる桐生川 | [地図](https://maps.gsi.go.jp/#14/36.5043/139.4040/&base=std&ls=std&disp=1) |
| 白石川（宮城県、`shiroishigawa-keiryu`） | 38.0333, 140.5167 | 38.0057, 140.605 | 8.3km | 地理院の地名検索『白石川』の点のうち白石市西益岡町に近い点 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=白石川) |
| 周防大島久賀港堤防（山口県、`suou-oshima-kuka-port`） | 33.928, 132.182 | 33.9492, 132.2682 | 8.3km | 久賀港（錨記号）の東側、防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/33.9489/132.2661/&base=std&ls=std&disp=1) |
| 津保川・美濃加茂エリア（岐阜県、`tsubogawa-minokamo-gifu`） | 35.489, 137.028 | 35.4672, 136.9405 | 8.3km | 地理院の地名検索『津保川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=津保川) |
| 白糠町恋問海岸（北海道、`shiranuka-koitoi-surf-a12`） | 42.958, 144.075 | 42.9845, 144.1696 | 8.2km | 恋問（六）の前の波打ち際 | [地図](https://maps.gsi.go.jp/#14/42.9811/144.1501/&base=std&ls=std&disp=1) |
| 三津漁港（高知県、`mitsu-gyokou-muroto-a13`） | 33.365, 134.165 | 33.2932, 134.1864 | 8.2km | 三津漁港（錨記号）の掘り込みの西側の岸 | [地図](https://maps.gsi.go.jp/#14/33.3173/134.1814/&base=std&ls=std&disp=1) |
| 伊自良湖（岐阜県、`ijirako-fishing-a11`） | 35.595, 136.785 | 35.5649, 136.7023 | 8.2km | 地理院の地名検索『伊自良湖』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=伊自良湖) |
| 多古鼻（島根県、`takonohana-shimane-w6`） | 35.56, 133.01 | 35.6016, 133.0847 | 8.2km | 多古鼻の西の先 | [地図](https://maps.gsi.go.jp/#14/35.6017/133.0844/&base=std&ls=std&disp=1) |
| 男鹿半島西海岸帆掛島（秋田県、`oga-hokakeijima-rocky-a13`） | 39.905, 139.685 | 39.8592, 139.7597 | 8.2km | 帆掛島の付け根の磯、潮瀬崎の東隣 | [地図](https://maps.gsi.go.jp/#14/39.8576/139.7579/&base=std&ls=std&disp=1) |
| 琵琶湖・近江舞子内湖（滋賀県、`biwako-omimaiko-naiko-a9`） | 35.164, 135.925 | 35.2316, 135.9598 | 8.2km | 近江舞子の「内湖」の北側の岸 | [地図](https://maps.gsi.go.jp/#14/35.2448/135.9339/&base=std&ls=std&disp=1) |
| 有滝堤防（三重県、`aritaki-bohatei`） | 34.473, 136.735 | 34.5442, 136.7154 | 8.1km | 有滝町の砂州の先、豊北漁港（有滝）の外側の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.5400/136.6984/&base=std&ls=std&disp=1) |
| 岩洞湖（岩手県、`iwate-gandoko-lake`） | 39.8072, 141.2661 | 39.8196, 141.3597 | 8.1km | 岩洞湖の東の岸、国道455号のそば | [地図](https://maps.gsi.go.jp/#14/39.8154/141.3386/&base=std&ls=std&disp=1) |
| 新門司マリーナ（福岡県、`shin-moji-marina-s8`） | 33.96, 131.025 | 33.8901, 131.0019 | 8.1km | 新門司北の北東の角、防波堤で囲った小さな港の岸 | [地図](https://maps.gsi.go.jp/#14/33.8889/130.9986/&base=std&ls=std&disp=1) |
| 三種町釜谷浜海岸（秋田県、`mitane-kamayahama-beach-a11`） | 40.028, 139.958 | 40.1003, 139.9609 | 8.0km | 釜谷の集落の海側の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/40.1026/139.9665/&base=std&ls=std&disp=1) |
| 本庄漁港（京都府、`honjo-gyoko-ine`） | 35.665, 135.255 | 35.7354, 135.2743 | 8.0km | 本庄浜の港の北側の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/35.7488/135.2401/&base=std&ls=std&disp=1) |
| 遊佐町西浜サーフ（山形県、`yuza-nishihama-surf6`） | 39.003, 139.823 | 39.0649, 139.8706 | 8.0km | 西浜の前、吹浦の港の南どなりの砂浜 | [地図](https://maps.gsi.go.jp/#14/39.0765/139.8727/&base=std&ls=std&disp=1) |
| 安中・碓氷湖（群馬県、`annaka-usui-ko-a13`） | 36.358, 138.795 | 36.3538, 138.7058 | 8.0km | 碓氷湖の湖面 | [地図](https://maps.gsi.go.jp/#14/36.3761/138.6882/&base=std&ls=std&disp=1) |
| 三重漁港（長崎県、`mie-gyokou-nagasaki`） | 32.758, 129.786 | 32.8222, 129.7474 | 8.0km | 三重浦の港の岸壁、三重の集落の前 | [地図](https://maps.gsi.go.jp/#14/32.8311/129.7442/&base=std&ls=std&disp=1) |
| 姫川（小谷村）（長野県、`himekawa-otari-a11`） | 36.835, 137.905 | 36.7634, 137.9029 | 8.0km | 千国駅のすぐ東を流れる姫川 | [地図](https://maps.gsi.go.jp/#14/36.7609/137.8834/&base=std&ls=std&disp=1) |
| 北山川上流域（奈良県、`kitayamagawa-jouryuuiki-a9`） | 34.194, 135.958 | 34.1325, 136.0015 | 7.9km | 河合の集落の前、村役場のすぐ下流の北山川の水面 | [地図](https://maps.gsi.go.jp/#14/34.1249/136.0013/&base=std&ls=std&disp=1) |
| 土生港（淡路島）（兵庫県、`awaji-habu-ko`） | 34.27, 134.81 | 34.1996, 134.7975 | 7.9km | 灘漁港（錨記号）の岸壁、灘円実の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.2070/134.7812/&base=std&ls=std&disp=1) |
| 益田市飯浦漁港（島根県、`masuda-iinoura-port`） | 34.647, 131.781 | 34.6738, 131.701 | 7.9km | 飯浦漁港（錨記号）の西側の岸壁、飯浦町の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.6692/131.7219/&base=std&ls=std&disp=1) |
| 男鹿川（日光市）（栃木県、`tochigi-ojikagawa-stream`） | 36.9267, 139.7481 | 36.9809, 139.6907 | 7.9km | 地理院の地名検索『男鹿川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=男鹿川) |
| 積丹美国漁港（北海道、`shakotan-bikuni-gyokou6`） | 43.235, 140.562 | 43.2986, 140.604 | 7.8km | 美国漁港（錨記号）、船澗の岸壁 | [地図](https://maps.gsi.go.jp/#14/43.3000/140.6000/&base=std&ls=std&disp=1) |
| みなかみ・赤谷川（群馬県、`minakami-akayagawa-a13`） | 36.785, 138.952 | 36.7312, 138.895 | 7.8km | 猿ヶ京温泉・宮野の東を流れる赤谷川（赤谷湖の上流） | [地図](https://maps.gsi.go.jp/#14/36.7287/138.8831/&base=std&ls=std&disp=1) |
| 土佐湾・仁淀川河口（高知県、`niyodogawa-kakou-w6`） | 33.51, 133.42 | 33.4588, 133.4781 | 7.8km | 仁淀川河口大橋の西詰の海側、西岸（土佐市新居の側） | [地図](https://maps.gsi.go.jp/#14/33.4587/133.4795/&base=std&ls=std&disp=1) |
| 湧別漁港（北海道、`yubetsu-port-a10`） | 44.173, 143.568 | 44.2306, 143.6244 | 7.8km | 湧別漁港（錨記号）の岸壁、港町 | [地図](https://maps.gsi.go.jp/#14/44.2298/143.6209/&base=std&ls=std&disp=1) |
| 倉敷市児島琴浦港（岡山県、`kojima-kotoura-port`） | 34.418, 133.782 | 34.4717, 133.837 | 7.8km | 児島田の口（七）の西、灯台記号のある防波堤に囲まれた港の東の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.4711/133.8431/&base=std&ls=std&disp=1) |
| 蒲刈漁港（広島県、`kamagari-gyokou-hiroshima`） | 34.147, 132.682 | 34.181, 132.7563 | 7.8km | 上蒲刈島の東、大浦トンネルの北の港の奥の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.1838/132.7210/&base=std&ls=std&disp=1) |
| 由利本荘市松ヶ崎漁港（秋田県、`yurihonjo-matsugasaki-port-a11`） | 39.438, 140.018 | 39.5048, 140.0458 | 7.8km | 松ヶ崎の海側の港の内側の岸 | [地図](https://maps.gsi.go.jp/#14/39.4966/140.0587/&base=std&ls=std&disp=1) |
| 古江漁港（三重県、`furue-gyoko-owase`） | 33.928702, 136.145673 | 33.9769, 136.2071 | 7.8km | 古江漁港（錨記号）の北側の岸壁、防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/33.9944/136.1789/&base=std&ls=std&disp=1) |
| 仙台市井土浜海岸（宮城県、`sendai-idohama-beach-a12`） | 38.138, 140.938 | 38.2018, 140.975 | 7.8km | 井土の集落の海側の波打ち際 | [地図](https://maps.gsi.go.jp/#14/38.1855/140.9626/&base=std&ls=std&disp=1) |
| 四万十川中流（江川崎〜口屋内）（高知県、`shimantogawa-mid-ekawasaki`） | 33.1328, 132.8903 | 33.1337, 132.8066 | 7.8km | 地理院の地名検索「四万十川（渡川）」。江川崎と口屋内のあいだの川の上 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=四万十川) |
| 三豊市荘内半島漁港（香川県、`mitoyo-shonai-hanto-port`） | 34.182, 133.592 | 34.2498, 133.6126 | 7.8km | 詫間町積の海沿い、南柳の北の小さな防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.2507/133.5971/&base=std&ls=std&disp=1) |
| 初瀬ダム（まほろば湖）（奈良県、`hase-dam-mahoroba`） | 34.476, 135.91 | 34.5457, 135.9124 | 7.8km | 地理院の地名検索『まほろば湖』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=まほろば湖) |
| 階上海岸（青森県、`hashikami-kaigan6`） | 40.506735, 141.607441 | 40.4562, 141.6705 | 7.7km | 階上駅の東、小舟渡漁港の西の岩の波打ち際 | [地図](https://maps.gsi.go.jp/#14/40.4483/141.6766/&base=std&ls=std&disp=1) |
| 和田浦漁港（千葉県、`wadaura-gyoko6`） | 34.9688, 139.992 | 35.0362, 140.0131 | 7.7km | 和田漁港（錨記号）の奥の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.0434/140.0169/&base=std&ls=std&disp=1) |
| 神流川（上野村地区）（群馬県、`kanna-river-ueno-a10`） | 36.025, 138.825 | 36.0827, 138.7782 | 7.7km | 上野村の役場のそば（乙母・川和）の神流川 | [地図](https://maps.gsi.go.jp/#14/36.0794/138.7482/&base=std&ls=std&disp=1) |
| 大井川上流（寸又峡）（静岡県、`oigawa-upper-sumatakyo`） | 35.1183, 138.1697 | 35.179, 138.1297 | 7.7km | 地理院の地名検索『寸又川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=寸又川) |
| 名取川上流（宮城県、`natorigawa-keiryu`） | 38.2, 140.65 | 38.2683, 140.6412 | 7.6km | 地理院の地名検索『名取川』の川の上の点。最寄りの大字は仙台市太白区秋保町長袋(1.2km) | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=名取川) |
| 室蘭崎守ふ頭（北海道、`muroran-sakimori-futo`） | 42.343, 141.005 | 42.3696, 140.9194 | 7.6km | 崎守町の海側、崎守駅の南西にあるふ頭の岸壁 | [地図](https://maps.gsi.go.jp/#14/42.3774/140.9228/&base=std&ls=std&disp=1) |
| 高梁川下流（倉敷〜総社）（岡山県、`takahashigawa-lower-unagi`） | 34.5683, 133.7541 | 34.6319, 133.7243 | 7.6km | 地理院の地名検索「高梁川橋」。総社市清音古地から1.0km | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=高梁川) |
| 泊港（鳥取県、`tomari-kou-tottori-w6`） | 35.505, 134.019 | 35.5143, 133.9365 | 7.5km | 泊漁港（錨記号）の南側の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.5131/133.9425/&base=std&ls=std&disp=1) |
| 鹿島サーフ（茨城県、`kashima-surf-e8`） | 35.97, 140.7 | 36.0199, 140.6435 | 7.5km | 荒野の集落の前の砂浜。南北の突堤（ヘッドランド）の間 | [地図](https://maps.gsi.go.jp/#14/36.0212/140.6320/&base=std&ls=std&disp=1) |
| 高見島周辺護岸（香川県、`takamijima-gogan-kagawa`） | 34.246, 133.71 | 34.3096, 133.6822 | 7.5km | 高見港（錨記号）の岸壁、浜の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.3100/133.6816/&base=std&ls=std&disp=1) |
| 聖湖（麻績村）（長野県、`hijirilake-omi-a11`） | 36.435, 138.015 | 36.4882, 138.0667 | 7.5km | 地理院の地名検索『聖湖』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=聖湖) |
| 土々呂漁港（宮崎県、`totoro-gyokou-a10`） | 32.578, 131.683 | 32.5105, 131.6837 | 7.5km | 土々呂漁港（錨記号）、土々呂町三丁目の岸壁 | [地図](https://maps.gsi.go.jp/#14/32.5120/131.6823/&base=std&ls=std&disp=1) |
| 牡鹿半島荻浜漁港（宮城県、`oshika-ogihama-port-a12`） | 38.328, 141.508 | 38.3762, 141.4479 | 7.5km | 荻浜港（錨記号）の岸壁、荻浜の集落の前 | [地図](https://maps.gsi.go.jp/#14/38.3755/141.4459/&base=std&ls=std&disp=1) |
| 宍道湖畔・松江市内（島根県、`shinjiko-matsue-shinai`） | 35.45, 132.9667 | 35.455, 133.0492 | 7.5km | 宍道湖の東岸、袖師ヶ浦の文字の前の岸 | [地図](https://maps.gsi.go.jp/#14/35.4553/133.0503/&base=std&ls=std&disp=1) |
| 琵琶湖大橋東詰（滋賀県、`biwako-ohashi-east-k8`） | 35.118, 136.025 | 35.1194, 135.943 | 7.5km | 琵琶湖大橋の東のたもとの湖岸（守山市今浜町） | [地図](https://maps.gsi.go.jp/#14/35.1232/135.9743/&base=std&ls=std&disp=1) |
| 梓川（上高地入口・沢渡地区）（長野県、`azusagawa-sawando-a10`） | 36.185, 137.735 | 36.1638, 137.6563 | 7.5km | 地理院の地名検索『梓川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=梓川) |
| 加賀橋立港（石川県、`kaga-hashitate-port`） | 36.321, 136.246 | 36.3535, 136.3185 | 7.4km | 橋立漁港（錨記号）の東寄り、田尻町側の岸壁 | [地図](https://maps.gsi.go.jp/#14/36.3504/136.3109/&base=std&ls=std&disp=1) |
| 奥入瀬川河口（青森県、`oirasegawa-kakou`） | 40.568, 141.388 | 40.6031, 141.4627 | 7.4km | 地理院の地名検索『奥入瀬川』の河口側の端の点。最寄りの大字はおいらせ町東下川原(0.1km) | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=奥入瀬川) |
| 月山ダム月山湖（山形県、`gassan-dam-gassanko6`） | 38.588, 139.983 | 38.5744, 139.8995 | 7.4km | 月山ダムの湖（地図の名はあさひ月山湖）の東の岸、国道112号のそば、堤から約1km上流 | [地図](https://maps.gsi.go.jp/#14/38.5829/139.8963/&base=std&ls=std&disp=1) |
| 温海温泉海岸（山形県、`atsumi-onsen-kaigan`） | 38.56, 139.567 | 38.6249, 139.5862 | 7.4km | あつみ温泉駅の海側の岸（不動岩の南） | [地図](https://maps.gsi.go.jp/#14/38.6316/139.5917/&base=std&ls=std&disp=1) |
| いわき市鮫川河口サーフ（福島県、`iwaki-samegawa-surf-a12`） | 36.835, 140.828 | 36.8985, 140.8049 | 7.4km | 鮫川の河口の南、錦町須賀の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/36.9042/140.8115/&base=std&ls=std&disp=1) |
| 淡路島・丸山漁港（兵庫県、`awaji-maruyama-gyokou-k8`） | 34.23, 134.687 | 34.292, 134.6596 | 7.3km | 丸山漁港（錨記号）の東側の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.2687/134.6811/&base=std&ls=std&disp=1) |
| 入間川（豊水橋付近）（埼玉県、`iruma-river-hosui-bridge`） | 35.835, 139.462 | 35.8513, 139.3831 | 7.3km | 国道の豊水橋（入間川、北側が狭山市根岸） | [地図](https://maps.gsi.go.jp/#14/35.8580/139.3628/&base=std&ls=std&disp=1) |
| 牛堀地区・霞ヶ浦（茨城県、`ushibori-kasumigaura-a9`） | 35.977, 140.429 | 35.962, 140.5081 | 7.3km | 北利根橋の北、牛堀側の霞ヶ浦の出口の岸 | [地図](https://maps.gsi.go.jp/#14/35.9612/140.5162/&base=std&ls=std&disp=1) |
| 耳川上流（椎葉村）（宮崎県、`miyazaki-mimikawa-shiiba-stream`） | 32.4567, 131.1128 | 32.4699, 131.1887 | 7.3km | 地理院の地名検索「耳川」の川の点。大字の代表点（位置参照情報）では下福良が最寄り | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=耳川) |
| 湯梨浜町泊漁港（鳥取県、`yurihama-tomari-port`） | 35.49, 133.862 | 35.5143, 133.9365 | 7.3km | 泊漁港（錨記号）の南側の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.5131/133.9425/&base=std&ls=std&disp=1) |
| 庄内浜中海岸（山形県、`shonai-nakaumi-beach-a11`） | 38.888, 139.808 | 38.8277, 139.7757 | 7.3km | 浜中の集落の正面の砂浜 | [地図](https://maps.gsi.go.jp/#14/38.8219/139.7854/&base=std&ls=std&disp=1) |
| 幡豆・東幡豆漁港（愛知県、`hazu-higashihazu-gyokou-a13`） | 34.788, 137.068 | 34.7848, 137.1474 | 7.3km | 東幡豆港（錨記号）の東側、防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.7844/137.1398/&base=std&ls=std&disp=1) |
| 聖湖（長野県、`hijiriko-nagano`） | 36.441, 138.011 | 36.4882, 138.0667 | 7.2km | 地理院の地名検索『聖湖』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=聖湖) |
| 大飛島漁港（岡山県、`ohishima-gyokou-a13`） | 34.385, 133.445 | 34.3395, 133.5013 | 7.2km | 大飛島港（錨記号）の北側、沖浦の船だまりの岸 | [地図](https://maps.gsi.go.jp/#14/34.3382/133.4991/&base=std&ls=std&disp=1) |
| 鹿屋市古江港（鹿児島県、`kanoya-furue-port`） | 31.349, 130.726 | 31.4035, 130.7675 | 7.2km | 鹿屋港（錨記号）、古江町の前の岸壁 | [地図](https://maps.gsi.go.jp/#14/31.4074/130.7692/&base=std&ls=std&disp=1) |
| 雨畑湖（山梨県、`amehata-ko6`） | 35.3428, 138.3528 | 35.4042, 138.3268 | 7.2km | 雨畑湖の南西の岸、馬場の集落の近く | [地図](https://maps.gsi.go.jp/#14/35.3753/138.3223/&base=std&ls=std&disp=1) |
| 犀川 安曇野エリア（長野県、`saigawa-azumino`） | 36.337, 137.902 | 36.2826, 137.9455 | 7.2km | 地理院の地名検索『梓川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=梓川) |
| 有家漁港（岩手県、`uge-port-a11`） | 40.348, 141.708 | 40.3155, 141.7812 | 7.2km | 有家川の河口の北側の小さな港の岸壁 | [地図](https://maps.gsi.go.jp/#14/40.3181/141.7650/&base=std&ls=std&disp=1) |
| 東幡豆港（愛知県、`higashihazu-kou`） | 34.775, 137.07 | 34.7848, 137.1474 | 7.2km | 東幡豆港（錨記号）の東側、防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.7844/137.1398/&base=std&ls=std&disp=1) |
| 壱岐・芦辺港（長崎県、`iki-ashibe-kou-s8`） | 33.750263, 129.783873 | 33.8093, 129.7536 | 7.1km | 芦辺港のフェリー発着所の岸壁（芦辺漁港の錨記号の西） | [地図](https://maps.gsi.go.jp/#14/33.8012/129.7600/&base=std&ls=std&disp=1) |
| 珠洲・見附島海岸（石川県、`suzu-mitsukejima-kaigan-a13`） | 37.458, 137.268 | 37.3969, 137.2443 | 7.1km | 見附島の正面の浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/37.4014/137.2409/&base=std&ls=std&disp=1) |
| 日野川河口（滋賀県、`hinogawa-kakou-a12`） | 35.092, 136.068 | 35.1464, 136.0273 | 7.1km | 琵琶湖に注ぐ日野川の河口、日野川大橋の西のたもと（佐波江町側） | [地図](https://maps.gsi.go.jp/#15/35.1464/136.0273/&base=std&ls=std&disp=1) |
| 入善漁港（富山県、`nyuzen-gyokou-toyama`） | 36.914, 137.507 | 36.9253, 137.4286 | 7.1km | 芦崎の西、灯台のある港の岸壁 | [地図](https://maps.gsi.go.jp/#14/36.9242/137.4316/&base=std&ls=std&disp=1) |
| 笠戸島大城岬（山口県、`kasadojima-oshiromisaki-a12`） | 33.905, 131.825 | 33.9668, 131.8432 | 7.1km | 大城岬の先端 | [地図](https://maps.gsi.go.jp/#14/33.9668/131.8418/&base=std&ls=std&disp=1) |
| 普代村黒崎漁港（岩手県、`fudai-kurosaki-port-a12`） | 39.955, 141.878 | 40.0078, 141.9232 | 7.0km | 岬の黒崎の西、黒崎の集落へ上る道の下の小さな港の岸壁 | [地図](https://maps.gsi.go.jp/#14/40.0046/141.9129/&base=std&ls=std&disp=1) |
| いわき市江名港南堤防（福島県、`iwaki-ena-south-breakwater-a13`） | 36.935, 140.888 | 36.9653, 140.9573 | 7.0km | 江名港の南側、岸浦から東へ出て北へ折れる防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/36.9633/140.9555/&base=std&ls=std&disp=1) |
| 佐敷漁港（熊本県、`sashiki-gyokou-a12`） | 32.331, 130.543 | 32.3009, 130.4779 | 7.0km | 佐敷港（錨記号）の北側、計石西の岸壁 | [地図](https://maps.gsi.go.jp/#14/32.2999/130.4795/&base=std&ls=std&disp=1) |
| 琴浦町逢束漁港（鳥取県、`kotoura-outtsuka-port`） | 35.467, 133.645 | 35.5075, 133.7038 | 7.0km | 逢束の集落の前の突堤の付け根 | [地図](https://maps.gsi.go.jp/#14/35.4946/133.7282/&base=std&ls=std&disp=1) |
| 苫小牧西港（北海道、`tomakomai-nishi-port`） | 42.6289, 141.7181 | 42.637, 141.6337 | 7.0km | 苫小牧港の西港、入船町一丁目の岸壁、フェリー発着所の西 | [地図](https://maps.gsi.go.jp/#14/42.6321/141.6284/&base=std&ls=std&disp=1) |
| 裾花川・戸隠エリア（長野県、`susobana-togakushi-nagano`） | 36.731, 138.082 | 36.6692, 138.0717 | 6.9km | 戸隠祖山の裾花川の水面 | [地図](https://maps.gsi.go.jp/#14/36.6688/138.0711/&base=std&ls=std&disp=1) |
| 梓川（上高地入口）（長野県、`azusagawa-kamikochi-e8`） | 36.19, 137.705 | 36.1807, 137.6286 | 6.9km | 地理院の地名検索『梓川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=梓川) |
| 小田原港（早川港）（神奈川県、`odawara-hayakawa-kou-e8`） | 35.277747, 139.206528 | 35.2399, 139.1465 | 6.9km | 小田原漁港（錨記号）の早川駅側、内側の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.2412/139.1484/&base=std&ls=std&disp=1) |
| 郡上・長良川（美並地区）（岐阜県、`gujo-nagarakawa-minami-a13`） | 35.708, 136.908 | 35.6588, 136.9541 | 6.9km | 美並苅安駅の南、美並町白山の前の長良川の水面 | [地図](https://maps.gsi.go.jp/#14/35.6324/136.9501/&base=std&ls=std&disp=1) |
| 鬼怒川（宇都宮周辺）（栃木県、`kinugawa-utsunomiya`） | 36.54, 139.915 | 36.5826, 139.9704 | 6.8km | 板戸大橋の下の鬼怒川、板戸町の側の流れ | [地図](https://maps.gsi.go.jp/#14/36.5930/139.9830/&base=std&ls=std&disp=1) |
| 越前港（福井県、`echizen-kou`） | 35.973, 135.944 | 35.9295, 135.9977 | 6.8km | 越前漁港の厨の地区の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.9246/136.0121/&base=std&ls=std&disp=1) |
| 宇土長浜港（熊本県、`uto-nagahama-kou-a12`） | 32.682, 130.634 | 32.6938, 130.5623 | 6.8km | 長浜漁港（錨記号）の岸壁、長浜の集落の前 | [地図](https://maps.gsi.go.jp/#14/32.6789/130.5577/&base=std&ls=std&disp=1) |
| 佐世保・相浦港（長崎県、`sasebo-ainoura-kou-s8`） | 33.167133, 129.722997 | 33.191, 129.6555 | 6.8km | 相浦駅のすぐ西の入り江の岸壁（相浦町） | [地図](https://maps.gsi.go.jp/#14/33.1923/129.6574/&base=std&ls=std&disp=1) |
| 荘内半島・箱（香川県、`shounai-hako-w6`） | 34.2, 133.58 | 34.2606, 133.5907 | 6.8km | 箱崎の先の岸 | [地図](https://maps.gsi.go.jp/#14/34.2507/133.5971/&base=std&ls=std&disp=1) |
| 三尾漁港（兵庫県、`mio-gyokou-k8`） | 35.657, 134.578 | 35.6562, 134.5029 | 6.8km | 三尾の集落の西側、灯台のある小さい港の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.6538/134.5491/&base=std&ls=std&disp=1) |
| 板取川（岐阜県、`itadorigawa-gifu`） | 35.706, 136.871 | 35.7117, 136.7962 | 6.8km | 地理院の地名検索『板取川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=板取川) |
| にかほ市金浦漁港外堤防（秋田県、`nikaho-konoura-outer-a12`） | 39.198, 139.908 | 39.2588, 139.9102 | 6.8km | 金浦漁港（錨記号）の外側の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/39.2739/139.9308/&base=std&ls=std&disp=1) |
| 淡路島・郡家港（兵庫県、`awaji-gunge-kou-k8`） | 34.419, 134.813 | 34.4743, 134.8436 | 6.8km | 郡家港（錨記号）の岸壁、郡家川河口の東側 | [地図](https://maps.gsi.go.jp/#14/34.4819/134.8523/&base=std&ls=std&disp=1) |
| 相差漁港（三重県、`osatsu-gyoko`） | 34.378, 136.835 | 34.3871, 136.9078 | 6.8km | 相差町の南東、鯨崎の付け根の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.4056/136.9084/&base=std&ls=std&disp=1) |
| にかほ市平沢漁港堤防（秋田県、`nikaho-hirasawa-breakwater-a12`） | 39.238, 139.928 | 39.2929, 139.9613 | 6.7km | 平沢漁港（錨記号）の東側の防波堤の付け根の近くの岸 | [地図](https://maps.gsi.go.jp/#14/39.2739/139.9308/&base=std&ls=std&disp=1) |
| 鎧港（兵庫県、`yoroi-ko`） | 35.655, 134.65 | 35.6526, 134.5756 | 6.7km | 香住区鎧の入り江の港の岸壁、鎧駅の下 | [地図](https://maps.gsi.go.jp/#14/35.6538/134.5491/&base=std&ls=std&disp=1) |
| 砂原漁港（北海道、`sawara-gyokou-hokkaido`） | 42.066, 140.697 | 42.1255, 140.6829 | 6.7km | 砂原漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/42.1186/140.6896/&base=std&ls=std&disp=1) |
| 久慈漁港（茨城県、`kuji-gyokou-ibaraki6`） | 36.558, 140.653 | 36.5011, 140.6279 | 6.7km | 久慈町の東、日立港区の北どなりの漁港の形をした港の岸壁 | [地図](https://maps.gsi.go.jp/#14/36.4960/140.6201/&base=std&ls=std&disp=1) |
| 梶賀漁港（三重県、`kajika-gyoko`） | 34.025, 136.225 | 33.9651, 136.2171 | 6.7km | 梶賀町の入り江の奥、集落の前の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.9609/136.2168/&base=std&ls=std&disp=1) |
| 尻別川（北海道、`shiribetsugawa-trout`） | 42.8747, 140.5781 | 42.8163, 140.5581 | 6.7km | 地理院の地名検索『尻別川』（蘭越町の市街に近い川の上の点） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=尻別川) |
| 男鹿半島椿漁港（秋田県、`oga-tsubaki-port-a10`） | 39.904, 139.837 | 39.8629, 139.7796 | 6.7km | 椿漁港（船川港）（錨記号）の内側の岸壁 | [地図](https://maps.gsi.go.jp/#14/39.8750/139.8213/&base=std&ls=std&disp=1) |
| 秋田下浜海岸（秋田県、`akita-shimohama-kaigan-e8`） | 39.657, 140.001 | 39.6192, 140.0616 | 6.7km | 下浜駅の海側の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/39.6197/140.0646/&base=std&ls=std&disp=1) |
| 四万十川河口平野（高知県、`shimanto-hirano-a12`） | 32.938, 132.924 | 32.9537, 132.993 | 6.7km | 平野の浜の砂浜、平野の集落の東 | [地図](https://maps.gsi.go.jp/#14/32.9544/132.9903/&base=std&ls=std&disp=1) |
| 宍道湖・松江側岸（島根県、`shinjiko-matsue-w7`） | 35.449, 132.976 | 35.455, 133.0492 | 6.7km | 宍道湖の東岸、袖師ヶ浦の文字の前の岸 | [地図](https://maps.gsi.go.jp/#14/35.4553/133.0503/&base=std&ls=std&disp=1) |
| 弓ヶ浜（静岡県、`yumigahama-beach`） | 34.612, 138.958 | 34.6344, 138.8905 | 6.7km | 弓ヶ浜の砂浜の中央、湊の前の波打ち際 | [地図](https://maps.gsi.go.jp/#14/34.6343/138.8902/&base=std&ls=std&disp=1) |
| 歌津泊漁港（宮城県、`utatsu-tomari-port-a10`） | 38.756, 141.522 | 38.7032, 141.558 | 6.6km | 泊漁港（歌津）（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/38.7051/141.5376/&base=std&ls=std&disp=1) |
| 湯の児温泉護岸（熊本県、`yunoko-onsen-gogan-a11`） | 32.177, 130.392 | 32.2331, 130.4155 | 6.6km | 湯の児温泉の温泉街の前の護岸 | [地図](https://maps.gsi.go.jp/#14/32.2331/130.4175/&base=std&ls=std&disp=1) |
| 日南・鵜戸漁港（宮崎県、`udo-gyokou-nichinan-w6`） | 31.59, 131.44 | 31.6467, 131.4604 | 6.6km | 鵜戸の集落の東の小さな港の岸（鵜戸崎の西側） | [地図](https://maps.gsi.go.jp/#14/31.6505/131.4668/&base=std&ls=std&disp=1) |
| 紀伊長島港堤防（三重県、`kiinagashima-ko-teibo`） | 34.162, 136.284 | 34.2008, 136.3382 | 6.6km | 長島港（錨記号）の西側の岸壁、長島の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.1996/136.3426/&base=std&ls=std&disp=1) |
| 近江舞子（滋賀県、`omimaiko-k8`） | 35.176, 135.938 | 35.2319, 135.9622 | 6.6km | 「近江舞子」と書かれた湖岸の砂浜（内湖の東側） | [地図](https://maps.gsi.go.jp/#14/35.2448/135.9339/&base=std&ls=std&disp=1) |
| 丸亀市・広島港堤防（香川県、`marugame-hiroshima-kou`） | 34.378, 133.788 | 34.3631, 133.7186 | 6.6km | 江の浦港（錨記号）の東側の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.3700/133.7083/&base=std&ls=std&disp=1) |
| みなかみ・藤原湖（群馬県、`minakami-fujiwarako-a13`） | 36.852, 139.108 | 36.8151, 139.0503 | 6.6km | 地理院の地名検索『藤原湖』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=藤原湖) |
| 吉良サンライズパーク護岸（愛知県、`kira-sunrise-park`） | 34.836, 137.076 | 34.7789, 137.0936 | 6.5km | 吉良町宮崎の漁港の東側の埋立地の護岸 | [地図](https://maps.gsi.go.jp/#14/34.7822/137.1054/&base=std&ls=std&disp=1) |
| 鹿島灘サーフ（大竹海岸）（茨城県、`kashimanada-otake-surf-a10`） | 36.13, 140.64 | 36.1616, 140.5785 | 6.5km | 大竹の集落の前の砂浜 | [地図](https://maps.gsi.go.jp/#14/36.1598/140.5744/&base=std&ls=std&disp=1) |
| にかほ市飛漁港（秋田県、`nikaho-tobi-port-a13`） | 39.205, 139.928 | 39.2622, 139.9124 | 6.5km | 飛の集落の前の小さな港の岸壁 | [地図](https://maps.gsi.go.jp/#14/39.2739/139.9308/&base=std&ls=std&disp=1) |
| 島野浦漁港（宮崎県、`shimanoura-gyokou-a12`） | 32.654, 131.743 | 32.6655, 131.811 | 6.5km | 島野浦漁港（錨記号）の奥の岸壁、郵便局の前 | [地図](https://maps.gsi.go.jp/#14/32.6647/131.8210/&base=std&ls=std&disp=1) |
| 犀川・安曇野市明科付近（長野県、`saigawa-azumino-akashina-a9`） | 36.354, 137.992 | 36.3508, 137.9196 | 6.5km | 地理院の地名検索『犀川橋』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=犀川橋) |
| 君津・亀山湖（千葉県、`kimitsu-kameyamako-a13`） | 35.168, 140.085 | 35.2263, 140.0848 | 6.5km | 地理院の地名検索『亀山湖』。君津市川俣・豊田の大字の点の隣で住所と合う | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=亀山湖) |
| 住吉漁港（熊本県、`sumiyoshi-gyokou-uto-a10`） | 32.658, 130.627 | 32.7082, 130.592 | 6.5km | 住吉漁港（錨記号）、住吉神社の東側の岸 | [地図](https://maps.gsi.go.jp/#14/32.7036/130.5940/&base=std&ls=std&disp=1) |
| 萩市・見島本村港（山口県、`hagi-mishima-honmura-kou`） | 34.75, 131.083 | 34.7606, 131.1524 | 6.4km | 見島漁港（本村）（錨記号）の岸壁、本村の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.7692/131.1469/&base=std&ls=std&disp=1) |
| 島根半島千酌漁港（島根県、`chkumi-port`） | 35.564, 133.068 | 35.5628, 133.1392 | 6.4km | 千酌港（錨記号）の岸壁、美保関町千酌の集落の前 | [地図](https://maps.gsi.go.jp/#14/35.5507/133.1675/&base=std&ls=std&disp=1) |
| 柴山漁港（兵庫県、`shibayama-gyokou-hyogo`） | 35.653, 134.59 | 35.6555, 134.6612 | 6.4km | 柴山港（錨記号）の西側の岸壁、沖浦と上計の間 | [地図](https://maps.gsi.go.jp/#14/35.6597/134.6558/&base=std&ls=std&disp=1) |
| 面河川（愛媛県、`omogogawa-river`） | 33.7625, 133.05 | 33.7319, 133.1089 | 6.4km | 面河溪の川の水面（下流に仁淀川（面河川）の名） | [地図](https://maps.gsi.go.jp/#14/33.7319/133.1089/&base=std&ls=std&disp=1) |
| 赤石川（青森県、`akaishigawa-keiryu`） | 40.5667, 140.1333 | 40.6229, 140.116 | 6.4km | くろくまの滝の入口の南、赤石橋より下流の赤石川の水面 | [地図](https://maps.gsi.go.jp/#14/40.6246/140.1168/&base=std&ls=std&disp=1) |
| 石巻市牡鹿半島給分浜漁港（宮城県、`ishinomaki-kyubunhama-port-a12`） | 38.302, 141.538 | 38.3282, 141.4727 | 6.4km | 給分浜の集落の前の岸壁（十一面観音の東） | [地図](https://maps.gsi.go.jp/#14/38.3101/141.4936/&base=std&ls=std&disp=1) |
| 越戸突堤（愛知県、`koshido-tottei`） | 34.595, 137.087 | 34.594, 137.1568 | 6.4km | 越戸町の海岸の突堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.5947/137.1515/&base=std&ls=std&disp=1) |
| 波根海岸（島根県、`hakone-kaigan-shimane-w6`） | 35.187, 132.505 | 35.2416, 132.5266 | 6.4km | 波根駅の北西、中浜の集落の前の波打ち際 | [地図](https://maps.gsi.go.jp/#14/35.2391/132.5429/&base=std&ls=std&disp=1) |
| 山口市秋穂漁港（山口県、`yamaguchi-aio-port`） | 33.972, 131.482 | 34.0094, 131.4297 | 6.4km | 秋穂漁港（錨記号）の東側の岸壁、秋穂浦の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.0148/131.4529/&base=std&ls=std&disp=1) |
| 夏泊半島椿山海岸（青森県、`natsudomari-tsubakiyama`） | 40.978, 140.974 | 41.0049, 140.9073 | 6.3km | 椿神社の前の海岸（ツバキ自生北限地帯の海側） | [地図](https://maps.gsi.go.jp/#14/41.0039/140.9060/&base=std&ls=std&disp=1) |
| 鷹巣海水浴場横堤防（福井県、`takasu-teibou`） | 36.102, 136.008 | 36.1328, 136.0674 | 6.3km | 浜住町の砂浜の西の端 | [地図](https://maps.gsi.go.jp/#14/36.1209/136.0733/&base=std&ls=std&disp=1) |
| 男鹿半島潮瀬崎（秋田県、`oga-shiosezaki-rocky-a11`） | 39.835, 139.688 | 39.8581, 139.7558 | 6.3km | 潮瀬崎の灯台のそばの磯 | [地図](https://maps.gsi.go.jp/#14/39.8576/139.7579/&base=std&ls=std&disp=1) |
| 余笹川（那須町・伊王野地区）（栃木県、`yozasagawa-nasu-iouno-a12`） | 36.965, 140.065 | 36.9514, 140.1342 | 6.3km | 沼野井の前の余笹川の水面、伊王野の西 | [地図](https://maps.gsi.go.jp/#14/36.9675/140.1200/&base=std&ls=std&disp=1) |
| 長島蔵之元港（鹿児島県、`nagashima-kuranomoto-port`） | 32.205, 130.167 | 32.188, 130.1029 | 6.3km | 蔵之元のフェリー乗り場の岸（福泊、航路の点線の着く所） | [地図](https://maps.gsi.go.jp/#14/32.1801/130.1170/&base=std&ls=std&disp=1) |
| おいらせ町百石漁港北堤防（青森県、`oirase-momoishi-north-breakwater-a12`） | 40.558, 141.425 | 40.6066, 141.4635 | 6.3km | 川口の北、奥入瀬川の河口の北側にある防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/40.6038/141.4584/&base=std&ls=std&disp=1) |
| 弓ヶ浜（鳥取県、`yumigahama-tottori-w6`） | 35.51, 133.33 | 35.4589, 133.3597 | 6.3km | 皆生温泉（四）の前の砂浜 | [地図](https://maps.gsi.go.jp/#14/35.4584/133.3576/&base=std&ls=std&disp=1) |
| 黒部ダム下流域（富山県、`kurobegawa-karyo-nagano`） | 36.566, 137.736 | 36.5762, 137.6668 | 6.3km | 地理院の地名検索『黒部川』『黒部ダム』、富山県公式 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=黒部川) |
| 上越・谷浜海岸（新潟県、`joetsu-tanihama-kaigan-a13`） | 37.108, 138.158 | 37.1632, 138.1729 | 6.3km | 谷浜駅の前の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/37.1643/138.1331/&base=std&ls=std&disp=1) |
| 松浦・御厨港（長崎県、`matsuura-mikuriya-kou-s8`） | 33.349, 129.733 | 33.3653, 129.6685 | 6.3km | 御厨町里免の海岸の港の岸壁（御厨駅の東） | [地図](https://maps.gsi.go.jp/#14/33.3658/129.6625/&base=std&ls=std&disp=1) |
| 外ヶ浜町蟹田港外堤防（青森県、`sotogahama-kanita-outer-breakwater-a12`） | 41.072, 140.578 | 41.0492, 140.6462 | 6.3km | 蟹田漁港（錨記号）の北側、外側の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/41.0402/140.6442/&base=std&ls=std&disp=1) |
| 苫小牧東港（北海道、`tomakomai-higashi-ko`） | 42.635, 141.754 | 42.605, 141.8186 | 6.3km | 東港の浜厚真側、フェリー発着所の岸壁 | [地図](https://maps.gsi.go.jp/#14/42.6119/141.8672/&base=std&ls=std&disp=1) |
| 戸口港護岸（熊本県、`toguchi-kou-gogan-a13`） | 32.655, 130.605 | 32.6671, 130.5398 | 6.3km | 戸口町の川口の北側の護岸、船だまりの入口 | [地図](https://maps.gsi.go.jp/#14/32.6789/130.5577/&base=std&ls=std&disp=1) |
| 日立港（日立会瀬港）（茨城県、`hitachi-ko-aise`） | 36.526, 140.635 | 36.5787, 140.6591 | 6.2km | 会瀬町・相賀町の前の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/36.5769/140.6554/&base=std&ls=std&disp=1) |
| 南三陸町寄木漁港（宮城県、`minamisanriku-yoriki-port-a12`） | 38.658, 141.488 | 38.7077, 141.5203 | 6.2km | 寄木の集落の前の入り江の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/38.7051/141.5376/&base=std&ls=std&disp=1) |
| 小豆島大部港（香川県、`shodoshima-obu-port`） | 34.522, 134.222 | 34.5464, 134.2826 | 6.2km | 大部港（錨記号）の奥の岸壁、向町の北 | [地図](https://maps.gsi.go.jp/#14/34.5359/134.2777/&base=std&ls=std&disp=1) |
| 早戸川（宮ヶ瀬湖上流）（神奈川県、`hayatogawa-miyagase`） | 35.4883, 139.2283 | 35.4967, 139.1609 | 6.2km | 地理院の地名検索『早戸川』の川の上の点。相模原市緑区鳥屋の中 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=早戸川) |
| 渡漁港（鳥取県、`watari-gyokou-sakaiminato-a13`） | 35.518, 133.275 | 35.5143, 133.2069 | 6.2km | 境港市渡町の集落の前、中海に面した船だまりの岸 | [地図](https://maps.gsi.go.jp/#14/35.5039/133.2128/&base=std&ls=std&disp=1) |
| いわき新舞子海岸（福島県、`iwaki-shinmaiko6`） | 37.053, 140.913 | 37.0729, 140.9779 | 6.2km | 「新舞子」と書かれた海岸の波打ち際。夏井川の河口から約2km北 | [地図](https://maps.gsi.go.jp/#14/37.0833/140.9813/&base=std&ls=std&disp=1) |
| 東広島市安芸津漁港堤防（広島県、`higashihiroshima-akitsu-teibo`） | 34.302, 132.882 | 34.3153, 132.8171 | 6.1km | 安芸津港（錨記号）の奥、灯台記号のある防波堤の付け根、安芸津駅の南 | [地図](https://maps.gsi.go.jp/#14/34.3437/132.8007/&base=std&ls=std&disp=1) |
| 朱鞠内湖（北海道、`shumarinai-trout`） | 44.2897, 142.2642 | 44.3278, 142.2083 | 6.1km | 地理院の地名検索『朱鞠内湖』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=朱鞠内湖) |
| 十和田湖（子ノ口）（青森県、`towadako-west-konokuchi`） | 40.4539, 140.8711 | 40.4788, 140.9358 | 6.1km | 地理院の地名検索『子ノ口』(子ノ口港 140.9358,40.4788) | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=子ノ口) |
| 大丹生漁港（福井県、`oniyu-gyoko`） | 36.048, 135.965 | 36.0736, 136.0254 | 6.1km | 大丹生町の集落の前、防波堤の内側の岸 | [地図](https://maps.gsi.go.jp/#14/36.0597/136.0313/&base=std&ls=std&disp=1) |
| 小松 安宅海岸（石川県、`komatsu-ataka-kaigan`） | 36.366, 136.427 | 36.4204, 136.4165 | 6.1km | 安宅町の梯川の河口の南、灯台の西の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/36.4192/136.4187/&base=std&ls=std&disp=1) |
| 唐津・湊浜漁港（佐賀県、`saga-karatsu-minatohama-bulk`） | 33.469644, 129.963617 | 33.5243, 129.9559 | 6.1km | 湊浜漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.5149/129.9511/&base=std&ls=std&disp=1) |
| 釜石市小白浜海岸サーフ（岩手県、`kamaishi-koshirahama-surf-a13`） | 39.238, 141.925 | 39.2063, 141.867 | 6.1km | 小白浜の集落の前の海岸（小白浜漁港の西寄りの水際） | [地図](https://maps.gsi.go.jp/#14/39.2057/141.8711/&base=std&ls=std&disp=1) |
| 聖籠海岸（新潟県、`seiro-kaigan-niigata`） | 37.992, 139.213 | 38.02, 139.2729 | 6.1km | 次第浜の集落の北西の波打ち際 | [地図](https://maps.gsi.go.jp/#14/38.0152/139.2794/&base=std&ls=std&disp=1) |
| 由良漁港（鳥取）（鳥取県、`yura-port-tottori`） | 35.493, 133.823 | 35.4979, 133.7561 | 6.1km | 由良川の河口、由良宿の対岸寄りの船着き場 | [地図](https://maps.gsi.go.jp/#14/35.4946/133.7282/&base=std&ls=std&disp=1) |
| 荒川（寄居・長瀞）（埼玉県、`arakawa-yorii-nagatoro`） | 36.1, 139.1833 | 36.0945, 139.1163 | 6.1km | 長瀞駅の東を流れる荒川 | [地図](https://maps.gsi.go.jp/#14/36.0950/139.1023/&base=std&ls=std&disp=1) |
| 早月川（富山県、`hayatsukigawa-river`） | 36.75, 137.3417 | 36.7793, 137.3988 | 6.0km | 地理院の地名検索『早月川』。大字「魚津市吉野」の点から0.84km | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=早月川) |
| 越前海岸・大味漁港（福井県、`echizen-omi-gyokou-a10`） | 35.995, 136.015 | 36.0493, 136.0166 | 6.0km | 大味町の集落の前、小さな防波堤のある入り江の岸 | [地図](https://maps.gsi.go.jp/#14/36.0597/136.0313/&base=std&ls=std&disp=1) |
| いわき市沼之内漁港（福島県、`iwaki-numanouchi-port-a10`） | 37.064, 140.966 | 37.0107, 140.9789 | 6.0km | 富神崎の北側の港の防波堤の付け根（沼ノ内の浜街の南どなり） | [地図](https://maps.gsi.go.jp/#14/37.0095/140.9720/&base=std&ls=std&disp=1) |
| 男女群島（長崎県、`danjo-gunto`） | 32.0343, 128.3364 | 32.0425, 128.3997 | 6.0km | 男島の南の入り江、真ノ浦（真浦漁港）の岸 | [地図](https://maps.gsi.go.jp/#14/32.0462/128.3998/&base=std&ls=std&disp=1) |
| 鈴鹿港堤防（三重県、`suzuka-ko-teibo`） | 34.9189, 136.5812 | 34.8858, 136.6333 | 6.0km | 鈴鹿漁港（錨記号）の西側の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.8800/136.6290/&base=std&ls=std&disp=1) |
| 馬渡島漁港（佐賀県、`matarajima-port`） | 33.575, 129.827 | 33.5666, 129.7632 | 6.0km | 馬渡島の宮の本の集落の前、灯台のある防波堤の内側の岸 | [地図](https://maps.gsi.go.jp/#14/33.5728/129.7570/&base=std&ls=std&disp=1) |
| 大野川上流（竹田市）（大分県、`oita-onogawa-taketa-stream`） | 32.9753, 131.3867 | 32.928, 131.3562 | 6.0km | 竹田市岩本の集落のそばの川の水面 | [地図](https://maps.gsi.go.jp/#14/32.9279/131.3562/&base=std&ls=std&disp=1) |
| 倉敷市下津井田之浦漁港（岡山県、`shimotsui-tanoura-port`） | 34.392, 133.768 | 34.4362, 133.8051 | 6.0km | 下津井田之浦の前の船だまりの岸壁、瀬戸大橋の西側 | [地図](https://maps.gsi.go.jp/#14/34.4291/133.7925/&base=std&ls=std&disp=1) |
| いわき市三崎公園下磯（福島県、`iwaki-misaki-park-rocky-a13`） | 36.925, 140.855 | 36.9347, 140.921 | 6.0km | いわきマリンタワーの南、三崎の岬の磯 | [地図](https://maps.gsi.go.jp/#14/36.9253/140.8810/&base=std&ls=std&disp=1) |
| 芦北・御立岬（熊本県、`ashikita-otachimisaki-s8`） | 32.307, 130.478 | 32.3601, 130.4866 | 6.0km | 御立岬の先端 | [地図](https://maps.gsi.go.jp/#14/32.3601/130.4866/&base=std&ls=std&disp=1) |
| 鶴岡市由良海岸（山形県、`tsuruoka-yura-coast`） | 38.768, 139.723 | 38.7224, 139.6876 | 5.9km | 白山島の東側、由良の集落の前の砂浜 | [地図](https://maps.gsi.go.jp/#14/38.7133/139.6753/&base=std&ls=std&disp=1) |
| いわき市勿来港堤防（福島県、`iwaki-nakoso-breakwater-a12`） | 36.808, 140.808 | 36.8597, 140.792 | 5.9km | 勿来漁港（錨記号）の東側の突堤の付け根 | [地図](https://maps.gsi.go.jp/#14/36.8722/140.7880/&base=std&ls=std&disp=1) |
| 板取川（板取地区）（岐阜県、`itadorigawa-itadori-a10`） | 35.735, 136.855 | 35.7117, 136.7962 | 5.9km | 地理院の地名検索『板取川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=板取川) |
| 中林漁港（徳島県、`nakabayashi-gyokou-w6`） | 33.85, 134.69 | 33.903, 134.6919 | 5.9km | 中林漁港（錨記号）の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.9075/134.6899/&base=std&ls=std&disp=1) |
| 日置川（和歌山県、`hikigawa-river`） | 33.6917, 135.5708 | 33.6653, 135.5156 | 5.9km | 地理院の地名検索『日置川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=日置川) |
| 鹿島灘海岸サーフ（大竹海岸）（茨城県、`kashimanada-ohtake-surf`） | 36.128, 140.629 | 36.1616, 140.5785 | 5.9km | 大竹の集落の前の砂浜 | [地図](https://maps.gsi.go.jp/#14/36.1598/140.5744/&base=std&ls=std&disp=1) |
| 経ヶ岬漁港（京都府、`kyogamisaki-gyokou`） | 35.784, 135.258 | 35.7646, 135.1978 | 5.8km | 袖志の集落の西の港の岸 | [地図](https://maps.gsi.go.jp/#14/35.7488/135.2401/&base=std&ls=std&disp=1) |
| 名立港（新潟県、`nadachi-kou-niigata`） | 37.145, 138.148 | 37.1655, 138.0873 | 5.8km | 名立漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/37.1643/138.1331/&base=std&ls=std&disp=1) |
| 小野川湖（福島県、`onogawako-tsuri6`） | 37.693, 140.033 | 37.6682, 140.0912 | 5.8km | 地理院の地名検索『小野川湖』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=小野川湖) |
| 箒川・那須塩原市（栃木県、`houkigawa-nasushiobara-a9`） | 36.923, 139.824 | 36.9751, 139.8176 | 5.8km | 地理院の地名検索『箒川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=箒川) |
| 南さつま・坊津漁港（鹿児島県、`bonotsu-gyokou-w6`） | 31.32, 130.23 | 31.2679, 130.2268 | 5.8km | 坊津町坊の坊浦の港、下浜の灯台の付け根の岸 | [地図](https://maps.gsi.go.jp/#14/31.2629/130.2416/&base=std&ls=std&disp=1) |
| 付知川（岐阜県、`tsukechigawa-gifu`） | 35.661, 137.381 | 35.6416, 137.44 | 5.8km | 道の駅のそば、若宮大橋の付知川の水面（付知町） | [地図](https://maps.gsi.go.jp/#14/35.6329/137.4505/&base=std&ls=std&disp=1) |
| 白山市・松任海岸（石川県、`hakusan-matsutou-kaigan`） | 36.489, 136.551 | 36.5367, 136.5265 | 5.7km | 徳光SICの北、松任海浜公園へ続く砂浜 | [地図](https://maps.gsi.go.jp/#14/36.5326/136.5321/&base=std&ls=std&disp=1) |
| 大雪山系渓流（忠別川源流）（北海道、`daisetsuzan-keiryu`） | 43.6614, 142.8547 | 43.6238, 142.806 | 5.7km | 地理院の地名検索『忠別川』『天人峡』（天人峡温泉43.621656,142.780356の約2km上流の川の上） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=忠別川) |
| 奈良尾港（長崎県、`narao-kou`） | 32.895, 129.06 | 32.8436, 129.0629 | 5.7km | 奈良尾漁港（錨記号）の北側、フェリー発着所の前の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/32.8478/129.0748/&base=std&ls=std&disp=1) |
| 荒川ダム（能泉湖）（山梨県、`arakawa-dam-nosen6`） | 35.7328, 138.5218 | 35.7616, 138.5743 | 5.7km | 能泉湖（荒川ダムの湖）の水面、北西の岸寄り | [地図](https://maps.gsi.go.jp/#14/35.7385/138.5624/&base=std&ls=std&disp=1) |
| 大分港・大在ふ頭（大分県、`oita-ozai-futo-s8`） | 33.222, 131.69 | 33.249, 131.7421 | 5.7km | 大在の埋め立て地の北側の岸壁（大在ふ頭） | [地図](https://maps.gsi.go.jp/#14/33.2486/131.7404/&base=std&ls=std&disp=1) |
| 菅沼（群馬県、`suganuma-lake-a11`） | 36.835, 139.428 | 36.8283, 139.3647 | 5.7km | 地理院の地名検索『菅沼』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=菅沼) |
| 大飯・あかぐり海岸（福井県、`ohi-akaguri-kaigan-fukui`） | 35.481304, 135.633563 | 35.5259, 135.6636 | 5.7km | 赤礁崎の西側、海に突き出た桟橋の付け根 | [地図](https://maps.gsi.go.jp/#14/35.5273/135.6338/&base=std&ls=std&disp=1) |
| 岩井海岸（千葉県、`iwai-kaigan6`） | 35.0428, 139.845 | 35.0935, 139.8407 | 5.7km | 久枝の前の岩井海岸の波打ち際 | [地図](https://maps.gsi.go.jp/#14/35.0938/139.8408/&base=std&ls=std&disp=1) |
| いわき市中之作港内堤防（福島県、`iwaki-nakanosaku-inner-a12`） | 36.928, 140.905 | 36.9614, 140.9528 | 5.6km | 中之作港の北側、折戸の岸壁から港の中へ延びる堤防の付け根 | [地図](https://maps.gsi.go.jp/#14/36.9633/140.9555/&base=std&ls=std&disp=1) |
| 秋神川・朝日エリア（岐阜県、`akigamigawa-asahi-gifu`） | 36.012, 137.356 | 35.9854, 137.4093 | 5.6km | 地理院の地名検索『秋神川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=秋神川) |
| 内海大橋下護岸（広島県、`utsumi-ohashi-gogan-a11`） | 34.353, 133.263 | 34.3728, 133.3194 | 5.6km | 内海大橋の田島側のたもとの岸、幸崎の北 | [地図](https://maps.gsi.go.jp/#14/34.3719/133.2972/&base=std&ls=std&disp=1) |
| 遊佐町十六羅漢岩磯（山形県、`sakata-jurokurakangan-rocky-a13`） | 39.025, 139.888 | 39.0732, 139.8684 | 5.6km | 十六羅漢岩の磯 | [地図](https://maps.gsi.go.jp/#14/39.0729/139.8680/&base=std&ls=std&disp=1) |
| 西海・大瀬戸港（長崎県、`saikai-oseto-kou-w6`） | 32.95, 129.58 | 32.9396, 129.6388 | 5.6km | 瀬戸港（錨記号）の東側の岸壁、瀬戸板浦郷 | [地図](https://maps.gsi.go.jp/#14/32.9386/129.6363/&base=std&ls=std&disp=1) |
| 磯漁港（京都府、`iso-gyoko-amino`） | 35.713, 135.05 | 35.6906, 134.995 | 5.6km | 網野町磯の集落の前の小さい港（島へ延びる防波堤の付け根） | [地図](https://maps.gsi.go.jp/#14/35.6741/134.9849/&base=std&ls=std&disp=1) |
| 筑後川河口（福岡県、`chikugogawa-kakou-w6`） | 33.15, 130.36 | 33.1999, 130.3583 | 5.6km | 有明筑後川大橋の下流の筑後川の水面（大川市の側） | [地図](https://maps.gsi.go.jp/#14/33.1999/130.3583/&base=std&ls=std&disp=1) |
| 大潟村西部承水路（秋田県、`ogata-shosui-river-a11`） | 39.938, 139.948 | 39.9862, 139.932 | 5.5km | 地理院の地名検索『西部承水路』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=西部承水路) |
| 桜島フェリーターミナル護岸（鹿児島県、`sakurajima-ferry-gogan-a12`） | 31.584, 130.657 | 31.5928, 130.5995 | 5.5km | 桜島港（錨記号）の南東の岸壁、道の駅の北側 | [地図](https://maps.gsi.go.jp/#14/31.5945/130.5968/&base=std&ls=std&disp=1) |
| いわき市勿来海岸磯（福島県、`iwaki-nakoso-rocky-a12`） | 36.818, 140.818 | 36.8625, 140.7907 | 5.5km | 勿来の浜の南の端、勿来漁港の北どなりの岩場 | [地図](https://maps.gsi.go.jp/#14/36.8722/140.7880/&base=std&ls=std&disp=1) |
| 阿武隈川河口（宮城県、`abukumagawa-kakou-miyagi6`） | 38.028, 140.863 | 38.0521, 140.918 | 5.5km | 阿武隈川の河口の北岸、岩沼市寺島の新浜の南 | [地図](https://maps.gsi.go.jp/#14/38.0485/140.9230/&base=std&ls=std&disp=1) |
| 白崎海岸（和歌山県、`shirasaki-kaigan-k8`） | 33.927, 135.08 | 33.9761, 135.0725 | 5.5km | 白崎の岬の付け根、白崎海洋公園の南側の岩場 | [地図](https://maps.gsi.go.jp/#14/33.9846/135.1185/&base=std&ls=std&disp=1) |
| 豊後高田・真玉海岸（大分県、`matama-kaigan-w6`） | 33.594824, 131.423117 | 33.6209, 131.4736 | 5.5km | 臼野と真玉の間の干潟の海岸、国道の下の岸 | [地図](https://maps.gsi.go.jp/#14/33.6263/131.4928/&base=std&ls=std&disp=1) |
| 豊橋・前芝漁港（愛知県、`toyohashi-maeshiba-gyokou-a13`） | 34.738, 137.308 | 34.7809, 137.3378 | 5.5km | 前芝町の南、豊川河口の小さい船だまりの岸 | [地図](https://maps.gsi.go.jp/#14/34.7808/137.3318/&base=std&ls=std&disp=1) |
| 神流川（上野村・万場）（群馬県、`kannagawa-uenomura`） | 36.066, 138.899 | 36.1138, 138.9144 | 5.5km | 神流町万場の集落の前を流れる神流川 | [地図](https://maps.gsi.go.jp/#14/36.1316/138.9121/&base=std&ls=std&disp=1) |
| 根尾川（本巣）（岐阜県、`neogawa-motosu`） | 35.5833, 136.6833 | 35.6034, 136.6279 | 5.5km | 根尾高尾、高尾駅のそばの根尾川の水面 | [地図](https://maps.gsi.go.jp/#14/35.6039/136.6266/&base=std&ls=std&disp=1) |
| 師崎港・外側堤防（愛知県、`morozaki-soto-teihou-a9`） | 34.681, 136.917 | 34.6965, 136.9736 | 5.5km | 師崎の南の港（羽豆岬の北）の外側の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.6991/136.9737/&base=std&ls=std&disp=1) |
| 馬瀬川（岐阜県、`mazegawa-gifu`） | 35.88, 137.115 | 35.8787, 137.1754 | 5.4km | 馬瀬名丸の馬瀬川の水面 | [地図](https://maps.gsi.go.jp/#14/35.8789/137.1746/&base=std&ls=std&disp=1) |
| 名田漁港（和歌山県、`nada-gyokou-gobo-a13`） | 33.855, 135.135 | 33.8274, 135.1835 | 5.4km | 名田町上野の港、上野川河口の西側の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.8405/135.1898/&base=std&ls=std&disp=1) |
| 豊川上流（鳳来峡）（愛知県、`toyogawa-upper-horai`） | 34.9667, 137.5833 | 34.9224, 137.5584 | 5.4km | 長篠城跡の南、宇連川との合流点のすぐ上の豊川の水面 | [地図](https://maps.gsi.go.jp/#14/34.9586/137.5490/&base=std&ls=std&disp=1) |
| 奥入瀬川（青森県、`oirasegawa-keiryu`） | 40.5722, 141.0833 | 40.5861, 141.022 | 5.4km | 奥瀬の栃久保の西を流れる奥入瀬川の水面 | [地図](https://maps.gsi.go.jp/#14/40.5816/141.0736/&base=std&ls=std&disp=1) |
| 木岐漁港（徳島県、`kiki-gyokou-a12`） | 33.762, 134.513 | 33.7629, 134.5713 | 5.4km | 木岐の集落の前の港の西側の岸壁、木岐駅の南東 | [地図](https://maps.gsi.go.jp/#14/33.7558/134.5644/&base=std&ls=std&disp=1) |
| 真野川河口（福島県、`manogawa-river-a11`） | 37.638, 141.008 | 37.6862, 141.0132 | 5.4km | 地理院の地名検索『真野川』（河口の点） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=真野川) |
| 小沢見海岸（鳥取県、`kozawami-kaigan`） | 35.488, 134.068 | 35.5252, 134.1059 | 5.4km | 小沢見の集落の北の砂浜 | [地図](https://maps.gsi.go.jp/#14/35.5191/134.0958/&base=std&ls=std&disp=1) |
| 音海大波止（福井県、`otomi-oohato`） | 35.545, 135.555 | 35.5395, 135.496 | 5.4km | 音海の西の端（蔕ヶ崎）から灯台へ出る防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/35.5259/135.5376/&base=std&ls=std&disp=1) |
| 小袖海岸（岩手県、`kosode-kaigan-rocky-a10`） | 40.209, 141.818 | 40.1688, 141.8526 | 5.3km | 小袖の港の防波堤の付け根の東の磯 | [地図](https://maps.gsi.go.jp/#14/40.1787/141.8286/&base=std&ls=std&disp=1) |
| 和田漁港（福井県、`wada-gyoko-takahama`） | 35.525, 135.53 | 35.4961, 135.5772 | 5.3km | 和田港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.4958/135.5836/&base=std&ls=std&disp=1) |
| 伊計島（沖縄県、`ikei-island`） | 26.387, 127.948 | 26.3918, 128.0014 | 5.3km | 伊計島の東海岸の中ほどの岸 | [地図](https://maps.gsi.go.jp/#14/26.3915/127.9953/&base=std&ls=std&disp=1) |
| 笠沙大当港（鹿児島県、`kasasa-otokou`） | 31.385, 130.206 | 31.4223, 130.1706 | 5.3km | 大当の集落の前の小さな港、防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/31.4110/130.1730/&base=std&ls=std&disp=1) |
| 猪苗代湖長浜（福島県、`inawashiroko-nagahama-a12`） | 37.488, 140.088 | 37.5238, 140.0479 | 5.3km | 猪苗代湖の「長浜」と書かれた浜（翁島港の北） | [地図](https://maps.gsi.go.jp/#14/37.5218/140.0486/&base=std&ls=std&disp=1) |
| 笹川流れ（新潟県、`sasagawa-nagare`） | 38.333, 139.493 | 38.37, 139.4543 | 5.3km | 桑川の集落の南、海に出た岩場の付け根 | [地図](https://maps.gsi.go.jp/#14/38.3752/139.4585/&base=std&ls=std&disp=1) |
| 河原子海岸（茨城県、`kawarago-kaigan-e8`） | 36.493, 140.648 | 36.5405, 140.6408 | 5.3km | 河原子港のすぐ南の砂浜 | [地図](https://maps.gsi.go.jp/#14/36.5450/140.6430/&base=std&ls=std&disp=1) |
| 五島列島・奈留島港（長崎県、`goto-naru-kou`） | 32.785, 128.903 | 32.8222, 128.9386 | 5.3km | 奈留島のフェリー発着所の岸壁（泊の集落の前） | [地図](https://maps.gsi.go.jp/#14/32.8369/128.9373/&base=std&ls=std&disp=1) |
| 北上川上流（岩手県、`kitakamigawa-upper-keiryu`） | 39.3333, 141.1 | 39.3738, 141.1317 | 5.3km | 花巻の桜町の東、銀河南大橋の上流の北上川の水面 | [地図](https://maps.gsi.go.jp/#14/39.3744/141.1316/&base=std&ls=std&disp=1) |
| 鶴岡市堅苔沢磯（山形県、`katanosawa-rocky-a11`） | 38.708, 139.678 | 38.6846, 139.6254 | 5.3km | 堅苔沢の宮田の西、波渡崎の南の岩場 | [地図](https://maps.gsi.go.jp/#14/38.6820/139.6354/&base=std&ls=std&disp=1) |
| 答志島漁港（三重県、`toshijima-gyoko`） | 34.528, 136.845 | 34.5313, 136.9019 | 5.2km | 答志漁港（錨記号）の岸壁、答志町の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.5212/136.8832/&base=std&ls=std&disp=1) |
| 九十九里浜（片貝エリア）（千葉県、`kujukuri-katakai-e8`） | 35.516, 140.51 | 35.5297, 140.4548 | 5.2km | 片貝漁港の南の波打ち際（片貝） | [地図](https://maps.gsi.go.jp/#14/35.5277/140.4522/&base=std&ls=std&disp=1) |
| 釧路町昆布森漁港（北海道、`kushiro-konbumori-port-a13`） | 42.978, 144.582 | 42.9512, 144.5294 | 5.2km | 昆布森漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/42.9522/144.5280/&base=std&ls=std&disp=1) |
| 越前・厨漁港（福井県、`echizen-kuriya-gyokou`） | 35.947, 135.944 | 35.9295, 135.9977 | 5.2km | 越前漁港の厨の地区の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.9246/136.0121/&base=std&ls=std&disp=1) |
| 名張川・月ヶ瀬梅渓付近（奈良県、`nabarigawa-tsukigase-baikei-a9`） | 34.747, 136.066 | 34.7067, 136.037 | 5.2km | 月ヶ瀬尾山の梅林の南、月ヶ瀬橋の東の名張川の岸 | [地図](https://maps.gsi.go.jp/#14/34.7113/136.0478/&base=std&ls=std&disp=1) |
| 上天草・樋合漁港（熊本県、`kamiamakusa-hiai-gyokou`） | 32.544, 130.458 | 32.536, 130.4033 | 5.2km | 樋合島の南東の港、外側の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/32.5306/130.4147/&base=std&ls=std&disp=1) |
| 栗山川河口（千葉県、`kuriyamagawa-kakou`） | 35.6435, 140.5725 | 35.6086, 140.5343 | 5.2km | 地理院の地名検索『栗山川』の一番下流の点。横芝光町屋形の大字の点(35.6159,140.5212)の南東の海側で、住所と合う | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=栗山川) |
| 三島湖（千葉県、`mishimako-herabuna`） | 35.2133, 139.975 | 35.2172, 140.0319 | 5.2km | 地理院の地名検索『三島湖』。君津市正木の大字の点(35.2161,140.0339)の隣で住所と合う | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=三島湖) |
| 五十里湖（栃木県、`ikari-lake-a12`） | 36.96, 139.745 | 36.9374, 139.6939 | 5.2km | 地理院の地名検索『五十里湖』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=五十里湖) |
| 南相馬鹿島漁港（福島県、`minamisoma-kashima-e8`） | 37.636, 141.005 | 37.6824, 141.0093 | 5.2km | 真野川漁港（錨記号）の、烏崎の船だまりの岸壁 | [地図](https://maps.gsi.go.jp/#14/37.6835/141.0108/&base=std&ls=std&disp=1) |
| 朝日 宮崎海岸（富山県、`asahi-miyazaki-kaigan-toyama`） | 36.947, 137.551 | 36.975, 137.5973 | 5.2km | 宮崎の東、越中宮崎駅の前の海岸の波打ち際 | [地図](https://maps.gsi.go.jp/#14/36.9663/137.5938/&base=std&ls=std&disp=1) |
| つくば・牛久沼西岸（茨城県、`tsukuba-ushikunuma-west-a13`） | 35.972, 140.068 | 35.9513, 140.1193 | 5.2km | つくば市富士見台の前の牛久沼の岸 | [地図](https://maps.gsi.go.jp/#14/35.9505/140.1170/&base=std&ls=std&disp=1) |
| 能代市落合海岸（秋田県、`noshiro-ochiai-surf-a12`） | 40.185, 140.012 | 40.2312, 140.0066 | 5.2km | 落合の海側の砂浜の波打ち際（米代川の河口の北） | [地図](https://maps.gsi.go.jp/#14/40.2310/140.0122/&base=std&ls=std&disp=1) |
| 二丈岳海岸（福岡県、`nijo-dake-kaigan-s8`） | 33.535, 130.082 | 33.5174, 130.1333 | 5.1km | 深江海岸（海岸名）の波打ち際、二丈深江の集落の前 | [地図](https://maps.gsi.go.jp/#14/33.5067/130.1356/&base=std&ls=std&disp=1) |
| いわき永崎海岸（福島県、`iwaki-nagasaki-kaigan-e8`） | 36.923, 140.895 | 36.9533, 140.9385 | 5.1km | 永崎（川畑・大平）の前の浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/36.9554/140.9372/&base=std&ls=std&disp=1) |
| うるま市海中道路（沖縄県、`uruma-kaichu-road`） | 26.352, 127.879 | 26.3317, 127.9252 | 5.1km | 海中道路の中ほどの道路の岸 | [地図](https://maps.gsi.go.jp/#14/26.3322/127.9252/&base=std&ls=std&disp=1) |
| 四日市港霞ふ頭護岸（三重県、`yokkaichi-kasumi-futo`） | 34.978, 136.601 | 34.992, 136.6546 | 5.1km | 四日市港の霞ふ頭、霞2丁目の霞大橋側の岸 | [地図](https://maps.gsi.go.jp/#14/34.9925/136.6590/&base=std&ls=std&disp=1) |
| 若狭・田烏漁港（福井県、`wakasa-tagarasu-gyokou-a13`） | 35.528, 135.778 | 35.5386, 135.8331 | 5.1km | 田烏の集落の前、入り江の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.5587/135.8271/&base=std&ls=std&disp=1) |
| 能古島漁港（福岡県、`nokonoshima-gyokou-a13`） | 33.655, 130.325 | 33.6109, 130.309 | 5.1km | 能古の渡船場の港の西側の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.6228/130.3059/&base=std&ls=std&disp=1) |
| 水俣・湯の児フィッシングパーク（熊本県、`kumamoto-minamata-yunoko-fishingpark-bulk`） | 32.271447, 130.450539 | 32.2348, 130.4177 | 5.1km | 湯の児の海岸、湯の児橋のたもと（湯の児島の向かい） | [地図](https://maps.gsi.go.jp/#14/32.2331/130.4175/&base=std&ls=std&disp=1) |
| 田島・横島（内海大橋付近）（広島県、`tajima-yokoshima-utsumi-c8`） | 34.327, 133.326 | 34.3726, 133.3189 | 5.1km | 内海大橋の南の橋詰（内海町の田島側、幸崎）の岸 | [地図](https://maps.gsi.go.jp/#14/34.3767/133.3214/&base=std&ls=std&disp=1) |
| 角の浜漁港（岩手県、`kadonohama-port-a11`） | 40.408, 141.728 | 40.4427, 141.6884 | 5.1km | 角の浜駅の東、渋谷の海側の小さな港の岸 | [地図](https://maps.gsi.go.jp/#14/40.4483/141.6766/&base=std&ls=std&disp=1) |
| 佐田岬半島三崎港（愛媛県、`sadamisaki-misaki-port`） | 33.353, 132.087 | 33.3899, 132.1197 | 5.1km | 三崎の集落の前の岸壁（三崎港） | [地図](https://maps.gsi.go.jp/#14/33.3818/132.1080/&base=std&ls=std&disp=1) |
| 新地町釣師浜堤防（福島県、`shinchi-tsurushihama-breakwater-a12`） | 37.888, 140.992 | 37.8757, 140.936 | 5.1km | 釣師浜漁港（錨記号）の北側の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/37.8746/140.9344/&base=std&ls=std&disp=1) |
| いわき小浜漁港（福島県、`iwaki-kohama-gyokou-e8`） | 36.866, 140.844 | 36.9114, 140.8358 | 5.1km | 小浜町（渚）の小さな港の西側の岸 | [地図](https://maps.gsi.go.jp/#14/36.9253/140.8810/&base=std&ls=std&disp=1) |
| 酒田市大山川河口（赤川合流点）（山形県、`tsuruoka-oyamagawa-river-a12`） | 38.825, 139.758 | 38.8396, 139.8136 | 5.1km | 大山川が赤川に合流する所、小浜の東の水面 | [地図](https://maps.gsi.go.jp/#14/38.8409/139.8120/&base=std&ls=std&disp=1) |
| 丸沼（群馬県、`marunuma-tsuri6`） | 36.783, 139.333 | 36.8275, 139.3447 | 5.1km | 地理院の地名検索『丸沼』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=丸沼) |
| いわき市中之作港岸壁（福島県、`iwaki-nakanosaku-quay-a13`） | 36.948, 140.895 | 36.9582, 140.9502 | 5.0km | 中之作港（錨記号）の西側の岸壁、須賀の前 | [地図](https://maps.gsi.go.jp/#14/36.9633/140.9555/&base=std&ls=std&disp=1) |
| 日出・大神港（大分県、`oita-hiji-ogami-port-bulk`） | 33.365419, 131.536885 | 33.3487, 131.5872 | 5.0km | 大神漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.3711/131.5809/&base=std&ls=std&disp=1) |
| 明石海浜公園護岸（兵庫県、`akashi-kaihin-koen-gogan`） | 34.652, 134.905 | 34.6932, 134.8826 | 5.0km | 明石海浜公園の海沿いの護岸（人工島の北東側、水路に面した側） | [地図](https://maps.gsi.go.jp/#14/34.7041/134.8676/&base=std&ls=std&disp=1) |
| 利根大堰（行田・邑楽地区）（埼玉県、`tone-ozeki-gyoda-ora-a12`） | 36.198, 139.528 | 36.1877, 139.4736 | 5.0km | 須加の武蔵大橋に沿って川をせき止める堰の、行田市側の端 | [地図](https://maps.gsi.go.jp/#14/36.1837/139.4858/&base=std&ls=std&disp=1) |
| 油戸漁港（山形県、`aburadomari-port-a11`） | 38.778, 139.748 | 38.7451, 139.7087 | 5.0km | 油戸の集落の前の小さな港の岸 | [地図](https://maps.gsi.go.jp/#14/38.7418/139.7152/&base=std&ls=std&disp=1) |
| 美国漁港（北海道、`bikuni-gyoko`） | 43.335, 140.568 | 43.2986, 140.604 | 5.0km | 美国漁港（錨記号）、船澗の岸壁 | [地図](https://maps.gsi.go.jp/#14/43.3000/140.6000/&base=std&ls=std&disp=1) |
| 琵琶湖南湖おかっぱり（滋賀県、`biwako-nanko-shore`） | 35.0134, 135.9234 | 35.0111, 135.8688 | 5.0km | 大津港の東、浜大津5丁目の湖岸 | [地図](https://maps.gsi.go.jp/#14/35.0121/135.8657/&base=std&ls=std&disp=1) |
| 洋野町八木港（岩手県、`hirono-yagi-port-a12`） | 40.388, 141.735 | 40.3497, 141.7652 | 5.0km | 八木港（錨記号）の北側の岸壁、八木北町の前 | [地図](https://maps.gsi.go.jp/#14/40.3477/141.7660/&base=std&ls=std&disp=1) |
| 日振島・喜路港（愛媛県、`hiburijima-kiro-a11`） | 33.184, 132.272 | 33.1512, 132.3082 | 5.0km | 喜路漁港（錨記号）の南側の岸壁、喜路の集落の前 | [地図](https://maps.gsi.go.jp/#14/33.1516/132.3065/&base=std&ls=std&disp=1) |
| 黒島（片泊港）（鹿児島県、`kuroshima-katatomari`） | 30.836279, 129.957727 | 30.831, 129.9062 | 5.0km | 片泊港（錨記号）の防波堤の付け根、島の西側 | [地図](https://maps.gsi.go.jp/#14/30.8339/129.9470/&base=std&ls=std&disp=1) |
| 鬼怒川（栃木県、`kinugawa-tochigi-e8`） | 36.78, 139.71 | 36.8245, 139.7117 | 5.0km | 鬼怒川温泉駅の北西、立岩橋の鬼怒川 | [地図](https://maps.gsi.go.jp/#14/36.8225/139.7167/&base=std&ls=std&disp=1) |
| 小袖漁港（岩手県、`kosode-gyokou6`） | 40.208, 141.823 | 40.1684, 141.8495 | 4.9km | 小袖の集落の前の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/40.1662/141.8508/&base=std&ls=std&disp=1) |
| 御座白浜海岸（三重県、`goza-shirahama-k8`） | 34.281, 136.815 | 34.274, 136.7622 | 4.9km | 御座の西側、「白浜」と書かれた砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/34.2695/136.7667/&base=std&ls=std&disp=1) |
| 男鹿川（上三依地区）（栃木県、`kinugawa-kamimiyori-a12`） | 36.978, 139.76 | 37.0147, 139.7293 | 4.9km | 上三依の集落の前の男鹿川、上三依塩原温泉口駅の東 | [地図](https://maps.gsi.go.jp/#14/37.0388/139.7222/&base=std&ls=std&disp=1) |
| びん沼川（ライギョ釣り場）（埼玉県、`binnumagawa-raigyo`） | 35.8552, 139.5933 | 35.8875, 139.5563 | 4.9km | 飯田新田の北側を回るびん沼川 | [地図](https://maps.gsi.go.jp/#14/35.8869/139.5554/&base=std&ls=std&disp=1) |
| 神流湖（下久保ダム）（群馬県、`kannako-shimokubo-dam`） | 36.093, 139.01 | 36.1369, 139.0144 | 4.9km | 神流湖の湖面、北岸寄り（下久保ダムのすぐ西） | [地図](https://maps.gsi.go.jp/#14/36.1528/139.0311/&base=std&ls=std&disp=1) |
| 土佐清水市・足摺港堤防（高知県、`tosashimizu-ashizuri-kou`） | 32.728, 132.955 | 32.723, 133.007 | 4.9km | 足摺岬の集落の南西、灯台記号のある小さな港の岸壁（長碆の東） | [地図](https://maps.gsi.go.jp/#14/32.7266/133.0117/&base=std&ls=std&disp=1) |
| 中島・大浦港（愛媛県、`nakajima-ooura-ehime-w6`） | 33.96, 132.58 | 33.9728, 132.6304 | 4.9km | 中島大浦の集落の前、航路の線が着く岸壁 | [地図](https://maps.gsi.go.jp/#14/33.9782/132.6239/&base=std&ls=std&disp=1) |
| 十六島風車公園下（島根県、`upurui-fusha-shimane-w7`） | 35.428, 132.71 | 35.4665, 132.7352 | 4.9km | 十六島町の岬（十六島鼻）の南側の海岸 | [地図](https://maps.gsi.go.jp/#14/35.4657/132.7481/&base=std&ls=std&disp=1) |
| 新潟西港（新潟県、`niigata-nishi-port`） | 37.9346, 139.0197 | 37.9482, 139.0721 | 4.8km | 信濃川の河口の東側、臨港町のふ頭の岸壁 | [地図](https://maps.gsi.go.jp/#14/37.9474/139.0744/&base=std&ls=std&disp=1) |
| 大山町塩津漁港（鳥取県、`daisen-shiotsu-port`） | 35.493, 133.535 | 35.5291, 133.5648 | 4.8km | 大山町塩津（中尾）の集落の前の逢坂港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.5178/133.6054/&base=std&ls=std&disp=1) |
| 鳴門・北泊港（徳島県、`naruto-kitatomari-c8`） | 34.232575, 134.641471 | 34.2387, 134.5894 | 4.8km | 瀬戸漁港（北泊）（錨記号）の岸壁、北泊の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.2318/134.5767/&base=std&ls=std&disp=1) |
| 海南港（和歌山県、`kainan-ko-add3`） | 34.1596, 135.1556 | 34.1518, 135.2072 | 4.8km | 海南市築地の南側の岸壁、海南港の一番奥 | [地図](https://maps.gsi.go.jp/#14/34.1525/135.2083/&base=std&ls=std&disp=1) |
| 豊平川（北海道、`toyohiragawa-trout`） | 43.0083, 141.1667 | 42.965, 141.1628 | 4.8km | 定山渓温泉の温泉街を流れる豊平川 | [地図](https://maps.gsi.go.jp/#14/42.9655/141.1600/&base=std&ls=std&disp=1) |
| 鶴岡市由良海岸堤防（山形県、`tsuruoka-yura-breakwater-a12`） | 38.758, 139.712 | 38.7206, 139.6841 | 4.8km | 由良漁港（錨記号）の東の奥の岸。白山島を望む小さな堤の付け根 | [地図](https://maps.gsi.go.jp/#14/38.7133/139.6753/&base=std&ls=std&disp=1) |
| 笠岡市白石島漁港（岡山県、`kasaoka-shiraishijima-port`） | 34.438, 133.478 | 34.4094, 133.5173 | 4.8km | 白石島漁港（錨記号）の西側の岸壁、築出の集落 | [地図](https://maps.gsi.go.jp/#14/34.4046/133.5138/&base=std&ls=std&disp=1) |
| 東二見人工島南テトラ（兵庫県、`higashi-futami-south-tetra`） | 34.653, 134.902 | 34.6875, 134.8704 | 4.8km | 二見町南二見の人工島、南岸の中ほどの護岸 | [地図](https://maps.gsi.go.jp/#14/34.7041/134.8676/&base=std&ls=std&disp=1) |
| 児島・田の口港（岡山県、`kojima-tanokuchi`） | 34.4312, 133.8189 | 34.4717, 133.837 | 4.8km | 児島田の口（七）の西、灯台記号のある防波堤に囲まれた港の東の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.4711/133.8431/&base=std&ls=std&disp=1) |
| 知夫里島来居港（島根県、`chiburijima-kii-a12`） | 36.005, 132.993 | 36.0234, 133.0412 | 4.8km | 来居港（錨記号）の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/36.0243/133.0424/&base=std&ls=std&disp=1) |
| 角田浜（新潟県、`kakuda-hama-niigata`） | 37.757, 138.838 | 37.7991, 138.8264 | 4.8km | 角田浜の集落の南西、妙光寺の前の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/37.8038/138.8381/&base=std&ls=std&disp=1) |
| 都城・御池（宮崎県、`miike-miyakonojo-w6`） | 31.88, 130.92 | 31.8837, 130.9705 | 4.8km | 地理院の地名検索「御池」。国土交通省の観光多言語データベースで所在地は都城市夏尾町 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=御池) |
| 表浜海岸（小松原地区）（愛知県、`omotehama-komatsubara-a10`） | 34.635, 137.405 | 34.6675, 137.4393 | 4.8km | 小松原町の南の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/34.6702/137.4379/&base=std&ls=std&disp=1) |
| 用宗港堤防（静岡県、`mochimune-ko-teibo`） | 34.942, 138.415 | 34.9212, 138.3691 | 4.8km | 用宗漁港（錨記号）の港口の西側、堤防の付け根 | [地図](https://maps.gsi.go.jp/#14/34.9258/138.3656/&base=std&ls=std&disp=1) |
| 高砂港曽根護岸（兵庫県、`takasago-sone-gogan-a12`） | 34.732, 134.802 | 34.7613, 134.7638 | 4.8km | 東播磨港（曽根）（錨記号）の北側、曽根町の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.7602/134.7612/&base=std&ls=std&disp=1) |
| 越前・大味漁港（福井県、`echizen-oomi-gyokou`） | 36.032, 135.968 | 36.0493, 136.0166 | 4.8km | 大味町の集落の前、小さな防波堤のある入り江の岸 | [地図](https://maps.gsi.go.jp/#14/36.0597/136.0313/&base=std&ls=std&disp=1) |
| 周防大島・外入漁港（山口県、`suooshima-tonyu-a9`） | 33.905, 132.378 | 33.8861, 132.3316 | 4.8km | 白木漁港（外入）（錨記号）の北の奥の岸壁、外入の集落の前 | [地図](https://maps.gsi.go.jp/#14/33.8862/132.3344/&base=std&ls=std&disp=1) |
| 蓼科湖（長野県、`tateshinako-fishing-a12`） | 36.078, 138.298 | 36.0504, 138.2575 | 4.8km | 地理院の地名検索『蓼科湖』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=蓼科湖) |
| 鵜原海岸（理想郷磯）（千葉県、`ubara-coast`） | 35.137, 140.3275 | 35.1325, 140.2754 | 4.8km | 鵜原の明神岬の磯 | [地図](https://maps.gsi.go.jp/#14/35.1441/140.2761/&base=std&ls=std&disp=1) |
| 大井川港（静岡県、`oigawa-ko-shizuoka`） | 34.827, 138.299 | 34.7847, 138.2922 | 4.7km | 大井川港（錨記号）の北の奥の岸壁、飯淵の側 | [地図](https://maps.gsi.go.jp/#14/34.7777/138.2945/&base=std&ls=std&disp=1) |
| 琵琶湖・大溝港（滋賀県、`biwako-omizo-kou-a9`） | 35.255, 136.036 | 35.295, 136.0179 | 4.7km | 勝野の大溝橋の北東、短い防波堤のある入り江の岸 | [地図](https://maps.gsi.go.jp/#14/35.3003/136.0151/&base=std&ls=std&disp=1) |
| 金華山沖堤防（宮城県、`kinkazan-breakwater-a10`） | 38.308, 141.561 | 38.2954, 141.5094 | 4.7km | 鮎川漁港（錨記号）の東側の岸壁 | [地図](https://maps.gsi.go.jp/#14/38.3101/141.4936/&base=std&ls=std&disp=1) |
| 九十九里浜片貝海岸（千葉県、`kujukurihama-katakai6`） | 35.4856, 140.4562 | 35.5279, 140.4527 | 4.7km | 片貝の集落の前の波打ち際 | [地図](https://maps.gsi.go.jp/#14/35.5277/140.4522/&base=std&ls=std&disp=1) |
| 弓ヶ浜海岸（南伊豆）（静岡県、`yumigahama-kaigan-minamiizu-a12`） | 34.618, 138.938 | 34.6344, 138.8905 | 4.7km | 弓ヶ浜の砂浜の中央、湊の前の波打ち際 | [地図](https://maps.gsi.go.jp/#14/34.6343/138.8902/&base=std&ls=std&disp=1) |
| 八峰町滝の間海岸（秋田県、`happo-takinoma-beach-a13`） | 40.345, 140.028 | 40.3802, 139.9972 | 4.7km | 滝の間の集落の前の波打ち際 | [地図](https://maps.gsi.go.jp/#14/40.3832/139.9960/&base=std&ls=std&disp=1) |
| 北泊漁港（徳島県、`kitadomari-gyokou-tokushima`） | 34.209, 134.553 | 34.2387, 134.5894 | 4.7km | 瀬戸漁港（北泊）（錨記号）の岸壁、北泊の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.2318/134.5767/&base=std&ls=std&disp=1) |
| 中之作港（福島県、`nakanosaku-kou`） | 36.918, 140.934 | 36.9582, 140.9502 | 4.7km | 中之作港（錨記号）の西側の岸壁、須賀の前 | [地図](https://maps.gsi.go.jp/#14/36.9633/140.9555/&base=std&ls=std&disp=1) |
| 南湖ボートエリア（滋賀県、`nanko-boat-area-k8`） | 35.05, 135.93 | 35.0628, 135.881 | 4.7km | 下阪本4丁目の湖岸 | [地図](https://maps.gsi.go.jp/#14/35.0637/135.8773/&base=std&ls=std&disp=1) |
| 箱作漁港（大阪府、`hakozukuri-gyokou-a12`） | 34.324, 135.162 | 34.343, 135.2075 | 4.7km | 箱作駅の北西、箱作の集落の前の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.3234/135.2052/&base=std&ls=std&disp=1) |
| 石巻市十八成浜漁港（宮城県、`ishinomaki-kugunarihama-port-a11`） | 38.328, 141.538 | 38.309, 141.4902 | 4.7km | 十八成の集落の前の岸（西側の突堤のそば） | [地図](https://maps.gsi.go.jp/#14/38.3101/141.4936/&base=std&ls=std&disp=1) |
| 東浜海水浴場（鳥取県、`higashihama-beach-tottori-w6`） | 35.619, 134.41 | 35.6012, 134.3633 | 4.7km | 東浜駅の前の砂浜の波打ち際（陸上） | [地図](https://maps.gsi.go.jp/#14/35.5993/134.4035/&base=std&ls=std&disp=1) |
| 今別町袰月海岸（青森県、`imabetsu-horotsuki-beach-a12`） | 41.185, 140.512 | 41.2202, 140.5421 | 4.7km | 袰月の集落の前の波打ち際 | [地図](https://maps.gsi.go.jp/#14/41.2197/140.5425/&base=std&ls=std&disp=1) |
| 由利本荘市西目海岸サーフ（秋田県、`yurihonjo-nishime-surf-a12`） | 39.328, 139.958 | 39.3525, 140.0018 | 4.6km | 西目町出戸（上高屋）の海側の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/39.3729/140.0103/&base=std&ls=std&disp=1) |
| 赤穂御崎護岸（兵庫県、`ako-misaki-gogan-a12`） | 34.719, 134.357 | 34.7288, 134.4064 | 4.6km | 御崎（福浦）の岬の西側の護岸 | [地図](https://maps.gsi.go.jp/#14/34.7330/134.4010/&base=std&ls=std&disp=1) |
| 門司港大里護岸（福岡県、`moji-dairi-gogan-a13`） | 33.945, 130.955 | 33.9081, 130.9315 | 4.6km | 大里本町の海岸の護岸（門司駅の北西、灯台のそば） | [地図](https://maps.gsi.go.jp/#14/33.9090/130.9026/&base=std&ls=std&disp=1) |
| 由宇漁港（山口県、`yuu-gyokou-a10`） | 34.051, 132.267 | 34.0414, 132.218 | 4.6km | 由宇港（錨記号）の南側の岸 | [地図](https://maps.gsi.go.jp/#14/34.0512/132.2195/&base=std&ls=std&disp=1) |
| 秋川渓谷（あきる野）（東京都、`akigawa-keikoku-akiruno`） | 35.7333, 139.15 | 35.7317, 139.2012 | 4.6km | 戸倉の星竹と坂下の間の秋川の水面 | [地図](https://maps.gsi.go.jp/#14/35.7275/139.1842/&base=std&ls=std&disp=1) |
| 八千穂レイク管理釣り場（長野県、`nagano-sakuho-yachiho-lake-fishing`） | 36.1146, 138.4158 | 36.0775, 138.3927 | 4.6km | 八千穂レイクの東の岸 | [地図](https://maps.gsi.go.jp/#14/36.0838/138.4295/&base=std&ls=std&disp=1) |
| 見高磯（静岡県、`midaka-iso`） | 34.795, 139.042 | 34.7567, 139.0227 | 4.6km | 見高の長野の東側の磯（見高の海岸の東寄り） | [地図](https://maps.gsi.go.jp/#14/34.7772/139.0044/&base=std&ls=std&disp=1) |
| 牛久沼（茨城県、`ushikunuma-tsuri6`） | 35.933, 140.083 | 35.9381, 140.1335 | 4.6km | 牛久沼の南東の岸、佐貫町の北の水際 | [地図](https://maps.gsi.go.jp/#14/35.9462/140.1284/&base=std&ls=std&disp=1) |
| 奈留島・奈留港（長崎県、`narushima-naru-kou-a11`） | 32.862, 128.926 | 32.8222, 128.9386 | 4.6km | 奈留島のフェリー発着所の岸壁（泊の集落の前） | [地図](https://maps.gsi.go.jp/#14/32.8369/128.9373/&base=std&ls=std&disp=1) |
| 二丈漁港（福岡県、`nijo-gyokou-a12`） | 33.562, 130.138 | 33.521, 130.1343 | 4.6km | 二丈深江の集落の北、川口の南岸の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.5067/130.1356/&base=std&ls=std&disp=1) |
| 板取川・洞戸付近（岐阜県、`itadorigawa-horado-a9`） | 35.661, 136.844 | 35.6241, 136.8217 | 4.6km | 洞戸尾倉の前の板取川の水面 | [地図](https://maps.gsi.go.jp/#14/35.6241/136.8217/&base=std&ls=std&disp=1) |
| 秋神川（朝日村）（岐阜県、`akigamigawa-asahi-a11`） | 36.055, 137.355 | 36.0323, 137.3972 | 4.6km | 地理院の地名検索『秋神川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=秋神川) |
| 宮崎・サンマリンスタジアム前海岸（宮崎県、`miyazaki-sunmarine-kaigan-s8`） | 31.871, 131.457 | 31.8302, 131.453 | 4.6km | サンマリンスタジアムの東の砂浜の波打ち際（県総合運動公園の前） | [地図](https://maps.gsi.go.jp/#14/31.8330/131.4419/&base=std&ls=std&disp=1) |
| 大台ヶ原・大杉谷渓谷（三重県、`odaigahara-osugi`） | 34.1833, 136.1167 | 34.2129, 136.1508 | 4.5km | 大杉谷、桃ノ木小屋のすぐ南の川の水面 | [地図](https://maps.gsi.go.jp/#14/34.2135/136.1496/&base=std&ls=std&disp=1) |
| 琵琶湖 北湖 海津大崎（滋賀県、`biwako-kaizu-osaki`） | 35.457, 136.137 | 35.4498, 136.0876 | 4.5km | 海津大崎の岬の先 | [地図](https://maps.gsi.go.jp/#14/35.4654/136.0809/&base=std&ls=std&disp=1) |
| 波多津漁港（佐賀県、`hatatsu-gyokou-a12`） | 33.351, 129.828 | 33.374, 129.8683 | 4.5km | 波多津漁港（錨記号）の東側の岸壁（浦の集落の前） | [地図](https://maps.gsi.go.jp/#14/33.3797/129.8743/&base=std&ls=std&disp=1) |
| 磐田・太田川河口（静岡県、`kakegawa-ootagawa-kakou-a13`） | 34.678, 137.948 | 34.6709, 137.8992 | 4.5km | 太田川の河口の東岸、福田漁港の西の導流堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.6651/137.9008/&base=std&ls=std&disp=1) |
| 新屋海岸（秋田県、`araya-beach-a11`） | 39.708, 140.008 | 39.7016, 140.0602 | 4.5km | 新屋町の海側（雄物川河口の北、下川原の前）の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/39.6962/140.0666/&base=std&ls=std&disp=1) |
| 大月柏島漁港（高知県、`otsuki-kashiwajima-a12`） | 32.762, 132.581 | 32.7706, 132.6282 | 4.5km | 柏島の集落の南、郵便局の前の岸壁 | [地図](https://maps.gsi.go.jp/#14/32.7667/132.6348/&base=std&ls=std&disp=1) |
| 能古島渡船場周辺（福岡県、`nokonoshima-tosen-s8`） | 33.637, 130.349 | 33.6123, 130.3107 | 4.5km | 能古島の渡船場（航路の点線の着く桟橋の付け根） | [地図](https://maps.gsi.go.jp/#14/33.6228/130.3059/&base=std&ls=std&disp=1) |
| 宇久井漁港（和歌山県、`ugui-gyokou-a12`） | 33.625, 135.942 | 33.6562, 135.9726 | 4.5km | 宇久井港（錨記号）の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.6607/135.9661/&base=std&ls=std&disp=1) |
| 犬島（岡山県、`inujima-okayama-w6`） | 34.55, 134.06 | 34.5661, 134.1047 | 4.5km | 犬島港の船着き場の岸壁（島の北東） | [地図](https://maps.gsi.go.jp/#14/34.5679/134.1003/&base=std&ls=std&disp=1) |
| 四万川（四万温泉）（群馬県、`shimagawa-shima-onsen-a11`） | 36.655, 138.815 | 36.6826, 138.7786 | 4.5km | 四万温泉・山口の前を流れる四万川 | [地図](https://maps.gsi.go.jp/#14/36.6892/138.7650/&base=std&ls=std&disp=1) |
| 大岐海岸（高知県、`oki-kaigan-a12`） | 32.782, 132.967 | 32.8196, 132.9506 | 4.5km | 大岐海岸の文字の前の砂浜 | [地図](https://maps.gsi.go.jp/#14/32.8215/132.9462/&base=std&ls=std&disp=1) |
| 梓川（上高地〜松本）（長野県、`azusagawa-kamikochi`） | 36.245, 137.8333 | 36.2091, 137.8552 | 4.4km | 地理院の地名検索『梓川橋』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=梓川橋) |
| 三瀬海岸（山形県、`sanze-kaigan`） | 38.7369, 139.6986 | 38.7078, 139.6635 | 4.4km | 三瀬（宮ノ前）の前の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/38.7133/139.6753/&base=std&ls=std&disp=1) |
| 川治ダム湖（栃木県、`kawaji-damuko`） | 36.897, 139.723 | 36.9105, 139.6762 | 4.4km | 地理院の地名検索『八汐湖』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=八汐湖) |
| 裏磐梯桧原湖南岸（福島県、`urabandai-hibarako-south-a12`） | 37.688, 140.058 | 37.6482, 140.0587 | 4.4km | 桧原湖の南端の岸、国道459号の北 | [地図](https://maps.gsi.go.jp/#14/37.6550/140.0600/&base=std&ls=std&disp=1) |
| 隠岐・西ノ島別府港（島根県、`oki-nishinoshima-beppu-kou`） | 36.085, 133.002 | 36.1074, 133.0427 | 4.4km | 別府港（錨記号）の西の突き出た岸壁 | [地図](https://maps.gsi.go.jp/#14/36.1069/133.0448/&base=std&ls=std&disp=1) |
| 長良川（関・美濃地区）（岐阜県、`nagarakawa-seki-mino-a10`） | 35.51, 136.92 | 35.5474, 136.9032 | 4.4km | 地理院の地名検索『長良川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=長良川) |
| 魚住漁港（兵庫県、`uozumi-gyoko`） | 34.647, 134.918 | 34.6841, 134.9006 | 4.4km | 魚住町中尾、住吉神社の南の小さい港の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.7041/134.8676/&base=std&ls=std&disp=1) |
| 名立漁港（新潟県、`nadachi-gyokou`） | 37.157, 138.136 | 37.1655, 138.0873 | 4.4km | 名立漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/37.1643/138.1331/&base=std&ls=std&disp=1) |
| 志賀 福浦港（石川県、`shika-fukuura-kou`） | 37.044, 136.717 | 37.0831, 136.7256 | 4.4km | 福浦港（錨記号）の奥の入江の南西の岸 | [地図](https://maps.gsi.go.jp/#14/37.0806/136.7378/&base=std&ls=std&disp=1) |
| 新地町釣師浜海岸（福島県、`soma-tsurishihama-e8`） | 37.86, 140.98 | 37.8771, 140.9347 | 4.4km | 釣師浜漁港のすぐ北の砂浜（釣師・浜畑の前） | [地図](https://maps.gsi.go.jp/#14/37.8746/140.9344/&base=std&ls=std&disp=1) |
| 天草五橋・松島（熊本県、`amakusa-matsushima`） | 32.558, 130.431 | 32.5188, 130.4242 | 4.4km | 合津港（錨記号）、松島橋の南の岸の小さな防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/32.5306/130.4147/&base=std&ls=std&disp=1) |
| 白鳥漁港（香川県、`shirotori-gyokou-w6`） | 34.22, 134.4 | 34.2548, 134.3772 | 4.4km | 白鳥港（錨記号）の東、小松原の防波堤に囲まれた港の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.2500/134.3805/&base=std&ls=std&disp=1) |
| 湯西川（湯西川温泉）（栃木県、`yunishigawa-onsen`） | 36.931, 139.608 | 36.9701, 139.6007 | 4.4km | 地理院の地名検索『湯西川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=湯西川) |
| 高松市男木島港（香川県、`takamatsu-ogijima-port`） | 34.402, 134.012 | 34.4204, 134.0544 | 4.4km | 男木港（錨記号）の岸壁、男木町の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.4098/134.0547/&base=std&ls=std&disp=1) |
| 石垣島名蔵湾（沖縄県、`ishigaki-nagura-bay`） | 24.367, 124.121 | 24.4019, 124.1402 | 4.3km | 名蔵大橋の南のたもとの浜、名蔵湾の波打ち際 | [地図](https://maps.gsi.go.jp/#14/24.4076/124.1561/&base=std&ls=std&disp=1) |
| 湯西川（栃木県、`yunishigawa`） | 36.9333, 139.6167 | 36.9701, 139.6007 | 4.3km | 地理院の地名検索『湯西川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=湯西川) |
| 七里御浜（三重県、`shichiri-mihama`） | 33.8647, 136.0808 | 33.8304, 136.0587 | 4.3km | 下市木の前の七里御浜の波打ち際（紀伊市木駅の海側） | [地図](https://maps.gsi.go.jp/#14/33.8298/136.0499/&base=std&ls=std&disp=1) |
| 野見漁港（高知県、`nomi-gyokou-a10`） | 33.384, 133.269 | 33.3795, 133.3149 | 4.3km | 野見漁港（錨記号）、野見の集落の東の船だまりの岸 | [地図](https://maps.gsi.go.jp/#14/33.3661/133.3137/&base=std&ls=std&disp=1) |
| 東二見漁港（兵庫県、`higashi-futami-gyoko`） | 34.658, 134.905 | 34.6935, 134.8867 | 4.3km | 東二見の集落の前、人工島へ渡る橋の東の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.7041/134.8676/&base=std&ls=std&disp=1) |
| 支笏湖（北海道、`shikotsuko-trout`） | 42.7842, 141.3512 | 42.774, 141.4017 | 4.3km | 支笏湖温泉の前の支笏湖の岸 | [地図](https://maps.gsi.go.jp/#14/42.7726/141.3965/&base=std&ls=std&disp=1) |
| 神栖市日川浜（茨城県、`kamisu-nikkawahama6`） | 35.853, 140.783 | 35.8697, 140.7404 | 4.3km | 日川浜の集落の前の砂浜 | [地図](https://maps.gsi.go.jp/#14/35.8571/140.6900/&base=std&ls=std&disp=1) |
| 天川・洞川渓流（奈良県、`tenkawa-dorogawa-keiryu-a11`） | 34.251, 135.843 | 34.2684, 135.8843 | 4.3km | 洞川の集落の東を流れる山上川の岸 | [地図](https://maps.gsi.go.jp/#14/34.2483/135.9177/&base=std&ls=std&disp=1) |
| 恩納村ムーンビーチ前（沖縄県、`onna-moon-beach`） | 26.484, 127.823 | 26.4509, 127.8019 | 4.2km | 前兼久の西、ムーンビーチの波打ち際 | [地図](https://maps.gsi.go.jp/#14/26.4509/127.8019/&base=std&ls=std&disp=1) |
| 佐田岬・三崎港（愛媛県、`sadamisaki-misaki-kou-c8`） | 33.361, 132.09 | 33.3899, 132.1197 | 4.2km | 三崎の集落の前の岸壁（三崎港） | [地図](https://maps.gsi.go.jp/#14/33.3818/132.1080/&base=std&ls=std&disp=1) |
| 大堂津港（宮崎県、`oodotsu-kou`） | 31.594, 131.399 | 31.5581, 131.3842 | 4.2km | 大堂津漁港（錨記号）の西側の岸壁 | [地図](https://maps.gsi.go.jp/#14/31.5425/131.3756/&base=std&ls=std&disp=1) |
| 袖ケ浦海浜公園（千葉県、`sodegaura-seaside-park`） | 35.4252, 139.9235 | 35.4556, 139.9514 | 4.2km | 袖ケ浦海浜公園の北西の岸（南袖） | [地図](https://maps.gsi.go.jp/#14/35.4493/139.9588/&base=std&ls=std&disp=1) |
| 天津小湊港（千葉県、`amatsu-kominato-port`） | 35.1085, 140.203 | 35.1231, 140.1602 | 4.2km | 天津漁港（錨記号）の奥の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.1292/140.1724/&base=std&ls=std&disp=1) |
| 渡良瀬遊水地水路（栃木県、`watarase-canal-dojou`） | 36.2212, 139.7183 | 36.2394, 139.6771 | 4.2km | 渡良瀬遊水地の中、谷中湖の北の水路 | [地図](https://maps.gsi.go.jp/#14/36.2389/139.6772/&base=std&ls=std&disp=1) |
| 遊佐十六羅漢の磯（山形県、`yuza-jurokuarakan-iso-e8`） | 39.04, 139.845 | 39.0732, 139.8684 | 4.2km | 十六羅漢岩の磯 | [地図](https://maps.gsi.go.jp/#14/39.0729/139.8680/&base=std&ls=std&disp=1) |
| 掛川・菊川河口（静岡県、`kakegawa-kikugawa-kakou-e8`） | 34.66, 138.105 | 34.647, 138.0623 | 4.2km | 地理院の地名検索『菊川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=菊川) |
| 飯岡港（千葉県、`iioka-port`） | 35.7112, 140.7717 | 35.6928, 140.7315 | 4.2km | 下永井の海側の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.6940/140.7293/&base=std&ls=std&disp=1) |
| 二見港防波堤（兵庫県、`futami-port-bouhatei`） | 34.6567, 134.9 | 34.693, 134.8887 | 4.2km | 東二見の港の東側の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.7041/134.8676/&base=std&ls=std&disp=1) |
| 北浦・鉾田市付近（茨城県、`kitaura-hokota-a9`） | 36.105, 140.49 | 36.116, 140.5343 | 4.2km | 北浦湖畔駅の南西、北浦の東の岸 | [地図](https://maps.gsi.go.jp/#14/36.1204/140.5365/&base=std&ls=std&disp=1) |
| 久米島・はての浜沖磯（沖縄県、`kumejima-hatenohama-iso`） | 26.368, 126.853 | 26.3458, 126.8862 | 4.1km | ハテノ浜（砂州の名）の西寄りの広い所の北側の波打ち際 | [地図](https://maps.gsi.go.jp/#15/26.3458/126.8862/&base=std&ls=std&disp=1) |
| 呉市・倉橋島鹿老渡港（広島県、`kure-kurashiki-karouto-kou`） | 34.088, 132.51 | 34.0705, 132.5495 | 4.1km | 鹿老渡の集落の南の船だまりの岸壁 | [地図](https://maps.gsi.go.jp/#14/34.0880/132.5100/&base=std&ls=std&disp=1) |
| 男鹿港椿漁港（秋田県、`oga-tsubaki-gyoko`） | 39.887, 139.743 | 39.8629, 139.7796 | 4.1km | 椿漁港（船川港）（錨記号）の内側の岸壁 | [地図](https://maps.gsi.go.jp/#14/39.8750/139.8213/&base=std&ls=std&disp=1) |
| 塩釜港（宮城県、`shiogama-ko`） | 38.2858, 141.0122 | 38.3195, 141.0315 | 4.1km | 塩釜の港の港町一丁目の岸壁、本塩釜駅の東 | [地図](https://maps.gsi.go.jp/#14/38.3208/141.0565/&base=std&ls=std&disp=1) |
| 福岡・能古島（福岡県、`nokoshima-fukuoka-w6`） | 33.64, 130.34 | 33.6123, 130.3107 | 4.1km | 能古島の渡船場の港の岸（江ノ口・浜崎の東） | [地図](https://maps.gsi.go.jp/#14/33.6228/130.3059/&base=std&ls=std&disp=1) |
| 長門市青海島通漁港（山口県、`nagato-omijima-kayoi-port`） | 34.412, 131.212 | 34.4233, 131.2542 | 4.1km | 通漁港（錨記号）の東の港、通の集落の西側の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.4245/131.2553/&base=std&ls=std&disp=1) |
| 江津市・波子港（島根県、`gotsu-hashiko-kou`） | 35.005, 132.155 | 34.9691, 132.1494 | 4.0km | 波子の集落の北、石見海浜公園の下の船だまりの岸壁 | [地図](https://maps.gsi.go.jp/#14/34.9622/132.1534/&base=std&ls=std&disp=1) |
| 竹岡港（千葉県、`takeoka-port`） | 35.1812, 139.8155 | 35.2085, 139.8444 | 4.0km | 竹岡の集落の前の港の岸 | [地図](https://maps.gsi.go.jp/#14/35.1786/139.8420/&base=std&ls=std&disp=1) |
| 間瀬港（新潟県、`maze-kou-niigata`） | 37.708, 138.812 | 37.7417, 138.7963 | 4.0km | 間瀬漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/37.7282/138.8050/&base=std&ls=std&disp=1) |
| 西浦漁港堤防（福岡県、`nishiura-gyoko-teibo-fukuoka`） | 33.629, 130.242 | 33.6497, 130.2071 | 4.0km | 西浦漁港（錨記号）の外側の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/33.6589/130.2552/&base=std&ls=std&disp=1) |
| 脇田漁港（福岡県、`wakita-gyokou`） | 33.915, 130.693 | 33.9343, 130.7289 | 3.9km | 脇田の集落の港の北側、灯台のある防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/33.9277/130.7194/&base=std&ls=std&disp=1) |
| ならまた湖（奥利根）（群馬県、`gunma-naramatako`） | 36.8647, 139.1178 | 36.883, 139.08 | 3.9km | 地理院の地名検索『奈良俣ダム』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=奈良俣ダム) |
| 荘内半島・箱漁港（香川県、`shonai-hako-gyokou-a11`） | 34.223, 133.581 | 34.2577, 133.5889 | 3.9km | 箱浦港（錨記号）の突堤の付け根、箱の集落の北 | [地図](https://maps.gsi.go.jp/#14/34.2507/133.5971/&base=std&ls=std&disp=1) |
| 美鈴湖（長野県、`misuzuko-nagano`） | 36.24, 138.049 | 36.2624, 138.0152 | 3.9km | 地理院の地名検索『美鈴湖』、松本市公式観光サイト | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=美鈴湖) |
| 有峰湖（富山県、`toyama-arimine-lake`） | 36.4722, 137.3953 | 36.4704, 137.4391 | 3.9km | 地理院の地名検索『有峰湖』。富山県公式観光サイトで有峰ダムは富山市有峰 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=有峰湖) |
| 黒部川上流（富山県、`kurobegawa-upper`） | 36.8139, 137.5483 | 36.8021, 137.5895 | 3.9km | 地理院の地名検索『黒部川』の川の上の点。名前・交通(宇奈月温泉駅)・説明が宇奈月を指す。住所の入善町五郎八は下流の平野 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=黒部川) |
| 出戸浜海岸（秋田県、`detohama-beach-a11`） | 39.848, 139.968 | 39.84, 140.0124 | 3.9km | 出戸浜駅からの道の突き当たりの砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/39.8513/140.0175/&base=std&ls=std&disp=1) |
| 竜串漁港（高知県、`tatsukushi-gyokou-a13`） | 32.785, 132.825 | 32.7864, 132.8665 | 3.9km | 竜串の集落の南東、灯台記号のある防波堤の内側の岸 | [地図](https://maps.gsi.go.jp/#14/32.7889/132.8707/&base=std&ls=std&disp=1) |
| 牡鹿半島黒崎（宮城県、`oshika-kurosaki6`） | 38.305, 141.538 | 38.272, 141.5235 | 3.9km | 牡鹿半島の南端、黒崎の磯 | [地図](https://maps.gsi.go.jp/#14/38.2717/141.5236/&base=std&ls=std&disp=1) |
| 小浜漁港（福島）（福島県、`obama-fukushima-port-a10`） | 36.881, 140.857 | 36.9114, 140.8358 | 3.9km | 小浜町（渚）の小さな港の西側の岸 | [地図](https://maps.gsi.go.jp/#14/36.9253/140.8810/&base=std&ls=std&disp=1) |
| 広川・唐尾漁港（和歌山県、`hirogawa-karao-gyokou`） | 34.031812, 135.170873 | 34.0056, 135.1434 | 3.9km | 唐尾の集落の前の港の岸壁、灯台のある防波堤の内側 | [地図](https://maps.gsi.go.jp/#14/33.9846/135.1185/&base=std&ls=std&disp=1) |
| 美浜漁港（福井県、`mihama-gyoko-fukui`） | 35.582, 135.915 | 35.6121, 135.8942 | 3.8km | 日向漁港（錨記号）の奥の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.5927/135.9122/&base=std&ls=std&disp=1) |
| 伊予市双海シーサイド（愛媛県、`iyo-futami-seaside`） | 33.685, 132.593 | 33.6856, 132.6343 | 3.8km | 道の駅の前の砂浜、伊予上灘駅の北 | [地図](https://maps.gsi.go.jp/#14/33.6609/132.6051/&base=std&ls=std&disp=1) |
| 鶴岡市小波渡漁港堤防（山形県、`tsuruoka-kobato-breakwater-a12`） | 38.725, 139.655 | 38.6919, 139.6433 | 3.8km | 小波渡の集落の西の港の堤防の付け根 | [地図](https://maps.gsi.go.jp/#14/38.6820/139.6354/&base=std&ls=std&disp=1) |
| 八幡野港（静岡県、`yahawano-port`） | 34.895, 139.129 | 34.8689, 139.1022 | 3.8km | 八幡野の集落の前の港の岸壁、灯台のある防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.8934/139.1095/&base=std&ls=std&disp=1) |
| 甲斐・御岳昇仙峡・荒川上流（山梨県、`kai-mitake-shosenkyo-arakawa-a12`） | 35.738, 138.528 | 35.755, 138.5644 | 3.8km | 仙娥滝より上流の荒川、猪狩町の東 | [地図](https://maps.gsi.go.jp/#14/35.7385/138.5624/&base=std&ls=std&disp=1) |
| 鳴瀬川上流（加美町）（宮城県、`miyagi-narusegawa-kami-stream`） | 38.5872, 140.6089 | 38.5813, 140.6517 | 3.8km | 地理院の地名検索『鳴瀬川』の川の上の点。最寄りの大字は加美町字漆沢(0.1km) | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=鳴瀬川) |
| 越前海岸・鷹巣漁港（福井県、`echizen-takasu-gyokou-a12`） | 36.125, 136.018 | 36.1295, 136.0594 | 3.8km | 鷹巣漁港（錨記号）の岸壁、蓑町の前 | [地図](https://maps.gsi.go.jp/#14/36.1209/136.0733/&base=std&ls=std&disp=1) |
| 小豆島安田漁港（香川県、`shodoshima-yasuda-port`） | 34.442, 134.312 | 34.4756, 134.3125 | 3.7km | 安田の集落の南西、内海湾の奥の川の河口の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.4957/134.3256/&base=std&ls=std&disp=1) |
| 佐田岬半島 三崎漁港（愛媛県、`misaki-gyokou-sadamisaki`） | 33.368, 132.09 | 33.3899, 132.1197 | 3.7km | 三崎の集落の前の岸壁（三崎港） | [地図](https://maps.gsi.go.jp/#14/33.3818/132.1080/&base=std&ls=std&disp=1) |
| 加江田川河口（宮崎県、`kaedagawa-kakou-a13`） | 31.845, 131.435 | 31.8168, 131.4552 | 3.7km | 加江田川の河口の北側の砂州の先（運動公園の南の端） | [地図](https://maps.gsi.go.jp/#14/31.7997/131.4303/&base=std&ls=std&disp=1) |
| 舞鶴親海公園（京都府、`maizuru-shinkai-park`） | 35.4867, 135.3214 | 35.5141, 135.3439 | 3.7km | 千歳の集落の北西、桟橋のある埋立地の護岸 | [地図](https://maps.gsi.go.jp/#14/35.5235/135.3220/&base=std&ls=std&disp=1) |
| 志賀島漁港（福岡県、`shikanoshima-gyokou-w6`） | 33.67, 130.35 | 33.6611, 130.3119 | 3.7km | 志賀島漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.6751/130.3513/&base=std&ls=std&disp=1) |
| 天王グリーンランド周辺海岸（秋田県、`tenno-greenland-beach-a10`） | 39.824, 139.984 | 39.8547, 139.9989 | 3.6km | 天王グリーンランドの海側の砂浜の波打ち際（東北自然歩道が海に出る所） | [地図](https://maps.gsi.go.jp/#14/39.8513/140.0175/&base=std&ls=std&disp=1) |
| 由良漁港（鳥取県、`yura-gyokou-hokuei-a11`） | 35.514, 133.791 | 35.4979, 133.7561 | 3.6km | 由良川の河口、由良宿の対岸寄りの船着き場 | [地図](https://maps.gsi.go.jp/#14/35.4946/133.7282/&base=std&ls=std&disp=1) |
| 飯田・天竜川（天竜峡）（長野県、`iida-tenryugawa-tenryukyo-a13`） | 35.408, 137.808 | 35.439, 137.8205 | 3.6km | 天龍峡の天竜川の水面、姑射橋の下流 | [地図](https://maps.gsi.go.jp/#14/35.4390/137.8204/&base=std&ls=std&disp=1) |
| 新島・前浜海岸（東京都、`niijima-maehama-a9`） | 34.366, 139.29 | 34.3781, 139.2533 | 3.6km | 本村の西の前浜の海岸 | [地図](https://maps.gsi.go.jp/#14/34.3781/139.2533/&base=std&ls=std&disp=1) |
| 気比堤防（兵庫県、`kehi-teitou`） | 35.64, 134.795 | 35.6462, 134.8343 | 3.6km | 気比の浜の北の端から出る長い防波堤（先に灯台記号）の付け根 | [地図](https://maps.gsi.go.jp/#14/35.6305/134.8427/&base=std&ls=std&disp=1) |
| 池間漁港（沖縄県、`ikema-gyokou-a13`） | 24.935, 125.215 | 24.9239, 125.2487 | 3.6km | 池間漁港（錨記号）の南側の岸壁 | [地図](https://maps.gsi.go.jp/#14/24.9242/125.2467/&base=std&ls=std&disp=1) |
| さぬき市・津田漁港（香川県、`sanuki-tsuda-gyokou-a9`） | 34.294, 134.287 | 34.2965, 134.248 | 3.6km | 旭町の北の港の奥の岸壁、灯台記号のある防波堤の内側 | [地図](https://maps.gsi.go.jp/#14/34.3060/134.2405/&base=std&ls=std&disp=1) |
| 通漁港堤防（山口県、`kayoi-gyokou-teihou-a13`） | 34.415, 131.215 | 34.4236, 131.2522 | 3.5km | 通漁港の東の港、灯台記号のある防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.4245/131.2553/&base=std&ls=std&disp=1) |
| 出雲市大社漁港（島根県、`izumo-taisha-port`） | 35.381, 132.639 | 35.4025, 132.6673 | 3.5km | 大社漁港（錨記号）の東側の岸壁の付け根、稲佐の西 | [地図](https://maps.gsi.go.jp/#14/35.3853/132.6768/&base=std&ls=std&disp=1) |
| 加古川上流（西脇）（兵庫県、`kakogawa-upper-nishiwaki`） | 34.9917, 134.9667 | 35.0173, 134.9891 | 3.5km | 黒田庄駅の南西、津万井を流れる加古川の岸（畑瀬橋の下流） | [地図](https://maps.gsi.go.jp/#14/34.9917/134.9667/&base=std&ls=std&disp=1) |
| 陸前高田広田漁港（岩手県、`rikuzentakata-hirota6`） | 38.983, 141.673 | 38.9552, 141.692 | 3.5km | 広田漁港（錨記号）の東側の岸壁 | [地図](https://maps.gsi.go.jp/#14/38.9618/141.7057/&base=std&ls=std&disp=1) |
| 肥前町・駄竹港（佐賀県、`hizen-datake-kou-s8`） | 33.492, 129.814 | 33.4611, 129.807 | 3.5km | 駄竹の集落の前の港の岸（防波堤の内側） | [地図](https://maps.gsi.go.jp/#14/33.4778/129.8427/&base=std&ls=std&disp=1) |
| 敦賀・手港（福井県、`tsuruga-te-kou`） | 35.738, 136.062 | 35.7125, 136.0394 | 3.5km | 手の集落の前の船着き場の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.7161/136.0272/&base=std&ls=std&disp=1) |
| 奈多漁港（福岡県、`nata-port-fukuoka`） | 33.675, 130.377 | 33.6942, 130.4068 | 3.5km | 奈多の集落の北西、玄界灘側の港の岸（灯台と防波堤のある港） | [地図](https://maps.gsi.go.jp/#15/33.6942/130.4068/&base=std&ls=std&disp=1) |
| 富海漁港（山口県、`tominoumi-gyokou-a11`） | 34.023, 131.617 | 34.0466, 131.6418 | 3.5km | 富海駅の東、西町の前の突堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.0485/131.6389/&base=std&ls=std&disp=1) |
| 篠島漁港（愛知県、`shinojima-gyoko`） | 34.678, 136.968 | 34.6795, 137.006 | 3.5km | 篠島漁港（錨記号）の奥の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.6761/137.0039/&base=std&ls=std&disp=1) |
| 長浜海岸（静岡県、`nagahama-beach-atami`） | 35.083, 139.089 | 35.0562, 139.0693 | 3.5km | 伊豆多賀駅の南の砂浜（上多賀と下多賀の間） | [地図](https://maps.gsi.go.jp/#14/35.0413/139.0792/&base=std&ls=std&disp=1) |
| 越喜来崎浜漁港（岩手県、`okirai-sakihama-port-a10`） | 39.112, 141.823 | 39.1022, 141.8612 | 3.5km | 崎浜漁港（錨記号）の東側の岸壁 | [地図](https://maps.gsi.go.jp/#14/39.1044/141.8613/&base=std&ls=std&disp=1) |
| 臼杵・風成港（大分県、`kazenari-kou-usuki-w6`） | 33.126486, 131.81053 | 33.1149, 131.8451 | 3.5km | 風成の集落の前の港の岸、南側 | [地図](https://maps.gsi.go.jp/#14/33.1157/131.8481/&base=std&ls=std&disp=1) |
| 大間町奥戸漁港（青森県、`oma-okudo-port-a13`） | 41.512, 140.875 | 41.4927, 140.9074 | 3.4km | 奥戸の集落の前の港の東側の岸壁 | [地図](https://maps.gsi.go.jp/#14/41.4674/140.9238/&base=std&ls=std&disp=1) |
| 遊佐西浜漁港（山形県、`yuza-nishihama-gyokou-e8`） | 39.046, 139.847 | 39.0695, 139.8727 | 3.4km | 月光川河口の左岸、西浜の前の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/39.0765/139.8727/&base=std&ls=std&disp=1) |
| 俵ヶ浦漁港（長崎県、`tawaregaura-gyokou-a13`） | 33.145, 129.655 | 33.1173, 129.671 | 3.4km | 俵ヶ浦の湾の奥の西側、小さな港の岸 | [地図](https://maps.gsi.go.jp/#14/33.1163/129.6751/&base=std&ls=std&disp=1) |
| 伊毘漁港（兵庫県、`ibi-gyoko`） | 34.228, 134.662 | 34.2568, 134.6751 | 3.4km | 伊毘の集落の前の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.2687/134.6811/&base=std&ls=std&disp=1) |
| 広田半島黒崎磯（岩手県、`hirota-kurosaki-rocky-a11`） | 38.978, 141.748 | 38.9519, 141.7275 | 3.4km | 広田町の黒崎の先の磯 | [地図](https://maps.gsi.go.jp/#14/38.9502/141.6833/&base=std&ls=std&disp=1) |
| 勿来漁港（福島県、`nakoso-port-a11`） | 36.838, 140.818 | 36.8594, 140.7908 | 3.4km | 勿来漁港（錨記号）の南側の岸壁 | [地図](https://maps.gsi.go.jp/#14/36.8722/140.7880/&base=std&ls=std&disp=1) |
| 能登・小木港（石川県、`noto-ogi-kou-ishikawa`） | 37.278, 137.204 | 37.2988, 137.232 | 3.4km | 小木港（錨記号）の内側、小木の岸壁 | [地図](https://maps.gsi.go.jp/#14/37.3006/137.2233/&base=std&ls=std&disp=1) |
| 宇部市床波漁港（山口県、`ube-tokonami-port`） | 33.942, 131.342 | 33.9494, 131.3065 | 3.4km | 床波漁港（錨記号）の西側の岸壁、床波駅の南東 | [地図](https://maps.gsi.go.jp/#14/33.9513/131.3075/&base=std&ls=std&disp=1) |
| 下関・吉母漁港（山口県、`yoshimo-gyokou-w6`） | 34.08, 130.84 | 34.0897, 130.8746 | 3.4km | 吉母の集落の西の端、黒島との間の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.0910/130.8775/&base=std&ls=std&disp=1) |
| 境水道（島根県、`sakai-suido-shimane`） | 35.535, 133.243 | 35.5409, 133.2066 | 3.4km | 美保関町森山の集落の前、境水道に面した岸 | [地図](https://maps.gsi.go.jp/#14/35.5507/133.1675/&base=std&ls=std&disp=1) |
| 金沢・犀川河口（石川県、`nonoichi-saigawa-kakou`） | 36.577, 136.612 | 36.6, 136.5877 | 3.4km | 犀川の河口、左岸の護岸（普正寺町の側） | [地図](https://maps.gsi.go.jp/#14/36.6018/136.5863/&base=std&ls=std&disp=1) |
| 赤沢港（静岡県、`akazawa-port`） | 34.878, 139.115 | 34.8582, 139.0873 | 3.4km | 赤沢の下入谷の海岸、小さい入り江の岸 | [地図](https://maps.gsi.go.jp/#14/34.8488/139.0606/&base=std&ls=std&disp=1) |
| 大井川下流（島田〜焼津）（静岡県、`ooigawa-lower-unagi`） | 34.7983, 138.2341 | 34.7882, 138.2685 | 3.3km | 地理院の地名検索『大井川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=大井川) |
| 秋田市雄物川河口右岸（秋田県、`akita-omono-right-a13`） | 39.705, 140.028 | 39.6929, 140.0637 | 3.3km | 雄物川の河口の右岸（北側）の岸 | [地図](https://maps.gsi.go.jp/#14/39.6962/140.0666/&base=std&ls=std&disp=1) |
| 四国中央市・三島川之江港（愛媛県、`shikokuchuo-mishima-c8`） | 34.016, 133.532 | 33.9865, 133.5384 | 3.3km | 三島中央の港の奥、三島中央（二）と（一）の間の入り江の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.9864/133.5408/&base=std&ls=std&disp=1) |
| 赤碕漁港（鳥取県、`akasaki-gyokou-tottori`） | 35.509, 133.692 | 35.5114, 133.6556 | 3.3km | 赤碕港（錨記号）の西側の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.5178/133.6054/&base=std&ls=std&disp=1) |
| 下関市安岡漁港（山口県、`shimonoseki-yasuoka-port`） | 34.002, 130.888 | 34.0245, 130.9114 | 3.3km | 安岡漁港（錨記号）の東側の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.0265/130.9068/&base=std&ls=std&disp=1) |
| 阿多田島港（広島県、`atatajima-kou-a10`） | 34.224, 132.311 | 34.1944, 132.3139 | 3.3km | 阿多田漁港（錨記号）の南側の岸壁、阿多田の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.1939/132.3148/&base=std&ls=std&disp=1) |
| 松川湖（奥野ダム）（静岡県、`matsukawako-okuno-dam`） | 34.94, 139.031 | 34.9365, 139.067 | 3.3km | 地理院の地名検索『松川湖』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=松川湖) |
| 錦江湾・牛根麓漁港（鹿児島県、`kagoshima-ushinefumoto-port-bulk`） | 31.5576, 130.7615 | 31.5576, 130.7267 | 3.3km | 牛根麓漁港（錨記号）の下、麓の集落の西の突堤の付け根 | [地図](https://maps.gsi.go.jp/#14/31.5576/130.7616/&base=std&ls=std&disp=1) |
| 巻漁港（新潟県、`maki-gyokou-e8`） | 37.8, 138.87 | 37.8089, 138.8342 | 3.3km | 越前浜の南西、防波堤に囲まれた港の付け根 | [地図](https://maps.gsi.go.jp/#14/37.8038/138.8381/&base=std&ls=std&disp=1) |
| 塩釜市浦戸諸島桂島漁港（宮城県、`shiogama-urato-katsurashima-port-a12`） | 38.308, 141.078 | 38.3361, 141.0899 | 3.3km | 桂島漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/38.3353/141.1268/&base=std&ls=std&disp=1) |
| 梓川上流（上高地）（長野県、`azusagawa-kamikochi-trout`） | 36.2467, 137.6244 | 36.2512, 137.6606 | 3.3km | 地理院の地名検索『梓川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=梓川) |
| 越前・鷹巣海岸（福井県、`echizen-takasu-kaigan`） | 36.113, 136.024 | 36.1285, 136.0551 | 3.3km | 鷹巣漁港の西隣、松蔭町の先の岩の海岸 | [地図](https://maps.gsi.go.jp/#14/36.1209/136.0733/&base=std&ls=std&disp=1) |
| 望海浜公園（兵庫県、`bokaihama-koen`） | 34.635, 134.94128 | 34.6441, 134.9748 | 3.2km | 船上町の海岸の砂浜、林崎漁港の東のとなり | [地図](https://maps.gsi.go.jp/#14/34.6550/134.9631/&base=std&ls=std&disp=1) |
| 音戸港堤防（広島県、`ondo-port-breakwater`） | 34.221, 132.509 | 34.1982, 132.5307 | 3.2km | 音戸漁港（錨記号・北側）の防波堤の付け根、音戸ノ瀬戸の北の入口の西 | [地図](https://maps.gsi.go.jp/#14/34.1976/132.5293/&base=std&ls=std&disp=1) |
| 真鍋島（岡山県、`manabeshima-okayama-w6`） | 34.37, 133.55 | 34.3484, 133.5734 | 3.2km | 真鍋島の南の岬、尾鼻の磯 | [地図](https://maps.gsi.go.jp/#14/34.3476/133.6002/&base=std&ls=std&disp=1) |
| 九十九里・本須賀海岸（千葉県、`kujukuri-honssuga-kaigan-a12`） | 35.552, 140.508 | 35.5509, 140.4727 | 3.2km | 本須賀納屋の前の波打ち際 | [地図](https://maps.gsi.go.jp/#14/35.5609/140.4577/&base=std&ls=std&disp=1) |
| 勿来漁港・南側（福島県、`nakoso-gyokou-minami-a9`） | 36.872, 140.823 | 36.8594, 140.7908 | 3.2km | 勿来漁港（錨記号）の南側の岸壁 | [地図](https://maps.gsi.go.jp/#14/36.8722/140.7880/&base=std&ls=std&disp=1) |
| 天草・白鶴浜海水浴場（熊本県、`amakusa-hakutsuru-beach-s8`） | 32.359, 129.968 | 32.377, 129.9942 | 3.2km | 白鶴浜（海岸名）の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/32.3639/129.9984/&base=std&ls=std&disp=1) |
| 日原川（奥多摩・日原地区）（東京都、`nipparagawa-okutama-nippara-a12`） | 35.838, 139.075 | 35.8394, 139.0401 | 3.1km | 地理院の地名検索『日原川』の川の上の点。奥多摩町日原の下流側 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=日原川) |
| 小貝川（栃木県、`kokaigawa-tsuri6`） | 36.353, 140.033 | 36.3791, 140.0199 | 3.1km | 反町の南東の小貝川の水面 | [地図](https://maps.gsi.go.jp/#14/36.3721/140.0565/&base=std&ls=std&disp=1) |
| 秋谷漁港（神奈川県、`akiya-gyokou`） | 35.209, 139.587 | 35.2351, 139.5997 | 3.1km | 秋谷（一）の西、防波堤のある港の岸 | [地図](https://maps.gsi.go.jp/#14/35.2216/139.6408/&base=std&ls=std&disp=1) |
| 播磨町新島（兵庫県、`harima-niijima`） | 34.718, 134.868 | 34.6952, 134.8481 | 3.1km | 新島（地図の表示）の南側の護岸 | [地図](https://maps.gsi.go.jp/#15/34.6990/134.8500/&base=std&ls=std&disp=1) |
| 閉伊川（岩手県、`heigawa-ayu`） | 39.5886, 141.7933 | 39.6158, 141.8022 | 3.1km | 茂市駅の南東、廻立の東の閉伊川の水面 | [地図](https://maps.gsi.go.jp/#14/39.6229/141.8145/&base=std&ls=std&disp=1) |
| 秋田市雄物川河口左岸（秋田県、`akita-omonogawa-left-a12`） | 39.695, 140.028 | 39.6897, 140.0637 | 3.1km | 雄物川の河口の左岸（南側）の岸 | [地図](https://maps.gsi.go.jp/#14/39.6962/140.0666/&base=std&ls=std&disp=1) |
| 由良漁港（兵庫県、`yura-gyokou-awaji-a11`） | 34.264, 134.94 | 34.2914, 134.9466 | 3.1km | 由良2丁目の前の岸壁、由良港（錨記号）の西側 | [地図](https://maps.gsi.go.jp/#14/34.2927/134.9440/&base=std&ls=std&disp=1) |
| 南相馬市鹿島港堤防（福島県、`minamisoma-kashima-breakwater-a12`） | 37.658, 141.018 | 37.6857, 141.0136 | 3.1km | 真野川漁港（錨記号）の、河口南側の堤の付け根 | [地図](https://maps.gsi.go.jp/#14/37.6835/141.0108/&base=std&ls=std&disp=1) |
| 興津港（静岡県、`okitsu-port-shizuoka`） | 35.0415, 138.5465 | 35.0439, 138.5127 | 3.1km | 清水港の興津埠頭の付け根、清見寺町の海側 | [地図](https://maps.gsi.go.jp/#14/35.0292/138.5207/&base=std&ls=std&disp=1) |
| 伊良部島長山港（沖縄県、`irabu-nagayama-port`） | 24.8112, 125.1717 | 24.804, 125.2012 | 3.1km | 長山港の西の岸壁、南東へ伸びる長い防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/24.7966/125.2069/&base=std&ls=std&disp=1) |
| 仁科漁港（静岡県、`nishina-gyokou`） | 34.801, 138.755 | 34.7757, 138.7685 | 3.1km | 仁科の沢田と浜の間の入り江の港、北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.7707/138.7754/&base=std&ls=std&disp=1) |
| 長井漁港（福岡県、`nagai-gyokou-yukuhashi-a12`） | 33.712, 131.056 | 33.7205, 131.0245 | 3.1km | 長井の集落の前、二区の突堤の付け根 | [地図](https://maps.gsi.go.jp/#14/33.7162/131.0197/&base=std&ls=std&disp=1) |
| 玉原湖（たんばらダム湖）（群馬県、`tambarako-dam-a12`） | 36.798, 139.088 | 36.7799, 139.0622 | 3.1km | 玉原湖の東岸寄りの湖面 | [地図](https://maps.gsi.go.jp/#14/36.7980/139.0880/&base=std&ls=std&disp=1) |
| 経ヶ岬（京都府、`kyogamisaki-kyoto`） | 35.778, 135.257 | 35.7769, 135.2234 | 3.0km | 経ヶ岬の先、灯台記号の所 | [地図](https://maps.gsi.go.jp/#14/35.7488/135.2401/&base=std&ls=std&disp=1) |
| 遊木漁港（三重県、`yuki-gyokou-kumano-a9`） | 33.901, 136.158 | 33.9255, 136.1724 | 3.0km | 遊木漁港（錨記号）の奥の岸、遊木町の集落の前 | [地図](https://maps.gsi.go.jp/#14/33.9257/136.1794/&base=std&ls=std&disp=1) |
| 若狭高浜海釣り公園（福井県、`wakasa-takahama-umizuri`） | 35.52, 135.535 | 35.4944, 135.5464 | 3.0km | 高浜町塩土の北の角、鷹島の方へ出る防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/35.4958/135.5836/&base=std&ls=std&disp=1) |
| 六口島（岡山県、`muguchijima-okayama-w6`） | 34.41, 133.79 | 34.4248, 133.7623 | 3.0km | 六口島の西岸、象岩の記号の前の岸 | [地図](https://maps.gsi.go.jp/#14/34.4291/133.7925/&base=std&ls=std&disp=1) |
| 秋川・戸倉渓谷（東京都、`akigawa-tokura-keikoku-a13`） | 35.735, 139.168 | 35.7317, 139.2012 | 3.0km | 戸倉の星竹と坂下の間の秋川の水面 | [地図](https://maps.gsi.go.jp/#14/35.7275/139.1842/&base=std&ls=std&disp=1) |
| 苓北町富岡半島（熊本県、`reihoku-tomioka-hanto`） | 32.522, 130.002 | 32.5247, 130.0338 | 3.0km | 富岡港（錨記号）の小さな防波堤の付け根、富岡半島の湾の内側 | [地図](https://maps.gsi.go.jp/#14/32.5377/130.0761/&base=std&ls=std&disp=1) |
| 三木里海岸（三重県、`mikisato-kaigan`） | 33.99, 136.242 | 34.0007, 136.2122 | 3.0km | 三木里町の前、三木里港の北西の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/33.9944/136.1789/&base=std&ls=std&disp=1) |
| 五浦海岸磯（茨城県、`itsura-kaigan-iso-a11`） | 36.808, 140.795 | 36.8341, 140.8031 | 3.0km | 五浦の六角堂の下の磯 | [地図](https://maps.gsi.go.jp/#14/36.8291/140.7988/&base=std&ls=std&disp=1) |
| 印旛沼（千葉県、`inbanuma-bass`） | 35.7667, 140.1833 | 35.7401, 140.1881 | 3.0km | 臼井田の前の印旛沼の岸 | [地図](https://maps.gsi.go.jp/#14/35.7399/140.1891/&base=std&ls=std&disp=1) |
| 美浜・久々子湖（福井県、`mihama-kugushi-ko-a13`） | 35.578, 135.898 | 35.6026, 135.9111 | 3.0km | 久々子湖の東岸、久々子の集落の西 | [地図](https://maps.gsi.go.jp/#14/35.5927/135.9122/&base=std&ls=std&disp=1) |
| 大島漁港堤防（福岡県、`oshima-gyoko-teibo-munakata`） | 33.909709, 130.408621 | 33.899, 130.4381 | 3.0km | 大島漁港（錨記号）、郵便局の東の外側の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/33.9012/130.4226/&base=std&ls=std&disp=1) |
| 沼島漁港（兵庫県、`nushima-gyoko`） | 34.182, 134.848 | 34.1689, 134.8199 | 3.0km | 沼島漁港（錨記号）の奥の岸壁、沼島の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.1680/134.8252/&base=std&ls=std&disp=1) |
| 三方・水月湖（福井県、`mikata-suigetsuko-a13`） | 35.568, 135.868 | 35.586, 135.8922 | 3.0km | 水月湖の東岸、切追の西の岸 | [地図](https://maps.gsi.go.jp/#14/35.5927/135.9122/&base=std&ls=std&disp=1) |
| 登別漁港（北海道、`noboribetsu-gyoko`） | 42.425, 141.193 | 42.4512, 141.1867 | 3.0km | 登別漁港（錨記号）の岸壁、登別港町一丁目の海側 | [地図](https://maps.gsi.go.jp/#14/42.4563/141.2006/&base=std&ls=std&disp=1) |
| 聖籠・新発田東港（新潟県、`seiro-shibata-higashi-kou-a11`） | 37.965, 139.205 | 37.9767, 139.2353 | 3.0km | 新潟東港の航路の東側、聖籠町東港（三）の岸壁 | [地図](https://maps.gsi.go.jp/#14/37.9952/139.2316/&base=std&ls=std&disp=1) |
| 塩釜市浦戸桂島磯（宮城県、`shiogama-urato-katsurashima-rocky-a13`） | 38.305, 141.088 | 38.3315, 141.0876 | 2.9km | 桂島の南西の端、外海側の岩場 | [地図](https://maps.gsi.go.jp/#14/38.3353/141.1268/&base=std&ls=std&disp=1) |
| 郡家港（兵庫県、`gunge-port`） | 34.4912, 134.8189 | 34.4743, 134.8436 | 2.9km | 郡家港（錨記号）の岸壁、郡家川河口の東側 | [地図](https://maps.gsi.go.jp/#14/34.4819/134.8523/&base=std&ls=std&disp=1) |
| 東二見人工島（兵庫県、`higashi-futami-jinkoto`） | 34.668, 134.892 | 34.6875, 134.8704 | 2.9km | 二見町南二見の人工島、南岸の中ほどの護岸 | [地図](https://maps.gsi.go.jp/#14/34.7041/134.8676/&base=std&ls=std&disp=1) |
| 水島港（岡山県、`mizushima-kou-c8`） | 34.473, 133.726 | 34.4986, 133.7335 | 2.9km | 水島港（錨記号）の北、水島海岸通（五）の南の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.4945/133.7369/&base=std&ls=std&disp=1) |
| 赤穂御崎（兵庫県、`ako-misaki`） | 34.721, 134.378 | 34.7269, 134.4092 | 2.9km | 御崎の岬の先、神社の南の磯 | [地図](https://maps.gsi.go.jp/#14/34.7330/134.4010/&base=std&ls=std&disp=1) |
| さぬき市津田の松原海岸（香川県、`sanuki-tsuda-matsubara`） | 34.302, 134.282 | 34.288, 134.2551 | 2.9km | 津田の松原の文字の前の砂浜、讃岐津田駅の東 | [地図](https://maps.gsi.go.jp/#14/34.3060/134.2405/&base=std&ls=std&disp=1) |
| 牛久沼（茨城県）（茨城県、`ushikunuma-raigyo`） | 35.9712, 140.1183 | 35.9462, 140.1284 | 2.9km | 地理院の地名検索『牛久沼』（龍ケ崎市佐貫町から0.1km） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=牛久沼) |
| 西目漁港（秋田県、`nishime-gyokou6`） | 39.328, 139.963 | 39.3383, 139.9942 | 2.9km | 西目町出戸の海岸の港の岸、出戸の集落の前 | [地図](https://maps.gsi.go.jp/#14/39.3333/139.9993/&base=std&ls=std&disp=1) |
| 水橋漁港（富山県、`mizuhashi-gyokou-toyama`） | 36.783, 137.307 | 36.7575, 137.2994 | 2.9km | 水橋漁港（錨記号）、水橋辻ヶ堂の北の岸壁 | [地図](https://maps.gsi.go.jp/#14/36.7488/137.2961/&base=std&ls=std&disp=1) |
| 鳴瀬川（宮城県、`narusegawa-ayu`） | 38.5456, 141.0367 | 38.528, 141.0615 | 2.9km | 松山千石の北、野田橋の下流の鳴瀬川の水面 | [地図](https://maps.gsi.go.jp/#14/38.5281/141.0625/&base=std&ls=std&disp=1) |
| 石狩浜海水浴場周辺サーフ（北海道、`ishikari-hama-surf-a13`） | 43.258, 141.315 | 43.2474, 141.3476 | 2.9km | 弁天町の前の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/43.2468/141.3480/&base=std&ls=std&disp=1) |
| 天草・通詞島（熊本県、`amakusa-tsuuji-shima-s8`） | 32.574, 130.108 | 32.549, 130.1161 | 2.9km | 通詞島の南側の港（二江港の錨記号の上）の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/32.5377/130.0761/&base=std&ls=std&disp=1) |
| 広島港（丸亀沖）（香川県、`hiroshima-kou-marugame-a12`） | 34.357, 133.749 | 34.3631, 133.7186 | 2.9km | 江の浦港（錨記号）の東側の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.3700/133.7083/&base=std&ls=std&disp=1) |
| 和田長浜海岸（神奈川県、`wadanagahama`） | 35.173, 139.592 | 35.1892, 139.6165 | 2.9km | 三浦ふれあいの村の南、円徳寺の西の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/35.1763/139.6338/&base=std&ls=std&disp=1) |
| 荒雄川（鳴子温泉）（宮城県、`araogawa-keiryu`） | 38.8, 140.6833 | 38.8083, 140.6521 | 2.9km | 地理院の地名検索『荒雄川』の川の上の点。最寄りの大字は大崎市鳴子温泉鬼首(2.5km) | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=荒雄川) |
| 洋野町種市漁港南堤防（岩手県、`hirono-taneichi-south-breakwater-a11`） | 40.378, 141.718 | 40.4035, 141.7216 | 2.9km | 種市漁港（錨記号）の南側の突堤の付け根 | [地図](https://maps.gsi.go.jp/#14/40.4105/141.7153/&base=std&ls=std&disp=1) |
| 福山市田島横田港（広島県、`fukuyama-tashima-yokota`） | 34.328, 133.302 | 34.3523, 133.2926 | 2.8km | 横田漁港（錨記号）の田島側の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.3719/133.2972/&base=std&ls=std&disp=1) |
| 田老漁港（岩手県、`taro-gyokou6`） | 39.753545, 141.99982 | 39.7356, 141.9763 | 2.8km | 田老漁港（錨記号）の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/39.7401/141.9778/&base=std&ls=std&disp=1) |
| 東扇島西公園（神奈川県、`higashi-ogishima-nishi-park`） | 35.4612, 139.7378 | 35.4861, 139.7444 | 2.8km | 東扇島の南西の端、園路のような形がある角の護岸 | [地図](https://maps.gsi.go.jp/#14/35.4972/139.7540/&base=std&ls=std&disp=1) |
| 折居漁港（島根県、`orii-gyokou-a12`） | 34.851, 131.976 | 34.8264, 131.984 | 2.8km | 折居の集落の前の小さな防波堤の付け根、折居駅の西 | [地図](https://maps.gsi.go.jp/#14/34.8209/131.9852/&base=std&ls=std&disp=1) |
| 安芸津港（広島県、`akitsu-kou-w6`） | 34.29, 132.82 | 34.3153, 132.8171 | 2.8km | 安芸津港（錨記号）の奥、灯台記号のある防波堤の付け根、安芸津駅の南 | [地図](https://maps.gsi.go.jp/#14/34.3437/132.8007/&base=std&ls=std&disp=1) |
| 室戸市・室戸岬漁港（高知県、`kochi-muroto-misaki-gyokou-bulk`） | 33.24358, 134.176834 | 33.2663, 134.1634 | 2.8km | 室戸岬漁港（錨記号）の北側の岸壁、津呂の集落の前 | [地図](https://maps.gsi.go.jp/#14/33.2639/134.1667/&base=std&ls=std&disp=1) |
| 猪苗代湖（天神浜）（福島県、`inawashiroko-wakasagi`） | 37.5167, 140.0833 | 37.5191, 140.1151 | 2.8km | 地理院の地名検索『天神浜』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=天神浜) |
| 白浜海岸（静岡県、`shirahama-coast-shimoda`） | 34.665, 138.978 | 34.6898, 138.9732 | 2.8km | 白浜海岸の砂浜（原田の南）の波打ち際 | [地図](https://maps.gsi.go.jp/#14/34.6913/138.9732/&base=std&ls=std&disp=1) |
| 奥只見湖（銀山湖）（新潟県、`niigata-okutadami-lake`） | 37.1153, 139.2581 | 37.1307, 139.2333 | 2.8km | 地理院の地名検索『奥只見湖』。魚沼市観光協会のページの住所(魚沼市湯之谷芋川字大鳥)は今の住所と同じ | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=奥只見湖) |
| 矢作川河口堤防（愛知県、`yahagigawa-kakou-teibo`） | 34.824, 137.001 | 34.8274, 136.9708 | 2.8km | 矢作川の河口の西岸、碧南市川口町の南の岸 | [地図](https://maps.gsi.go.jp/#14/34.8207/136.9707/&base=std&ls=std&disp=1) |
| 旭川河口（岡山県、`asahigawa-kakou-okayama-w6`） | 34.62, 133.95 | 34.602, 133.9709 | 2.8km | 地理院の地名検索「旭川」（いちばん下流の点。江並から0.9km） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=旭川) |
| 重茂半島姉吉漁港（岩手県、`omoe-aneyoshi-gyokou6`） | 39.553, 142.072 | 39.5331, 142.0527 | 2.8km | 姉吉の沢の出口の小さな港、北側の突堤の付け根 | [地図](https://maps.gsi.go.jp/#14/39.5404/142.0291/&base=std&ls=std&disp=1) |
| 大月町・柏島赤灯台堤防（高知県、`otsuki-kashiwajima-akatoudai`） | 32.768, 132.658 | 32.773, 132.6291 | 2.8km | 柏島の集落の北東の角、灯台記号の所の岸 | [地図](https://maps.gsi.go.jp/#14/32.7667/132.6348/&base=std&ls=std&disp=1) |
| 湯川（戦場ヶ原）（栃木県、`yukawa-senjogahara-a11`） | 36.785, 139.465 | 36.7768, 139.436 | 2.7km | 地理院の地名検索『湯川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=湯川) |
| 能登島・長崎鼻（石川県、`notojima-nagasakibana-a12`） | 37.128, 137.068 | 37.1433, 137.0438 | 2.7km | 能登島長崎町の集落の前に突き出た岬の付け根 | [地図](https://maps.gsi.go.jp/#14/37.1424/137.0341/&base=std&ls=std&disp=1) |
| 白石島（岡山県、`shiraishijima-okayama-w6`） | 34.42, 133.54 | 34.3992, 133.5242 | 2.7km | 白石島の南東の岬、宮ノ鼻の磯 | [地図](https://maps.gsi.go.jp/#14/34.4046/133.5138/&base=std&ls=std&disp=1) |
| 横瀬川渓流（埼玉県、`yokozegawa-keiryu6`） | 35.978, 139.083 | 35.9781, 139.1133 | 2.7km | 横瀬の四番・二番のあたりを流れる横瀬川 | [地図](https://maps.gsi.go.jp/#14/35.9687/139.1076/&base=std&ls=std&disp=1) |
| 小串漁港（山口県、`kogushi-gyokou-w6`） | 34.17, 130.9 | 34.1756, 130.9286 | 2.7km | 小串漁港（錨記号）の奥の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.1706/130.9295/&base=std&ls=std&disp=1) |
| 高松市女木島港（香川県、`takamatsu-megijima-port`） | 34.372, 134.032 | 34.3893, 134.0527 | 2.7km | 女木港（錨記号）の岸壁、東浦の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.4098/134.0547/&base=std&ls=std&disp=1) |
| 猪苗代湖志田浜（福島県、`inawashiroko-shidahama-a13`） | 37.485, 140.125 | 37.5039, 140.1442 | 2.7km | 地理院の地名検索『志田浜』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=志田浜) |
| 野田村玉川漁港（岩手県、`noda-tamakawa-port-a12`） | 40.105, 141.828 | 40.0809, 141.831 | 2.7km | 野田玉川駅の南東、玉川の集落の前の港の岸 | [地図](https://maps.gsi.go.jp/#14/40.0828/141.8292/&base=std&ls=std&disp=1) |
| 尻別川河口サーフ（北海道、`shiribetsu-river-surf-a11`） | 42.895, 140.338 | 42.881, 140.3648 | 2.7km | 尻別川の河口の北東、港町の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/42.8783/140.3644/&base=std&ls=std&disp=1) |
| 新上五島・有川港（長崎県、`arikawa-kou-kamigoto-w6`） | 33.01, 129.12 | 32.987, 129.1114 | 2.7km | 有川港（錨記号）の北東、フェリー発着所の岸壁 | [地図](https://maps.gsi.go.jp/#14/32.9857/129.1090/&base=std&ls=std&disp=1) |
| 別海町走古丹漁港（北海道、`betsukai-hashirikotan-port-a12`） | 43.328, 145.362 | 43.3208, 145.3307 | 2.7km | 走古丹の集落の南の先、風蓮湖側の港の付け根 | [地図](https://maps.gsi.go.jp/#14/43.3342/145.3249/&base=std&ls=std&disp=1) |
| 藤江海岸（兵庫県、`fujie-kaigan`） | 34.6367, 134.94 | 34.6594, 134.9482 | 2.6km | 藤江駅の南の砂浜 | [地図](https://maps.gsi.go.jp/#14/34.6550/134.9631/&base=std&ls=std&disp=1) |
| 唐泊漁港堤防（福岡県、`karadomari-gyoko-teibo`） | 33.638, 130.262 | 33.6439, 130.2345 | 2.6km | 唐泊漁港（錨記号）の外側の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/33.6589/130.2552/&base=std&ls=std&disp=1) |
| 鳴瀬川河口（宮城県、`narusegawa-kakou6`） | 38.358, 141.153 | 38.3757, 141.1727 | 2.6km | 鳴瀬川の河口の西岸、野蒜の新町の南 | [地図](https://maps.gsi.go.jp/#14/38.3743/141.1732/&base=std&ls=std&disp=1) |
| 串間・都井岬（宮崎県、`toimisaki-kushima-w6`） | 31.37, 131.32 | 31.364, 131.3466 | 2.6km | 都井岬の先端、都井岬灯台の南側の海ぎわ | [地図](https://maps.gsi.go.jp/#14/31.3670/131.3457/&base=std&ls=std&disp=1) |
| 川内港（青森県、`kawauchi-kou`） | 41.192, 140.956 | 41.1983, 140.9859 | 2.6km | 川内港（錨記号の港名、川内の市街の前）の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/41.1883/140.9907/&base=std&ls=std&disp=1) |
| 松原湖（長野県、`matsubarako-nagano`） | 36.059, 138.485 | 36.0539, 138.4568 | 2.6km | 松原湖の北の岸寄りの水面 | [地図](https://maps.gsi.go.jp/#14/36.0838/138.4295/&base=std&ls=std&disp=1) |
| 廿日市・地御前港（広島県、`jigozen-kou-w6`） | 34.32, 132.34 | 34.3373, 132.3211 | 2.6km | 地御前漁港（錨記号）の岸壁、地御前駅の南東 | [地図](https://maps.gsi.go.jp/#14/34.3327/132.3199/&base=std&ls=std&disp=1) |
| 田島・横島海岸（広島県、`tashima-yokoshima-kaigan`） | 34.335, 133.329 | 34.3427, 133.3024 | 2.6km | 田島の南の岬の岸 | [地図](https://maps.gsi.go.jp/#14/34.3719/133.2972/&base=std&ls=std&disp=1) |
| 石鏡漁港（三重県、`ijika-gyokou-a12`） | 34.458, 136.895 | 34.4459, 136.9189 | 2.6km | 石鏡町の集落の東の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.4373/136.9095/&base=std&ls=std&disp=1) |
| 弓ヶ浜海岸（鳥取県、`yumigahama-kaigan-w7`） | 35.499, 133.28 | 35.5096, 133.255 | 2.6km | 弓ヶ浜（夜見ヶ浜）の文字の前の砂浜、境港市麦垣町の東 | [地図](https://maps.gsi.go.jp/#14/35.5039/133.2128/&base=std&ls=std&disp=1) |
| 青森市造道海岸（青森県、`aomori-tsukurimichi-beach-a13`） | 40.855, 140.778 | 40.8323, 140.7822 | 2.5km | 造道（一）の西の端の波打ち際、合浦公園の砂浜のとなり | [地図](https://maps.gsi.go.jp/#14/40.8375/140.7470/&base=std&ls=std&disp=1) |
| 中津川（神奈川県、`nakatsugawa-river-kanagawa`） | 35.5081, 139.2758 | 35.525, 139.2948 | 2.5km | 田代の下河内の前、平山大橋の下流の中津川の水面 | [地図](https://maps.gsi.go.jp/#14/35.5266/139.3082/&base=std&ls=std&disp=1) |
| いわき市勿来港（福島県、`iwaki-nakoso-port`） | 36.856, 140.819 | 36.8594, 140.7908 | 2.5km | 勿来漁港（錨記号）の南側の岸壁 | [地図](https://maps.gsi.go.jp/#14/36.8722/140.7880/&base=std&ls=std&disp=1) |
| 豊北町・特牛港（山口県、`houhoku-kottoi-kou`） | 34.335, 130.878 | 34.3162, 130.8936 | 2.5km | 特牛港（錨記号）の南側の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.3174/130.8927/&base=std&ls=std&disp=1) |
| 安曇川上流（朽木）（滋賀県、`adogawa-upper-kutsuki`） | 35.2667, 135.8833 | 35.2894, 135.8824 | 2.5km | 朽木栃生を流れる安曇川の本流の岸 | [地図](https://maps.gsi.go.jp/#14/35.2915/135.8402/&base=std&ls=std&disp=1) |
| 黒島（大里港）（鹿児島県、`kuroshima-osato`） | 30.8144, 129.9639 | 30.8363, 129.9572 | 2.5km | 大里港（錨記号）の岸壁、大里の集落の前 | [地図](https://maps.gsi.go.jp/#14/30.8339/129.9470/&base=std&ls=std&disp=1) |
| 富士川河口（静岡県、`fujikawa-kakou`） | 35.1355, 138.6525 | 35.1152, 138.6414 | 2.5km | 地理院の地名検索『富士川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=富士川) |
| 安良里港（静岡県、`arari-port`） | 34.8135, 138.7455 | 34.8267, 138.7672 | 2.5km | 安良里漁港（錨記号）の東側の岸、安良里の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.8274/138.7679/&base=std&ls=std&disp=1) |
| 浜金谷堤防（千葉県、`hamakanaya-teirou-a11`） | 35.148, 139.815 | 35.1696, 139.817 | 2.4km | 浜金谷港（錨記号）の灯台のある防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/35.1786/139.8420/&base=std&ls=std&disp=1) |
| 鶴岡市加茂港南堤防（山形県、`tsuruoka-kamo-south-breakwater-a12`） | 38.768, 139.702 | 38.7636, 139.7292 | 2.4km | 加茂港の南側（今泉の側）から北へ延びる防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/38.7679/139.7280/&base=std&ls=std&disp=1) |
| 常願寺川河口（富山県、`jouganji-kakou-toyama`） | 36.764, 137.271 | 36.7566, 137.2963 | 2.4km | 常願寺川の河口、今川橋の下流の東岸（水橋辻ヶ堂の側） | [地図](https://maps.gsi.go.jp/#14/36.7572/137.2949/&base=std&ls=std&disp=1) |
| 馬瀬川・下呂市（岐阜県、`mazegawa-gero-a9`） | 35.864, 137.156 | 35.8787, 137.1754 | 2.4km | 馬瀬名丸の馬瀬川の水面 | [地図](https://maps.gsi.go.jp/#14/35.8789/137.1746/&base=std&ls=std&disp=1) |
| 日南・南郷港（宮崎県、`nango-kou-nichinan-w6`） | 31.52, 131.39 | 31.5411, 131.3853 | 2.4km | 目井津漁港（錨記号）、港の駅の前の岸壁 | [地図](https://maps.gsi.go.jp/#14/31.5425/131.3756/&base=std&ls=std&disp=1) |
| 大川港（静岡県、`okawa-port`） | 34.853, 139.098 | 34.8405, 139.0768 | 2.4km | 大川の集落の海側、伊豆大川駅の南東の小さい防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/34.8488/139.0606/&base=std&ls=std&disp=1) |
| 阿南市中林漁港（徳島県、`nakabayashi-gyokou-anan`） | 33.895, 134.668 | 33.903, 134.6919 | 2.4km | 中林漁港（錨記号）の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.9075/134.6899/&base=std&ls=std&disp=1) |
| 阿字ヶ浦海岸（茨城県、`ajigaura-kaigan6`） | 36.408, 140.628 | 36.3894, 140.615 | 2.4km | 阿字ヶ浦の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/36.3911/140.6089/&base=std&ls=std&disp=1) |
| 釜石市唐丹町本郷漁港（岩手県、`kamaishi-toni-hongo-port-a12`） | 39.198, 141.865 | 39.2088, 141.8887 | 2.4km | 本郷の前、唐丹漁港（錨記号）の西側の岸壁の付け根 | [地図](https://maps.gsi.go.jp/#14/39.2057/141.8711/&base=std&ls=std&disp=1) |
| 後潟漁港（青森県、`ushirogata-port-a11`） | 40.948, 140.685 | 40.9327, 140.6657 | 2.3km | 後潟漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/40.9338/140.6641/&base=std&ls=std&disp=1) |
| 土佐市・宇佐漁港（高知県、`kochi-tosa-usa-bulk`） | 33.4307, 133.4405 | 33.451, 133.4471 | 2.3km | 宇佐漁港（錨記号）、宇佐町宇佐の前の掘り込みの岸壁 | [地図](https://maps.gsi.go.jp/#14/33.4508/133.4354/&base=std&ls=std&disp=1) |
| 恩納村・前兼久漁港（沖縄県、`maekaneoku-gyokou-onna-w6`） | 26.45, 127.78 | 26.4467, 127.8032 | 2.3km | 前兼久の集落の前の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/26.4475/127.8077/&base=std&ls=std&disp=1) |
| 中城湾（沖縄県、`nakagusuku-bay`） | 26.241, 127.812 | 26.2519, 127.792 | 2.3km | 中城村奥間の前の海岸（浜の集落の南の水際） | [地図](https://maps.gsi.go.jp/#14/26.2562/127.7844/&base=std&ls=std&disp=1) |
| 中海・大根島周辺（島根県、`nakaumi-daikonshima-w7`） | 35.467, 133.185 | 35.487, 133.1774 | 2.3km | 大根島の南岸、波入港（錨記号）の岸 | [地図](https://maps.gsi.go.jp/#14/35.5039/133.2128/&base=std&ls=std&disp=1) |
| 小国川（山形県、`ogunigawa-ayu`） | 38.6869, 140.3356 | 38.6933, 140.3101 | 2.3km | 舟形の街の西、西堀の北の小国川の水面 | [地図](https://maps.gsi.go.jp/#14/38.6930/140.3096/&base=std&ls=std&disp=1) |
| 小湊港（千葉県、`kominato-port-chiba`） | 35.1015, 140.1885 | 35.121, 140.1973 | 2.3km | 小湊漁港（祓）の岸壁、北の突堤の付け根 | [地図](https://maps.gsi.go.jp/#14/35.1292/140.1724/&base=std&ls=std&disp=1) |
| 付知川（中津川地区）（岐阜県、`tsukechigawa-nakatsugawa-a11`） | 35.625, 137.425 | 35.6416, 137.44 | 2.3km | 道の駅のそば、若宮大橋の付知川の水面（付知町） | [地図](https://maps.gsi.go.jp/#14/35.6329/137.4505/&base=std&ls=std&disp=1) |
| 蒲入漁港（京都府、`kamairi-gyokou`） | 35.752, 135.277 | 35.7546, 135.2519 | 2.3km | 蒲入の集落の前の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.7488/135.2401/&base=std&ls=std&disp=1) |
| 伊予市・森漁港（愛媛県、`iyo-mori-gyokou`） | 33.7556, 132.6583 | 33.7444, 132.679 | 2.3km | 伊予総合公園の西、森の川の河口の北の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.7394/132.6836/&base=std&ls=std&disp=1) |
| 陸前高田市脇之沢漁港（岩手県、`rikuzentakata-wakinosawa-port-a13`） | 38.985, 141.655 | 39.0054, 141.6573 | 2.3km | 米崎町脇の沢の前、米ヶ崎の西の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/39.0093/141.6602/&base=std&ls=std&disp=1) |
| 越前海岸 梅浦漁港（福井県、`echizen-umeura-gyokou`） | 35.947, 135.958 | 35.9534, 135.982 | 2.3km | 梅浦の集落の前の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.9734/135.9767/&base=std&ls=std&disp=1) |
| 網代港（静岡県、`ajiro-port`） | 35.0672, 139.0789 | 35.0492, 139.0907 | 2.3km | 網代漁港の北の防波堤（灯台記号）の付け根 | [地図](https://maps.gsi.go.jp/#14/35.0413/139.0792/&base=std&ls=std&disp=1) |
| 大芦川渓流（栃木県、`oashigawa-keiryu6`） | 36.623, 139.593 | 36.6412, 139.5816 | 2.3km | 地理院の地名検索『大芦川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=大芦川) |
| 唐丹漁港（岩手県、`toni-gyokou6`） | 39.208, 141.865 | 39.2086, 141.8913 | 2.3km | 唐丹漁港（錨記号）の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/39.2057/141.8711/&base=std&ls=std&disp=1) |
| 蒲刈島・向港（広島県、`kamagari-mukai-kou-c8`） | 34.171, 132.699 | 34.189, 132.6875 | 2.3km | 蒲刈港（錨記号）の岸壁、蒲刈町向の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.1838/132.7210/&base=std&ls=std&disp=1) |
| 大村湾・彼杵港（長崎県、`sonogi-kou-w6`） | 33.02, 129.9 | 33.0383, 129.9106 | 2.3km | 彼杵港（錨記号）の北東側、浜崎の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.0367/129.9084/&base=std&ls=std&disp=1) |
| 室戸岬港（高知県、`muroto-misaki-port`） | 33.249, 134.176 | 33.2663, 134.1634 | 2.3km | 室戸岬漁港（錨記号）の北側の岸壁、津呂の集落の前 | [地図](https://maps.gsi.go.jp/#14/33.2639/134.1667/&base=std&ls=std&disp=1) |
| 天草・崎津漁港（熊本県、`sakitsu-gyokou-w6`） | 32.31, 130.05 | 32.3123, 130.0263 | 2.2km | 﨑津漁港（錨記号）、﨑津天主堂の前の岸壁 | [地図](https://maps.gsi.go.jp/#14/32.3149/130.0258/&base=std&ls=std&disp=1) |
| 新地町釣師浜海岸サーフ（福島県、`shinchi-tsurushihama-surf-a13`） | 37.885, 140.958 | 37.8771, 140.9347 | 2.2km | 釣師浜漁港のすぐ北の砂浜（釣師・浜畑の前） | [地図](https://maps.gsi.go.jp/#14/37.8746/140.9344/&base=std&ls=std&disp=1) |
| 倉橋島・桂浜（広島県、`kurahashijima-katsurahama-w6`） | 34.087, 132.53 | 34.1004, 132.5121 | 2.2km | 倉橋の桂浜（神社の南東の砂浜）の波打ち際 | [地図](https://maps.gsi.go.jp/#14/34.1014/132.5130/&base=std&ls=std&disp=1) |
| 坊津漁港堤防（鹿児島県、`bonotsu-gyokou-teihou-a13`） | 31.275, 130.205 | 31.2679, 130.2268 | 2.2km | 坊津町坊の坊浦の港、下浜の灯台の付け根の岸 | [地図](https://maps.gsi.go.jp/#14/31.2629/130.2416/&base=std&ls=std&disp=1) |
| 円山川（兵庫県、`maruyamagawa-river`） | 35.3947, 134.8256 | 35.3781, 134.8126 | 2.2km | 養父市場と大塚の間の円山川の水面 | [地図](https://maps.gsi.go.jp/#14/35.3781/134.8126/&base=std&ls=std&disp=1) |
| 敦賀色浜（福井県、`tsuruga-irohama-fukui`） | 35.718, 136.052 | 35.7312, 136.0341 | 2.2km | 色浜の集落の前の岸、寺と神社の北の小さな突堤の付け根 | [地図](https://maps.gsi.go.jp/#14/35.7161/136.0272/&base=std&ls=std&disp=1) |
| 今治・桜井海岸（愛媛県、`sakurai-kaigan-imabari-w6`） | 34.02, 133.07 | 34.0204, 133.0465 | 2.2km | 志島ヶ原の文字の東の海岸、桜井（六）の前 | [地図](https://maps.gsi.go.jp/#14/34.0187/133.0439/&base=std&ls=std&disp=1) |
| 仙台貞山運河（宮城県、`sendai-teizanunga-e8`） | 38.215, 140.955 | 38.2138, 140.9797 | 2.2km | 地理院の地名検索『貞山堀』の堀の上の点。最寄りの大字は仙台市若林区荒浜(0.4km) | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=貞山) |
| 塩屋漁港（兵庫県、`shioya-gyoko`） | 34.636, 135.105 | 34.6317, 135.082 | 2.2km | 塩屋駅の南西、塩屋町1丁目の小さい港の岸壁（灯台のある防波堤の付け根） | [地図](https://maps.gsi.go.jp/#14/34.6301/135.0636/&base=std&ls=std&disp=1) |
| 田島・横島（広島県、`tajima-yokoshima-w6`） | 34.33, 133.32 | 34.3427, 133.3024 | 2.1km | 田島の南の岬の岸 | [地図](https://maps.gsi.go.jp/#14/34.3719/133.2972/&base=std&ls=std&disp=1) |
| 椿泊港（徳島県、`tsubakidomari-kou-w6`） | 33.83, 134.73 | 33.8436, 134.7136 | 2.1km | 椿泊の集落の前の岸壁、郵便局の南 | [地図](https://maps.gsi.go.jp/#14/33.8447/134.7089/&base=std&ls=std&disp=1) |
| 渡良瀬遊水地（栃木県、`watarase-yusuichi`） | 36.2333, 139.7 | 36.2389, 139.6772 | 2.1km | 地理院の地名検索『渡良瀬遊水地』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=渡良瀬遊水地) |
| 岡山市旭川河口護岸（岡山県、`okayama-asahigawa-kakou`） | 34.602, 133.948 | 34.602, 133.9709 | 2.1km | 地理院の地名検索「旭川」（いちばん下流の点。江並から0.9km） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=旭川) |
| 加古川尻一文字（兵庫県、`kakogawajiri-hitomoji`） | 34.718, 134.83 | 34.7236, 134.8084 | 2.1km | 加古川河口の沖へ南に延びる長い堤防の中ほど | [地図](https://maps.gsi.go.jp/#15/34.7236/134.8084/&base=std&ls=std&disp=1) |
| 菅島漁港（三重県、`sugashima-gyokou-a13`） | 34.485, 136.915 | 34.4991, 136.9003 | 2.1km | 菅島漁港（錨記号）の奥の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.4899/136.8882/&base=std&ls=std&disp=1) |
| 大血川渓流観光釣場（埼玉県、`ochigawa-keiryuu-tsuriba`） | 35.9333, 138.95 | 35.9223, 138.9682 | 2.0km | 大血川の集落の前を流れる大血川 | [地図](https://maps.gsi.go.jp/#14/35.9406/138.9695/&base=std&ls=std&disp=1) |
| 宮古島来間大橋下（沖縄県、`miyako-kurima-bridge`） | 24.728, 125.251 | 24.7301, 125.271 | 2.0km | 来間大橋の宮古島側（北東）の橋詰の岸 | [地図](https://maps.gsi.go.jp/#14/24.7254/125.2628/&base=std&ls=std&disp=1) |
| 室戸市・椎名漁港（高知県、`kochi-muroto-shiina-bulk`） | 33.336, 134.178 | 33.3276, 134.1973 | 2.0km | 椎名漁港（錨記号）の船だまりの岸 | [地図](https://maps.gsi.go.jp/#14/33.3173/134.1814/&base=std&ls=std&disp=1) |
| 唐津東の浜海水浴場（佐賀県、`karatsu-higashinohama`） | 33.461, 130.005 | 33.4504, 129.9873 | 2.0km | 東唐津の町の北側の砂浜の波打ち際（松浦潟の西の端） | [地図](https://maps.gsi.go.jp/#14/33.4470/130.0036/&base=std&ls=std&disp=1) |
| 常石港護岸（広島県、`tsuneishi-kou-gogan-a13`） | 34.368, 133.285 | 34.3841, 133.2952 | 2.0km | 常石造船所と東の造船所の間、西組の小さな港の護岸 | [地図](https://maps.gsi.go.jp/#14/34.3719/133.2972/&base=std&ls=std&disp=1) |
| 越前岬（福井県、`echizen-misaki-e8`） | 35.97, 135.942 | 35.982, 135.9587 | 2.0km | 越前岬の陸側の先 | [地図](https://maps.gsi.go.jp/#14/35.9734/135.9767/&base=std&ls=std&disp=1) |
| 爪木崎（静岡県、`tsumekizaki`） | 34.642, 138.978 | 34.6583, 138.9869 | 2.0km | 爪木崎の灯台の南、岬の先の磯 | [地図](https://maps.gsi.go.jp/#14/34.6576/138.9867/&base=std&ls=std&disp=1) |
| 本荘人工島（播磨新島）（兵庫県、`honjo-jinkoutou`） | 34.71, 134.86 | 34.6952, 134.8481 | 2.0km | 新島（地図の表示）の南側の護岸 | [地図](https://maps.gsi.go.jp/#15/34.6990/134.8500/&base=std&ls=std&disp=1) |
| 越前・越前岬灯台下（福井県、`echizen-misaki-toudai-a13`） | 35.978, 135.938 | 35.9796, 135.9597 | 2.0km | 越前岬の灯台の下の磯 | [地図](https://maps.gsi.go.jp/#14/35.9734/135.9767/&base=std&ls=std&disp=1) |
| 遊佐町吹浦西浜サーフ（山形県、`yuza-fukura-nishihama-surf-a12`） | 39.065, 139.848 | 39.0649, 139.8706 | 2.0km | 西浜の前、吹浦の港の南どなりの砂浜 | [地図](https://maps.gsi.go.jp/#14/39.0765/139.8727/&base=std&ls=std&disp=1) |
| 松山市・興居島泊港（愛媛県、`matsuyama-gogoshima-tomari-kou`） | 33.865, 132.678 | 33.8823, 132.6806 | 1.9km | 泊の集落の前の、航路の線が着く岸壁 | [地図](https://maps.gsi.go.jp/#14/33.8858/132.6731/&base=std&ls=std&disp=1) |
| 根室市落石岬（北海道、`nemuro-ochiishi-misaki-rocky-a12`） | 43.153, 145.518 | 43.1596, 145.4959 | 1.9km | 落石岬の先の陸側 | [地図](https://maps.gsi.go.jp/#14/43.1744/145.5111/&base=std&ls=std&disp=1) |
| 串間・都井漁港（宮崎県、`miyazaki-kushima-toi-port-bulk`） | 31.4061, 131.3021 | 31.389, 131.3056 | 1.9km | 都井漁港（錨記号）の西側の港の岸壁（立宇津の前） | [地図](https://maps.gsi.go.jp/#14/31.4061/131.3021/&base=std&ls=std&disp=1) |
| 久慈川河口（茨城県、`kujigawa-kakou`） | 36.48, 140.635 | 36.4816, 140.6139 | 1.9km | 地理院の地名検索『久慈川』（河口の点） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=久慈川) |
| 上関・室津港（山口県、`kaminoseki-murotsu-w6`） | 33.82, 132.11 | 33.836, 132.1168 | 1.9km | 室津港（錨記号）の東側の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.8362/132.1138/&base=std&ls=std&disp=1) |
| 賀田漁港（三重県、`kata-gyokou-owase-a9`） | 33.957, 136.203 | 33.9717, 136.1933 | 1.9km | 賀田港（錨記号）の西側の埋立地の岸壁、賀田駅の東 | [地図](https://maps.gsi.go.jp/#14/33.9944/136.1789/&base=std&ls=std&disp=1) |
| 石津漁港（大阪府、`ishizu-gyokou-a12`） | 34.541, 135.454 | 34.5558, 135.4445 | 1.9km | 石津川河口の南側、灯台のある防波堤に囲まれた小さい港の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.5665/135.4402/&base=std&ls=std&disp=1) |
| 国崎港（三重県、`kuzaki-kou`） | 34.399, 136.935 | 34.4125, 136.9232 | 1.9km | 国崎町の集落の南、鎧崎の西の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.4056/136.9084/&base=std&ls=std&disp=1) |
| 宮崎・内海漁港（宮崎県、`miyazaki-uchiumi-port-bulk`） | 31.7423, 131.4718 | 31.7586, 131.4748 | 1.8km | 内海港（錨記号）の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/31.7496/131.4725/&base=std&ls=std&disp=1) |
| 三保灯台下護岸（静岡県、`miho-todai-shita`） | 35.0005, 138.548 | 35.0098, 138.5314 | 1.8km | 三保松原の北、吹合ノ岬の南の灯台記号の海側の岸 | [地図](https://maps.gsi.go.jp/#14/35.0292/138.5207/&base=std&ls=std&disp=1) |
| 食見海岸（福井県、`shikimi-kaigan`） | 35.568, 135.82 | 35.5627, 135.839 | 1.8km | 食見の集落の前の浜 | [地図](https://maps.gsi.go.jp/#14/35.5587/135.8271/&base=std&ls=std&disp=1) |
| 由良川（京都府、`yuragawa-river`） | 35.2981, 135.2456 | 35.2995, 135.2651 | 1.8km | 綾部駅の東、丹波大橋の西のたもとの由良川の岸 | [地図](https://maps.gsi.go.jp/#14/35.2981/135.2456/&base=std&ls=std&disp=1) |
| 積丹町余別漁港（北海道、`shakotan-yobetsu-gyoko`） | 43.326, 140.358 | 43.3296, 140.3793 | 1.8km | 余別漁港（錨記号）の岸壁、余別町の側 | [地図](https://maps.gsi.go.jp/#14/43.3055/140.3785/&base=std&ls=std&disp=1) |
| 荒川下流（平井大橋）（東京都、`arakawa-hirai-tenaga`） | 35.7012, 139.8383 | 35.7142, 139.8495 | 1.8km | 平井大橋の葛飾区側の荒川の岸 | [地図](https://maps.gsi.go.jp/#14/35.7129/139.8473/&base=std&ls=std&disp=1) |
| 御宿岩和田港（千葉県、`onjuku-iwawada-kou-e8`） | 35.165, 140.36 | 35.1797, 140.3664 | 1.7km | 岩和田漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.1888/140.3756/&base=std&ls=std&disp=1) |
| 鼠ヶ関港（山形県、`nezugaseki-kou-murakami-a12`） | 38.558, 139.528 | 38.5592, 139.5478 | 1.7km | 鼠ヶ関港（錨記号）の南東の岸 | [地図](https://maps.gsi.go.jp/#14/38.5570/139.5465/&base=std&ls=std&disp=1) |
| 具志川漁港（沖縄県、`gushikawa-port`） | 26.368, 127.858 | 26.3713, 127.8749 | 1.7km | 赤野の東の海岸の港の岸壁（天願川の河口の南） | [地図](https://maps.gsi.go.jp/#14/26.3743/127.8655/&base=std&ls=std&disp=1) |
| 大台ヶ原・北山川（奈良県、`odaigahara-kitayamagawa-k8`） | 34.2, 135.98 | 34.1927, 135.9963 | 1.7km | 地理院の地名検索『北山川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=北山川) |
| 姫川（長野県、`himekawa-river`） | 36.7019, 137.8608 | 36.7029, 137.8798 | 1.7km | 白馬駅の東、大出の北東を流れる姫川の岸（白馬村北城） | [地図](https://maps.gsi.go.jp/#14/36.7084/137.8386/&base=std&ls=std&disp=1) |
| 馬渡島（佐賀県、`madoshima-saga-w6`） | 33.57, 129.78 | 33.5644, 129.763 | 1.7km | 馬渡島の南東の岬、名馬ノ鼻の磯 | [地図](https://maps.gsi.go.jp/#14/33.5728/129.7570/&base=std&ls=std&disp=1) |
| 答志島桃取漁港（三重県、`toshijima-momotori-a10`） | 34.529, 136.852 | 34.5138, 136.8525 | 1.7km | 桃取漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.5212/136.8832/&base=std&ls=std&disp=1) |
| 岩城島（愛媛県、`iwagijima-ehime-w6`） | 34.25, 133.13 | 34.2451, 133.147 | 1.7km | 岩城の集落の前、航路の線が着く港の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.2610/133.1487/&base=std&ls=std&disp=1) |
| 奥多摩・日原川（東京都、`okutama-nipparagawa-e8`） | 35.827, 139.05 | 35.8394, 139.0401 | 1.6km | 地理院の地名検索『日原川』の川の上の点。奥多摩町日原の下流側 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=日原川) |
| 宇土・網田漁港（熊本県、`ouda-gyokou-uto-w6`） | 32.662242, 130.522698 | 32.666, 130.5396 | 1.6km | 戸口町の川口の船だまりの岸、灯台のある防波堤の付け根（網田駅の西） | [地図](https://maps.gsi.go.jp/#14/32.6789/130.5577/&base=std&ls=std&disp=1) |
| 苫小牧東港フェリーターミナル周辺（北海道、`tomakomai-east-ferry`） | 42.613, 141.802 | 42.605, 141.8186 | 1.6km | 「フェリー発着所」の文字がある岸壁 | [地図](https://maps.gsi.go.jp/#14/42.6119/141.8672/&base=std&ls=std&disp=1) |
| 本栖湖（山梨県、`motosuko6`） | 35.4518, 138.5878 | 35.4612, 138.6011 | 1.6km | 本栖湖の東岸、本栖の集落の側 | [地図](https://maps.gsi.go.jp/#14/35.4504/138.6171/&base=std&ls=std&disp=1) |
| 神流川（藤岡・鬼石地区）（群馬県、`kannagawa-fujioka-onishi-a12`） | 36.148, 139.068 | 36.1615, 139.0623 | 1.6km | 鬼石の市街の東、渡戸橋のすぐ下流の神流川 | [地図](https://maps.gsi.go.jp/#14/36.1528/139.0311/&base=std&ls=std&disp=1) |
| 西ノ島・浦郷港（島根県、`nishinoshima-urago-w7`） | 36.085, 133.013 | 36.091, 132.997 | 1.6km | 浦郷の集落（浦の谷）の前の岸壁、浦郷漁港の湾の奥 | [地図](https://maps.gsi.go.jp/#14/36.0760/132.9739/&base=std&ls=std&disp=1) |
| 柳瀬川清瀬地区（東京都、`yanasegawa-kiyose6`） | 35.773, 139.513 | 35.7872, 139.5137 | 1.6km | 清瀬市中里の柳瀬川（市境の東岸側） | [地図](https://maps.gsi.go.jp/#14/35.7890/139.5237/&base=std&ls=std&disp=1) |
| 武庫川尻一文字（兵庫県、`mukogawajiri-ichimonji-osaka`） | 34.689, 135.362 | 34.6764, 135.3548 | 1.5km | 武庫川河口の沖の一文字の防波堤、東寄りの曲がり角 | [地図](https://maps.gsi.go.jp/#14/34.6890/135.3620/&base=std&ls=std&disp=1) |
| 阿賀野川河口（新潟県、`aganogawa-kakou-niigata`） | 37.947, 139.123 | 37.9567, 139.1356 | 1.5km | 阿賀野川の河口の東岸、松浜みなとの南の岸 | [地図](https://maps.gsi.go.jp/#14/37.9628/139.1289/&base=std&ls=std&disp=1) |
| 居組港（兵庫県、`igumi-kou-w7`） | 35.617, 134.404 | 35.6142, 134.3876 | 1.5km | 居組の集落の前の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.5993/134.4035/&base=std&ls=std&disp=1) |
| 河口湖・大石公園前（山梨県、`kawaguchiko-oishi-park-a12`） | 35.528, 138.758 | 35.5209, 138.7443 | 1.5km | 河口湖の北岸、大石の集落の前の岸 | [地図](https://maps.gsi.go.jp/#14/35.5205/138.7493/&base=std&ls=std&disp=1) |
| 高島漁港（長崎県、`takashima-gyokou-nagasaki`） | 32.644, 129.754 | 32.6569, 129.7566 | 1.5km | 高島港（錨記号）の西側の岸壁 | [地図](https://maps.gsi.go.jp/#14/32.6575/129.7601/&base=std&ls=std&disp=1) |
| 長沢海岸（神奈川県、`nagasawa-kaigan`） | 35.204, 139.697 | 35.2045, 139.6813 | 1.4km | 京急長沢駅の東、長沢の前の砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/35.2216/139.6408/&base=std&ls=std&disp=1) |
| 特牛港（山口県、`kottoi-kou-w6`） | 34.31, 130.88 | 34.3162, 130.8936 | 1.4km | 特牛港（錨記号）の南側の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.3174/130.8927/&base=std&ls=std&disp=1) |
| 松島海岸桂島（宮城県、`matsushima-katsurashima`） | 38.334, 141.106 | 38.3361, 141.0899 | 1.4km | 桂島漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/38.3353/141.1268/&base=std&ls=std&disp=1) |
| 間人漁港（京都府、`taiza-gyokou-kyoto`） | 35.746, 135.08 | 35.7397, 135.0935 | 1.4km | 間人漁港（錨記号）の東側の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.7290/135.0940/&base=std&ls=std&disp=1) |
| 美ヶ原高原・三城牧場付近の渓流（長野県、`utsukushigahara-sanjo-keiryuu-a12`） | 36.208, 138.118 | 36.2097, 138.1031 | 1.4km | 三城牧場の北を流れる沢、道が渡る所 | [地図](https://maps.gsi.go.jp/#14/36.2073/138.1046/&base=std&ls=std&disp=1) |
| 長島港（三重県、`nagashima-kou-a10`） | 34.195, 136.351 | 34.2008, 136.3382 | 1.3km | 長島港（錨記号）の西側の岸壁、長島の集落の前 | [地図](https://maps.gsi.go.jp/#14/34.1996/136.3426/&base=std&ls=std&disp=1) |
| 網代漁港（静岡県、`ajiro-gyokou`） | 35.061, 139.088 | 35.0492, 139.0907 | 1.3km | 網代漁港の北の防波堤（灯台記号）の付け根 | [地図](https://maps.gsi.go.jp/#14/35.0413/139.0792/&base=std&ls=std&disp=1) |
| 十六島鼻磯（島根県、`uppurui-iso-a11`） | 35.481, 132.724 | 35.4696, 132.7278 | 1.3km | 十六島鼻の西の先端、灯台のそば | [地図](https://maps.gsi.go.jp/#14/35.4593/132.7409/&base=std&ls=std&disp=1) |
| 佐賀市・嘉瀬川河口（佐賀県、`saga-kasegawa-kakou-s8`） | 33.224, 130.265 | 33.2196, 130.2519 | 1.3km | 嘉瀬川の久保田橋の下、嘉瀬町十五の側（河口の約2.5km上流） | [地図](https://maps.gsi.go.jp/#14/33.2194/130.2560/&base=std&ls=std&disp=1) |
| 金谷港（金谷漁港）（千葉県、`kanaya-ko`） | 35.158, 139.821 | 35.1695, 139.8183 | 1.3km | 浜金谷港（錨記号）の奥の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.1701/139.8175/&base=std&ls=std&disp=1) |
| 鹿部漁港（北海道、`shikabe-gyokou6`） | 42.039, 140.811 | 42.0322, 140.8237 | 1.3km | 鹿部漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/42.0111/140.8196/&base=std&ls=std&disp=1) |
| 福山市横島漁港（広島県、`fukuyama-yokoshima-port`） | 34.342, 133.288 | 34.3534, 133.2869 | 1.3km | 横島の東岸、石堂・向の集落の前の船だまりの岸 | [地図](https://maps.gsi.go.jp/#14/34.3527/133.2863/&base=std&ls=std&disp=1) |
| 五ヶ所漁港（三重県、`gokasho-gyoko`） | 34.335123, 136.69951 | 34.3465, 136.6987 | 1.3km | 五ヶ所浦の集落の先、五ヶ所川河口の西側の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.3555/136.7022/&base=std&ls=std&disp=1) |
| 浜金谷港・南側（千葉県、`hamakanaya-minami-a9`） | 35.156, 139.825 | 35.1667, 139.8209 | 1.2km | 浜金谷港の南隣の小さな港の岸 | [地図](https://maps.gsi.go.jp/#14/35.1786/139.8420/&base=std&ls=std&disp=1) |
| 北川漁港（静岡県、`hokkawa-gyokou`） | 34.836, 139.086 | 34.8288, 139.0756 | 1.2km | 北川温泉の南、北川の集落の前の小さい港の岸（短い防波堤あり） | [地図](https://maps.gsi.go.jp/#14/34.8488/139.0606/&base=std&ls=std&disp=1) |
| 辺戸岬（沖縄県、`hedo-misaki-s8`） | 26.874, 128.253 | 26.8721, 128.2652 | 1.2km | 辺戸岬の先端 | [地図](https://maps.gsi.go.jp/#14/26.8719/128.2657/&base=std&ls=std&disp=1) |
| 金田漁港（神奈川県、`kaneda-gyokou`） | 35.168, 139.673 | 35.1587, 139.6659 | 1.2km | 南下浦町金田の東、金田湾に面した漁港の岸壁 | [地図](https://maps.gsi.go.jp/#14/35.1763/139.6338/&base=std&ls=std&disp=1) |
| 北杜・大武川（山梨県、`hokuto-obukawa-a13`） | 35.778, 138.348 | 35.7889, 138.3482 | 1.2km | 武川町柳澤の北を流れる大武川 | [地図](https://maps.gsi.go.jp/#14/35.7749/138.3654/&base=std&ls=std&disp=1) |
| 周参見（すさみ）川河口（和歌山県、`susami-kawakakou`） | 33.557, 135.5 | 33.5479, 135.493 | 1.2km | 地理院の地名検索『周参見』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=周参見) |
| 北浅川恩方ます釣場（東京都、`tokyo-hachioji-kitaasakawa-ongata-masu-tsuriba`） | 35.66272, 139.227768 | 35.6703, 139.2183 | 1.2km | 上恩方町の中心部、浅川が曲がる所の河川敷（川沿いに小さな池と水路の形がある） | [地図](https://maps.gsi.go.jp/#14/35.6715/139.2169/&base=std&ls=std&disp=1) |
| 八丈島・神湊漁港（東京都、`hachijojima-kaminato-a9`） | 33.119, 139.805 | 33.1297, 139.8052 | 1.2km | 神湊漁港（錨記号）の奥の岸 | [地図](https://maps.gsi.go.jp/#14/33.1290/139.8075/&base=std&ls=std&disp=1) |
| 川内漁港（青森県、`kawauchi-gyokou6`） | 41.188317, 140.990705 | 41.1983, 140.9859 | 1.2km | 川内港（錨記号の港名、川内の市街の前）の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/41.1883/140.9907/&base=std&ls=std&disp=1) |
| 弓ヶ浜海岸（境港側）（鳥取県、`yumigahama-sakaiminato`） | 35.509, 133.268 | 35.5096, 133.255 | 1.2km | 弓ヶ浜（夜見ヶ浜）の文字の前の砂浜、境港市麦垣町の東 | [地図](https://maps.gsi.go.jp/#14/35.5039/133.2128/&base=std&ls=std&disp=1) |
| 芦辺漁港（長崎県、`ashibe-gyokou-a12`） | 33.813, 129.763 | 33.8032, 129.7595 | 1.1km | 芦辺漁港（錨記号）、芦辺浦の集落の前の船だまりの岸 | [地図](https://maps.gsi.go.jp/#14/33.8012/129.7600/&base=std&ls=std&disp=1) |
| 苫小牧勇払マリーナ周辺（北海道、`tomakomai-yufutsu-marina-a13`） | 42.628, 141.745 | 42.6225, 141.7334 | 1.1km | 勇払の市街の南東、勇払橋の西にある港の岸壁 | [地図](https://maps.gsi.go.jp/#14/42.6386/141.7065/&base=std&ls=std&disp=1) |
| 西伊豆・土肥港（静岡県、`nishiizu-toi-kou-a12`） | 34.908, 138.778 | 34.9123, 138.7892 | 1.1km | 土肥港の防波堤（灯台のある堤防）の付け根 | [地図](https://maps.gsi.go.jp/#14/34.9112/138.7876/&base=std&ls=std&disp=1) |
| 積丹半島神威岬磯（北海道、`shakotan-kamui-rocky-a11`） | 43.325, 140.355 | 43.3333, 140.347 | 1.1km | 神威岬の先端の磯、灯台の西 | [地図](https://maps.gsi.go.jp/#14/43.3338/140.3463/&base=std&ls=std&disp=1) |
| すさみ漁港（和歌山県、`susami-gyoko-detail`） | 33.553, 135.502 | 33.5491, 135.4914 | 1.1km | 周参見漁港（錨記号）の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.5618/135.4637/&base=std&ls=std&disp=1) |
| 諸寄漁港（兵庫県、`moroyose-gyoko`） | 35.629898, 134.430625 | 35.6203, 134.4303 | 1.1km | 諸寄漁港（錨記号）の岸壁、諸寄の集落の前 | [地図](https://maps.gsi.go.jp/#14/35.5993/134.4035/&base=std&ls=std&disp=1) |
| 水俣・湯堂港（熊本県、`kumamoto-minamata-yudo-bulk`） | 32.192617, 130.374313 | 32.1834, 130.3764 | 1.0km | 湯堂の集落の南、袋湾に面した小さな港の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/32.1850/130.3793/&base=std&ls=std&disp=1) |
| 遠山川・南信濃エリア（長野県、`toyamagawa-minamishinshu`） | 35.314, 137.932 | 35.315, 137.9207 | 1.0km | 地理院の地名検索『遠山川』 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=遠山川) |
| 八丁浜海岸（京都府、`hatchohama-kaigan-a13`） | 35.695, 135.015 | 35.6896, 135.0242 | 1.0km | 「八丁浜」と書かれた砂浜の波打ち際 | [地図](https://maps.gsi.go.jp/#14/35.6950/135.0150/&base=std&ls=std&disp=1) |
| 上関港（山口県、`kaminoseki-kou-yamaguchi`） | 33.826, 132.109 | 33.8351, 132.1107 | 1.0km | 上関漁港（上関）（錨記号）の東側の岸壁、長島側 | [地図](https://maps.gsi.go.jp/#14/33.8345/132.1100/&base=std&ls=std&disp=1) |
| 千畳敷周辺（和歌山県、`senjojiki-shuhen-a10`） | 33.674, 135.321 | 33.6708, 135.3309 | 1.0km | 千畳敷の西、瀬戸崎の岩場 | [地図](https://maps.gsi.go.jp/#14/33.6691/135.3334/&base=std&ls=std&disp=1) |
| 佐田岬（愛媛県、`sadamisaki-ehime-w6`） | 33.35, 132.01 | 33.3428, 132.0146 | 0.9km | 佐田岬の先端、灯台のそば | [地図](https://maps.gsi.go.jp/#14/33.3428/132.0146/&base=std&ls=std&disp=1) |
| 甑島・里港（鹿児島県、`sato-kou-koshikishima-w6`） | 31.84, 129.93 | 31.843, 129.9212 | 0.9km | 里港（錨記号）の南西の岸壁 | [地図](https://maps.gsi.go.jp/#14/31.8444/129.9224/&base=std&ls=std&disp=1) |
| 西崎漁港（沖縄県、`nishizaki-gyokou-a13`） | 26.125, 127.655 | 26.1329, 127.6539 | 0.9km | 糸満漁港（錨記号）の西崎町側の岸壁 | [地図](https://maps.gsi.go.jp/#14/26.1319/127.6527/&base=std&ls=std&disp=1) |
| 榛名湖（群馬県、`harunako-tsuri6`） | 36.478, 138.853 | 36.4742, 138.8615 | 0.9km | 榛名湖の西岸寄りの湖面 | [地図](https://maps.gsi.go.jp/#14/36.4780/138.8530/&base=std&ls=std&disp=1) |
| 八丈島底土港（東京都、`hachijojima-sokodo6`） | 33.1228, 139.8262 | 33.1223, 139.8175 | 0.8km | 神湊港（底土港）の桟橋の付け根 | [地図](https://maps.gsi.go.jp/#14/33.1215/139.8181/&base=std&ls=std&disp=1) |
| 下関市六連島漁港（山口県、`shimonoseki-mutsure-port`） | 33.982, 130.868 | 33.9748, 130.8666 | 0.8km | 六連島の東側の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.9743/130.8650/&base=std&ls=std&disp=1) |
| 岩木川河口（青森県、`iwakigawa-river-a11`） | 41.008, 140.378 | 41.011, 140.3694 | 0.8km | 岩木川が十三湖に注ぐ河口の水面 | [地図](https://maps.gsi.go.jp/#14/41.0138/140.3637/&base=std&ls=std&disp=1) |
| 宗像大島（福岡県、`munakata-oshima-w6`） | 33.88, 130.43 | 33.887, 130.4286 | 0.8km | 大島の南の岬、曽根鼻の磯 | [地図](https://maps.gsi.go.jp/#14/33.9012/130.4226/&base=std&ls=std&disp=1) |
| 長者ヶ崎（神奈川県、`chojagasaki`） | 35.2528, 139.57 | 35.2534, 139.5786 | 0.8km | 長者ヶ崎の陸側の先の磯 | [地図](https://maps.gsi.go.jp/#14/35.2531/139.5767/&base=std&ls=std&disp=1) |
| 土肥港（静岡県、`toi-kou`） | 34.9167, 138.7833 | 34.9123, 138.7892 | 0.7km | 土肥港の防波堤（灯台のある堤防）の付け根 | [地図](https://maps.gsi.go.jp/#14/34.9112/138.7876/&base=std&ls=std&disp=1) |
| 大畠漁港（岡山県、`obatake-gyokou-okayama-w6`） | 34.434317, 133.816615 | 34.4406, 133.8147 | 0.7km | 大畠漁港（錨記号）の岸壁 | [地図](https://maps.gsi.go.jp/#14/34.4291/133.7925/&base=std&ls=std&disp=1) |
| 多摩川 丸子橋付近（東京都、`tamagawa-maruko-bashi`） | 35.587, 139.663 | 35.585, 139.6697 | 0.6km | 丸子橋のすぐ下流、多摩川の東京側の岸 | [地図](https://maps.gsi.go.jp/#14/35.5843/139.6674/&base=std&ls=std&disp=1) |
| 見島（山口県、`mishima-yamaguchi-w6`） | 34.76, 131.13 | 34.7586, 131.1368 | 0.6km | 見島の南西の端、鯨浦の海岸 | [地図](https://maps.gsi.go.jp/#14/34.7692/131.1469/&base=std&ls=std&disp=1) |
| 利尻島鴛泊港（北海道、`rishiri-oshidomari-port-a12`） | 45.238, 141.235 | 45.2414, 141.2284 | 0.6km | 鴛泊港（錨記号）の港町の岸壁 | [地図](https://maps.gsi.go.jp/#14/45.2399/141.2327/&base=std&ls=std&disp=1) |
| 大王崎（三重県、`daiozaki-mie`） | 34.272, 136.895 | 34.2763, 136.899 | 0.6km | 大王埼灯台（灯台記号）の所、岬の陸側の先 | [地図](https://maps.gsi.go.jp/#14/34.2856/136.8738/&base=std&ls=std&disp=1) |
| 唐桑半島 大理石海岸（宮城県、`karakuwa-dairiseki-kaigan`） | 38.944, 141.635 | 38.9485, 141.6388 | 0.6km | 大理石海岸の磯、唐桑町岩井沢の東の岬 | [地図](https://maps.gsi.go.jp/#14/38.9502/141.6833/&base=std&ls=std&disp=1) |
| 天草・富岡港（熊本県、`amakusa-tomioka-kou-s8`） | 32.518, 130.037 | 32.5229, 130.035 | 0.6km | 富岡港（錨記号）の南側の岸壁、船の発着所のそば | [地図](https://maps.gsi.go.jp/#14/32.5247/130.0345/&base=std&ls=std&disp=1) |
| すさみ港（和歌山県、`susami-port`） | 33.5467, 135.4967 | 33.5491, 135.4914 | 0.6km | 周参見漁港（錨記号）の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/33.5618/135.4637/&base=std&ls=std&disp=1) |
| 須佐漁港（山口県、`susa-gyokou-yamaguchi-w6`） | 34.62698, 131.598033 | 34.6225, 131.6008 | 0.6km | 須佐漁港（錨記号）の南側の岸壁、須佐駅の西 | [地図](https://maps.gsi.go.jp/#14/34.6239/131.6237/&base=std&ls=std&disp=1) |
| 佐井漁港（青森県、`sai-gyokou`） | 41.431, 140.849 | 41.4318, 140.8554 | 0.5km | 佐井（大佐井）の集落の前、弁天島の南の港の岸壁 | [地図](https://maps.gsi.go.jp/#14/41.4038/140.8829/&base=std&ls=std&disp=1) |
| 中土佐町久礼漁港（高知県、`nakatosa-kure-port`） | 33.326354, 133.238945 | 33.3226, 133.2353 | 0.5km | 久礼湾の南の港の岸壁、道の駅のすぐ北 | [地図](https://maps.gsi.go.jp/#14/33.3372/133.2115/&base=std&ls=std&disp=1) |
| 三段壁周辺磯（和歌山県、`sandanpeki-iso`） | 33.668, 135.328 | 33.6663, 135.3332 | 0.5km | 三段壁の崖の海ぎわ | [地図](https://maps.gsi.go.jp/#14/33.6691/135.3334/&base=std&ls=std&disp=1) |
| 垂水漁港（兵庫県、`tarumi-gyoko`） | 34.631, 135.052 | 34.6269, 135.0544 | 0.5km | 垂水漁港（錨記号）の奥の岸壁、平磯側 | [地図](https://maps.gsi.go.jp/#14/34.6301/135.0636/&base=std&ls=std&disp=1) |
| 御前崎サーフ（静岡県、`omaezaki-surf`） | 34.6025, 138.2385 | 34.6044, 138.2335 | 0.5km | マリンパーク御前崎の東側の砂浜（ウミガメ産卵地の表示の所） | [地図](https://maps.gsi.go.jp/#14/34.6038/138.2334/&base=std&ls=std&disp=1) |
| 長崎・樺島（長崎県、`kabashima-nagasaki-w6`） | 32.57, 129.78 | 32.5677, 129.7843 | 0.5km | 樺島漁港（錨記号）の西側の岸、古町の前 | [地図](https://maps.gsi.go.jp/#14/32.5607/129.7825/&base=std&ls=std&disp=1) |
| 礼文香深港（北海道、`rebun-kafuka-kou`） | 45.302, 141.042 | 45.3002, 141.0475 | 0.5km | 香深港の岸壁、フェリー発着所の北 | [地図](https://maps.gsi.go.jp/#14/45.3020/141.0425/&base=std&ls=std&disp=1) |
| 野尻湖（長野県、`nojiriko-nagano`） | 36.826, 138.214 | 36.8258, 138.2089 | 0.5km | 野尻湖の西側、大崎の前の水面 | [地図](https://maps.gsi.go.jp/#14/36.8378/138.1603/&base=std&ls=std&disp=1) |
| 河口湖（山梨県、`kawaguchiko-tsuri`） | 35.517, 138.753 | 35.513, 138.7537 | 0.4km | 河口湖の南岸、小立・船津の側の岸 | [地図](https://maps.gsi.go.jp/#14/35.5205/138.7493/&base=std&ls=std&disp=1) |
| 北志賀フィッシングパーク 清流の里（長野県、`nagano-yamanouchi-kitashiga-seiryu-no-sato`） | 36.7827, 138.4411 | 36.7864, 138.441 | 0.4km | 夜間瀬の乗廻、倉下川の岸に並ぶ四角い池（釣り堀の形） | [地図](https://maps.gsi.go.jp/#14/36.7848/138.4664/&base=std&ls=std&disp=1) |
| 伊那・三峰川（高遠ダム下流）（長野県、`ina-mibugawa-takato-dam-a13`） | 35.838, 138.058 | 35.8352, 138.0551 | 0.4km | 高遠ダムから約900m下流の三峰川、高遠町本町の南 | [地図](https://maps.gsi.go.jp/#14/35.8380/138.0580/&base=std&ls=std&disp=1) |
| 礼文島香深港（北海道、`rebun-kafuka-port-a12`） | 45.302, 141.043 | 45.3002, 141.0475 | 0.4km | 香深港の岸壁、フェリー発着所の北 | [地図](https://maps.gsi.go.jp/#14/45.3020/141.0425/&base=std&ls=std&disp=1) |
| 赤城白川渓流（群馬県、`akagi-shirakawa6`） | 36.533, 139.153 | 36.5302, 139.1558 | 0.4km | 赤城白川の上流、箕輪の北東 | [地図](https://maps.gsi.go.jp/#14/36.5179/139.1282/&base=std&ls=std&disp=1) |
| 山中湖・旭日丘ワンド（山梨県、`yamanakako-asahigaoka-wand-a13`） | 35.412, 138.868 | 35.4091, 138.8703 | 0.4km | 山中湖の南岸 | [地図](https://maps.gsi.go.jp/#14/35.4246/138.8918/&base=std&ls=std&disp=1) |
| 赤城大沼（群馬県、`akagi-oonuma6`） | 36.558, 139.183 | 36.5559, 139.1801 | 0.3km | 赤城大沼（地図の名は大沼）の北東の湖面 | [地図](https://maps.gsi.go.jp/#14/36.5580/139.1830/&base=std&ls=std&disp=1) |
| 脇野沢漁港（青森県、`wakinosawa-gyoko`） | 41.1448, 140.8267 | 41.1431, 140.8233 | 0.3km | 脇野沢漁港の岸壁、脇野沢の市街の前 | [地図](https://maps.gsi.go.jp/#14/41.1448/140.8267/&base=std&ls=std&disp=1) |
| 名栗湖（埼玉県、`naguri-ko`） | 35.869, 139.176 | 35.8715, 139.174 | 0.3km | 名栗湖（有間ダムのすぐ上の湖面） | [地図](https://maps.gsi.go.jp/#14/35.8686/139.1629/&base=std&ls=std&disp=1) |
| 米神漁港（神奈川県、`komenogi-gyokou`） | 35.218, 139.143 | 35.2152, 139.1419 | 0.3km | 米神の集落の前の海岸、小さな突堤の付け根 | [地図](https://maps.gsi.go.jp/#14/35.2095/139.1197/&base=std&ls=std&disp=1) |
| 吾妻川渓流（群馬県、`agatsumagawa-keiryu6`） | 36.583, 138.833 | 36.5818, 138.8362 | 0.3km | 中之条の市街の南西、四万川との合流点のすぐ下流の吾妻川 | [地図](https://maps.gsi.go.jp/#14/36.5768/138.8210/&base=std&ls=std&disp=1) |
| 安芸津港堤防（広島県、`akitsu-port-breakwater`） | 34.312599, 132.816152 | 34.3153, 132.8171 | 0.3km | 安芸津港（錨記号）の奥、灯台記号のある防波堤の付け根、安芸津駅の南 | [地図](https://maps.gsi.go.jp/#14/34.3437/132.8007/&base=std&ls=std&disp=1) |
| 富士五湖・山中湖（バス釣り）（山梨県、`yamanakako-bass`） | 35.4117, 138.8717 | 35.4089, 138.8717 | 0.3km | 山中湖の南岸 | [地図](https://maps.gsi.go.jp/#14/35.4246/138.8918/&base=std&ls=std&disp=1) |
| 来間漁港（沖縄県、`kurima-gyokou-a11`） | 24.726, 125.254 | 24.7241, 125.256 | 0.3km | 来間島の北東の港（来間・前浜港の来間側）の防波堤の付け根 | [地図](https://maps.gsi.go.jp/#14/24.7295/125.2608/&base=std&ls=std&disp=1) |
| 釣り堀 正徳丸（三重県、`mie-kihoku-higashinagashima-syoutokumaru`） | 34.197659, 136.361343 | 34.1988, 136.3587 | 0.3km | 城ノ浜の砂浜から海に出る突堤（桟橋の形）の付け根 | [地図](https://maps.gsi.go.jp/#14/34.1996/136.3426/&base=std&ls=std&disp=1) |
| 中土佐・上ノ加江港（高知県、`kaminokae-kou-w6`） | 33.276448, 133.245287 | 33.2761, 133.2425 | 0.3km | 上ノ加江港（錨記号）の西側の岸壁、上ノ加江の集落の前 | [地図](https://maps.gsi.go.jp/#14/33.2853/133.2191/&base=std&ls=std&disp=1) |
| 名栗川（入間川上流）（埼玉県、`nagurigawa-keiryu`） | 35.8667, 139.1833 | 35.8684, 139.1853 | 0.3km | 下名栗・新シの下を流れる入間川 | [地図](https://maps.gsi.go.jp/#14/35.8686/139.1629/&base=std&ls=std&disp=1) |
| 内海港（宮崎県、`uchiumi-kou-miyazaki`） | 31.756815, 131.473253 | 31.7586, 131.4748 | 0.2km | 内海港（錨記号）の北側の岸壁 | [地図](https://maps.gsi.go.jp/#14/31.7496/131.4725/&base=std&ls=std&disp=1) |
| 野島崎（千葉県、`nojima-zaki6`） | 34.9014, 139.8862 | 34.9003, 139.8878 | 0.2km | 野島崎の灯台の南の磯 | [地図](https://maps.gsi.go.jp/#14/34.9014/139.8862/&base=std&ls=std&disp=1) |
| 吾妻川（東吾妻町・原町地区）（群馬県、`agatsumagawa-higashiagatsuma-haramachi-a12`） | 36.575, 138.835 | 36.5738, 138.8365 | 0.2km | 原町の東、東橋の下流の吾妻川 | [地図](https://maps.gsi.go.jp/#14/36.5768/138.8210/&base=std&ls=std&disp=1) |
| 岩井袋漁港（千葉県、`iwaibukuro-gyokou`） | 35.101768, 139.831421 | 35.102, 139.8296 | 0.2km | 岩井袋の集落の入り江の奥の岸 | [地図](https://maps.gsi.go.jp/#14/35.1018/139.8314/&base=std&ls=std&disp=1) |
| 備前市鹿久居島（岡山県、`bizen-kakuijima`） | 34.718, 134.288 | 34.7182, 134.2863 | 0.2km | 鹿久居島の西側、備前日生大橋の南の入り江の奥の岸 | [地図](https://maps.gsi.go.jp/#14/34.7172/134.3099/&base=std&ls=std&disp=1) |
| 利尻鴛泊港（北海道、`rishiri-oshidomari-kou`） | 45.241732, 141.230304 | 45.2414, 141.2284 | 0.2km | 鴛泊港（錨記号）の港町の岸壁 | [地図](https://maps.gsi.go.jp/#14/45.2399/141.2327/&base=std&ls=std&disp=1) |

## 決められず、変えなかった釣り場（225か所）

推測では動かしていません。候補の座標は国土地理院の地図か大字の代表点で読んだものです。

| 釣り場 | 今の住所 | 調べた先と分かったこと | 決められない理由・候補 | 見た地図・資料 |
|---|---|---|---|---|
| 相賀浦（三重県、`aigaura-k8`） | 三重県北牟婁郡紀北町相賀 | 大字の代表点『南伊勢町相賀浦／紀北町相賀』、漁港一覧 | 名前は南伊勢町相賀浦、住所と駅は紀北町相賀で食い違う。候補: 南伊勢町相賀浦 34.2937,136.6388（資料の大字の点）。今の座標は尾鷲市の天狗倉山の東の山の中で、どちらにも合わない | [地図](https://maps.gsi.go.jp/#14/34.1032/136.2028/&base=std&ls=std&disp=1) |
| 宿浦港（三重県、`shukuura-kou`） | 三重県北牟婁郡紀北町紀伊長島区 | 大字の代表点『南伊勢町宿浦』、漁港一覧 | 今の座標は沖の海の上。この範囲の地図に「宿浦」の名前がない。候補: 南伊勢町宿浦 34.3082,136.6996（資料の大字の点。住所と交通は合わない） | [地図](https://maps.gsi.go.jp/#14/34.1230/136.3550/&base=std&ls=std&disp=1) |
| 答志島（三重県、`toshijima-tsuri`） | 三重県鳥羽市小浜町647-25 | 地理院の地名検索『答志島』 | 島全体の説明で、磯の名前がない。候補: 八幡崎の磯 34.5291,136.9052、築上岬の磯 34.5199,136.9039（どちらも答志町）。今の座標は島の西の海の上。住所の小浜町は島の外で誤り | [地図](https://maps.gsi.go.jp/#14/34.5212/136.8832/&base=std&ls=std&disp=1) |
| 浦村漁港（三重県、`uramura-gyokou-a13`） | 三重県鳥羽市浦村町 | 大字の代表点『鳥羽市浦村町』 | 浦村町の生浦湾に本浦と今浦の2つの港の集落があり、名前で決まらない。候補: 本浦の岸壁 34.4436,136.8897、今浦の岸 34.4401,136.8807。今の座標はこの範囲の地図の北西の外 | [地図](https://maps.gsi.go.jp/#14/34.4373/136.9095/&base=std&ls=std&disp=1) |
| 小浜漁港（京都府、`kohama-gyokou-kyotango-a12`） | 京都府京丹後市丹後町小浜 | 大字の代表点『京丹後市網野町小浜』、漁港一覧 | 丹後町に小浜はなく、網野町小浜の海岸（八丁浜の東側）にも漁港の形がない。候補: 網野町小浜の浜 35.6935,135.0314。今の座標は久美浜町の田の中 | [地図](https://maps.gsi.go.jp/#14/35.6270/134.9430/&base=std&ls=std&disp=1) |
| 京丹後 浜詰漁港（京都府、`kyotango-hamadzume-gyokou`） | 京都府京丹後市網野町浜詰 | 大字の代表点『京丹後市網野町浜詰』 | 地図に「浜詰漁港」の名前がなく、港の形が2つある。候補: 浜詰の岬の大島側の小さい岸壁 35.6726,134.9652、網野町塩江の集落の前の港 35.6757,134.9718。今の座標は海の上 | [地図](https://maps.gsi.go.jp/#14/35.6741/134.9849/&base=std&ls=std&disp=1) |
| 西大浦漁港（京都府、`nishioura-gyoko`） | 京都府舞鶴市西大浦 | 漁港一覧 | 地図に「西大浦」の港の名前がない。候補: 大丹生の港 35.5207,135.3492、千歳の港 35.5121,135.3466、瀬崎の浜 35.5429,135.3477。今の座標は対岸の神崎側で、大浦半島ではない | [地図](https://maps.gsi.go.jp/#14/35.5235/135.3220/&base=std&ls=std&disp=1) |
| 和知川（京都府、`wachigawa-river-kyoto`） | 京都府船井郡京丹波町本庄（和知川） | 大字の代表点『京丹波町本庄』 | 地図に「和知川」の名前がない。候補: 和知駅のそばの由良川本流（本庄） 35.2583,135.3996、支流の上和知川（篠原） 35.2710,135.4322。住所と駅は前、「由良川の支流」という説明は後に合う | [地図](https://maps.gsi.go.jp/#14/35.2692/135.4068/&base=std&ls=std&disp=1) |
| 有明海・太良町（佐賀県、`ariake-tara-w6`） | 佐賀県藤津郡太良町 | 水産庁の漁港一覧 | 名前が町の海岸全体で、桟橋の場所を示す手がかりがない。候補: 多良・糸岐・道越・破瀬ノ浦・野崎の各漁港。今の座標は町の外の海上 |  |
| 値賀漁港（佐賀県、`chika-gyokou-a11`） | 佐賀県東松浦郡玄海町 | 水産庁の漁港一覧に『値賀』漁港なし | 玄海町の漁港は外津と仮屋だけ。候補: 外津漁港、または大字値賀川内（33.501833,129.868125）。今の座標は唐津市鎮西町串の側 |  |
| フィッシングパークひらの（佐賀県、`fishing-park-hirano`） | 佐賀県唐津市厳木町平之705 | 位置参照情報の大字代表点『唐津市厳木町平之』 | 平之の学校跡もプールも地図に描かれていない。平之の集落の候補: 屋敷 33.3489,130.0798、本門 33.3496,130.0858、岩詰 33.3376,130.0758 | [地図](https://maps.gsi.go.jp/#14/33.3499/130.0800/&base=std&ls=std&disp=1) |
| 浜玉漁港（佐賀県、`hamatama-gyokou`） | 佐賀県唐津市浜玉町浜崎 | 位置参照情報の大字代表点「唐津市浜玉町浜崎」、水産庁の漁港一覧の名前表「浜崎」（唐津市） | 地図に漁港の名も錨記号もなく、浜崎の近くで港に見える所が2つある。候補: 玉島川の河口の北の海岸、防波堤で囲った所 33.4602,130.0380、玉島橋の下の川口の岸 33.4547,130.0416 | [地図](https://maps.gsi.go.jp/#14/33.4470/130.0036/&base=std&ls=std&disp=1) |
| 肥前漁港（佐賀県、`hizen-gyokou-a12`） | 佐賀県唐津市肥前町満越 | 水産庁の漁港一覧に『肥前』漁港なし | 座標は鎮西町串の近くで肥前町の外。肥前町の漁港の候補: 高串（第3種）、京泊、駄竹、晴気、大浦、向島 |  |
| 小加倉漁港（佐賀県、`kokakura-gyokou-a12`） | 佐賀県東松浦郡玄海町 | 位置参照情報の大字代表点『玄海町大字小加倉』 | 小加倉は海から離れた内陸の集落（1085,248 付近の画素、33.4935,129.8817）で、港の形がない。近くの海の港は仮屋の側 | [地図](https://maps.gsi.go.jp/#14/33.4778/129.8427/&base=std&ls=std&disp=1) |
| 大浦漁港（佐賀県、`ooura-gyokou-saga-w6`） | 佐賀県唐津市浜玉町 | 水産庁の漁港一覧の名前表「大浦」「浜崎」（唐津市）、位置参照情報 | 浜玉町に大浦の地名はない。候補: 唐津市肥前町大浦の大浦漁港（33.41344,129.864973）、説明・住所・交通の浜玉町の漁港（浜崎漁港 33.443206,130.026346）。太良町大浦もある。 |  |
| 白石町・有明海干潟（佐賀県、`shiroishi-ariake-higata-s8`） | 佐賀県杵島郡白石町福吉 | 位置参照情報の大字代表点『白石町』、水産庁の漁港一覧 | 名前が町の海岸全体で、1点に決まらない。住所の福吉は内陸。今の座標は牛屋・新明付近の陸側。候補: 新有明・廻里江・住ノ江の各漁港の周り |  |
| 白石漁港（佐賀県、`shiroishi-gyokou-ariake-a11`） | 佐賀県杵島郡白石町 | 水産庁の漁港一覧に『白石』漁港なし | 白石町の漁港は住ノ江・新有明・廻里江の3つ。どれのことか決められない。今の座標は町の南の海上寄り |  |
| 住ノ江港（佐賀県、`suminoe-kou-saga`） | 佐賀県鹿島市大字浜町 | 住ノ江港の錨記号は海の上で、そばに岸も港の形もない | 候補: 33.1935, 130.2091（六角川大橋のすぐ西、六角川の南岸の桟橋、白石町福富下分）。錨記号は約2.8km南東の海の上で岸がない。白石町の側の岸で港の形があるのはここだけ。住ノ江の集落はさらに約1.5km西。桟橋が住ノ江港のものかは地図の名前だけでは確かめられない | [地図](https://maps.gsi.go.jp/#14/33.1843/130.2356/&base=std&ls=std&disp=1) |
| 佐賀・住ノ江港（佐賀県、`suminoe-kou-saga-w6`） | 佐賀県佐賀市本庄町 | 水産庁の漁港一覧の名前表「住ノ江」（佐賀県杵島郡白石町） | 住ノ江の名の港は白石町にあり、説明・住所・交通は佐賀市（本庄町）を指す。候補: 白石町の住ノ江漁港、佐賀市側の別の港（漁港一覧の佐賀市は広江・佐嘉・福所江・戸ヶ里寺井津）。 |  |
| 浅野漁港（兵庫県、`asano-gyoko-aioi`） | 兵庫県相生市浅野付近 | 位置参照情報、水産庁の漁港一覧、兵庫県の指定漁港一覧（浅野漁港の所在地は淡路市斗ノ内。相生市に指定漁港はない） | 相生市に「浅野」という大字も漁港もない。一覧の浅野漁港は淡路市（所在地は淡路市斗ノ内）だけ。説明と交通は相生市で、どの港の話か決められない。候補: 淡路市の浅野漁港 / 相生市の別の名前の港 | [資料](https://web.pref.hyogo.lg.jp/nk18/af19_000000003.html) |
| 賀波漁港（兵庫県、`kaba-gyoko`） | 兵庫県たつの市御津町黒崎付近 | 漁港一覧、大字の代表点『たつの市御津町の各大字』 | 地図に「賀波」の名前がない。候補: 御津町岩見の岩見港 34.7825,134.5297、御津町室津の入り江 34.7727,134.4992。住所の御津町黒崎はこの範囲の地図の東の外。今の座標は相生市の山の中 | [地図](https://maps.gsi.go.jp/#14/34.8030/134.4950/&base=std&ls=std&disp=1) |
| 釜屋漁港（三尾）（兵庫県、`kamaya-gyoko-mio`） | 兵庫県新温泉町三尾 | 位置参照情報、水産庁の漁港一覧、兵庫県の指定漁港一覧（釜屋漁港は新温泉町釜屋、三尾漁港は新温泉町三尾の別の漁港） | 名前が2つの港をまたぐ。候補: 釜屋漁港（新温泉町釜屋 35.6131,134.4116。今の座標はこちら）/ 三尾漁港（新温泉町三尾 35.6574,134.5155。住所と説明はこちら）。水産庁の一覧ではどちらも新温泉町の別の漁港。三尾は mio-gyokou-k8 と重なる | [資料](https://web.pref.hyogo.lg.jp/nk18/af19_000000003.html) |
| 明神漁港（兵庫県、`myojin-gyoko`） | 兵庫県洲本市五色町鮎原南谷 | 位置参照情報、水産庁の漁港一覧、兵庫県の指定漁港一覧（淡路市・洲本市に明神の指定漁港はない） | 候補: 淡路市明神（大字の点 34.4472,134.8003。西海岸・北淡IC・県道31号の説明に合う）。住所の五色町鮎原南谷（34.4012,134.8181）は内陸で港はない。水産庁の漁港一覧の兵庫県に「明神」の漁港はなく、港の存在を確かめられていない | [資料](https://web.pref.hyogo.lg.jp/nk18/af19_000000003.html) |
| 網走港第4ふ頭（北海道、`abashiri-daisi-futo-e8`） | 北海道網走市南3条東 | 位置参照情報の大字『網走市港町』44.0165,144.2856から約500m | 地図にふ頭の番号がない。今の座標は網走港の中で、港町のふ頭の付け根。候補: 北側の小さいふ頭 44.0205, 144.2855、港町の大きいふ頭 44.0158, 144.2886 | [地図](https://maps.gsi.go.jp/#14/44.0200/144.2820/&base=std&ls=std&disp=1) |
| 浜中漁港（北海道、`hamanaka-gyokou`） | 北海道厚岸郡浜中町浜中桜北 | 漁港一覧に『浜中(釧路)』漁港（厚岸郡浜中町）があり、町は合っている。漁港の位置は資料で確認できず | 今の座標は霧多布港の岸壁のすぐそば。地図の港名は「霧多布港」で「浜中漁港」はなく、住所の浜中桜北も地図にない。霧多布港のことなら今の座標のままでよい（候補: 今の座標、または 43.0812, 145.1264） | [地図](https://maps.gsi.go.jp/#14/43.0820/145.1260/&base=std&ls=std&disp=1) |
| 石狩湾新港西埠頭（北海道、`ishikari-shinko-west-a13`） | 北海道石狩市新港西 | 位置参照情報の大字『石狩市新港西二丁目』 | 地図に名前があるのは樽川ふ頭と花畔ふ頭だけで「西ふ頭」の文字がない。候補: 樽川ふ頭の西にある名前のないふ頭 43.1988, 141.2795。説明の「港の西側にあるふ頭」と合い、地図でほかに当たる所はない。市の境の線では小樽市側に見える。今の座標は約5km離れている | [地図](https://maps.gsi.go.jp/#14/43.1723/141.2805/&base=std&ls=std&disp=1) |
| 紋別港第3ふ頭（北海道、`monbetsu-ko-dai3-futo`） | 北海道紋別市 | 位置参照情報の大字『紋別市港町四丁目』 | 地図にふ頭の番号がない。候補: 港町七丁目のふ頭 44.3479, 143.3604、新港町二丁目のふ頭 44.3441, 143.3631。今の座標は市街の中 | [地図](https://maps.gsi.go.jp/#14/44.3528/143.3562/&base=std&ls=std&disp=1) |
| 野塚海岸（北海道、`notsuka-beach-a11`） | 北海道浦河郡浦河町野塚 | 浦河町の大字に野塚がない | 「野塚」の候補: 十勝の広尾町字野塚（海側は字野塚十五線42.3163,143.3229付近）、積丹町大字野塚町43.3024,140.4847。説明は日高・浦河、今の座標は新ひだか町三石の海側で、ばらばら |  |
| 蘭越町港（北海道、`rankoshi-port-a11`） | 北海道磯谷郡蘭越町港町 | 位置参照情報の大字『蘭越町港町』。漁港一覧の蘭越町は尻別漁港だけ | 港町と尻別川の河口は地図にあるが、港の形も港の名前もない。候補: 河口の右岸の先端（磯谷橋の西） 42.8789, 140.3638。今の座標は約5km南西で誤りはほぼ確か | [地図](https://maps.gsi.go.jp/#14/42.8803/140.3832/&base=std&ls=std&disp=1) |
| 大成漁港（北海道、`taisei-port-a11`） | 北海道久遠郡せたな町大成区 | 北海道開発局の資料で大成の漁港は久遠・太田・上浦・宮野・平浜・白泉・長磯の7つで、『大成漁港』はない（漁港一覧も同じ） | 候補: 久遠漁港（第3種の拠点漁港、有力。大字久遠42.2280,139.8367）、太田、上浦、宮野、平浜、白泉、長磯。今の座標は北檜山区小川の側で、どれとも違う | [資料](https://www.hkd.mlit.go.jp/ky/ns/suisan/splaat0000004a1r-att/splaat0000004bwx.pdf) |
| 当別川河口サーフ（北海道、`tobetsu-river-surf-a13`） | 北海道石狩郡当別町 | 地理院の地名検索『当別川』。下流の点は43.166962,141.451401で、当別川は石狩湾でなく石狩川に注ぐ | 「当別川が石狩湾に流れ込む河口」は実在しない。候補: 石狩川との合流点（43.163781,141.432994付近、サーフではない）、石狩川河口（石狩市親船町〜弁天町） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=当別川) |
| 苫小牧東港フェンス前（北海道、`tomakomai-higashi-fence-e8`） | 北海道苫小牧市弁天 | 「フェンス前」は通称で、場所を示す公式資料がない | 東港の中のどこかが決まらない。候補: 苫小牧市字弁天（42.6295,141.7749）の一本防波堤付近、厚真町浜厚真のフェリーターミナル付近。今の座標は内陸の共和寄り |  |
| 歌棄漁港（北海道、`utasutsu-port-a11`） | 北海道寿都郡寿都町歌棄町 | 漁港一覧の寿都町には『美谷(歌棄)』と『有戸』があり、『歌棄漁港』の名前はない | 町は寿都町歌棄町で合っていそう（大字42.7982,140.3272）。候補は美谷漁港（一覧に「歌棄」と付記、有力）と有戸漁港。今の座標は政泊町側の海側で違う |  |
| 安房小湊港（千葉県、`awa-kominato-kou-a11`） | 千葉県鴨川市内浦 | 小湊漁港が祓と寄浦の2か所あり、名前と住所の内浦では決められない | 候補1（説明に合うのはこちら）: 書いた座標の祓。候補2: 寄浦は35.1240, 140.1854、約1.1km西。小湊港のページと同じ港と見るなら候補1 | [地図](https://maps.gsi.go.jp/#14/35.1292/140.1724/&base=std&ls=std&disp=1) |
| 有田 衣奈漁港（和歌山県、`arida-ena-gyokou`） | 和歌山県有田市初島町 | 位置参照情報、水産庁の漁港一覧 | 候補: 衣奈漁港（日高郡由良町衣奈 33.9877,135.1132。水産庁の一覧で由良町）/ 有田市の漁港（初島・箕島・矢櫃・逢井・千田）。名前だけが由良町で、住所・交通・説明は有田市。住所は初島町、今の座標は宮崎町で、有田市の中でも合わない |  |
| 江住漁港（和歌山県、`esumi-gyokou-a13`） | 和歌山県西牟婁郡すさみ町江住 | 位置参照情報の大字代表点『すさみ町江住』（集落の点） | 地図に港名がなく、江住に港の形が2つある。候補: 江住の集落の前、江住駅の東の港 33.5082,135.6075、江須之川の港 33.5062,135.5943。今の座標は陸の中 | [地図](https://maps.gsi.go.jp/#14/33.5209/135.6016/&base=std&ls=std&disp=1) |
| 入間川（埼玉県、`irumagawa-fishing`） | 埼玉県入間市仏子64 | 名前の入間川が、飯能市街と住所の仏子の両方を流れる | 候補1: 住所の入間市仏子の入間川（中橋の西）。候補2: 飯能市街の飯能大橋の上流の入間川（35.8493, 139.3137）。交通の「飯能駅から徒歩約15分」は候補2に合う。今の座標は飯能の市街地で、川から約800m | [地図](https://maps.gsi.go.jp/#14/35.8580/139.3628/&base=std&ls=std&disp=1) |
| 所沢・柳瀬川（金山緑地公園付近）（埼玉県、`tokorozawa-yanasegawa-kanayama-a13`） | 埼玉県所沢市山口 | 地図に金山緑地公園の名がなく決められない | 候補: 清瀬市中里五丁目の柳瀬川で、北岸に池の印がある所（公園名は地図に出ない）。今の座標はそこから約800m北東の畑の中で、一番近い柳瀬川まで約200m。住所の所沢市山口はこの地図の外 | [地図](https://maps.gsi.go.jp/#14/35.7890/139.5237/&base=std&ls=std&disp=1) |
| 豊後高田・真玉港（大分県、`bungotakada-matama-kou-s8`） | 大分県豊後高田市臼野 | 水産庁の漁港一覧に真玉漁港・豊後高田市（第1種）。座標は大字の代表点（位置参照情報）の臼野（住所の大字） | 「真玉港」の名は地図になく、当てはまる港が2つある。候補: 真玉川の河口の右岸の船だまり（浜下） 33.6158,131.4694、臼野港（錨記号）の岸 33.6343,131.4815 | [地図](https://maps.gsi.go.jp/#14/33.6263/131.4928/&base=std&ls=std&disp=1) |
| 深江港（大分県、`fukae-kou-oita`） | 大分県国東市国東町浜崎 | 位置参照情報の大字代表点、水産庁の漁港一覧（国東市に深江なし。深江は臼杵市） | 地理院の『深江港』は大分県国東市では出ない（臼杵市深江が出る）。名前は国東町深江（33.623943,131.681361）と合うが、住所は国東町浜崎（33.594941,131.709065）、座標は治郎丸・綱井付近で3つとも別。深江に港があるかは未確認 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=深江港) |
| 上浦漁港（大分県、`kamiura-gyokou-saiki-a13`） | 大分県佐伯市上浦津井浦 | 水産庁の漁港一覧（佐伯市に上浦漁港なし。上浦町内は浅海井・福泊・長田・蒲戸・浪太など） | 漁港一覧の上浦は大分市と臼杵市で別。候補: 住所の津井浦（33.054804,131.929383）、浅海井浦（33.042542,131.906058）。今の座標は津井の沖 |  |
| 国東・国見港（大分県、`kunimi-kou-kunisaki-w6`） | 大分県国東市国見町 | 位置参照情報の大字代表点『国東市国見町』、水産庁の漁港一覧 | 『国見港』が見つからない。候補: 伊美（33.679133,131.592322）、竹田津（33.666795,131.557033、竹田津漁港）、熊毛。今の座標は内陸で誤り。地理院の『伊美港』は0件 |  |
| 大分港5号地（大分県、`oita-kou-5gouchi`） | 大分県大分市鶴崎 | 位置参照情報の大字代表点 | 『5号地』の範囲が手元の資料で出ない。今の座標は高松の住宅地で海から離れ、住所の鶴崎（33.24843,131.688194）とも約3km違う |  |
| 大野川上流（大分県、`onogawa-upper-river`） | 大分県竹田市荻町馬場426-1 | 地理院の地名検索「大野川」、大字の代表点 | 今の座標（竹田市街）は、検索で出る大野川のどの点からも約3km以上離れている。候補1: 住所の荻町側 32.894210,131.310805。候補2: 岩本付近 32.927948,131.356229。交通の「竹田駅・竹田ICから約10分」は市街の話で、荻町馬場の住所と合わない | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=大野川) |
| 大入島漁港（大分県、`onyujima-gyokou`） | 大分県佐伯市大入島 | 位置参照情報の大字代表点『佐伯市大字守後浦』、水産庁の漁港一覧に『大入島』佐伯市(大入島) | 「大入島漁港」の名は地図になく、島に港がいくつもある。候補: 守後浦の港（説明に出る地区） 32.9879,131.9103、石間浦の港 32.9815,131.9197、荒網代浦の港 32.9934,131.9378、久保浦の西（海の駅の近く） 32.9974,131.9203 | [地図](https://maps.gsi.go.jp/#14/32.9885/131.9159/&base=std&ls=std&disp=1) |
| 大分・坂ノ市海岸（大分県、`sakanoshi-kaigan-w6`） | 大分県大分市坂ノ市 | 位置参照情報の大字代表点『大分市大字坂ノ市』 | 地図に坂ノ市海岸の名がなく、坂ノ市の前は埋め立て地で砂浜が描かれていない。候補: 坂ノ市駅の北、浜中の水際 33.2407,131.7530、東の細・馬場の海岸（磯崎の東） 33.2447,131.7847 | [地図](https://maps.gsi.go.jp/#14/33.2486/131.7404/&base=std&ls=std&disp=1) |
| 堺泉北港（大阪府、`sakai-senboku-port`） | 大阪府堺市堺区大浜西町 | 大字の代表点『堺市堺区大浜西町』 | 港が広く、住所の大浜西町の岸で、釣りに開放された護岸がどこか地図では分からない。候補: 旧堺燈台のそばの岸 34.5838,135.4577。今の座標は沖 | [地図](https://maps.gsi.go.jp/#14/34.5665/135.4402/&base=std&ls=std&disp=1) |
| 堺浜シーサイドステージ（大阪府、`sakaihama-seaside-k8`） | 大阪府堺市堺区築港新町 | 大字の代表点『堺市西区築港新町／堺区匠町・築港八幡町』 | 地図に「堺浜」の名前がない。候補: 堺区匠町の北側の入り江の岸 34.6011,135.4337（堺浜の側とみられる）。住所の築港新町と今の座標は、海をはさんだ南の埋立地の工場の中 | [地図](https://maps.gsi.go.jp/#14/34.5665/135.4402/&base=std&ls=std&disp=1) |
| 荒浜漁港（仙台）（宮城県、`arahama-gyokou-sendai-a9`） | 宮城県仙台市若林区荒浜 | 若林区荒浜の海岸に港の形がない | 候補: 荒浜の前の砂浜（38.2191,140.9872）。地図に港名も岸壁も見えない | [地図](https://maps.gsi.go.jp/#14/38.2185/140.9846/&base=std&ls=std&disp=1) |
| 東松島市宮戸島（宮城県、`higashimatsushima-miyatojima-a11`） | 宮城県東松島市宮戸 | 宮戸島に港が4つあり、名前で決められない | 候補: 月浜（38.3253,141.1553）、里浜(38.3382,141.1469)、大浜(38.3277,141.1652)、室浜(38.3363,141.1678)。今の座標は約5km東の海の上なので、どれを選んでも近くなる | [地図](https://maps.gsi.go.jp/#14/38.3353/141.1268/&base=std&ls=std&disp=1) |
| 南三陸町戸倉漁港（宮城県、`minamisanriku-togura-port-a12`） | 宮城県本吉郡南三陸町戸倉 | 水産庁の漁港一覧(戸倉地区は折立・水戸辺・波伝谷・津ノ宮・滝浜(戸倉)・藤浜・長清水・寺浜) | 「戸倉漁港」という漁港は一覧にない。説明の「志津川湾の南岸」では候補が5つ以上ある(折立・水戸辺・波伝谷・津ノ宮など) |  |
| 南三陸町歌津小泊漁港（宮城県、`minamisanriku-utatsu-kodobari-port-a13`） | 宮城県本吉郡南三陸町歌津 | 地理院の地名検索『小泊』(南三陸町歌津に小泊はない。宮城県は石巻市北上寄りの 38.60114,141.50085 など)、水産庁の漁港一覧(歌津に小泊はない) | 歌津に小泊漁港は見つからない。候補: 泊漁港(歌津の泊浜。地理院『泊浜』38.70289,141.55954)。その場合 utatsu-tomari-port-a10 と二重。今の座標は気仙沼市本吉町 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=小泊) |
| 歌津漁港（宮城県、`utatsu-gyokou6`） | 宮城県本吉郡南三陸町歌津 | 地理院の地名検索『歌津』、水産庁の漁港一覧(南三陸町歌津は伊里前・泊(歌津)・館浜・稲淵・石浜(歌津)・寄木など) | 「歌津漁港」という漁港は一覧にない。候補: 伊里前漁港(第2種、歌津の中心)、館浜漁港。今の座標は「歌津」の字の点の1つ(141.52172,38.69936)と同じで、港の点ではない | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=歌津) |
| 本城漁港（宮崎県、`honjo-gyokou-kushima-a13`） | 宮崎県串間市本城 | 大字の代表点（位置参照情報）の串間市大字本城、水産庁の漁港一覧に本城漁港・串間市、宮崎県の漁港資料 | 「本城漁港」の名は地図になく、本城川の河口の近くに港が2つある（地図の左端で読んだ）。候補: 大字本城の「港」の集落の岸 31.4256,131.2456、大字崎田の防波堤のある港 31.4179,131.2418 | [地図](https://maps.gsi.go.jp/#14/31.4586/131.3090/&base=std&ls=std&disp=1) |
| 串間・市木漁港（宮崎県、`ichiki-gyokou-kushima-w6`） | 宮崎県串間市大字市木 | 大字の代表点（位置参照情報）の串間市大字市木、水産庁の漁港一覧に市木漁港・串間市（築島）、宮崎県の漁港資料 | 大字市木に港が2つ向かい合い、港名の表示もない。候補は築島の港 31.4774,131.3875 と本土側（舳）の港 31.4802,131.3844（約430m隣、船の線で結ばれている）。車で行く釣り場なら本土側が合う。ほかに幸島の対岸の突堤 31.4493,131.3717 もあるが、港の形ではない | [地図](https://maps.gsi.go.jp/#14/31.4586/131.3090/&base=std&ls=std&disp=1) |
| 北浦漁港（宮崎県、`kitaura-gyokou-miyazaki-s8`） | 宮崎県延岡市北浦町古江 | 大字の代表点（位置参照情報）の延岡市北浦町古江、水産庁の漁港一覧に北浦漁港・延岡市（第4種）、宮崎県の漁港資料 | 北浦漁港の錨記号が2つあり（市振・宮野浦）、住所の古江の前は別の古江港。候補: 北浦漁港（市振）の岸壁 32.7034,131.8298、北浦漁港（宮野浦）の岸壁 32.6969,131.8385、古江の港の岸 32.7041,131.8195 | [地図](https://maps.gsi.go.jp/#14/32.7002/131.8075/&base=std&ls=std&disp=1) |
| 串間・都井岬港（宮崎県、`kushima-toimisaki-kou`） | 宮崎県串間市大納 | 水産庁の漁港一覧と宮崎県の漁港資料に「都井岬港」はない | 候補: 宮之浦漁港（串間市、第4種）か都井漁港（串間市、第2種。すでに別に登録あり）。今の座標は都井岬の南西の海側で、港の場所の根拠がない。地理院の「都井岬」は 31.378606,131.330043 | [資料](https://hinatamafin.pref.miyazaki.lg.jp/material/files/group/57/miyazakinogyokougyojyou.pdf) |
| 延岡港・赤水（宮崎県、`nobeoka-kou-akamizu-s8`） | 宮崎県延岡市赤水町 | 大字の代表点（位置参照情報）の赤水町・方財町 | 名前と住所は赤水町（32.507650,131.706429）、説明と交通は五ヶ瀬川河口・延岡駅から約10分（方財町 32.586673,131.694367）で、約9km離れた2か所が混ざっている。延岡港の区域を書いた公式ページは見つからなかった。座標は手元の大字データの値で、地理院の検索は回数制限などで読めていない |  |
| 日南・飫肥港（宮崎県、`obi-kou-nichinan-w6`） | 宮崎県日南市飫肥 | 水産庁の漁港一覧と宮崎県の漁港資料に飫肥の港はない。飫肥一〜十丁目は北緯31.62〜31.63・東経131.35の内陸 | 飫肥という港の実在を確かめられない。今の座標は宮崎市青島・折生迫の沖。日南市の公式の漁港は油津・大堂津・目井津・鵜戸など。掲載を続けるか決めてもらう必要がある | [資料](https://hinatamafin.pref.miyazaki.lg.jp/material/files/group/57/miyazakinogyokougyojyou.pdf) |
| 滑川・東福寺野海岸（富山県、`namerikawa-toufukujino-a13`） | 富山県滑川市東福寺野 | 東福寺野の大字の点(36.7271,137.4089)は海から約8km内陸。今の点は滑川市北町の海ぎわ。「東福寺野海岸」という名前の海岸は確かめられない | 説明は「滑川市の海岸線」とだけあり、どの砂浜かを決める材料がない。候補: 今の点のまま名前と住所を滑川市の海岸に直す、または取り下げ | [資料](https://www.pref.toyama.jp/1615/sangyou/nourinsuisan/nousangyoson/kj00015736/kj00015736-001-01.html) |
| 萩市見島漁港（山口県、`hagi-mishima-port`） | 山口県萩市見島 | 地理院の地名検索『見島』の「萩警察署見島警察官駐在所」。漁港一覧の写しに萩市・見島がある | 見島漁港は本村と宇津の2か所に錨記号がある。 候補: 見島漁港（本村）の岸壁 34.7606,131.1524、見島漁港（宇津）の岸壁 34.7813,131.146 | [地図](https://maps.gsi.go.jp/#14/34.7692/131.1469/&base=std&ls=std&disp=1) |
| 平郡島漁港（山口県、`heigunjima-gyokou-a11`） | 山口県柳井市平郡 | 地理院の地名検索『平郡』の「平郡東小学校・平郡西小学校」。島に東と西の2つの集落があり、説明はどちらか書いていない | 候補: 東（平郡郵便局33.78052778,132.2580278）、西（西平郡簡易郵便局33.80211111,132.20175）。今の座標は上関町の長島で、どちらにしても誤り | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=平郡) |
| 上関漁港（山口県、`kaminoseki-gyokou-a13`） | 山口県熊毛郡上関町室津 | 漁港一覧の写しに上関町・上関がある。名前は上関、住所と説明は対岸の室津で割れる | 候補: 長島側の上関（33.8317,132.1108）、室津港（33.8362223275,132.113750301389）。上関漁港の区域を示す公式の資料は未確認 |  |
| 豊浦漁港（山口県、`toyoura-gyokou-a11`） | 山口県下関市豊浦町 | 漁港一覧の写しに「豊浦」は無い。豊浦町の範囲の漁港は小串・川棚・涌田・室津下・宇賀 | 候補: 川棚漁港（交通が川棚温泉駅から車で10分）、涌田漁港、小串漁港、室津下漁港。どれを指すか決まらない |  |
| 角島大浜海岸（山口県、`tsunoshima-ohama-beach`） | 山口県下関市豊北町大字角島893番地1 | 地理院の地名検索『角島』の「豊北町大字角島」 | 大浜の名前は地図になく、角島の北岸に砂浜が3つある。今の座標は島の南の沖で誤り。 候補: 島の北岸、夢ヶ崎の東の砂浜 34.3535,130.8466、島の北岸、中ほどの砂浜（尾山の北東） 34.3545,130.856、島の北岸、元山の西の砂浜 34.3592,130.8657 | [地図](https://maps.gsi.go.jp/#14/34.3575/130.8700/&base=std&ls=std&disp=1) |
| 角島・大浜（詳細）（山口県、`tsunoshima-ohama-detail`） | 山口県下関市豊北町大字角島893番地1 | 地理院の地名検索『角島』の「豊北町大字角島」 | 大浜の名前は地図になく、角島の北岸に砂浜が3つある。今の座標は橋の本土側で誤り。 候補: 島の北岸、夢ヶ崎の東の砂浜 34.3535,130.8466、島の北岸、中ほどの砂浜（尾山の北東） 34.3545,130.856、島の北岸、元山の西の砂浜 34.3592,130.8657 | [地図](https://maps.gsi.go.jp/#14/34.3575/130.8700/&base=std&ls=std&disp=1) |
| 温海港（山形県、`atsumi-kou`） | 山形県鶴岡市温海 | 山形県「山形の漁港」 | 温海港という名の港は無く、鶴岡市温海には暮坪・米子・温福の3漁港がある。候補の1番目は温福漁港（県の資料で「温海地区の中心地に位置する」）。温海の代表点は38.630,139.590 | [資料](https://www300.pref.yamagata.jp/documents/4896/r5yamagatanogyokou.pdf) |
| 五十川漁港（山形県、`ijikawa-gyokou`） | 山形県鶴岡市五十川 | 五十川の河口にも鈴の集落の前にも、港の形が見えない | 候補: 五十川の河口の左岸（38.6717,139.6151）、鈴の集落の前の海岸(38.6582,139.605)。今の座標はどちらからも5km以上離れる | [地図](https://maps.gsi.go.jp/#14/38.6820/139.6354/&base=std&ls=std&disp=1) |
| 大波渡漁港（山形県、`obato-port-a11`） | 山形県鶴岡市温海 | 山形県「山形の漁港」、水産庁の漁港一覧、鶴岡市の小波渡地区の津波避難地図、地理院の地名検索『大波渡』（該当なし） | 大波渡漁港という名の漁港は無い。候補1: 小波渡漁港（鶴岡市小波渡38.693,139.655。名前が似る）。候補2: 住所の温海の漁港（暮坪・米子・温福）。名前と住所が別の地区を指す | [資料](https://www300.pref.yamagata.jp/documents/4896/r5yamagatanogyokou.pdf) |
| 庄内浜五十川漁港（山形県、`shonai-ijikawa-gyokou-e8`） | 山形県鶴岡市五十川 | 五十川の河口にも鈴の集落の前にも、港の形が見えない | 候補: 五十川の河口の左岸（38.6717,139.6151）、鈴の集落の前の海岸(38.6582,139.605)。ijikawa-gyokou と同じ港 | [地図](https://maps.gsi.go.jp/#14/38.6820/139.6354/&base=std&ls=std&disp=1) |
| 須賀漁港（山形県、`suga-gyokou6`） | 山形県酒田市十里塚 | 山形県「山形の漁港」、水産庁の漁港一覧 | 酒田市の漁港は飛島だけで、須賀漁港も十里塚の漁港も一覧に無い。候補: 十里塚の海岸（38.880,139.799付近）、酒田港。住所と説明は十里塚で合うが、港そのものが資料に見つからない | [資料](https://www300.pref.yamagata.jp/documents/4896/r5yamagatanogyokou.pdf) |
| 豊浦漁港（山形県、`toyoura-yamagata-port-a11`） | 山形県鶴岡市豊浦 | 山形県「山形の漁港」、水産庁の漁港一覧 | 豊浦漁港という名の漁港も「鶴岡市豊浦」という大字も無い。県の資料で「豊浦」は小波渡・三瀬・堅苔沢などを受け持つ漁協支所の名。候補: 三瀬・小波渡・堅苔沢・由良の漁港 | [資料](https://www300.pref.yamagata.jp/documents/4896/r5yamagatanogyokou.pdf) |
| 鶴岡市五十川漁港外堤防（山形県、`tsuruoka-ijikawa-outer-a12`） | 山形県鶴岡市五十川 | 五十川の河口に港も堤防も見えない | 候補: 五十川の河口の左岸（38.6717,139.6151、説明の「五十川河口」に合う）、鈴の集落の前の海岸(38.6582,139.605) | [地図](https://maps.gsi.go.jp/#14/38.6820/139.6354/&base=std&ls=std&disp=1) |
| 鶴岡市湯野浜漁港堤防（山形県、`tsuruoka-yunoham-breakwater-a13`） | 山形県鶴岡市湯野浜 | 湯野浜の前は砂浜と沖の離岸堤だけで、港も防波堤も地図にない | 候補: いちばん近い港は加茂港の岸 38.7645,139.7322（大字は加茂）。湯野浜の砂浜なら 38.7809,139.7503 | [地図](https://maps.gsi.go.jp/#14/38.7814/139.7525/&base=std&ls=std&disp=1) |
| 鶴岡市湯野浜漁港（山形県、`tsuruoka-yunoham-port-a12`） | 山形県鶴岡市湯野浜 | 湯野浜の前は砂浜と沖の離岸堤だけで、港も防波堤も地図にない | 候補: いちばん近い港は加茂港の岸 38.7645,139.7322（大字は加茂）。湯野浜の砂浜なら 38.7809,139.7503 | [地図](https://maps.gsi.go.jp/#14/38.7814/139.7525/&base=std&ls=std&disp=1) |
| 遊佐釜磯漁港（山形県、`yuza-kamaiso-gyokou-e8`） | 山形県飽海郡遊佐町吹浦釜磯 | 「釜磯」の地名も漁港も地図にない | 候補: 湯ノ田の北の小さな突堤 39.0890,139.8755、湯ノ田の南の張り出した岸 39.0812,139.8712 | [地図](https://maps.gsi.go.jp/#14/39.0765/139.8727/&base=std&ls=std&disp=1) |
| 遊佐町丸子川河口（山形県、`yuza-marukogawa-river-a12`） | 山形県飽海郡遊佐町吹浦 | 地理院の地名検索『丸子川』（山形県には無く、近いものは秋田県の内陸）、山形県「山形の漁港」 | 遊佐町に「丸子川」は見つからない。吹浦で海に注ぐのは月光川（河口39.0710,139.8704）。候補: 月光川の河口 | [資料](https://www300.pref.yamagata.jp/documents/4896/r5yamagatanogyokou.pdf) |
| 御坂町の芦川（山梨県、`ashigawa-misaka6`） | 山梨県笛吹市御坂町上黒駒 | 位置参照情報の大字の点 | 地図では芦川町の集落（鶯宿・中芦川・新井原）は川沿いに並ぶが、名前・住所の御坂町上黒駒は山を隔てた別の谷（地図の左下）。御坂町を流れる芦川は見当たらない。候補: 芦川町中芦川の川沿い 35.5529, 138.6647。採るなら名前と住所の両方を直す必要がある | [地図](https://maps.gsi.go.jp/#14/35.5728/138.6228/&base=std&ls=std&disp=1) |
| 早川（南アルプス入口）（山梨県、`hayakawa-minami-alps-a10`） | 山梨県南巨摩郡早川町 | 位置参照情報の大字の点 | 住所が早川町までで、町内のどこか決められない。今の座標は七面山の北の山の斜面で、早川の本流ではない（地図の右上の川は約3km北東） | [地図](https://maps.gsi.go.jp/#14/35.3753/138.3223/&base=std&ls=std&disp=1) |
| 甲斐・昇仙峡・荒川（山梨県、`kai-shosenkyo-arakawa-a11`） | 山梨県甲府市高成町 | 御岳昇仙峡の荒川、羅漢寺のそば | 通年禁止の区間の外かを地図で確かめられない。候補: 35.7385, 138.5640 | [地図](https://maps.gsi.go.jp/#14/35.7385/138.5624/&base=std&ls=std&disp=1) |
| 河口湖・浅川地区（山梨県、`kawaguchiko-asakawa-a13`） | 山梨県南都留郡富士河口湖町河口 | 河口湖の東岸、浅川の集落の前の岸 | 禁止の区域（浅川浜）の外かを地図で確かめられない。候補: 35.5101, 138.7735 | [地図](https://maps.gsi.go.jp/#14/35.5205/138.7493/&base=std&ls=std&disp=1) |
| 甲府・荒川（昇仙峡口付近）（山梨県、`kofu-arakawa-shosenkyo-a13`） | 山梨県甲府市高成町 | 昇仙峡の下流側の入口、長潭橋のすぐ下の荒川 | 通年禁止の区間の外かを地図で確かめられない。候補: 35.7248, 138.5489 | [地図](https://maps.gsi.go.jp/#14/35.7385/138.5624/&base=std&ls=std&disp=1) |
| 須玉川（山梨県、`sutamagawa6`） | 山梨県北杜市須玉町小尾 | 位置参照情報の大字の点 | 「須玉川」の文字が地図にない。候補（須玉町若神子と大蔵の間を流れる名前のない川）: 35.7909, 138.4261。住所の小尾は範囲外。今の座標は武川町側で、釜無川より西にある | [地図](https://maps.gsi.go.jp/#14/35.7749/138.3654/&base=std&ls=std&disp=1) |
| 高原川（飛騨市・栃尾地区）（岐阜県、`takaharagawa-hida-tochio-a12`） | 岐阜県飛騨市神岡町殿 | 地理院の地名検索『高原川』、大字の代表点『神岡町殿』『奥飛騨温泉郷栃尾』 | 候補: 飛騨市神岡町の高原川 36.30614,137.32596（住所の神岡町殿・名前の「飛騨市」）/ 高山市奥飛騨温泉郷の高原川 36.24820,137.48384（名前の「栃尾地区」36.25792,137.52046、「高山市内から車で約50分」）。栃尾は飛騨市でなく高山市 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=高原川) |
| 津保川（関市武芸川地区）（岐阜県、`tsubogawa-seki-mugegawa-a11`） | 岐阜県関市武芸川町谷口 | 地理院の地名検索『津保川』、大字の代表点『武芸川町谷口』 | 名前・説明は津保川、住所と名前の「武芸川地区」は武芸川町谷口（35.56538,136.83024）で、地理院の津保川の点はどれも武芸川町を通らない。候補: 関市街の津保川 35.46724,136.94053（肥田瀬）・35.47579,136.86163 / 武芸川町を流れる別の川 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=津保川) |
| 倉敷市六口島漁港（岡山県、`kurashiki-muguchijima-port`） | 岡山県倉敷市下津井六口島 | 地理院の地名検索「六口島」 | 漁港の名前も錨記号も地図になく、桟橋が2か所ある。 候補: 柳の谷の桟橋 34.4257,133.7709、牛首の桟橋の前の岸 34.4276,133.7632 | [地図](https://maps.gsi.go.jp/#14/34.4291/133.7925/&base=std&ls=std&disp=1) |
| 長浜海岸（岡山県、`nagahama-kaigan-okayama-w6`） | 岡山県玉野市田井 | 岡山県観光の玉野市の海岸の紹介に「長浜海岸」はない | 候補: 住所の田井の海岸（田井みなと公園、田井六丁目34.510206,133.957681）。今の点は渋川・向日比の側の沖。田井に長浜という地名があるかは確かめられていない。「長浜海岸」の地理院の検索は読み込み制限で見られなかった。 | [資料](https://www.okayama-kanko.jp/okatabi/609/page) |
| 岡山市・新岡山港南堤防（岡山県、`okayama-shin-okayama-kou-minami`） | 岡山県岡山市中区築港新町 | 大字の代表点（位置参照情報）「岡山市中区新築港」。地理院「岡山港」は34.597791,133.970814 | 南堤防の名前は地図になく、当てはまる場所が2つある。 候補: 新築港の南端、東へ伸びる突堤の付け根 34.6004,133.9796、フェリー発着所の南の角 34.6049,133.9858 | [地図](https://maps.gsi.go.jp/#14/34.6051/133.9809/&base=std&ls=std&disp=1) |
| 邑久港（岡山県、`oku-kou-a12`） | 岡山県瀬戸内市邑久町虫明 | 岡山県の市管理港湾の一覧に「邑久港」はない。水産庁の漁港一覧にもない | 候補: 虫明漁港（住所が合う。大字「邑久町虫明」34.693723,134.213652。虫明港は別登録が2件）、玉津港（邑久町尻海、大字の点34.659801,134.160827）。今の点は牛窓町長浜の近く。 | [資料](https://www.pref.okayama.lg.jp/page/detail-42795.html) |
| 鶴海漁港（岡山県、`tsurumi-gyokou-bizen-a11`） | 岡山県備前市鶴海 | 大字の代表点（位置参照情報）「備前市鶴海」 | 鶴海の岸に港の形も錨記号もない。 候補: 鶴海の沖の集落の北の岸 34.7097,134.2083、鶴海の入り江の奥 34.7081,134.1978 | [地図](https://maps.gsi.go.jp/#14/34.7048/134.2029/&base=std&ls=std&disp=1) |
| 重茂半島（岩手県、`omoe-hanto`） | 岩手県宮古市重茂 | 半島の名前だけで場所が1つに決まらない | 候補: 魹ヶ崎の先（39.5461,142.0711）。説明の「本州最東端」に合う。今の座標は地図の北の外（音部の沖側）。omoe-hanto-iso-e8 とほぼ同じ内容 | [地図](https://maps.gsi.go.jp/#14/39.5404/142.0291/&base=std&ls=std&disp=1) |
| 田野畑村羅賀漁港（岩手県、`tanohata-raga-port-a12`） | 岩手県下閉伊郡田野畑村羅賀 | 羅賀の集落に港が2つあり、名前で決められない | 候補: 北の港（大字名「羅賀」のすぐ東、39.9386,141.9395）と、南の平井賀の港(39.9335,141.9384)。両者は約600m離れる。漁港の一覧にあるのは平井賀漁港 | [地図](https://maps.gsi.go.jp/#14/39.9337/141.9364/&base=std&ls=std&disp=1) |
| 出雲市平田漁港（島根県、`izumo-hirata-port`） | 島根県出雲市灘分町 | 大字の代表点（位置参照情報）「出雲市灘分町」、漁港一覧「平田宍道湖（出雲市）」 | 港の名前も錨記号も地図になく、灘分町の字は内陸。 候補: 出島町の北の宍道湖岸の船だまり 35.4438,132.8708、平田船川の河口の北岸 35.446,132.8677 | [地図](https://maps.gsi.go.jp/#14/35.4332/132.8411/&base=std&ls=std&disp=1) |
| 益田市高津漁港（島根県、`masuda-takatsu-port`） | 島根県益田市神田町イ614 | 水産庁の漁港一覧に「高津」はない。大字「高津町」34.683665,131.801805 | 住所の神田町は内陸で、漁港は無理。候補: 高津川河口の高津側の船だまり。takatsu-gyokou-a10（高津漁港、高津町）と重複。益田川河口という説明とも食い違う。 島根県の益田港のページでは、益田港が高津川河口の両岸にある（https://www.pref.shimane.lg.jp/infra/port/kikan/masuda_kendo/dobokukoumubu/kouwan.html）。益田港の高津側を指す可能性。 | [資料](https://www.pref.shimane.lg.jp/industry/suisan/gyokou/shiryo/01gyoko.html) |
| 松江市鳥ヶ崎護岸（島根県、`matsue-torigasaki-gokan`） | 島根県松江市玉湯町林445-2 | 地理院の地名検索「鳥ヶ崎」は松江市では玉湯町林の宍道湖岸 35.432097,132.985853 だけ | 候補: 宍道湖岸の鳥ヶ崎（名前と住所が合う）。説明・魚・座標は島根町の日本海側の磯の内容だが、島根町に鳥ヶ崎という地名は見つからない。湖に直すなら説明と魚を全部書き直す必要がある。 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=鳥ヶ崎) |
| 三隅漁港（島根県、`misumi-gyokou-hamada-a13`） | 島根県浜田市三隅町古市場 | 水産庁の漁港一覧に「三隅」はない。大字「三隅町古市場」34.781351,131.942978 | 候補: 三隅町古市場の漁港（漁港一覧の古湊）か、三隅港（別登録 misumi-kou-shimane-w6・hamada-misumi-kou-ooteibou がある）。 | [資料](https://www.pref.shimane.lg.jp/industry/suisan/gyokou/shiryo/01gyoko.html) |
| 大田市静間漁港（島根県、`oda-shizuma-port`） | 島根県大田市静間町188-45 | 大字の代表点（位置参照情報）「大田市静間町」 | 静間漁港という名前は地図になく、静間町の近くに港が2つある。 候補: 魚津港（静間町の静ヶ窟の下） 35.2046,132.4559、和江漁港（静間町の北、和江） 35.2133,132.4678 | [地図](https://maps.gsi.go.jp/#14/35.1953/132.4605/&base=std&ls=std&disp=1) |
| 千畳苑前海岸（島根県、`senjoen-kaigan-w6`） | 島根県浜田市国分町 | 大字の代表点（位置参照情報）「浜田市国分町」 | 千畳苑の名前は地図になく、国分町の海岸は長くて1か所に決まらない。 候補: 唐鐘漁港の南の砂浜の北の端 34.9377,132.1077、石見畳ヶ浦の岸 34.9457,132.107 | [地図](https://maps.gsi.go.jp/#14/34.9295/132.0975/&base=std&ls=std&disp=1) |
| 島根漁港（島根県、`shimane-gyokou-a12`） | 島根県松江市島根町 | 水産庁の漁港一覧に「島根漁港」はない | 島根町の漁港は加賀・野波・大芦・多古・沖泊・野井・瀬崎と複数あり、どれを指すか決められない。加賀漁港は別登録がある。 | [資料](https://www.pref.shimane.lg.jp/industry/suisan/gyokou/shiryo/01gyoko.html) |
| 芦田川（広島県、`ashidagawa-river`） | 広島県福山市駅家町近田 | 地理院の地名検索『芦田川』の「芦田川」の点のうち、住所の駅家町近田に最も近いもの（近田の大字の点から0.8km） | 住所は福山市駅家町近田、説明と交通は府中市の河佐峡で、どちらか決められない。候補: 34.5411, 133.3047 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=芦田川) |
| 福山市・田島横島大波止（広島県、`fukuyama-tashima-yokoshima-oohato`） | 広島県福山市沼隈町大字常石 | 住所と説明は沼隈町常石、名前・座標・「橋で島へ渡れる」は内海町で割れる。「大波止」の場所を示す資料は見つからない | 候補: 内海町の田島か横島の波止、または沼隈町常石（大字の点34.3892,133.3021）。どちらの大波止か決められない |  |
| 倉橋島釣り公園跡地護岸（広島県、`kurahashijima-gogan-a11`） | 広島県呉市倉橋町 | 呉市・広島県の公式ページの検索で、倉橋島の釣り公園の記録が見つからない | 今の点は集落から5km離れた倉橋島の南の海の側。跡地がどこかの資料がなく、候補も出せない。 |  |
| 百島漁港（広島県、`momoshima-gyokou-a13`） | 広島県尾道市百島町 | 地理院の地名検索「百島簡易郵便局」、漁港一覧「泊（尾道市・百島）」 | 百島漁港の名前は地図になく、港が2つある。 候補: 福田の旅客船の着く港（福田港）の付け根 34.3793,133.2726、泊りの集落の前の防波堤の付け根 34.3645,133.2714 | [地図](https://maps.gsi.go.jp/#14/34.3719/133.2972/&base=std&ls=std&disp=1) |
| 田島漁港（広島県、`tashima-gyokou-a12`） | 広島県福山市内海町田島 | 漁港一覧の写しに「田島」は無く、福山市は福山・平・横田・箱崎・走だけ | 候補: 田島にある横田漁港か箱崎漁港。どちらを指すか名前と説明からは決まらない |  |
| 吉野川河口・板野側（徳島県、`yoshinogawa-kakou-itano-a11`） | 徳島県板野郡板野町 | 住所の板野町は大字の点で見て河口から離れた内陸。今の座標の最寄りは徳島市応神町古川で、地理院の地名検索『吉野川』の「吉野川」（34.1036,134.5334）から0.9km | 候補: 今の座標のまま住所を徳島市応神町古川にする、河口寄りの徳島市川内町、板野町の近くの川。名前の「河口」と「板野側」が両立しない | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=吉野川) |
| 双海・閏住海岸護岸（愛媛県、`futami-uruzumi-gogan-a11`） | 愛媛県伊予市双海町高岸 | 位置参照情報（高岸・大久保・串の代表点）、地理院の地名検索「下灘」 | 「閏住」の場所が資料で取れない。候補: 住所の双海町高岸（33.670083,132.630464の海岸）と、交通の「下灘駅から徒歩約10分」の海岸（下灘駅33.65508,132.589404）。 |  |
| 伊方町・瀬戸港（愛媛県、`ikata-seto-kou-c8`） | 愛媛県西宇和郡伊方町大浜 | 水産庁の漁港一覧の名前表、位置参照情報（伊方町三机・塩成・大浜） | 伊方町に「瀬戸港」の名の港が資料で見つからない。候補: 三机（33.455465,132.24232）、塩成（33.443172,132.251463、漁港一覧に「塩成」あり）。住所の大浜（33.476686,132.371961）は説明の「半島中央部」と合わない。 |  |
| 西条港・東予港（愛媛県、`saijo-toyo-kou`） | 愛媛県西条市ひうち | 地理院の地名検索「東予港」（四国地方整備局 東予港出張所） | 東予港の名前は地図になく、壬生川の側とフェリー発着所の側に岸壁が分かれる。 候補: 壬生川の河口の港、大新田の東の岸 33.942,133.0976、フェリー発着所の前の岸 33.9289,133.1184 | [地図](https://maps.gsi.go.jp/#14/33.9295/133.0867/&base=std&ls=std&disp=1) |
| 下灘漁港（愛媛県、`shimonada-gyokou-a13`） | 愛媛県宇和島市津島町下灘 | 水産庁の漁港一覧の名前表、地理院の地名検索「下灘」 | 宇和島市の漁港一覧に「下灘漁港」はなく、「田ノ浜(下灘)」と「柿の浦(下灘)」の2つがある。候補: 津島町田之浜（33.105887,132.478989）、津島町柿之浦（33.05345,132.487727）。住所の「津島町下灘」も大字に無い。 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=下灘) |
| 津島町・嵐漁港（愛媛県、`tsushima-arashi-gyokou-c8`） | 愛媛県宇和島市津島町嵐 | 位置参照情報の大字代表点「宇和島市津島町嵐」 | 漁港の名前も港の形も地図になく、嵐の岸は護岸だけ。今の座標は約7km北で誤り。 候補: 津島町嵐の集落の前の湾の奥の護岸 33.0768,132.4859 | [地図](https://maps.gsi.go.jp/#14/33.0781/132.4891/&base=std&ls=std&disp=1) |
| 知柄漁港堤防（愛知県、`chigara-gyoko-teibo`） | 愛知県常滑市苅屋町3丁目5 | 水産庁の漁港一覧（知柄＝蒲郡市、苅屋＝常滑市） | 知柄漁港は水産庁の一覧で蒲郡市の漁港。住所・交通・説明・座標は常滑市で、常滑市苅屋町にあるのは苅屋漁港。候補: 常滑市の苅屋漁港（名前の誤り。多数はこちら）/ 蒲郡市西浦町の知柄漁港（住所の誤り）。釣果の話がどちらのものか確かめられない | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=常滑市苅屋町) |
| 衣浦トンネル付近護岸（愛知県、`kinuura-tunnel-gogan-a9`） | 愛知県半田市亀崎北浦町 | 地理院の地名検索『衣浦トンネル』、大字の代表点『亀崎北浦町』 | 候補: 名前の衣浦トンネル 34.87508,136.96386（半田市十一号地の南の港。説明の「中央西ふ頭」もこちら側とみられる）/ 住所と説明の亀崎北浦町 34.92114,136.96803（約5km北）。今の座標 34.893,136.938 は半田市源平町の陸の中で、どちらでもない | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=衣浦トンネル) |
| 三河湾・佐久島（愛知県、`mikawawan-sakushima-a12`） | 愛知県西尾市一色町佐久島 | 地理院の地名検索『佐久島』の「佐久島」 | 佐久島に港が2つあり、説明では決まらない。候補: 西の佐久島漁港（錨記号）34.7259,137.0323、東の太井ノ浦の港 34.7204,137.0470。今の座標は島の北東の海の上 | [地図](https://maps.gsi.go.jp/#14/34.7292/137.0426/&base=std&ls=std&disp=1) |
| 西浦漁港（蒲郡市）（愛知県、`nishiura-gyokou-gamagori-a11`） | 愛知県蒲郡市西浦町 | 大字の代表点『蒲郡市西浦町（東の海側の点）』 | nishiura-kou と同じ理由。候補: 倉舞港 34.7720,137.1753（西浦温泉に近い）、知柄漁港 34.7806,137.1773。今の座標は海の上 | [地図](https://maps.gsi.go.jp/#14/34.7870/137.1871/&base=std&ls=std&disp=1) |
| 西浦港（愛知県、`nishiura-kou`） | 愛知県蒲郡市西浦町 | 大字の代表点『蒲郡市西浦町（東の海側の点）』 | 西浦町に港が2つあり、名前で決まらない。候補: 知柄漁港 34.7806,137.1773（西浦駅に近い）、倉舞港 34.7720,137.1753（西浦温泉に近い） | [地図](https://maps.gsi.go.jp/#14/34.7870/137.1871/&base=std&ls=std&disp=1) |
| 新潟東港第3東防波堤（新潟県、`niigata-higashi-kou-dai3`） | 新潟県北蒲原郡聖籠町東港 | 名前と住所が新潟東港(聖籠町東港)を指す。位置参照情報の東港一丁目の点。新潟県のページで防波堤は釣り禁止 | 防波堤の名前が地図にない。候補: 東港（一）の北東の端から出る長い防波堤の付け根 38.0066,139.2494、その西の短い防波堤の付け根 38.0062,139.2443。今の座標は港から約10km離れていて誤り | [地図](https://maps.gsi.go.jp/#14/37.9952/139.2316/&base=std&ls=std&disp=1) |
| 湯沢フィッシングパーク（新潟県、`niigata-yuzawa-fishing-park`） | 新潟県南魚沼郡湯沢町大字土樽6191-512 | 新潟県公式観光サイトの住所(湯沢町大字土樽6191-512)は今の住所と同じ。今の点の最寄りの大字も土樽(2.6km、広い大字) | 施設の名前が地図になく、大字土樽は広いので決められない。今の点は松川橋の南東の線路ぎわで川から約300m。施設が今の点のそばなら、候補は魚野川の岸 36.9007,138.8466 | [地図](https://maps.gsi.go.jp/#14/36.9034/138.8462/&base=std&ls=std&disp=1) |
| 佐渡・野崎鼻（新潟県、`sado-nozaki-hana`） | 新潟県佐渡市高千2086-1 | 地理院の地名検索『野崎鼻』は佐渡市では南部の 37.824979,138.344181 の1点だけ | 説明は「佐渡島北端」、交通は鷲崎(北端 38.3175,138.5022)、住所は高千(外海府 38.1768,138.3607)、今の点は両津港で、4つとも別の場所。候補: (1)地理院の野崎鼻(島の南部) (2)鷲崎の近くの別の名前の岬 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=野崎鼻) |
| 鷹ノ巣磯（新潟県、`takanosu-iso-niigata`） | 新潟県上越市名立区名立大町 | 地理院の地名検索『鷹ノ巣』に上越市の点なし(県内は胎内市の鷹ノ巣だけ)。上越市・新潟県の公式検索でも海岸の「鷹ノ巣」が出ない | 住所は名立大町、今の点は有間川の沖、説明は「上越市の名勝地」。候補: 名立区の海岸、有間川の海岸、県内別の場所の名前の混同。実在を確かめられない | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=鷹ノ巣) |
| 由良港（新潟県、`yura-port`） | 新潟県岩船郡粟島浦村 | 住所は粟島浦村(離島)、交通は村上駅から車30分、今の点は村上市馬下の沖。新潟県の県管理漁港の一覧に由良漁港はない | 新潟県に「由良港」は見つからない。候補: (1)山形県鶴岡市の由良など県外の同じ名前の港 (2)村上市の別の漁港。資料で決められない | [資料](https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html) |
| 八丈島・神湊港（東京都、`hachijojima-kamminato-kou-a12`） | 東京都八丈島八丈町三根 | 地理院の地名検索『神湊』と東京都八丈支庁のページ一覧 | 候補2つ: (1)神湊港=底土港 33.121456,139.818141 (地理院「神湊港（底土港）」、支庁のページ名「神湊（底土）港」) (2)神湊漁港 神湊東の点 33.129019,139.807486。支庁は別の港として扱う。名前は(1)、説明の「漁港」と今の座標は(2)。どちらでも既存のページ(底土港/神湊漁港)と重なる。住所は「東京都八丈町三根」が正しい書き方(「八丈島八丈町」は誤り) | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=神湊) |
| 赤城山大沼（栃木県、`akagisan-oonuma-tochigi6`） | 栃木県日光市中宮祠 | 地理院の地名検索『菅沼』と、名前・説明の突き合わせ | 名前は赤城山大沼（群馬県前橋市）、説明は「赤城山の大沼ではなく日光の菅沼」、住所は日光市中宮祠。候補1: 菅沼（群馬県片品村、36.8283453,139.3646779）、候補2: 赤城大沼（akagi-oonuma6 と重複）。説明と交通は菅沼寄りだが、菅沼なら suganuma-lake-a11 と重複するので、直すより統合が筋 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=菅沼) |
| 金武湾（沖縄県、`kin-bay`） | 沖縄県うるま市具志川 | 大字の代表点（位置参照情報）で今の座標は金武町金武の南約5kmの湾の上 | 湾の名前だけで釣り場が決まらない。住所はうるま市具志川、交通は金武IC（金武町）で約9km離れている。説明の「港」もどこか書かれていない。座標は手元の大字データの値で、地理院の検索は回数制限などで読めていない |  |
| 金武・金武漁港（沖縄県、`kin-gyokou-w6`） | 沖縄県国頭郡金武町金武 | 大字の代表点（位置参照情報）の金武町字金武 | 「金武漁港」「浜田漁港」の名は地図になく、金武に小さな港が2つある。候補: 発電所の西の港の岸 26.4469,127.9159、億首川の河口の南の港の岸 26.4529,127.9441 | [地図](https://maps.gsi.go.jp/#14/26.4677/127.9170/&base=std&ls=std&disp=1) |
| 那覇一文字（沖縄県、`naha-ichimonji`） | 沖縄県浦添市伊奈武瀬1丁目3-3 | 大字の代表点（位置参照情報）で今の座標は那覇市西三丁目の0.1km（陸の中） | 沖の防波堤の位置を書いた公式ページを確かめられていない。住所の伊奈武瀬1丁目（26.248315,127.671968）は約3.5km北で、渡船側の住所の可能性。防波堤の位置は地図で見る。釣りは全面禁止（ban: full）。座標は手元の大字データの値で、地理院の検索は回数制限などで読めていない |  |
| 今帰仁漁港（沖縄県、`nakijin-fishing-port`） | 沖縄県今帰仁村運天 | 水産庁の漁港一覧に今帰仁漁港はない。今帰仁村の漁港は運天・古宇利 | 候補: 住所の運天漁港（字運天 26.687458,127.999249）、交通「美ら海水族館から約10分」・城跡の近くに合う字今泊の側（26.688035,127.927078）。今の座標は字兼次の陸の中 | [資料](https://www.pref.okinawa.jp/shigoto/suisangyo/1010996/1022728/1011016/1011020.html) |
| 津奈木・赤崎港（熊本県、`akasaki-kou-tsunagi-w6`） | 熊本県葦北郡津奈木町 | 位置参照情報の大字代表点『津奈木町大字福浜』 | 地図に赤崎の名がなく、福浜に港が2つある。候補: 平国の港（合串漁港の錨記号の南） 32.2710,130.4478、福浜漁港（錨記号）の岸壁 32.2543,130.4349。今の座標は平国の港の近く | [地図](https://maps.gsi.go.jp/#14/32.2680/130.4519/&base=std&ls=std&disp=1) |
| 御所浦南漁港（熊本県、`goshoura-minami-gyokou-a13`） | 熊本県天草市御所浦町 | 水産庁の漁港一覧に御所浦南なし（御所浦島は御所浦・大浦元浦・烏帽子） | 島の南部のどの漁港か決まらない。今の座標は本土の倉岳町棚底の側で誤り |  |
| 河浦港（熊本県、`kawaura-kou-a12`） | 熊本県天草市河浦町崎津 | 位置参照情報の大字代表点『天草市河浦町』、水産庁の漁港一覧 | 『河浦港』が見つからない。候補: 崎津漁港（住所の大字、32.313414,130.021246）、河浦町河浦（32.338645,130.067004）。今の座標は今富の山側 |  |
| 上天草・維和島港（熊本県、`kumamoto-kamiamakusa-iwajima-bulk`） | 熊本県上天草市大矢野町維和 | 地理院の地名検索『維和島』（130.472814,32.568364）、水産庁の漁港一覧 | 島は決まる（今の座標は隣の阿村側で誤り）が、島に港が複数あり、どれか決まらない。候補: 蔵蔵・千束など | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=維和島) |
| 天草・倉岳港（熊本県、`kuratake-kou-w6`） | 熊本県天草市倉岳町 | 位置参照情報の大字代表点『天草市倉岳町』、水産庁の漁港一覧 | 『倉岳港』が見つからない。倉岳町の候補: 棚底（32.414427,130.333898）、宮田（32.407025,130.311693、宮田漁港）、浦（32.43373,130.354426）。今の座標は上天草市姫戸町の側で誤り。地理院の『棚底港』は0件 |  |
| 上天草・大矢野港（熊本県、`ooyano-kou-w6`） | 熊本県上天草市大矢野町 | 水産庁の漁港一覧（大矢野町内は串・大手原・七ツ割・野釜・貝場・鷺浦・千束・蔵蔵・登立・鳩之釜など。『大矢野』はない） | 地理院の『大矢野港』も0件。どの港か決まらない。今の座標は島の東の海上。候補: 登立（32.59903,130.434999）、中（32.566201,130.429133） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=大矢野港) |
| 坂本漁港（熊本県、`sakamoto-gyokou-yatsushiro-a12`） | 熊本県八代市坂本町坂本 | 位置参照情報の大字代表点『八代市坂本町坂本』は山間部、水産庁の漁港一覧に坂本なし | 説明（球磨川河口の漁港）と名前・住所（山間の坂本町）が合わない。候補: 八代市の植柳漁港 |  |
| 芦北・田浦漁港（熊本県、`tanoura-gyokou-ashikita-w6`） | 熊本県葦北郡芦北町田浦 | 位置参照情報の大字代表点『芦北町大字田浦町』、水産庁の漁港一覧に『田浦』芦北町 | 地図の錨記号は「田浦港」（小田浦の松ヶ崎の側）で、「田浦漁港」の名はない。候補: 松ヶ崎の港（田浦港の錨記号の下、肥後田浦駅に近い） 32.3514,130.4963、田浦町の側の御番所鼻の小さな港 32.3587,130.5001 | [地図](https://maps.gsi.go.jp/#14/32.3678/130.5011/&base=std&ls=std&disp=1) |
| 滝港（石川県、`taki-kou-a9`） | 石川県羽咋郡志賀町富来領家町 | 位置参照情報の大字の点 | 滝港も、住所の富来領家町も、この地図にない。今の点は海の上。候補は1回目の確認の2つ（羽咋市滝町 36.9312,136.7551／志賀町富来領家町 37.1384,136.7271）で、地図を撮り直さないと決められない | [地図](https://maps.gsi.go.jp/#14/37.0050/136.7350/&base=std&ls=std&disp=1) |
| 越前海岸・鮎川漁港（福井県、`echizen-ayukawa-gyokou`） | 福井県丹生郡越前町梅浦 | 水産庁の漁港一覧と大字の点 | 名前と住所が割れている。候補1（すすめ。名前の鮎川に合う）: 福井市鮎川町の船だまり 36.0903, 136.0302。採るなら住所は福井県福井市鮎川町になる。候補2: 住所の越前町梅浦の港 35.9534, 135.9820（echizen-umeura-gyokou と同じ場所）。今の座標は海の上 | [地図](https://maps.gsi.go.jp/#14/35.9734/135.9767/&base=std&ls=std&disp=1) |
| 越前・玉川漁港（福井県、`echizen-tamagawa-gyokou`） | 福井県坂井市三国町梶 | 水産庁の漁港一覧と大字の点 | 名前と住所が割れている。候補1: 名前の玉川に合う越前町玉川の港 35.9689, 135.9677（地図）。候補2: 住所の三国町梶。この地図の範囲外で点を読めない。今の座標は海の上 | [地図](https://maps.gsi.go.jp/#14/36.2150/136.1210/&base=std&ls=std&disp=1) |
| 鯉川漁港（福井県、`koigawa-gyoko`） | 福井県小浜市鯉川 | 位置参照情報の大字の点「小浜市鯉川」 | 鯉川の前は砂浜で、港の形も錨記号もない。浜全体が釣り禁止のシーサイドパークの可能性があり、点を置けない。候補（鯉川の浜の西端の突堤の付け根）: 35.4786, 135.6481。今の座標は鯉川から東へ約5km離れた山側 | [地図](https://maps.gsi.go.jp/#14/35.4736/135.6517/&base=std&ls=std&disp=1) |
| 名田庄・和田港（福井県、`natasho-wada-kou`） | 福井県大飯郡おおい町大島 | 位置参照情報の大字の点 | 住所の大島に「和田港」はない。地図には和田港の錨記号が2つある: 高浜町和田 35.4961,135.5772、おおい町成海（こども家族館の東） 35.4830,135.6319。名前・住所・説明が合わず決められない | [地図](https://maps.gsi.go.jp/#14/35.5259/135.5376/&base=std&ls=std&disp=1) |
| 大飯・青戸漁港（福井県、`ooi-aoto-gyokou-a11`） | 福井県大飯郡おおい町犬見 | 位置参照情報の大字の点「おおい町犬見」、水産庁の漁港一覧「犬見・おおい町」 | 漁港の名前も、はっきりした港の形も地図にない。住所の犬見の前の岸（青戸入江に面する）が候補 35.4914,135.6228。高浜町青戸を指す可能性も残る。今の点は高浜町の内陸で誤り | [地図](https://maps.gsi.go.jp/#14/35.4958/135.5836/&base=std&ls=std&disp=1) |
| 敦賀・新保漁港（福井県、`tsuruga-shinbo-gyokou`） | 福井県敦賀市新保 | 水産庁の漁港一覧と大字の点 | 地図の範囲（敦賀市街と敦賀湾の奥・西岸の二村・名子）に新保の地名も漁港もない。今の座標は市街地の内陸の田。候補なし | [地図](https://maps.gsi.go.jp/#14/35.6440/136.0410/&base=std&ls=std&disp=1) |
| 若狭・鳥浜漁港（福井県、`wakasa-torihama-gyokou`） | 福井県三方上中郡若狭町鳥浜 | 水産庁の漁港一覧と大字の点 | 若狭町鳥浜はこの地図の東の外で、地図に写っていない。今の点は高浜町の市街 | [地図](https://maps.gsi.go.jp/#14/35.4958/135.5836/&base=std&ls=std&disp=1) |
| 柏原漁港（福岡県、`kashiwabaru-gyokou`） | 福岡県北九州市門司区柏原 | 水産庁の漁港一覧の名前表「柏原」（福岡県遠賀郡芦屋町） | 門司区に「柏原」の大字も漁港もない。柏原漁港は芦屋町にある。説明・交通・住所は門司区の周防灘側で、名前と合わない。候補: 芦屋町の柏原漁港、門司区の別の漁港。 |  |
| 小倉港赤灯台堤防（福岡県、`kokura-port-red-breakwater`） | 福岡県北九州市小倉北区西港町 | 位置参照情報の大字代表点「北九州市小倉北区西港町」 | 地図では灯台の色が読めない。小倉北区の灯台のある堤防は3か所、付け根の候補: 西港町側の岸壁の東端 33.9055,130.8838、その北の岸壁 33.9117,130.8766、浅野側 33.8931,130.8926 | [地図](https://maps.gsi.go.jp/#14/33.9090/130.9026/&base=std&ls=std&disp=1) |
| 志賀島赤灯台波止（福岡県、`shikanoshima-akatohdai`） | 福岡県福岡市東区志賀島 | 位置参照情報の大字代表点「福岡市東区志賀島」、水産庁の漁港一覧の名前表「志賀島」（福岡市） | 地図では灯台の色が読めない。灯台のある波止は3つ: 錨記号の港の北側 33.6602,130.3129、南側 33.6585,130.3116、集落の東側の港 33.6648,130.3170 | [地図](https://maps.gsi.go.jp/#14/33.6751/130.3513/&base=std&ls=std&disp=1) |
| 若松運河護岸（福岡県、`wakamatsu-canal-bank`） | 福岡県北九州市若松区本町1丁目14-16 | 位置参照情報（若松区本町） | 「若松運河」の場所が資料で見つからない。候補: 住所の本町一丁目（33.903307,130.812886、洞海湾側）。交通の「折尾駅から車で約15分」とは決め手にならない。 |  |
| 阿武隈川上流（白河市）（福島県、`fukushima-abukumagawa-shirakawa`） | 福島県白河市大信隈戸 | 白河駅の北、小峰城跡の北を流れる阿武隈川 | 住所は白河駅の近く、交通は駅から車で20分で、どの区間を指すか決められない。候補: 37.1355, 140.2148 | [地図](https://maps.gsi.go.jp/#14/37.1272/140.2131/&base=std&ls=std&disp=1) |
| 翁島ワンド（猪苗代湖）（福島県、`okinashima-wand6`） | 福島県耶麻郡猪苗代町翁沢 | 翁沢の湖岸に入り江が複数あり、「翁島ワンド」の字は地図にない | 候補: 島の翁島の北、名倉山の東の入り江 37.5171,140.0362、銚子ノ口の入り江 37.5156,140.0254 | [地図](https://maps.gsi.go.jp/#14/37.5218/140.0486/&base=std&ls=std&disp=1) |
| 相馬市原釜漁港外堤防（福島県、`soma-harakama-outer-a12`） | 福島県相馬市原釜 | 原釜から尾浜にかけて外側の堤防が複数あり、名前で決められない | 候補: 松川浦漁港（錨記号）の東の長い防波堤の付け根 37.8296,140.9775、同じ漁港の西の岸壁の先 37.8306,140.9722、原釜の浜から北へ出る相馬港側の長い堤防の付け根 37.8311,140.9629。今の座標は沖で誤り | [地図](https://maps.gsi.go.jp/#14/37.8414/140.9606/&base=std&ls=std&disp=1) |
| 相馬市相馬港6号埠頭（福島県、`soma-rokugou-wharf-a12`） | 福島県相馬市尾浜 | 相馬港のふ頭は複数あり、番号が地図に書かれていない | 候補: 市町境のふ頭 37.8405,140.9572、その南 37.8356,140.9563、北の新地町側 37.8454,140.9572・37.8499,140.9539・37.8571,140.9534。県の図で6号を確かめれば決まる。今の座標は沖で誤り | [地図](https://maps.gsi.go.jp/#14/37.8414/140.9606/&base=std&ls=std&disp=1) |
| 秋田市新屋海浜公園（秋田県、`akita-araya-kaihin-park-a12`） | 秋田県秋田市新屋町砂奴寄 | 「新屋海浜公園」も字「砂奴寄」も地図にない | 候補: 下川原の前の砂浜（39.7016,140.0602、araya-beach-a11 と同じ点） | [地図](https://maps.gsi.go.jp/#14/39.6962/140.0666/&base=std&ls=std&disp=1) |
| 秋田市桂浜海岸（秋田県、`akita-katsurahama-beach-a13`） | 秋田県秋田市桂浜 | 「桂浜」の名も施設も地図にない | 候補: 桂根駅の北西、境川の河口の北の砂浜（39.6511,140.063） | [地図](https://maps.gsi.go.jp/#14/39.6494/140.0637/&base=std&ls=std&disp=1) |
| 秋田市豊岩海岸（秋田県、`akita-toyoiwa-beach-a12`） | 秋田県秋田市豊岩石田坂 | 秋田市豊岩石田坂・豊岩小山・豊岩豊巻の大字の代表点、秋田県の海岸保全基本計画書（参考資料編） | 豊岩は雄物川沿いの内陸（39.67,140.10付近）で海に面していない。県の計画の秋田市の海岸は秋田港・下新城・新屋・下浜（桂浜）だけで、豊岩海岸は無い。候補: 西隣の浜田の海側（39.655,140.067付近）、下浜桂根の海側、雄物川の豊岩の岸。2件（akita-toyoiwa-beach-a12、akita-toyoiwahama-beach-a13）は同じ内容の重複 | [資料](https://www.pref.akita.lg.jp/uploads/public/archive_0000093452_00/%E7%A7%8B%E7%94%B0%E6%B2%BF%E5%B2%B8%E6%B5%B7%E5%B2%B8%E4%BF%9D%E5%85%A8%E5%9F%BA%E6%9C%AC%E8%A8%88%E7%94%BB%E6%9B%B8%E3%80%90%E5%8F%82%E8%80%83%E8%B3%87%E6%96%99%E7%B7%A8%E3%80%91.pdf) |
| 秋田市豊岩浜海岸（秋田県、`akita-toyoiwahama-beach-a13`） | 秋田県秋田市豊岩 | 秋田市豊岩石田坂・豊岩小山・豊岩豊巻の大字の代表点、秋田県の海岸保全基本計画書（参考資料編） | 豊岩は雄物川沿いの内陸（39.67,140.10付近）で海に面していない。県の計画の秋田市の海岸は秋田港・下新城・新屋・下浜（桂浜）だけで、豊岩海岸は無い。候補: 西隣の浜田の海側（39.655,140.067付近）、下浜桂根の海側、雄物川の豊岩の岸。2件（akita-toyoiwa-beach-a12、akita-toyoiwahama-beach-a13）は同じ内容の重複 | [資料](https://www.pref.akita.lg.jp/uploads/public/archive_0000093452_00/%E7%A7%8B%E7%94%B0%E6%B2%BF%E5%B2%B8%E6%B5%B7%E5%B2%B8%E4%BF%9D%E5%85%A8%E5%9F%BA%E6%9C%AC%E8%A8%88%E7%94%BB%E6%9B%B8%E3%80%90%E5%8F%82%E8%80%83%E8%B3%87%E6%96%99%E7%B7%A8%E3%80%91.pdf) |
| 船川港南防波堤（秋田県、`funakawa-kou-minami-bouhatei`） | 秋田県男鹿市船川港船川 | 船川港に堤防が多く「南防波堤」がどれか決まらない | 候補: 男鹿駅の東の岸壁（39.8863,139.8568。説明のOGAマリンパークの名は地図にない）、「海の駅」の南の堤の付け根(39.8793,139.8558)。今の座標は港の約8km西 | [地図](https://maps.gsi.go.jp/#14/39.8750/139.8213/&base=std&ls=std&disp=1) |
| 五里合海岸（秋田県、`gorika-kaigan6`） | 秋田県潟上市天王 | 秋田県の海岸保全基本計画書（参考資料編） | 候補1: 五里合海岸・五里合海水浴場（男鹿市の北岸、五里合神谷39.984,139.870付近。名前が合う）。候補2: 出戸浜海水浴場（潟上市天王。住所・出戸浜駅・「男鹿市と潟上市の境」が合う。detohama-beach-a11 と重なる）。名前と住所・説明が別の海岸を指す。今の座標は男鹿半島の南の沖 | [資料](https://www.pref.akita.lg.jp/uploads/public/archive_0000093452_00/%E7%A7%8B%E7%94%B0%E6%B2%BF%E5%B2%B8%E6%B5%B7%E5%B2%B8%E4%BF%9D%E5%85%A8%E5%9F%BA%E6%9C%AC%E8%A8%88%E7%94%BB%E6%9B%B8%E3%80%90%E5%8F%82%E8%80%83%E8%B3%87%E6%96%99%E7%B7%A8%E3%80%91.pdf) |
| 仁賀保漁港（秋田県、`nikaho-port-a10`） | 秋田県にかほ市芹田 | 水産庁の漁港一覧、秋田県の海岸保全基本計画書（参考資料編） | 仁賀保漁港という名の漁港は無い。候補1: 平沢漁港（県の計画では平沢漁港海岸に芹田・三森・平沢・両前寺が入る。39.288,139.949付近、nikaho-hirasawa-breakwater-a12 と重なる）。候補2: 仁賀保海岸（芹田、39.276,139.926付近、港ではない）。名前・住所・仁賀保駅はどちらも平沢〜芹田を指す。説明の「にかほ市南部」だけが今の座標（象潟町関の沖）に近い | [資料](https://www.pref.akita.lg.jp/uploads/public/archive_0000093452_00/%E7%A7%8B%E7%94%B0%E6%B2%BF%E5%B2%B8%E6%B5%B7%E5%B2%B8%E4%BF%9D%E5%85%A8%E5%9F%BA%E6%9C%AC%E8%A8%88%E7%94%BB%E6%9B%B8%E3%80%90%E5%8F%82%E8%80%83%E8%B3%87%E6%96%99%E7%B7%A8%E3%80%91.pdf) |
| 能代市向能代海岸（秋田県、`noshiro-mukai-beach-a13`） | 秋田県能代市向能代 | 能代市向能代の大字の代表点、秋田県の海岸保全基本計画書（参考資料編） | 向能代は米代川の北岸の内陸（40.222,140.040付近）で海に面していない。候補1: 海側の落合の砂浜（noshiro-ochiai-surf-a12 と重なる）。候補2: 説明の「米代川河口の南側」（能代港海岸の大森、能代海岸の浅内地区） | [資料](https://www.pref.akita.lg.jp/uploads/public/archive_0000093452_00/%E7%A7%8B%E7%94%B0%E6%B2%BF%E5%B2%B8%E6%B5%B7%E5%B2%B8%E4%BF%9D%E5%85%A8%E5%9F%BA%E6%9C%AC%E8%A8%88%E7%94%BB%E6%9B%B8%E3%80%90%E5%8F%82%E8%80%83%E8%B3%87%E6%96%99%E7%B7%A8%E3%80%91.pdf) |
| 男鹿半島赤神漁港（秋田県、`oga-akagami-port-a13`） | 秋田県男鹿市船川港赤神 | 水産庁の漁港一覧、秋田県の海岸保全基本計画書（参考資料編） | 赤神漁港という名の漁港も「船川港赤神」という大字も見つからない。候補: 赤神神社のある門前の門前漁港（船川港本山門前39.866,139.754付近）、加茂漁港（戸賀加茂青砂、「西海岸」に合う） | [資料](https://www.pref.akita.lg.jp/uploads/public/archive_0000093452_00/%E7%A7%8B%E7%94%B0%E6%B2%BF%E5%B2%B8%E6%B5%B7%E5%B2%B8%E4%BF%9D%E5%85%A8%E5%9F%BA%E6%9C%AC%E8%A8%88%E7%94%BB%E6%9B%B8%E3%80%90%E5%8F%82%E8%80%83%E8%B3%87%E6%96%99%E7%B7%A8%E3%80%91.pdf) |
| 男鹿半島安全寺漁港（秋田県、`oga-anzenji-port-a13`） | 秋田県男鹿市北浦安全寺 | 水産庁の漁港一覧、秋田県の海岸保全基本計画書（参考資料編） | 安全寺漁港という名の漁港は無い。大字の北浦安全寺の代表点は39.932,139.789で内陸。候補: 北の海側の北浦漁港（八斗崎・北浦・相川）、湯之尻漁港、畠漁港 | [資料](https://www.pref.akita.lg.jp/uploads/public/archive_0000093452_00/%E7%A7%8B%E7%94%B0%E6%B2%BF%E5%B2%B8%E6%B5%B7%E5%B2%B8%E4%BF%9D%E5%85%A8%E5%9F%BA%E6%9C%AC%E8%A8%88%E7%94%BB%E6%9B%B8%E3%80%90%E5%8F%82%E8%80%83%E8%B3%87%E6%96%99%E7%B7%A8%E3%80%91.pdf) |
| 男鹿加茂漁港（秋田県、`oga-kamo-gyokou-e8`） | 秋田県男鹿市北浦湯本 | 秋田県の海岸保全基本計画書（参考資料編） | 候補1: 加茂漁港（青砂東・青砂西、戸賀加茂青砂39.910,139.728付近。名前が合う）。候補2: 湯之尻漁港（湯本・湯之尻・野村。住所の北浦湯本と「男鹿温泉郷のすぐ近く」が合う）。今の座標は男鹿駅の東でどちらでもない | [資料](https://www.pref.akita.lg.jp/uploads/public/archive_0000093452_00/%E7%A7%8B%E7%94%B0%E6%B2%BF%E5%B2%B8%E6%B5%B7%E5%B2%B8%E4%BF%9D%E5%85%A8%E5%9F%BA%E6%9C%AC%E8%A8%88%E7%94%BB%E6%9B%B8%E3%80%90%E5%8F%82%E8%80%83%E8%B3%87%E6%96%99%E7%B7%A8%E3%80%91.pdf) |
| 荒砥川（桐生市・菱地区）（群馬県、`aratogawa-kiryu-hishi-a12`） | 群馬県桐生市菱町 | 地図に荒砥川も菱町もない | 地図はみどり市大間々町のあたり。今の値で、正しい場所ではない。桐生市菱町の地図の撮り直しと、名前の確認が要る | [地図](https://maps.gsi.go.jp/#14/36.4580/139.2820/&base=std&ls=std&disp=1) |
| 北軽井沢 人間牧場 源流釣り（群馬県、`gunma-naganohara-kitakaruizawa-ningen-bokujo-genryu`） | 群馬県吾妻郡長野原町北軽井沢1990-807 | 地図に施設の名がなく決められない | 今の座標は長野原町北軽井沢の中で、そばに小川も流れるので、矛盾はない。番地1990-807の位置を引いて確かめる必要がある。今の値 | [地図](https://maps.gsi.go.jp/#14/36.4562/138.5717/&base=std&ls=std&disp=1) |
| 神流川（群馬県、`kannagawa-trout`） | 群馬県上野村乙父 | 上野村乙父の集落の前の神流川 | 住所は上野村乙父、説明と交通は神流町で、どちらの区間か決められない。候補: 36.0834, 138.7517 | [地図](https://maps.gsi.go.jp/#14/36.0794/138.7482/&base=std&ls=std&disp=1) |
| 大沢川渓流（群馬県、`oosawagawa-keiryu6`） | 群馬県利根郡みなかみ町藤原 | 地理院の地名検索『大沢川』（この付近に該当なし）、利根漁協の遊漁規則（群馬県公開PDF）に「大沢川」の記載なし | みなかみ町藤原の「大沢川」が見つからない。名前か場所の誤りの可能性。沢の大小で地理院に載らないだけの可能性もある | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=大沢川) |
| 薄根川（沼田）（群馬県、`usunegawa-numata`） | 群馬県沼田市利根町追貝 薄根川沿い | 名前の薄根川と、住所の利根町追貝が合わない | 候補: 沼田市の川場大橋の西の薄根川で、沼田ICに近く名前と交通に合う。追貝はこの地図の外。今の座標は白沢町下古語父の山すそで、薄根川の上ではない | [地図](https://maps.gsi.go.jp/#14/36.6833/139.1167/&base=std&ls=std&disp=1) |
| 花園川（花園渓谷）（茨城県、`hanazono-gawa-keikoku`） | 茨城県北茨城市華川町花園447-24 | 「花園渓谷」と書かれた所の花園川 | 禁止の区間（花吉橋〜花園橋）の外かを地図で確かめられない。候補: 36.8845, 140.6289 | [地図](https://maps.gsi.go.jp/#14/36.8675/140.6260/&base=std&ls=std&disp=1) |
| 涸沼・大場付近（茨城県、`hinuma-ooba-a9`） | 茨城県鉾田市大場付近 | 今の座標は水戸市下野町の陸の上で、涸沼から約10km西。涸沼が地図にない | 名前（大場）・住所（鉾田市）・説明（涸沼の西岸）が食い違う。候補: 水戸市大場町に近い涸沼の北の端 36.2952,140.5334、広浦 36.2844,140.5205 | [地図](https://maps.gsi.go.jp/#14/36.3260/140.3760/&base=std&ls=std&disp=1) |
| フィッシングパーク つくば園（茨城県、`ibaraki-ishioka-fishing-park-tsukubaen`） | 茨城県石岡市小幡2119-33 | 施設名が地図にない | 今の座標は筑波山の東の斜面（標高約390m）で、池も道もなく、誤りの可能性が高い。候補: 小幡の湯袋の池 36.2358,140.1273 | [地図](https://maps.gsi.go.jp/#14/36.2285/140.1212/&base=std&ls=std&disp=1) |
| 茨城港日立港区第5埠頭（茨城県、`ibarakikou-hitachi-5futou-a13`） | 茨城県日立市みなと町 | 日立港区のふ頭の番号が地図にない | 候補（北から）: 36.4970,140.6277、36.4920,140.6224、36.4878,140.6186、36.4832,140.6186。今の座標は沖で誤り | [地図](https://maps.gsi.go.jp/#14/36.4960/140.6201/&base=std&ls=std&disp=1) |
| 鹿島港魚釣園（茨城県、`kashima-port-fishing-park`） | 茨城県鹿嶋市新浜11 | 「魚釣園」の字も施設の形も地図で見分けられない | 候補: 新浜の南東の角の船だまり 35.9376,140.7005、新浜の南の岸 35.9356,140.6970、北海浜の船だまり 35.9703,140.6815。県の案内図で場所を確かめる必要。今の座標は製鉄所の中で誤りとみられる | [地図](https://maps.gsi.go.jp/#14/35.9462/140.6901/&base=std&ls=std&disp=1) |
| 霞ヶ浦・麻生漁港（茨城県、`kasumigaura-aso-gyokou-a12`） | 茨城県行方市麻生 | 麻生の湖岸に漁港の名前がなく、小さな突堤や船だまりが複数ある | 候補: 城下川の河口 35.9841,140.4819、古宿の西の突堤 35.9847,140.4761、西浜の突堤 35.9791,140.4958。今の座標は麻生の湖岸から数km北西に外れている | [地図](https://maps.gsi.go.jp/#14/36.0014/140.4908/&base=std&ls=std&disp=1) |
| 霞ヶ浦西浦・蔵川周辺用水路（茨城県、`kasumigaura-nishiura-tanago`） | 茨城県かすみがうら市牛渡359 | 今の座標は霞ヶ浦の湖の中。名前（蔵川）と住所（牛渡）が別の場所 | 候補: 住所の牛渡なら有河・柳梅の前の水路 36.0642,140.3468。名前の蔵川なら行方市蔵川（この地図の外） | [地図](https://maps.gsi.go.jp/#14/36.0412/140.3283/&base=std&ls=std&disp=1) |
| 平戸・白浜港（長崎県、`hirado-shirahama-kou-s8`） | 長崎県平戸市津吉町 | 水産庁の漁港一覧に平戸市の白浜なし（白浜は西海市）、位置参照情報の大字代表点に平戸市白浜なし | 住所は津吉町（島の南）、座標は主師町付近（島の北西）、交通は『平戸口駅から20分』で島の北寄り。白浜の場所が決められない |  |
| 奈留島・前田港（長崎県、`narushima-maeda-kou-s8`） | 長崎県五島市奈留町浦 | 水産庁の漁港一覧に前田なし、WebSearchでも出ず | 奈留島に『前田港』が見つからない。候補: 奈留港（奈留町浦 32.836933,128.937345）、前島。今の座標は久賀島側 |  |
| 大村湾黒丸漁港（長崎県、`omura-kuromaru-port`） | 長崎県大村市松原2丁目 鹿ノ島漁港 | 位置参照情報の大字代表点、地理院の地名検索『鹿ノ島』（32.983206,129.944703）、水産庁の漁港一覧（大村市は松原・東浦のみ） | 名前は黒丸、住所は松原2丁目の鹿ノ島漁港、座標は協和町・杭出津で3つとも別。候補: 黒丸町（32.955117,129.935806）、鹿ノ島（松原） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=鹿ノ島) |
| 大村湾・臼島漁港（長崎県、`omura-usushima-gyokou-s8`） | 長崎県西海市西彼町 | 地理院の地名検索『臼島』（大村湾の臼島は 32.901492,129.941428）、水産庁の漁港一覧に臼島なし | 西海市西彼町に臼島が見つからない。大村湾で出る臼島は東岸の大村市側の島で、住所・説明（西彼町）と合わない。今の座標は湾の真ん中 | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=臼島) |
| 大島漁港（長崎県、`oshima-gyokou-saikai-a11`） | 長崎県西海市大島町 | 地理院の地名検索『肥前大島港』、水産庁の漁港一覧に『大島(大島)』西海市 | 「大島漁港」の名は地図になく、大島町に港が複数ある。候補: 肥前大島港（錨記号）の岸壁 33.0402,129.6292、寺島の西の港 33.0344,129.6297、太田尾港（錨記号） 33.0382,129.5891、北の大島の集落の入り江 33.0562,129.6090 | [地図](https://maps.gsi.go.jp/#14/33.0424/129.6303/&base=std&ls=std&disp=1) |
| 西海・大島漁港（長崎県、`saikai-ooshima-gyokou-s8`） | 長崎県西海市大島町 | 地理院の地名検索『肥前大島港』、水産庁の漁港一覧に『大島(大島)』西海市 | 「大島漁港」の名は地図になく、大島町に港が複数ある。候補: 肥前大島港（錨記号）の岸壁 33.0402,129.6292、寺島の西の港 33.0344,129.6297、太田尾港（錨記号） 33.0382,129.5891、北の大島の集落の入り江 33.0562,129.6090 | [地図](https://maps.gsi.go.jp/#14/33.0424/129.6303/&base=std&ls=std&disp=1) |
| 鹿町漁港（長崎県、`shikamachi-gyokou-a13`） | 長崎県佐世保市鹿町町 | 水産庁の漁港一覧に『鹿町』佐世保市 | 漁港は実在するが、どの集落かが資料で出ない。候補: 鹿町町鹿町（33.287082,129.615396）、大屋（33.28715,129.593595）、下歌ヶ浦（33.270515,129.591459）。長串・矢岳・神崎・太郎ヶ浦は別の漁港。今の座標は九十九島の島の側 |  |
| 千曲川（佐久地区）（長野県、`chikumagawa-saku`） | 長野県佐久市入澤 | 位置参照情報の大字の点 | 住所の入澤は地図の範囲の外（南）。川の候補: 中込の佐久大橋付近の千曲川 36.2292, 138.4729、浅蓼大橋付近 36.2391, 138.4627。今の座標は瀬戸の町の中で、千曲川から約2km離れている。候補を採るなら住所も直す | [地図](https://maps.gsi.go.jp/#14/36.2500/138.4833/&base=std&ls=std&disp=1) |
| 大門川（茅野地区）（長野県、`daimongawa-chino-a11`） | 長野県茅野市玉川 | 地理院の地名検索『大門川』 | 地理院の「大門川」は長和町大門を北へ流れる川（36.14321,138.23731 / 36.16684,138.24194 / 36.19567,138.24445）で、茅野市には出てこない。住所は茅野市玉川、交通は諏訪ICから15分、説明は「茅野市を流れ、白樺湖から流れ出す支流」。候補: 長和町大門の大門川（名前が正しい場合）/ 茅野市内の別の川（住所と交通が正しい場合） | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=大門川) |
| 飯田・松川（中央アルプス山麓）（長野県、`iida-matsukawa-alps-a13`） | 長野県下伊那郡大鹿村大河原 | 位置参照情報の大字の点 | 住所の大鹿村は地図になく、名前と合わない。候補: 飯田市街の南を流れる松川 35.5109, 137.8208（地図の左下）。名前の「中央アルプス山麓」ならさらに上流で範囲外。今の座標は高森町下市田の天竜川の西の田 | [地図](https://maps.gsi.go.jp/#14/35.5380/137.8780/&base=std&ls=std&disp=1) |
| 佐久・大月湖（佐久市）（長野県、`saku-otsukiko-a13`） | 長野県佐久市田口 | 位置参照情報の大字の点 | 「大月湖」は地図にない。湖の名で出ているのは前山の洞源湖 36.2167, 138.4515 だけで、名前が違う。今の座標は鍛冶屋の近くの田 | [地図](https://maps.gsi.go.jp/#14/36.2180/138.4780/&base=std&ls=std&disp=1) |
| 相内漁港（青森県、`ainai-port-a11`） | 青森県むつ市大畑町 | 漁港一覧のむつ市・青森県に『相内漁港』がない | 「相内」は五所川原市（十三湖の北、41.0584,140.3571）の地名でむつ市にない。住所は大畑町、説明は陸奥湾奥、座標は大湊。陸奥湾側のむつ市の漁港は角違・浜奥内・檜川など |  |
| 青森市油川漁港（青森県、`aomori-aburakawa-port-a13`） | 青森県青森市油川 | 大字の代表点(青森市大字油川)、地理院の地名検索『油川』(油川駅 140.68821,40.85669) | 油川の海側に、名前のない港の形が2つある。候補: 北側（油川駅の東） 40.8555, 140.6984、南側（岡田） 40.8493, 140.7055。今の座標は海の上 | [地図](https://maps.gsi.go.jp/#14/40.8375/140.7470/&base=std&ls=std&disp=1) |
| 五所川原市十三漁港（青森県、`jusangyoko`） | 青森県五所川原市十三 | 地理院の地名検索『十三湖』(十三湖大橋)、水産庁の漁港一覧(十三・五所川原市) | 地図に港の名前がなく、港の形が分かれている。候補: 前潟の岸（深津。桟橋が4本あり、いちばん近い） 41.0333, 140.3263、十三湖側の羽黒崎 41.0367, 140.3295。今の座標は水戸口の沖の海の上 | [地図](https://maps.gsi.go.jp/#14/41.0392/140.3264/&base=std&ls=std&disp=1) |
| 中泊町小泊港南堤防（青森県、`nakadomari-kodomari-south-breakwater-a12`） | 青森県北津軽郡中泊町小泊 | 地理院の地名検索『小泊』(中泊町小泊の市街)、水産庁の漁港一覧(小泊・中泊町) | 「小泊漁港」の錨記号が半島の北と南（下前）の2か所にある。候補: 北の港の東側の堤防の付け根 41.1314, 140.3042、南の下前の港 41.1210, 140.2725。今の座標は海の上 | [地図](https://maps.gsi.go.jp/#14/41.1310/140.3049/&base=std&ls=std&disp=1) |
| 中里漁港（青森県、`nakazato-gyokou6`） | 青森県北津軽郡中泊町中里 | 水産庁の漁港一覧(中泊町は小泊だけ)、大字の代表点(中里は内陸) | 中里漁港という漁港は見つからない。今の座標は五所川原市磯松の沖。候補: 十三漁港(五所川原市)、小泊漁港(中泊町)。どちらも名前が合わない |  |
| おいらせ町向山海岸（青森県、`oirase-mukaiyama-beach-a13`） | 青森県上北郡おいらせ町向山 | 位置参照情報の大字『おいらせ町向山』は内陸（40.62,141.37付近、海から約6km） | 「向山海岸」という海岸は確認できず。町の海岸は一川目40.6348,141.4457と二川目40.6495,141.4352。今の座標は八戸市市川町の海側 |  |
| 岡崎海岸（青森県、`okazaki-kaigan-aomori-e8`） | 青森県五所川原市十三岡崎 | 青森県の海水浴場の水質の資料(岡崎海岸は深浦町、深浦駅から徒歩20分。五所川原市に該当なし) | 名前は深浦町の海岸、住所・交通・説明は五所川原市十三を指し、十三に岡崎の地名は見つからない。深浦町の岡崎海岸は fukaura-okazaki-beach-a13 として別に登録があるので、これを深浦に直すと二重になる。候補: 非公開にするか、十三の砂浜として名前を変えるか | [資料](https://www.pref.aomori.lg.jp/release/files/2025/78422.pdf) |
| 大戸瀬漁港（青森県、`otose-port-a11`） | 青森県西津軽郡深浦町大戸瀬 | 地理院の地名検索『大戸瀬』(大戸瀬崎 140.05630,40.76901、大戸瀬駅 140.03386,40.75939)、水産庁の漁港一覧 | 大戸瀬漁港という漁港は一覧にない。千畳敷に近いという説明から候補は田野沢漁港(大戸瀬駅の近く)と北金ヶ沢漁港(大戸瀬中学校 40.75224,140.07907の近く)。今の座標は深浦の市街の近くで、どちらとも16km以上離れて誤り | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=大戸瀬) |
| 算用師漁港（青森県、`sanyoshi-port-a11`） | 青森県上北郡野辺地町 | 漁港一覧に『算用師漁港』がない | 「算用師」は外ヶ浜町三厩算用師（41.2048,140.4223）の地名。住所と説明は野辺地湾、今の座標は平内町狩場沢の海側。候補: 三厩漁港、野辺地漁港、狩場沢漁港 |  |
| 尻屋崎漁港（青森県、`shiriyazaki-gyokou6`） | 青森県下北郡東通村尻屋 | 漁港一覧の東通村に『尻屋崎漁港』はなく、『尻屋』がある | 候補: 尻屋漁港（大字尻屋41.4063,141.4472の側、有力）。同じ尻屋に港湾の「尻屋岬港」がある可能性（資料は未確認）。今の座標は尻屋崎の灯台側で港ではない | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=尻屋崎) |
| 泊漁港（青森）（青森県、`tomari-aomori-port-a10`） | 青森県下北郡佐井村長後 | 漁港一覧の佐井村に『泊漁港』がない（牛滝・福浦・長後・磯谷・矢越・原田・佐井） | 住所と説明は佐井村長後（41.2989,140.8163）。候補: 長後漁港。今の座標は平舘の海側。tomari-gyokou-aomori6 と重複の疑い |  |
| 泊漁港（青森県、`tomari-gyokou-aomori6`） | 青森県下北郡佐井村長後 | 漁港一覧の佐井村に『泊漁港』がない（牛滝・福浦・長後・磯谷・矢越・原田・佐井） | 住所は佐井村長後（41.2989,140.8163）、説明は北端に近い、今の座標はむつ市大畑町の海側。候補: 長後漁港、六ヶ所村泊（rokkasho-tomari-gyokou6）。tomari-aomori-port-a10 と重複の疑い |  |
| つがる市木造漁港（青森県、`tsugaru-kizukuri-port-a12`） | 青森県つがる市木造出野里 | 漁港一覧に木造漁港（つがる市）はあるが、字までの所在地を確認できず | 住所の木造出野里は内陸（40.8577,140.3949）で誤り。木造地区の海側の候補は木造出来島40.8443,140.2944、木造館岡40.8761,140.3177。今の座標は牛潟町の海側で、車力漁港の側 |  |
| 鶴ヶ坂漁港（青森県、`tsurugasaka-port-a11`） | 青森県青森市鶴ケ坂 | 大字の代表点(青森市大字鶴ケ坂 40.786,140.628は内陸)。水産庁の漁港一覧に鶴ヶ坂漁港はない | 鶴ケ坂は海に面していない。今の座標は瀬戸子の沖。候補: 奥内漁港(青森市、漁港一覧にある)。どれか決める資料はない |  |
| 富戸の磯（ボラ納屋下）（静岡県、`futo-iso-boranaya`） | 静岡県伊東市富戸 | 地理院の地名検索『富戸』 | 地図に「ボラ納屋」の名前がない。候補: 払の小さい港の東側から始まる城ヶ崎海岸の磯 34.8952,139.1345（見立て）。今の座標は沖 | [地図](https://maps.gsi.go.jp/#14/34.8934/139.1095/&base=std&ls=std&disp=1) |
| 河津浜漁港（静岡県、`kawazu-hama-gyokou`） | 静岡県賀茂郡河津町浜 | 大字の代表点（位置参照情報）『浜（河津町）』 | 地図の河津浜（浜）に港の名前も港の形もない。候補: 浜の側の河津川河口の導流堤の付け根 34.7430,138.9975、谷津の南の小さい船だまり 34.7387,138.9999。今の座標は沖 | [地図](https://maps.gsi.go.jp/#14/34.7290/138.9892/&base=std&ls=std&disp=1) |
| 佐柳島漁港（香川県、`sanagijima-gyokou-a12`） | 香川県仲多度郡多度津町佐柳 | 位置参照情報の大字の点「多度津町佐柳」 | 佐柳島には本浦と長崎の2つの港があり、佐柳港の錨は中ほどの沖にある。 候補: 本浦の港 34.3348,133.6286、長崎の港 34.3505,133.6229 | [地図](https://maps.gsi.go.jp/#14/34.3476/133.6002/&base=std&ls=std&disp=1) |
| 小豆島・大角鼻護岸（香川県、`shodoshima-ookadohana-gogan`） | 香川県小豆郡土庄町小部 | 地理院の地名検索『大角鼻』の「大角鼻」 | 候補: 名前の大角鼻は34.4330355421344,134.337716343629で、島の南東の端・小豆島町の側。住所の小部と説明の「北端」は島の北（小部の大字の点34.5438,134.3066）で、正反対。今の座標は淵崎の内陸でどちらとも違う | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=大角鼻) |
| 小豆島・内海港（香川県、`shodoshima-uchinomi-kou`） | 香川県小豆郡小豆島町安田 | 住所は安田、今の座標は田浦の側、交通は草壁港から車で10分で割れる | 内海港の錨は湾の中ほどにあり、岸壁が安田・草壁・苗羽などに分かれる。今の座標は湾の外の映画村のそばの岸。 候補: 安田の海沿いの岸壁 34.4756,134.3125、草壁本町の港の岸壁 34.4781,134.2993。 | [地図](https://maps.gsi.go.jp/#14/34.4453/134.2856/&base=std&ls=std&disp=1) |
| 高松市国分寺漁港（香川県、`takamatsu-kokubunji-port`） | 香川県高松市瀬戸内町28 | 国分寺町は大字の点で見て海に面していない。漁港一覧の写しの高松市にも国分寺は無い | 名前と説明と交通は内陸の国分寺町、住所は海沿いの瀬戸内町。実在を確かめられない。近い海の候補: 亀水漁港（漁港一覧にある）、住所の瀬戸内町の港。載せ続けるかの判断が要る |  |
| 大月町・弘見港（高知県、`hiromi-kou-w6`） | 高知県幡多郡大月町弘見 | 水産庁の漁港一覧の名前表、位置参照情報の大字代表点「大月町弘見」 | 弘見（32.847753,132.70406）は大月町の内陸の大字で、漁港一覧に「弘見」の港はない。漁港一覧の大月町は周防形・泊浦・橘浦・安満地など12。どの港か決められない。 |  |
| 室戸市・室戸岬新港（高知県、`muroto-misaki-shinkou`） | 高知県室戸市室戸岬町 | 地理院の地名検索「室戸岬」（室戸岬郵便局） | 「新港」の名前は地図になく、室戸岬町の岸に港が2つある。 候補: 室戸岬漁港の北側の埋立地（室戸岬漁港の外側の岸壁） 33.2677,134.1597、高岡の小さな港 33.26,134.1845 | [地図](https://maps.gsi.go.jp/#14/33.2639/134.1667/&base=std&ls=std&disp=1) |
| 興津漁港（高知県、`okitsu-gyokou-kochi`） | 高知県高岡郡四万十町興津 | 位置参照情報の大字代表点「四万十町興津」 | 興津には浦分と小室の2つの港があり、「興津」という港の名前は地図にない。 候補: 浦分漁港（錨記号）の岸壁 33.1641,133.2144、小室の港（興津の西側）の岸壁 33.1625,133.2083 | [地図](https://maps.gsi.go.jp/#14/33.1645/133.1790/&base=std&ls=std&disp=1) |
| 窪川・興津港（高知県、`okitsu-kou-w6`） | 高知県高岡郡四万十町興津 | 位置参照情報の大字代表点「四万十町興津」 | 興津には浦分と小室の2つの港があり、「興津」という港の名前は地図にない。 候補: 浦分漁港（錨記号）の岸壁 33.1641,133.2144、小室の港（興津の西側）の岸壁 33.1625,133.2083 | [地図](https://maps.gsi.go.jp/#14/33.1645/133.1790/&base=std&ls=std&disp=1) |
| 宿毛大島漁港（高知県、`sukumo-oshima-gyokou-a13`） | 高知県宿毛市沖の島町弘瀬 | 水産庁の漁港一覧の名前表「大島」（宿毛市）「沖の島」（宿毛市沖の島） | 名前と住所・交通が別の島。候補: 宿毛市大島の大島漁港（大字の点 32.91454,132.696204）、沖の島漁港（弘瀬 32.718812,132.560287／母島 32.740806,132.556095）。定期船・離島の説明がどちらの島のことかは資料で確かめていない。 |  |
| 浦ノ内漁港（高知県、`uranouchi-gyokou-a13`） | 高知県須崎市浦ノ内 | 水産庁の漁港一覧の名前表、位置参照情報（須崎市浦ノ内の各大字） | 漁港一覧に「浦ノ内」の名の漁港はない。浦ノ内は東西に長い湾で、西分・東分・須ノ浦・福良・今川内・塩間・灰方など大字が10以上ある。どの港か決められない。 |  |
| 大栄漁港（鳥取県、`daiei-gyokou-a13`） | 鳥取県東伯郡北栄町瀬戸 | 鳥取県の漁港一覧（18港）に「大栄漁港」はない。大字「北栄町瀬戸」の点は35.481327,133.773135 | 大栄は合併前の町名で、旧大栄町の漁港として由良漁港（由良宿）を指している可能性がある。瀬戸に漁港があるかは確かめられていない。 | [資料](https://www.pref.tottori.lg.jp/306018.htm) |
| 船磯海岸（鳥取県、`funaiso-kaigan-w7`） | 鳥取県鳥取市福部町海士 | 水産庁の漁港一覧「船磯（鳥取市）」、大字「福部町海士」35.54736,134.273841 | 候補1: 船磯漁港のある気高町八束水の海岸（名前と今の座標が合う）。候補2: 福部町の砂丘東側の海岸（住所と説明が合う。岩戸など）。福部町に船磯という地名は見つからない。 | [資料](https://www.pref.tottori.lg.jp/306018.htm) |
| 東浜漁港（鳥取県、`higashihama-port-tottori`） | 鳥取県岩美町陸上 | 位置参照情報の大字代表点『岩美町陸上』（集落の点） | 東浜駅の前は砂浜だけで、港の形も名前もない。候補: 駅の前の砂浜 35.6012,134.3633、西の大羽尾の港 35.6057,134.3460。今の座標は海の上 | [地図](https://maps.gsi.go.jp/#14/35.5993/134.4035/&base=std&ls=std&disp=1) |
| 美保湾岸壁（鳥取県、`miho-bay-ganpeki`） | 鳥取県境港市佐斐神町30-4 | 位置参照情報 | 今の座標は境港市潮見町（外港）の側、住所は佐斐神町（35.4930,133.2348）で約7km離れている。候補: 潮見町の外港の岸壁 / 竹内団地の岸壁 / 佐斐神町の海岸。説明は境港の美保湾側の岸壁を並べていて、1か所に決まらない |  |
| 中山町お台場公園護岸（鳥取県、`nakayama-odaiba-park`） | 鳥取県北栄町由良宿1458-16 | 位置参照情報、地理院の地名検索『お台場公園』は0件 | 住所は北栄町由良宿（35.4880,133.7518）、説明と交通は大山町の旧中山町（下市）、今の座標は琴浦町別所の沖。候補: 北栄町の由良台場の公園 / 大山町中山の別の公園。「お台場公園」は北栄町由良宿の由良台場の名として出るが、説明は大山町。地理院の地名検索は0件。大山町の資料2件に「お台場」の記載はなかった | [検索](https://msearch.gsi.go.jp/address-search/AddressSearch?q=お台場公園) |
| 夏泊漁港（鳥取県、`natsudumari-gyokou-w7`） | 鳥取県東伯郡北栄町 | 水産庁の漁港一覧、位置参照情報 | 候補: 夏泊漁港は水産庁の一覧で鳥取市だけ（青谷の側）。住所・説明・交通・座標は北栄町だが、北栄町に漁港の登録はない。名前だけが鳥取市 |  |
| 長島・明神鼻側（長島町）（鹿児島県、`kagoshima-nagashima-port-bulk`） | 鹿児島県出水郡長島町 | 大字の代表点（位置参照情報）で今の座標は蔵之元の北西3.2kmの海側 | 説明と交通は「黒之瀬戸沿い」（阿久根側、長島の南東）だが、今の座標は島の北西端側。名前の明神鼻の位置は確かめられていない。座標は手元の大字データの値で、地理院の検索は回数制限などで読めていない |  |
| 川内川上流（えびの市）（鹿児島県、`kagoshima-sendaigawa-upper-stream`） | 宮崎県えびの市大字末永 | 大字の代表点（位置参照情報）で今の座標の最寄りはえびの市大字島内・浦（1.4km）、住所の末永は8km東 | 「川内川」の検索が回数制限で2回とも読めず、今の座標が川の上かを確かめられなかった。候補: 今の座標のまま住所を「宮崎県えびの市大字島内」にする。住所の末永に合わせるなら別の点になる。県の欄は鹿児島県でなく宮崎県が正しい。座標は手元の大字データの値で、地理院の検索は回数制限などで読めていない |  |
| 笠沙漁港（鹿児島県、`kasasa-gyokou-a12`） | 鹿児島県南さつま市笠沙町片浦 | 大字の代表点（位置参照情報）の南さつま市笠沙町片浦、水産庁の漁港一覧に片浦漁港・南さつま市（第2種） | 「笠沙」の名の港は地図になく、住所の片浦に漁港が2つある。候補: 片浦漁港（錨記号）の岸壁 31.4186,130.1827、野間池漁港（錨記号）の岸壁 31.4130,130.1350 | [地図](https://maps.gsi.go.jp/#14/31.4110/130.1730/&base=std&ls=std&disp=1) |
| 南さつま市笠沙港（鹿児島県、`minami-satsuma-kasasa-port`） | 鹿児島県南さつま市笠沙町片浦439-2 | 大字の代表点（位置参照情報）の南さつま市笠沙町片浦、水産庁の漁港一覧に片浦漁港・南さつま市（第2種） | 「笠沙」の名の港は地図になく、住所の片浦に漁港が2つある。候補: 片浦漁港（錨記号）の岸壁 31.4186,130.1827、野間池漁港（錨記号）の岸壁 31.4130,130.1350 | [地図](https://maps.gsi.go.jp/#14/31.4110/130.1730/&base=std&ls=std&disp=1) |
| 南九州・知覧港（鹿児島県、`minamikyushu-chiran-kou-s8`） | 鹿児島県南九州市知覧町塩屋 | 鹿児島県の港湾一覧に知覧港はない。南九州市の港は松ヶ浦港・西塩屋港・聖ヶ浦港・東塩屋港 | 候補: 東塩屋港か西塩屋港（住所の知覧町塩屋の代表点は 31.282543,130.381569）。今の座標は川辺町の内陸で誤り | [資料](https://www.pref.kagoshima.jp/ah09/infra/port/kowanseibi/documents/10582_20230929171115-1.pdf) |
| 長島漁港（鹿児島県、`nagashima-gyokou-izumi-a12`） | 鹿児島県出水郡長島町鷹巣 | 水産庁の漁港一覧に長島漁港はない。鹿児島県の港湾一覧に「長島港（長島町）」はある | 候補: 長島港（鹿児島県の港湾）。住所の鷹巣は 32.193570,130.183335、今の座標は蔵之元の近く（別に登録あり）。長島町の公式の漁港は蔵之元・薄井・茅屋・葛輪・汐見・三船など | [資料](https://www.pref.kagoshima.jp/ah09/infra/port/kowanseibi/documents/10582_20230929171115-1.pdf) |
| 中種子漁港（鹿児島県、`nakatane-gyokou-a13`） | 鹿児島県熊毛郡中種子町 | 水産庁の漁港一覧に中種子漁港はない。中種子町の漁港は熊野（第4種）・中山・梶潟 | 候補: 「太平洋に面した」と今の座標（油久の東5.7kmの海上）から東岸の熊野漁港、または増田港。どれとも決められない | [資料](https://www.pref.kagoshima.jp/ah09/infra/port/kowanseibi/documents/10582_20230929171115-1.pdf) |
| 大隅漁港（鹿児島県、`osumi-gyokou-a11`） | 鹿児島県鹿屋市古江町 | 水産庁の漁港一覧に大隅漁港はない（鹿屋市の漁港の登録もない） | 候補: 住所の古江町（31.407372,130.769151、slug kanoya-furue-port と重複）、今の座標に近い垂水市柊原。名前の港が見つからない | [資料](https://www.pref.kagoshima.jp/ah09/infra/port/kowanseibi/documents/10582_20230929171115-1.pdf) |
| 寄田漁港（鹿児島県、`yorita-gyokou-a11`） | 鹿児島県薩摩川内市下甑町 | 大字の代表点（位置参照情報）の薩摩川内市寄田町、水産庁の漁港一覧に寄田漁港・薩摩川内市（第1種、甑島の表記なし） | 寄田に港の形も錨記号もない。候補: 寄田の川口（砂浜の西の端） 31.8180,130.1802、寄田の川の中ほどの岸 31.8144,130.1809。南の土川の小さな港（31.7777,130.1803）はいちき串木野市側 | [地図](https://maps.gsi.go.jp/#14/31.8024/130.1991/&base=std&ls=std&disp=1) |

## 同じ場所を指す2ページ目（86組）

位置を直して、ほぼ同じ点になった組です。今回は統合していません（統合するとURLが減るため、別に判断する）。

- 網代漁港（`ajiro-gyokou`） / 網代港（`ajiro-port`）
- 秋川渓谷（あきる野）（`akigawa-keikoku-akiruno`） / 秋川・戸倉渓谷（`akigawa-tokura-keikoku-a13`）
- 安芸津港（`akitsu-kou-w6`） / 安芸津港堤防（`akitsu-port-breakwater`） / 東広島市安芸津漁港堤防（`higashihiroshima-akitsu-teibo`）
- 旭川河口（`asahigawa-kakou-okayama-w6`） / 岡山市旭川河口護岸（`okayama-asahigawa-kakou`）
- 淡路島・郡家港（`awaji-gunge-kou-k8`） / 郡家港（`gunge-port`）
- 淡路島・丸山漁港（`awaji-maruyama-gyokou-k8`） / 丸山港（`maruyama-kou-awaji`）
- 美国漁港（`bikuni-gyoko`） / 積丹美国漁港（`shakotan-bikuni-gyokou6`）
- 坊津漁港堤防（`bonotsu-gyokou-teihou-a13`） / 南さつま・坊津漁港（`bonotsu-gyokou-w6`）
- 大山町塩津漁港（`daisen-shiotsu-port`） / 中山町逢坂漁港（`nakayama-ousaka-port`）
- 出戸浜海岸（`detohama-beach-a11`） / 天王海岸サーフ（`tennou-kaigan-surf6`）
- 越前港（`echizen-kou`） / 越前・厨漁港（`echizen-kuriya-gyokou`）
- 越前海岸・大味漁港（`echizen-omi-gyokou-a10`） / 越前・大味漁港（`echizen-oomi-gyokou`）
- 越前海岸・鷹巣漁港（`echizen-takasu-gyokou-a12`） / 鷹巣漁港（`takasu-gyoko-fukui`）
- ひるが海上釣堀（`fukui-mihama-hiruga-kaijo-tsuribori`） / 美浜漁港（`mihama-gyoko-fukui`）
- 吹浦漁港（`fukura-gyokou`） / 遊佐西浜漁港（`yuza-nishihama-gyokou-e8`）
- 五島列島・奈留島港（`goto-naru-kou`） / 奈留島・奈留港（`narushima-naru-kou-a11`）
- 江津市波子漁港（`gotsu-hashigo-port`） / 江津市・波子港（`gotsu-hashiko-kou`）
- 桜島・袴腰港（`hakamakoshi-kou-sakurajima-w6`） / 桜島フェリーターミナル護岸（`sakurajima-ferry-gogan-a12`） / 桜島フェリー港（桜島側）（`sakurajima-ferry-port`） / 桜島・袴腰海岸（`sakurajima-hakamakoshi-s8`）
- 浜金谷港（`hamakanaya-port`） / 浜金谷堤防（`hamakanaya-teirou-a11`） / 金谷港（金谷漁港）（`kanaya-ko`） / 金谷港（`kanaya-port`）
- 播磨町新島（`harima-niijima`） / 本荘人工島（播磨新島）（`honjo-jinkoutou`）
- 波子海水浴場（`hashiko-beach-shimane`） / 波子海岸（`hashiko-kaigan-c8`）
- 早川（南アルプス）（`hayakawa-minamialps-e8`） / 早川 奈良田エリア（`hayakawa-narada`）
- 幡豆・東幡豆漁港（`hazu-higashihazu-gyokou-a13`） / 東幡豆港（`higashihazu-kou`）
- 東二見人工島（`higashi-futami-jinkoto`） / 東二見人工島南テトラ（`higashi-futami-south-tetra`）
- 聖湖（`hijiriko-nagano`） / 聖湖（麻績村）（`hijirilake-omi-a11`）
- 広島港（丸亀沖）（`hiroshima-kou-marugame-a12`） / 丸亀市・広島港堤防（`marugame-hiroshima-kou`）
- 箒川（矢板・塩原）（`hokigawa-yaita-shiobara`） / 箒川（`houkigawa`） / 箒川・那須塩原市（`houkigawa-nasushiobara-a9`）
- 豊北町・特牛港（`houhoku-kottoi-kou`） / 特牛港（`kottoi-kou-w6`）
- 池原ダム（`ikehara-dam`） / 池原ダム上池原ワンド（`ikehara-kamiikehara-wand-a13`）
- 板取川（`itadorigawa-gifu`） / 板取川（板取地区）（`itadorigawa-itadori-a10`）
- いわき市小浜漁港堤防（`iwaki-kohama-breakwater-a12`） / いわき小浜漁港（`iwaki-kohama-gyokou-e8`） / 小浜漁港（福島）（`obama-fukushima-port-a10`）
- 岩城港（`iwaki-kou-akita6`） / 道川漁港（`michikawa-gyokou`） / 由利本荘市道川港堤防（`yurihonjo-michikawa-breakwater-a13`）
- いわき市中之作港岸壁（`iwaki-nakanosaku-quay-a13`） / 中之作港（`nakanosaku-kou`）
- いわき市勿来港（`iwaki-nakoso-port`） / 勿来漁港・南側（`nakoso-gyokou-minami-a9`） / 勿来漁港（`nakoso-port-a11`）
- 加古川尻一文字（`kakogawajiri-hitomoji`） / 高砂海浜公園（`takasago-kaihin-koen`）
- 大台ヶ原・上北山川（`kamikitayama-keiryu`） / 北山川上流域（`kitayamagawa-jouryuuiki-a9`）
- 鹿島灘海岸サーフ（大竹海岸）（`kashimanada-ohtake-surf`） / 鹿島灘サーフ（大竹海岸）（`kashimanada-otake-surf-a10`） / 大竹海岸・鉾田エリア（`otake-kaigan-hokota-a12`）
- 川内漁港（`kawauchi-gyokou6`） / 川内港（`kawauchi-kou`） / むつ市川内港（`mutsu-kawauchi-port-a13`）
- 長門・通漁港（`kayoi-gyokou-w6`） / 長門市青海島通漁港（`nagato-omijima-kayoi-port`）
- 紀伊長島港堤防（`kiinagashima-ko-teibo`） / 長島港（`nagashima-kou-a10`）
- 北泊漁港（`kitadomari-gyokou-tokushima`） / 鳴門・北泊港（`naruto-kitatomari-c8`）
- 北山川 瀞峡エリア（`kitayamagawa-dorokyo`） / 十津川・瀞峡エリア（`totsukawa-dorokyo-a11`） / 十津川・瀞峡（`totsukawa-dorokyo-k8`）
- 北山川（下北山村）（`kitayamagawa-shimokitayama`） / 北山川下北山エリア（`kitayamagawa-shimokitayama-a12`）
- 杵築・奈多漁港（`kitsuki-nata-gyokou`） / 杵築・奈多漁港（`kunisaki-nata-gyokou-s8`）
- 室戸市・室戸岬漁港（`kochi-muroto-misaki-gyokou-bulk`） / 室戸岬港（`muroto-misaki-port`）
- 倉敷市児島琴浦港（`kojima-kotoura-port`） / 児島・田の口港（`kojima-tanokuchi`）
- 真野川河口（`manogawa-river-a11`） / 南相馬市鹿島港堤防（`minamisoma-kashima-breakwater-a12`） / 南相馬市鹿島港南堤防（`minamisoma-kashima-south-a13`）
- 松島海岸桂島（`matsushima-katsurashima`） / 塩釜市浦戸諸島桂島漁港（`shiogama-urato-katsurashima-port-a12`）
- 馬瀬川・下呂市（`mazegawa-gero-a9`） / 馬瀬川（`mazegawa-gifu`）
- 唐津・湊漁港（`minato-gyokou-karatsu-w6`） / 唐津・湊浜漁港（`saga-karatsu-minatohama-bulk`）
- 佐田岬半島 三崎漁港（`misaki-gyokou-sadamisaki`） / 佐田岬・三崎港（`sadamisaki-misaki-kou-c8`） / 佐田岬半島三崎港（`sadamisaki-misaki-port`）
- 宮崎・内海漁港（`miyazaki-uchiumi-port-bulk`） / 内海港（`uchiumi-kou-miyazaki`）
- 師崎港堤防（`morozaki-ko-teibo`） / 師崎港・外側堤防（`morozaki-soto-teihou-a9`）
- 名立漁港（`nadachi-gyokou`） / 名立港（`nadachi-kou-niigata`）
- 阿南市中林漁港（`nakabayashi-gyokou-anan`） / 中林漁港（`nakabayashi-gyokou-w6`）
- 七色ダム（`nanairo-dam`） / 七色ダム（詳細）（`nanairo-dam-detail`）
- 新潟東港第2東防波堤（`niigata-higashiko-dai2-bohatei`） / 新潟東港第2防波堤（`niigata-higashikou-dai2-bouhatei`） / 新潟東港・第二東防波堤（`niigata-higashikou-daini-bohatei-a12`）
- 日原川（奥多摩・日原地区）（`nipparagawa-okutama-nippara-a12`） / 奥多摩・日原川（`okutama-nipparagawa-e8`）
- 西浜海岸（`nishihama-kaigan-yamagata`） / 遊佐町吹浦西浜サーフ（`yuza-fukura-nishihama-surf-a12`） / 遊佐町西浜サーフ（`yuza-nishihama-surf6`）
- 西伊豆・土肥港（`nishiizu-toi-kou-a12`） / 土肥港（`toi-kou`）
- 能古島渡船場周辺（`nokonoshima-tosen-s8`） / 福岡・能古島（`nokoshima-fukuoka-w6`）
- 大芦川（鹿沼地区）（`oashigawa-kanuma-upper-a10`） / 大芦川渓流（`oashigawa-keiryu6`）
- 男鹿港椿漁港（`oga-tsubaki-gyoko`） / 男鹿半島椿漁港（`oga-tsubaki-port-a10`）
- 大井川港（`oigawa-ko-shizuoka`） / 大井川港堤防（`oigawa-ko-teibo`）
- 男鹿川（`ojikagawa`） / 男鹿川（日光市）（`tochigi-ojikagawa-stream`）
- 礼文香深港（`rebun-kafuka-kou`） / 礼文島香深港（`rebun-kafuka-port-a12`）
- 利尻鴛泊港（`rishiri-oshidomari-kou`） / 利尻島鴛泊港（`rishiri-oshidomari-port-a12`）
- 境水道・美保関（`sakai-suido-mihonoseki`） / 境水道（`sakai-suido-shimane`）
- 遊佐町十六羅漢岩磯（`sakata-jurokurakangan-rocky-a13`） / 遊佐十六羅漢の磯（`yuza-jurokuarakan-iso-e8`）
- 新地町釣師浜海岸サーフ（`shinchi-tsurushihama-surf-a13`） / 新地町釣師浜海岸（`soma-tsurishihama-e8`）
- 松江 宍道湖（`shinji-ko-shimane`） / 宍道湖畔・松江市内（`shinjiko-matsue-shinai`） / 宍道湖・松江側岸（`shinjiko-matsue-w7`）
- すさみ漁港（`susami-gyoko-detail`） / すさみ港（`susami-port`）
- 田烏漁港（`tagarasu-gyoko`） / 若狭・田烏漁港（`wakasa-tagarasu-gyokou-a13`）
- 田島・横島（内海大橋付近）（`tajima-yokoshima-utsumi-c8`） / 内海大橋下護岸（`utsumi-ohashi-gogan-a11`）
- 田島・横島（`tajima-yokoshima-w6`） / 田島・横島海岸（`tashima-yokoshima-kaigan`）
- 苫小牧東港フェリーターミナル周辺（`tomakomai-east-ferry`） / 苫小牧東港（`tomakomai-higashi-ko`）
- 泊港（`tomari-kou-tottori-w6`） / 湯梨浜町泊漁港（`yurihama-tomari-port`）
- 十津川（`totsukawa-nara-add3`） / 十津川折立渓谷（`totsukawa-oridate-a13`） / 十津川（熊野川上流）（`totsukawa-river`）
- 付知川（`tsukechigawa-gifu`） / 付知川（中津川地区）（`tsukechigawa-nakatsugawa-a11`）
- 鶴岡市由良海岸堤防（`tsuruoka-yura-breakwater-a12`） / 鶴岡市由良漁港北堤防（`tsuruoka-yura-north-breakwater-a13`）
- 脇田海釣り桟橋（`wakita-fishing-pier`） / 脇田漁港（`wakita-gyokou`）
- 渡良瀬遊水地水路（`watarase-canal-dojou`） / 渡良瀬遊水地（`watarase-yusuichi`）
- 弓ヶ浜（`yumigahama-beach`） / 弓ヶ浜海岸（南伊豆）（`yumigahama-kaigan-minamiizu-a12`）
- 弓ヶ浜海岸（`yumigahama-kaigan-w7`） / 弓ヶ浜海岸（境港側）（`yumigahama-sakaiminato`）
- 湯西川（`yunishigawa`） / 湯西川（湯西川温泉）（`yunishigawa-onsen`）
- 由良漁港（`yura-gyokou-hokuei-a11`） / 由良漁港（鳥取）（`yura-port-tottori`）

## このほかに残っていること

- 東彼杵町の彼杵港と大村市の森園公園海岸は、合うエリアの区分がまだ無く、「長崎市・野母崎」のまま。
- 郵便番号は、住所を直した釣り場では確かめていないので外した。
- 長い海岸・川・島全体の名前の釣り場は、代表の1点を置いた（駐車場や釣り座の位置ではない）。
- 川・湖で一部が禁止の釣り場は、地図の点が禁止の区間に近いことがある。禁止の区間はページの案内と現地の標識で確かめてもらう（奥入瀬川河口、安家川河口、赤石川、津和野川など）。
- 1,199か所に入らなかった釣り場にも、3km以内のずれは残っている可能性がある。
- 赤石川（白神山地）（`akaishigawa-shirakami`）: 交通の「JR五能線深浦駅から車で約40分」は、前の住所（深浦町松神、別の沢筋）への行き方の可能性がある。手元の資料では決められず直していない。全面禁止のページなので、交通の欄を残すかも判断が要る。
- 南三陸町寄木漁港（`minamisanriku-yoriki-port-a12`）: 交通の「JR陸前港駅から車で約10分」は寄木の最寄り駅ではない見込みとの指摘があるが、同じ町内で時間の誤りとまでは言えず直していない。
- 霞ヶ浦周辺田園水路（`kasumi-tanbo-dojou`）: 名前と説明は霞ヶ浦のまわり全体の水路の話で、地図の点は公園の1か所。1つの釣り場として出し続けてよいか判断が要る。
- 小美玉・霞ヶ浦南岸（`omitama-kasumigaura-south-a13`）: 名前の「南岸」も北の岸と合わない。名前を直すか判断が要る。
- 牛久沼（`ushikunuma-tsuri6`）: 「牛久市と龍ケ崎市にまたがる」と、JR牛久駅・牛久阿見ICからの交通は、前の住所（牛久市上太田町）に合わせた内容の可能性がある。沼の点は龍ケ崎市佐貫町だが、手元の資料では誤りと言い切れず直していない。
- 男鹿川（日光市）（`tochigi-ojikagawa-stream`）: 説明の「（旧栗山村）」は前の住所（西川）に合わせた内容の可能性がある。独鈷沢が旧栗山村かは手元の資料では分からず直していない。
- 荒川下流（平井大橋）（`arakawa-hirai-tenaga`）: 正しい住所は葛飾区西新小岩だが、交通は対岸の江戸川区側の平井駅から。平井側で釣る案内なら、住所を江戸川区平井にするほうが合う。文は直していない。
- 手取川上流（白山市）（`ishikawa-tedorigawa-upper-stream`）: 「手取峡谷の迫力ある景観の中での釣り」は、白峰より下流の別の場所の話の可能性がある（1回目の確認で未確認）。直していない。
- 美浜漁港（`mihama-gyoko-fukui`）: 「水晶浜に近い」と「美浜駅から車で約5分」は、正しい場所の日向漁港と合いにくいが、誤りとは言い切れず直していない。美浜日向漁港（mihama-higa-gyokou）と重複とみられるので、統合も含めて見てほしい。
- 山中湖（`yamanakako6`）: 交通の「旭日丘バスターミナルから徒歩5分」は、地図の点（村役場の前）とは別の岸。湖全体のページなので直していない。点を旭日丘側に置くか、交通を外すかを決めてほしい。
- 裾花川・戸隠エリア（`susobana-togakushi-nagano`）: 「JR長野駅からバスで約70分」は、裾花川から離れた戸隠の神社側への行き方の可能性がある。手元の資料では言い切れず直していない。
- 豊川上流（鳳来峡）（`toyogawa-upper-horai`）: 「鳳来峡」は宇連川側の渓谷の可能性がある。公式の資料で未確認。名前と説明文の両方にあるが直していない。
- 円山川（`maruyamagawa-river`）: 交通の「八鹿駅から徒歩約10分」が、正しい場所の養父市場のあたりと合うか手元の資料では分からない。直していない。
- 東播磨港（`higashi-harima-ko`）: 正しい場所は加古川市別府町の港の中だが、説明の「加古川市と高砂市の境界付近」と交通の「高砂駅からタクシー約8分」は高砂側の案内とも読める。広い港なので直していない。
- 大台ヶ原・大杉谷渓谷（`odaigahara-osugi`）: 国立公園の中の川で、釣りができるか別に確認が要る。「駐車場を備え、初訪問でも安心。」も奈良県側の内容の可能性があるが、言い切れず残した。
- 下北山スポーツ公園（前鬼川）（`shimokitayama-sports-park`）: 公園のそばの川に「前鬼川」の名は地図になく、説明文の川の名前は見直しが要る。ページの名前にも入っているので直していない。
- 出雲市・河下港堤防（`izumo-kawashimo-kou`）: 交通の「出雲市駅から約15分・出雲ICから約10分」は、神戸川河口のほうの時間の可能性がある（手元の資料では決められず残した）。
- 倉敷市児島琴浦港（`kojima-kotoura-port`）: kojima-tanokuchi（児島・田の口港）と同じ港。どちらかにまとめる候補。
- 六口島（`muguchijima-okayama-w6`）: 説明の「無人島」は、地図に集落の建物があるので人が住んでいるかの確認が要る。違えば「島」にする。
- 室津港（`murotsu-kou-yamaguchi-c8`）: 交通の「長門二見駅から車で約15分」は、誤っていた住所（豊北町）に合わせた行き方の可能性がある。豊浦町室津下からの行き方を確かめてほしい。
- 上関港（`kaminoseki-kou-yamaguchi`）: 冒頭の「※室津港の波止は…」の禁止の内容は対岸の室津港のもの。上関港の禁止として出してよいかの判断が要る（本文はそのまま残した）。
- 小豆島安田漁港（`shodoshima-yasuda-port`）: 説明の「二十四の瞳の舞台」は、田浦の側の内容の可能性がある。安田の説明に残すか見てほしい。
- 四万十川河口平野（`shimanto-hirano-a12`）: 名前「四万十川河口平野」も外海の浜と合わない。名前を変えるかの判断が要る。
- 室戸岬港（`muroto-misaki-port`）: 説明の後半（磯釣り・磯場・磯靴）は岬の磯の話で、港の岸壁の案内としては合わない可能性がある。kochi-muroto-misaki-gyokou-bulk と同じ港の重複。
- 門司港大里護岸（`moji-dairi-gogan-a13`）: 交通の「都市高速春日IC」は、福岡県春日市ではなく、門司区にある北九州都市高速の春日出入口を指す可能性があるので残した。確かめて、合っていれば「北九州都市高速 春日出入口」と書くと誤解が無い。
- 太良町竹崎漁港（`tara-takezaki-gyokou`）: 交通の「多良駅から車で約10分」は、誤っていた住所（多良）に合わせた時間の可能性がある。港は約10km離れた大浦甲。
- 緑川（`midorikawa-river`）: 交通の「肥後大津駅から車で約30分」が、甲佐町からの時間として合うか未確認。
- 宇土マリーナ（`uto-marina`）: 松橋ICからの約20分も、住吉町までの時間の可能性がある（手元の資料では決められず残した）。
- 大野川上流（竹田市）（`oita-onogawa-taketa-stream`）: 交通の「湯布院ICから約50分」は、誤っていた住所（直入町長湯）に合わせた時間の可能性がある。
- 富田漁港（`tomita-fishing-port`）: 交通の「宮崎駅から約20分・宮崎西ICから約15分」は、宮崎市北部の港としての時間の可能性がある。
- 宮崎・サンマリンスタジアム前海岸（`miyazaki-sunmarine-kaigan-s8`）: 交通の「宮崎駅から車で約10分」は、約4.5km北の前の座標に合わせた時間の可能性がある。
- 北郷・広渡川（`hirotogawa-kitago-w6`）: 「鬼の洗濯板に流れ込む清流」は資料で確かめられておらず、残すかの判断が要る。
- 川内川（`sendaigawa-river-kagoshima`）: 「中流の曽木の滝」の文は川全体の紹介としては読めるので残したが、下流の薩摩川内市の場所からは離れている。残すかの判断が要る。
