import type { PrefBanEntry } from "./types";

/** 島根県。調べた範囲と、見つからなかった場所は docs/fishing-ban-pref/shimane.md */
const CONFIRMED = "2026-12-31";

export const SHIMANE_ENTRIES: Record<string, PrefBanEntry> = {
  // 七類港
  "shichirui-kou-w6": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、七類港ではフェリー乗り場のある南側の岸壁が立入禁止・釣り禁止とされ、釣りは乗り場から離れた東側と西側で行われています。島根県の公式ページに釣りの制限の記載はありません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/cyuu/shimane/nana/", "https://c.turihiroba.com/turiba1/simanesitiruikou.html"],
      sourceNote: "釣りサイト2つの記述です（日付の記載なし）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※七類港のフェリー乗り場のまわりの岸壁は、立入禁止・釣り禁止との情報があります。乗り場には近づかず、範囲は現地の看板で確かめてください。島根県松江市美保関町七類にある場所です。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 松江市片江漁港
  "matsue-katae-port": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、片江漁港の西側の波止には立入禁止の掲示があります。松江市が管理する漁港ですが、市の公式ページに釣りの制限の記載はありません。",
      basis: "unofficial",
      sourceUrls: ["https://uosoku.com/home/cyuu/shimane/kataeg/", "https://xn--nbk170jyl2b.net/shimane/"],
      sourceNote: "釣りサイト2つの記述です（まとめは2026年10月で『一部禁止』とだけ記載）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※片江漁港の西側の波止には、立入禁止の掲示があるとの情報があります。掲示のある波止には入らず、範囲は現地で確かめてください。松江市美保関町片江の漁港。境水道と美保湾の間に位置し、潮通しが非常に良い。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 浜田漁港マリン大橋下
  "hamada-marine-ohashi": {
    fishingBan: {
      scope: "partial",
      reason: "浜田市観光協会によると、浜田漁港のマリン大橋では、2026年7月13日から2027年2月26日まで橋脚の補強工事が行われ、一部に立ち入れない場所があります。釣りそのものを禁止する記載はありません。",
      basis: "unofficial",
      sourceUrls: ["https://kankou-hamada.or.jp/guidepost/6461"],
      sourceNote: "浜田市観光協会の観光案内による情報です。工事をする島根県などの発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※マリン大橋の橋脚の工事で、2027年2月26日まで一部が立入禁止です。工事の囲いの中には入らず、釣りができる場所は現地の案内で確かめてください。浜田市の浜田漁港・マリン大橋の橋脚周辺。出かける前に、管理者の最新の案内も確かめておくと安心です。",
  },
  // 十六島鼻
  "upurui-hana": {
    fishingBan: {
      scope: "partial",
      reason: "十六島の磯は海苔の産地で、毎年11月から3月まで、海苔の漁のため立入禁止になると、釣具店のかめや釣具と釣りサイトが伝えています。4月から10月は釣りができるとされます。漁協や市の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://kameya-choka.com/sanin/archives/416420", "https://uosoku.com/shimane-iso/", "https://uosoku.com/home/cyuu/shimane/urupi/"],
      sourceNote: "釣具店の案内（2022年4月、漁業者への確認を含む）と釣りサイトの記述です。漁協や市の公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※十六島の磯は、海苔の漁のため11月から3月まで立入禁止との情報があります。10月から始まった年もあります。冬は入らず、ほかの時期もロープや看板を確かめてください。出雲市の十六島（うっぷるい）鼻は磯釣りの名ポイント。",
  },
  // 三隅港
  "misumi-kou-shimane-w6": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、三隅港にある中国電力三隅発電所の石炭を揚げる岸壁などを、国際船が使う保安対象の埠頭施設として公表しています。釣りサイトは、発電所の防波堤（火電波止）の付け根が立入禁止で、渡船で渡ると伝えています。",
      sourceUrls: ["https://www.mlit.go.jp/common/001404145.pdf", "https://www.pa.cgr.mlit.go.jp/pdf/hoan.pdf", "https://uosoku.com/home/cyuu/shimane/misumi/"],
      confirmedAt: CONFIRMED,
    },
    description: "※三隅発電所の岸壁は関係者以外立入禁止です。発電所の長い防波堤（火電波止）も、陸からは立入禁止との情報があります。フェンスの中には入らないでください。島根県浜田市三隅町にある場所です。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 浜田市・三隅港大堤防
  "hamada-misumi-kou-ooteibou": {
    fishingBan: {
      scope: "partial",
      reason: "国土交通省は、三隅港にある中国電力三隅発電所の石炭を揚げる岸壁などを、国際船が使う保安対象の埠頭施設として公表しています。釣りサイトは、発電所の防波堤（火電波止）の付け根が立入禁止で、渡船で渡ると伝えています。",
      sourceUrls: ["https://www.mlit.go.jp/common/001404145.pdf", "https://www.pa.cgr.mlit.go.jp/pdf/hoan.pdf", "https://uosoku.com/home/cyuu/shimane/misumi/"],
      confirmedAt: CONFIRMED,
    },
    description: "※三隅発電所の岸壁は関係者以外立入禁止です。発電所の長い防波堤（火電波止）も、陸からは立入禁止との情報があります。フェンスの中には入らないでください。三隅火力発電所の温排水が流れ込む三隅港の大堤防。ごみは持ち帰り、車は決められた場所に止めてください。",
    limitedAccess: true,
  },
  // 出雲市・河下港堤防
  "izumo-kawashimo-kou": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、河下港では関係者以外立入禁止の場所があり、砕石の積み場の前の岸壁は釣り禁止とされます。島根県（出雲県土整備事務所）が管理する港ですが、公式ページに釣りの制限の記載はありません。",
      basis: "unofficial",
      sourceUrls: ["https://umi-sanin.com/fishingmap/kawashimo/", "https://uosoku.com/izumo/"],
      sourceNote: "釣りサイト2つの記述です（日付の記載なし）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※河下港は、砕石の積み場の前の岸壁など、立入禁止・釣り禁止の場所があるとの情報があります。範囲ははっきりしていないため、現地の看板で確かめてください。神戸川河口に位置する河下港。入れる場所でも、作業中の人や船を優先してください。",
    limitedAccess: true,
  },
  // 石見畳ヶ浦
  "iwami-tatamigaura-w6": {
    fishingBan: {
      scope: "partial",
      reason: "浜田市観光協会によると、石見畳ヶ浦では、事故を防ぐため、2024年1月17日から『めがね橋』が通行禁止になっています。畳ヶ浦は国の天然記念物です。釣りを禁止する記載は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://kankou-hamada.or.jp/guidepost/6219"],
      sourceNote: "浜田市観光協会の観光案内による情報です。市の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※石見畳ヶ浦の『めがね橋』は、事故防止のため通行禁止です。その先へは渡らず、国の天然記念物なので岩や化石を傷つけないでください。浜田市にある天然記念物の奇岩海岸。独特の地形が魚の隠れ家となり、磯釣りで根魚やチヌが狙える。地質学的にも貴重な場所での釣りは格別。",
  },
  // 十六島風車公園下
  "upurui-fusha-shimane-w7": {
    fishingBan: {
      scope: "partial",
      reason: "十六島の磯は海苔の産地で、毎年11月から3月まで、海苔の漁のため立入禁止になると、釣具店のかめや釣具と釣りサイトが伝えています。4月から10月は釣りができるとされます。漁協や市の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://kameya-choka.com/sanin/archives/416420", "https://uosoku.com/shimane-iso/", "https://uosoku.com/home/cyuu/shimane/urupi/"],
      sourceNote: "釣具店の案内（2022年4月、漁業者への確認を含む）と釣りサイトの記述です。漁協や市の公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※十六島の磯は、海苔の漁のため11月から3月まで立入禁止との情報があります。10月から始まった年もあります。冬は入らず、ほかの時期もロープや看板を確かめてください。出雲市十六島町の風力発電所下にある海岸。",
  },
  // 十六島鼻磯
  "uppurui-iso-a11": {
    fishingBan: {
      scope: "partial",
      reason: "十六島の磯は海苔の産地で、毎年11月から3月まで、海苔の漁のため立入禁止になると、釣具店のかめや釣具と釣りサイトが伝えています。4月から10月は釣りができるとされます。漁協や市の公式の発表は見つかっていません。",
      basis: "unofficial",
      sourceUrls: ["https://kameya-choka.com/sanin/archives/416420", "https://uosoku.com/shimane-iso/", "https://uosoku.com/home/cyuu/shimane/urupi/"],
      sourceNote: "釣具店の案内（2022年4月、漁業者への確認を含む）と釣りサイトの記述です。漁協や市の公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※十六島の磯は、海苔の漁のため11月から3月まで立入禁止との情報があります。10月から始まった年もあります。冬は入らず、ほかの時期もロープや看板を確かめてください。出雲市十六島町、日本海に突き出た磯のフカセ釣り場。10月〜5月がグレ（メジナ）の本番で、朝マヅメに沖向きの潮を釣るフカセ釣りが定石。4〜11月はチヌも有望で、春の乗っ込み期が狙い目になる。冬の十六島海苔で知られる岩場が続くエリアで、駐車スペースは磯付近に限られる。トイレ・コンビニはなく、磯靴やライフジャケットなど装備と安全対策を整えて臨みたい。出雲市内から車で約30分。波気のある日は磯に上がらない判断も大切だ。",
  },
  // 河下漁港
  "kawashimo-gyokou-a13": {
    fishingBan: {
      scope: "partial",
      reason: "釣りサイトによると、河下港では関係者以外立入禁止の場所があり、砕石の積み場の前の岸壁は釣り禁止とされます。島根県（出雲県土整備事務所）が管理する港ですが、公式ページに釣りの制限の記載はありません。",
      basis: "unofficial",
      sourceUrls: ["https://umi-sanin.com/fishingmap/kawashimo/", "https://uosoku.com/izumo/"],
      sourceNote: "釣りサイト2つの記述です（日付の記載なし）。公式の発表は確認できていません。",
      confirmedAt: CONFIRMED,
    },
    description: "※河下港は、砕石の積み場の前の岸壁など、立入禁止・釣り禁止の場所があるとの情報があります。範囲ははっきりしていないため、現地の看板で確かめてください。出雲市大社町の漁港で日御碕方面への入口にある。出かける前に、管理者の最新の案内も確かめておくと安心です。",
    limitedAccess: true,
  },
  // 波子海水浴場
  "hashiko-beach-shimane": {
    fishingLimit: {
      label: "海水浴の時期は釣り場所の制限あり",
      reason: "石見海浜公園は、公園で釣りはできるものの専用の釣り場はなく、海水浴シーズンには釣りの場所を制限することがあると案内しています。くわしくは電話で問い合わせるよう求めています。",
      sourceUrls: ["https://kkisp.jp/qa/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 石見海浜公園
  "iwami-kaihin-koen-w7": {
    fishingLimit: {
      label: "海水浴の時期は釣り場所の制限あり",
      reason: "石見海浜公園は、公園で釣りはできるものの専用の釣り場はなく、海水浴シーズンには釣りの場所を制限することがあると案内しています。くわしくは電話で問い合わせるよう求めています。",
      sourceUrls: ["https://kkisp.jp/qa/"],
      confirmedAt: CONFIRMED,
    },
  },
  // 波子海岸
  "hashiko-kaigan-c8": {
    fishingLimit: {
      label: "海水浴の時期は釣り場所の制限あり",
      reason: "石見海浜公園は、公園で釣りはできるものの専用の釣り場はなく、海水浴シーズンには釣りの場所を制限することがあると案内しています。くわしくは電話で問い合わせるよう求めています。",
      sourceUrls: ["https://kkisp.jp/qa/"],
      confirmedAt: CONFIRMED,
    },
  },
};
