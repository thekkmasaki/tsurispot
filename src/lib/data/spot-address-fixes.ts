/**
 * 文字が崩れていた住所の直し（重複統合後の slug → 正しい住所）。spots.ts で最後に当てる。
 *
 * 2026-12-31 に全スポットの住所を調べ、郵便番号や県名が途中に2回入る・英語の地名や道路の名前が
 * 混ざる・県名がない、などの崩れを洗い出した。日本郵便の郵便番号データで町名まで一致したもの、
 * または公式ページで所在地を確かめられたものだけを載せる（番地は元の住所にあった分だけ残す）。
 */
export const spotAddressFixes: Record<string, string> = {
  "biwako-otsu-port": "〒520-0047 滋賀県大津市浜大津5丁目",
  "biwako-hamaotsu": "〒520-0047 滋賀県大津市浜大津5丁目",
  "sakaiminato-gaiko": "〒684-0034 鳥取県境港市昭和町",
  "okawa-port": "〒413-0301 静岡県賀茂郡東伊豆町大川",
  "sadamisaki-misaki-port": "〒796-0801 愛媛県西宇和郡伊方町三崎",
  "ishigaki-port": "〒907-0012 沖縄県石垣市美崎町",
  "fujikawa-kakou": "〒421-3203 静岡県静岡市清水区蒲原",
  "himakajima-nishi-teibo": "〒470-3504 愛知県知多郡南知多町日間賀島西浜13",
  "himakajima-gyoko": "〒470-3504 愛知県知多郡南知多町日間賀島西浜13",
  "tenjingawa-kakou": "〒682-0722 鳥取県東伯郡湯梨浜町はわい長瀬",
  "tochigi-oashigawa-fc-village": "〒322-0256 栃木県鹿沼市下沢1037",
  "nagasaki-port": "〒850-0951 長崎県長崎市国分町3-30",
  "hamamura-port": "〒689-0357 鳥取県鳥取市気高町八束水2706-38",
  "chikura-port": "〒295-0021 千葉県南房総市千倉町平舘763-11",
  "iwaki-hisanohama-port": "〒979-0333 福島県いわき市久之浜町久之浜館ノ山9",
  "bikuni-gyoko": "〒046-0201 北海道積丹郡積丹町大字美国町",
  "oda-shizuma-port": "〒694-0031 島根県大田市静間町188-45",
  "yashima-higashi-gogan-a13": "〒761-0111 香川県高松市屋島東町",
  "amakusa-shimoda-onsen-a13": "〒863-2803 熊本県天草市天草町下田北",
  "niyodogawa-lower-unagi": "〒781-2110 高知県吾川郡いの町",
  // 国土交通省のクルーズ港の案内（秋田港・下田港）、愛知県の景観資源の一覧（大浜漁港）で町名を確認
  "akita-port": "〒011-0945 秋田県秋田市土崎港西1丁目",
  "shimoda-port": "〒415-0015 静岡県下田市外ヶ岡19",
  "ohama-gyoko-aichi": "〒447-0849 愛知県碧南市築山町",
};
