import type { PrefBanEntry } from "./types";

/** 福島県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/fukushima.md */
const CONFIRMED = "2026-12-31";

export const FUKUSHIMA_ENTRIES: Record<string, PrefBanEntry> = {
  // 新地町釣師浜漁港
  "shinchi-tsurushihama-gyoko": {
    fishingBan: {
      scope: "full",
      reason: "福島県の相馬港湾建設事務所は、管内の漁港で転落防止柵のある決まった釣り場の外を釣り禁止区域とし、看板を立てています。防波堤も立入禁止です。釣師浜漁港に柵つきの釣り場があるという案内は見つかっていません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/uploaded/life/842638_2448259_misc.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/gyokoujouhou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "福島県の北端、新地町にある釣師浜漁港です。福島県は、転落防止柵のある決まった釣り場の外を釣り禁止区域とし、防波堤も立入禁止にしています。県が釣りができる場所として公表しているのは、相馬港と松川浦漁港の周辺の一部だけなので、県の釣りマップで確かめてください。",
  },
  // 新地漁港
  "shinchi-gyokou6": {
    fishingBan: {
      scope: "full",
      reason: "福島県の相馬港湾建設事務所は、管内の漁港で転落防止柵のある決まった釣り場の外を釣り禁止区域とし、看板を立てています。防波堤も立入禁止です。釣師浜漁港に柵つきの釣り場があるという案内は見つかっていません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/uploaded/life/842638_2448259_misc.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/gyokoujouhou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "福島県の北端、新地町にある漁港（釣師浜漁港）です。福島県は、転落防止柵のある決まった釣り場の外を釣り禁止区域とし、防波堤も立入禁止にしています。県が釣りができる場所として公表しているのは、相馬港と松川浦漁港の周辺の一部だけなので、県の釣りマップで確かめてください。",
  },
  // 鹿島漁港北堤防
  "kashima-fuku-north-breakwater-a11": {
    fishingBan: {
      scope: "full",
      reason: "福島県の相馬港湾建設事務所は、管内の漁港で転落防止柵のある決まった釣り場の外を釣り禁止区域とし、看板を立てています。防波堤も立入禁止です。鹿島区にある漁港は真野川漁港で、ここに柵つきの釣り場があるという案内は見つかっていません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/uploaded/life/842638_2448259_misc.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/gyokoujouhou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "南相馬市鹿島区の漁港（真野川漁港）にある北側の堤防です。福島県は、転落防止柵のある決まった釣り場の外を釣り禁止区域とし、防波堤も立入禁止にしています。県が釣りができる場所として公表しているのは、相馬港と松川浦漁港の周辺の一部だけなので、県の釣りマップで確かめてください。",
  },
  // 久之浜港外堤防
  "hisanohama-outer-breakwater-a11": {
    fishingBan: {
      scope: "full",
      reason: "福島県は、久之浜港の防波堤を立入禁止とし、転落の危険があるとして絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。外側の堤防も防波堤にあたるため、釣りはできません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "いわき市北部の久之浜港にある外側の堤防です。福島県は、高潮や強風、津波などで海に転落する危険があるとして、久之浜港の防波堤を立入禁止にしています。堤防には入らないでください。いわき市内で県が釣り場として案内しているのは、小名浜港の2号ふ頭先端部と、いわきサンマリーナの釣り桟橋です。",
  },
  // いわき市勿来港堤防
  "iwaki-nakoso-breakwater-a12": {
    fishingBan: {
      scope: "full",
      reason: "福島県は、勿来漁港の防波堤を立入禁止とし、転落の危険があるとして絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。この堤防も防波堤にあたるため、釣りはできません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "いわき市の南端、茨城県境に近い勿来漁港の堤防です。福島県は、高潮や強風、津波などで海に転落する危険があるとして、勿来漁港の防波堤を立入禁止にしています。堤防には入らないでください。いわき市内で県が釣り場として案内しているのは、小名浜港の2号ふ頭先端部と、いわきサンマリーナの釣り桟橋です。",
  },
  // いわき市四倉港外堤防
  "iwaki-yotsukura-outer-a12": {
    fishingBan: {
      scope: "full",
      reason: "福島県は、四倉漁港の防波堤を立入禁止とし、転落の危険があるとして絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。外側の堤防も防波堤にあたるため、釣りはできません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "いわき市の四倉漁港にある外側の堤防です。福島県は、高潮や強風、津波などで海に転落する危険があるとして、四倉漁港の防波堤を立入禁止にしています。堤防には入らないでください。いわき市内で県が釣り場として案内しているのは、小名浜港の2号ふ頭先端部と、いわきサンマリーナの釣り桟橋です。",
  },
  // いわき市江名港北堤防
  "iwaki-ena-north-breakwater-a12": {
    fishingBan: {
      scope: "full",
      reason: "福島県は、江名港の防波堤を立入禁止とし、転落の危険があるとして絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。北側の堤防も防波堤にあたるため、釣りはできません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "いわき市の江名港にある北側の堤防です。福島県は、高潮や強風、津波などで海に転落する危険があるとして、江名港の防波堤を立入禁止にしています。堤防には入らないでください。いわき市内で県が釣り場として案内しているのは、小名浜港の2号ふ頭先端部と、いわきサンマリーナの釣り桟橋です。",
  },
  // いわき市中之作港内堤防
  "iwaki-nakanosaku-inner-a12": {
    fishingBan: {
      scope: "full",
      reason: "福島県は、中之作港の防波堤を立入禁止とし、転落の危険があるとして絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。港内の堤防も防波堤にあたるため、釣りはできません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "いわき市の中之作港にある港内の堤防です。福島県は、高潮や強風、津波などで海に転落する危険があるとして、中之作港の防波堤を立入禁止にしています。堤防には入らないでください。いわき市内で県が釣り場として案内しているのは、小名浜港の2号ふ頭先端部と、いわきサンマリーナの釣り桟橋です。",
  },
  // いわき市久之浜港南堤防
  "iwaki-hisanohama-south-a12": {
    fishingBan: {
      scope: "full",
      reason: "福島県は、久之浜港の防波堤を立入禁止とし、転落の危険があるとして絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。南側の堤防も防波堤にあたるため、釣りはできません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "いわき市北部の久之浜港にある南側の堤防です。福島県は、高潮や強風、津波などで海に転落する危険があるとして、久之浜港の防波堤を立入禁止にしています。堤防には入らないでください。いわき市内で県が釣り場として案内しているのは、小名浜港の2号ふ頭先端部と、いわきサンマリーナの釣り桟橋です。",
  },
  // 新地町釣師浜堤防
  "shinchi-tsurushihama-breakwater-a12": {
    fishingBan: {
      scope: "full",
      reason: "福島県の相馬港湾建設事務所は、管内の漁港で転落防止柵のある決まった釣り場の外を釣り禁止区域とし、看板を立てています。防波堤も立入禁止です。釣師浜漁港に柵つきの釣り場があるという案内は見つかっていません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/uploaded/life/842638_2448259_misc.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/gyokoujouhou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "新地町の釣師浜漁港にある堤防です。福島県は、転落防止柵のある決まった釣り場の外を釣り禁止区域とし、防波堤も立入禁止にしています。県が釣りができる場所として公表しているのは、相馬港と松川浦漁港の周辺の一部だけなので、県の釣りマップで確かめてください。",
  },
  // いわき市小浜漁港堤防
  "iwaki-kohama-breakwater-a12": {
    fishingBan: {
      scope: "full",
      reason: "福島県は、小浜漁港の防波堤を立入禁止とし、転落の危険があるとして絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。この堤防も防波堤にあたるため、釣りはできません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "いわき市小浜町にある小浜漁港の堤防です。福島県は、高潮や強風、津波などで海に転落する危険があるとして、小浜漁港の防波堤を立入禁止にしています。堤防には入らないでください。いわき市内で県が釣り場として案内しているのは、小名浜港の2号ふ頭先端部と、いわきサンマリーナの釣り桟橋です。",
  },
  // いわき市豊間漁港堤防
  "iwaki-toyoma-breakwater-a13": {
    fishingBan: {
      scope: "full",
      reason: "福島県は、豊間漁港の防波堤を立入禁止とし、転落の危険があるとして絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。この堤防も防波堤にあたるため、釣りはできません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "いわき市の豊間漁港にある堤防です。福島県は、高潮や強風、津波などで海に転落する危険があるとして、豊間漁港の防波堤を立入禁止にしています。堤防には入らないでください。いわき市内で県が釣り場として案内しているのは、小名浜港の2号ふ頭先端部と、いわきサンマリーナの釣り桟橋です。",
  },
  // いわき市久之浜漁港内堤防
  "iwaki-hisanohama-inner-a13": {
    fishingBan: {
      scope: "full",
      reason: "福島県は、久之浜漁港の防波堤を立入禁止とし、転落の危険があるとして絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。港内の堤防も防波堤にあたるため、釣りはできません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "いわき市北部の久之浜漁港にある港内の堤防です。福島県は、高潮や強風、津波などで海に転落する危険があるとして、久之浜漁港の防波堤を立入禁止にしています。堤防には入らないでください。いわき市内で県が釣り場として案内しているのは、小名浜港の2号ふ頭先端部と、いわきサンマリーナの釣り桟橋です。",
  },
  // いわき市四倉漁港北堤防
  "iwaki-yotsukura-north-breakwater-a13": {
    fishingBan: {
      scope: "full",
      reason: "福島県は、四倉漁港の防波堤を立入禁止とし、転落の危険があるとして絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。北側の堤防も防波堤にあたるため、釣りはできません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "いわき市の四倉漁港にある北側の堤防です。福島県は、高潮や強風、津波などで海に転落する危険があるとして、四倉漁港の防波堤を立入禁止にしています。堤防には入らないでください。いわき市内で県が釣り場として案内しているのは、小名浜港の2号ふ頭先端部と、いわきサンマリーナの釣り桟橋です。",
  },
  // 南相馬市鹿島港南堤防
  "minamisoma-kashima-south-a13": {
    fishingBan: {
      scope: "full",
      reason: "福島県の相馬港湾建設事務所は、管内の漁港で転落防止柵のある決まった釣り場の外を釣り禁止区域とし、看板を立てています。防波堤も立入禁止です。鹿島区にある漁港は真野川漁港で、ここに柵つきの釣り場があるという案内は見つかっていません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/uploaded/life/842638_2448259_misc.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/gyokoujouhou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "南相馬市鹿島区の漁港（真野川漁港）にある南側の堤防です。福島県は、転落防止柵のある決まった釣り場の外を釣り禁止区域とし、防波堤も立入禁止にしています。県が釣りができる場所として公表しているのは、相馬港と松川浦漁港の周辺の一部だけなので、県の釣りマップで確かめてください。",
  },
  // いわき市江名港南堤防
  "iwaki-ena-south-breakwater-a13": {
    fishingBan: {
      scope: "full",
      reason: "福島県は、江名港の防波堤を立入禁止とし、転落の危険があるとして絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。南側の堤防も防波堤にあたるため、釣りはできません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "いわき市の江名港にある南側の堤防です。福島県は、高潮や強風、津波などで海に転落する危険があるとして、江名港の防波堤を立入禁止にしています。堤防には入らないでください。いわき市内で県が釣り場として案内しているのは、小名浜港の2号ふ頭先端部と、いわきサンマリーナの釣り桟橋です。",
  },
  // いわき市久之浜漁港
  "iwaki-hisanohama-port": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、久之浜漁港の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※久之浜漁港の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。いわき市の北部にある漁港です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
  // いわき市四倉漁港
  "iwaki-yotsukura-port": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、四倉漁港の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※四倉漁港の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。いわき市の北部、道の駅よつくら港のとなりにある漁港です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
  // いわき市勿来港
  "iwaki-nakoso-port": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、勿来漁港の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※勿来漁港の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。福島県の南の端、茨城県との境に近い漁港です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
  // 請戸漁港
  "ukedo-gyokou": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の相馬港湾建設事務所は、相馬港と管内の漁港で、転落防止柵のある区域以外を釣り禁止区域とし、看板を立てたと公表しています（2020年8月）。公表の文に請戸漁港の名前はありません。防波堤は県の図で立入禁止です。請戸川の河口から半径550m以内の海は、9月1日から翌年5月31日まで採捕も禁止です。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/uploaded/life/842638_2448259_misc.pdf", "https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html", "https://www.pref.fukushima.lg.jp/sec/41390a/gyokoujouhou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※県は、管内の漁港では転落防止柵のある区域の外を釣り禁止にしています。防波堤は立入禁止です。請戸漁港に柵のある釣り場があるという案内は見つかっていないので、現地の看板で確かめてください。浪江町の漁港です。",
    limitedAccess: true,
  },
  // 勿来海岸
  "nakoso-kaigan6": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の漁業調整規則で、鮫川の河口中央から半径550m以内の海では、9月1日から翌年5月31日まで、魚を含む水産動植物の採捕が禁止されています。釣りを除く決まりはありません。錦町の砂浜は北の端がこの河口に接しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html", "https://www.pref.fukushima.lg.jp/uploaded/attachment/694376.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※砂浜の北の端にある鮫川の河口では、河口中央から半径550m以内の海で、9月1日から翌年5月31日まで釣りを含む採捕が禁止です。この期間は河口から離れた砂浜を利用してください。いわき市の南部、茨城県との境に近い砂浜です。ヒラメやマゴチが狙えます。",
  },
  // 江名港
  "ena-kou": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、江名港の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※江名港の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。いわき市にある、太平洋に面した漁港です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
  // 中之作港
  "nakanosaku-kou": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、中之作港の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※中之作港の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。いわき市にある、太平洋に面した港です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
  // 四倉港
  "yotsukura-kou": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、四倉漁港の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※四倉漁港の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。いわき市の北部、道の駅よつくら港のとなりにある港です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
  // 富岡漁港
  "tomioka-gyokou6": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の相馬港湾建設事務所は、相馬港と管内の漁港で、転落防止柵のある区域以外を釣り禁止区域とし、看板を立てたと公表しています（2020年8月）。公表の文に富岡漁港の名前はありません。防波堤は県の図で立入禁止です。富岡川の河口から半径550m以内の海は、9月1日から翌年5月31日まで採捕も禁止です。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/uploaded/life/842638_2448259_misc.pdf", "https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html", "https://www.pref.fukushima.lg.jp/sec/41390a/gyokoujouhou.html", "https://uosoku.com/home/touhoku/fukushima/tomiokag/"],
      confirmedAt: CONFIRMED,
    },
    description: "※県は、管内の漁港では転落防止柵のある区域の外を釣り禁止にしています。防波堤は立入禁止です。富岡漁港に柵のある釣り場があるという案内は見つかっていないので、現地の看板で確かめてください。富岡町の太平洋に面した漁港です。",
    limitedAccess: true,
  },
  // 久之浜港
  "hisanohama-kou": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、久之浜港の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※久之浜港の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。いわき市の北部にある港です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
  // 松川浦漁港
  "matsukawa-ura-gyokou-e8": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の相馬港湾建設事務所は、松川浦漁港で防波堤を立入禁止とし、転落防止柵のある区域の外を釣り禁止区域にしています。県の釣りマップを読んだ釣りサイトは、釣りができるのは尾浜側と鵜ノ尾岬側の航路護岸で、漁港の岸壁は禁止と伝えています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html", "https://hama-angler.com/archives/38130"],
      confirmedAt: CONFIRMED,
    },
    description: "※松川浦漁港の防波堤は立入禁止で、漁港の岸壁にも釣り禁止区域があります。釣りは、県の釣りマップで釣り可能区域になっている航路沿いの護岸などに限り、現地の看板も確かめてください。相馬市の、松川浦に面した漁港です。釣りができる区域では、夏から初冬はハゼ、秋から春はカレイが狙えます。",
    limitedAccess: true,
  },
  // 南相馬鹿島漁港
  "minamisoma-kashima-e8": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の相馬港湾建設事務所は、相馬港と管内の漁港で、転落防止柵のある区域以外を釣り禁止区域とし、看板を立てたと公表しています（2020年8月）。鹿島区にある真野川漁港の名前は、公表の文にはありません。防波堤は県の図で立入禁止です。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/uploaded/life/842638_2448259_misc.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/gyokoujouhou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※県は、管内の漁港では転落防止柵のある区域の外を釣り禁止にしています。防波堤は立入禁止です。鹿島区の真野川漁港に柵のある釣り場があるという案内は見つかっていないので、現地の看板で確かめてください。南相馬市の太平洋沿いにあります。",
    limitedAccess: true,
  },
  // いわき小浜漁港
  "iwaki-kohama-gyokou-e8": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、小浜漁港の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※小浜漁港の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。いわき市の南部にある、太平洋に面した小さな漁港です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
  // 南相馬原町海岸
  "minamisoma-haramachi-kaigan-e8": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の漁業調整規則で、新田川の河口中央から半径550m以内の海では、9月1日から翌年5月31日まで、魚を含む水産動植物の採捕が禁止されています。北泉から続く海岸の南の端が、この河口にあたります。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html", "https://www.pref.fukushima.lg.jp/uploaded/attachment/694376.pdf"],
      confirmedAt: CONFIRMED,
    },
    description: "※海岸の南側にある新田川の河口では、河口中央から半径550m以内の海で、9月1日から翌年5月31日まで釣りを含む採捕が禁止です。この期間は河口から離れた砂浜を利用してください。南相馬市の、太平洋に面した砂浜です。投げ釣りのキスなどが狙えます。波消しブロックの上には乗らないでください。",
  },
  // 勿来漁港・南側
  "nakoso-gyokou-minami-a9": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、勿来漁港の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※勿来漁港の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。福島県の南の端、茨城県との境に近い漁港です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
  // いわき市沼之内漁港
  "iwaki-numanouchi-port-a10": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、豊間漁港の沼之内地区の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※豊間漁港の沼之内地区の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。いわき市にある、太平洋に面した漁港です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
  // 鹿島漁港
  "kashima-fukushima-port-a10": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の相馬港湾建設事務所は、相馬港と管内の漁港で、転落防止柵のある区域以外を釣り禁止区域とし、看板を立てたと公表しています（2020年8月）。鹿島区にある真野川漁港の名前は、公表の文にはありません。防波堤は県の図で立入禁止です。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/uploaded/life/842638_2448259_misc.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/gyokoujouhou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※県は、管内の漁港では転落防止柵のある区域の外を釣り禁止にしています。防波堤は立入禁止です。鹿島区の真野川漁港に柵のある釣り場があるという案内は見つかっていないので、現地の看板で確かめてください。南相馬市鹿島区の漁港です。",
    limitedAccess: true,
  },
  // 豊間漁港
  "toyoma-port-a10": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、豊間漁港の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※豊間漁港の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。いわき市の、塩屋埼灯台に近い漁港です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
  // 小浜漁港（福島）
  "obama-fukushima-port-a10": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、小浜漁港の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※小浜漁港の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。いわき市の南部にある小さな漁港です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
  // 松川浦大橋下
  "matsukawa-ura-ohashi-a11": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の相馬港湾建設事務所は、松川浦漁港で防波堤を立入禁止とし、転落防止柵のある区域の外を釣り禁止区域にしています。県の釣りマップを読んだ釣りサイトは、大橋のたもと付近の尾浜側の航路護岸は釣りができると伝えています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html", "https://hama-angler.com/archives/38130"],
      confirmedAt: CONFIRMED,
    },
    description: "※大橋の周りは松川浦漁港の一帯で、柵のある決まった区域の外は釣り禁止、防波堤は立入禁止です（福島県）。県の釣りマップで釣り可能区域を確かめ、その中で竿を出してください。松川浦の入口にかかる大橋の下です。潮の流れが速い場所です。",
    limitedAccess: true,
  },
  // 勿来漁港
  "nakoso-port-a11": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、勿来漁港の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※勿来漁港の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。福島県の南の端、茨城県との境に近い漁港です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
  // 南相馬市鹿島港堤防
  "minamisoma-kashima-breakwater-a12": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の相馬港湾建設事務所は、相馬港と管内の漁港で、転落防止柵のある区域以外を釣り禁止区域とし、看板を立てたと公表しています（2020年8月）。鹿島区にある真野川漁港の名前は、公表の文にはありません。防波堤は県の図で立入禁止です。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/uploaded/life/842638_2448259_misc.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/gyokoujouhou.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※県は、管内の漁港では転落防止柵のある区域の外を釣り禁止にしています。防波堤は立入禁止です。鹿島区の真野川漁港に柵のある釣り場があるという案内は見つかっていないので、現地の看板で確かめてください。南相馬市の鹿島区にあります。",
    limitedAccess: true,
  },
  // 相馬市相馬港6号埠頭
  "soma-rokugou-wharf-a12": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の相馬港湾建設事務所は、相馬港を関係者以外立入禁止とし、転落防止柵のある決まった釣り場の外を釣り禁止区域にしています。県の釣りマップにふ頭の岸壁は載っていません。「6号埠頭」という名前の場所は、県の案内では確かめられていません。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※相馬港は、県が釣りを認めた区域の外は釣り禁止です。ふ頭の岸壁は、釣りができる区域に入っていません。釣りは釣り桟橋など、県の釣りマップにある場所だけでできます。相馬港のふ頭として登録されている場所です。",
    limitedAccess: true,
  },
  // 相馬市松川浦新漁港
  "soma-matsukawa-shinko-a13": {
    fishingBan: {
      scope: "partial",
      reason: "福島県の相馬港湾建設事務所は、松川浦漁港で防波堤を立入禁止とし、転落防止柵のある区域の外を釣り禁止区域にしています。県の釣りマップを読んだ釣りサイトは、釣りができるのは尾浜側と鵜ノ尾岬側の航路護岸で、漁港の岸壁は禁止と伝えています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf", "https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html", "https://hama-angler.com/archives/38130"],
      confirmedAt: CONFIRMED,
    },
    description: "※松川浦漁港の防波堤は立入禁止で、漁港の岸壁にも釣り禁止区域があります。釣りは、県の釣りマップで釣り可能区域になっている航路沿いの護岸などに限り、現地の看板も確かめてください。相馬市の松川浦にある漁港です。",
    limitedAccess: true,
  },
  // いわき市中之作港岸壁
  "iwaki-nakanosaku-quay-a13": {
    fishingBan: {
      scope: "partial",
      reason: "福島県は、中之作港の防波堤を立入禁止とし、絶対に入らないよう求めています（2025年6月現在の立入禁止マップ）。県の小名浜港湾建設事務所は、港湾・漁港で釣りができるのは指定された場所だけと案内しています。",
      sourceUrls: ["https://www.pref.fukushima.lg.jp/uploaded/attachment/701838.pdf", "https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html"],
      confirmedAt: CONFIRMED,
    },
    description: "※中之作港の防波堤は立入禁止です（福島県）。県は、釣りができるのは指定された場所だけと案内しています。岸壁でも、現地の看板を確かめ、分からないときは釣りを控えてください。いわき市の中之作港にある岸壁です。小名浜港の2号ふ頭の先端や、いわきサンマリーナの釣り桟橋は、釣り場として案内されています。",
    limitedAccess: true,
  },
};
