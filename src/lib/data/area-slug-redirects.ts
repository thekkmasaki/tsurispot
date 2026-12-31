/**
 * 市区町村名の読み取りを直して1つの市・町にまとまり、単独のページでなくなった /area/[slug]（旧slug → まとめ先のslug）。
 * next.config.ts から読むため、釣り場データを import しないこと。
 */
export const AREA_SLUG_REDIRECTS: Record<string, string> = {
  // 蒲郡市が「市竹島町」「市三谷町」「市海陽町」「市形原町」に割れていた分
  "aichi-gamagori-takeshima-a9": "aichi-mikawa",
  "aichi-gamagori-mikawawan-central-s12": "aichi-mikawa",
  "aichi-mikawa-gamagori": "aichi-mikawa",
  "aichi-nishio-isshiki-s11": "aichi-mikawa",
  // 名前が「八丈島八丈町」「〒322-02 栃木県鹿沼市」のように崩れ、正しいページと分かれていた分
  "tokyo-hachijojima-s12": "tokyo-hachijojima-s9",
  "tochigi-oashigawa-fc": "tochigi-oashigawa-kanuma-s9",
  "shiga-biwako-south": "shiga-biwako-south-k8",
  "ehime-sadamisaki": "ehime-sadamisaki-ikata-c8",
};
