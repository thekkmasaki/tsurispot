/**
 * 都道府県別の釣りルール・規制データ
 */

export interface SeaFishingRules {
  /** タコ・貝類等の漁業権に関する注意 */
  fishingRightsNotes: string[];
  /** 撒き餌（コマセ）規制 */
  chumRegulation?: string;
  /**
   * 陸（岸壁・堤防・磯）からのまき餌釣りの可否。
   * 船だけを規制する県と、陸にも及ぶ県を機械的に区別するために持つ。
   * chumRegulation は人間向けの説明文で、こちらは判定用。
   */
  chumFromShore?: "allowed" | "area-limited" | "prohibited" | "unknown";
  /** 海面の禁漁期間 */
  closedSeasons: { fish: string; period: string; note?: string }[];
  /** 海面のサイズ制限 */
  sizeLimits: { fish: string; minSize: string }[];
  /** 釣り方の規制（投げ釣り・ルアー等） */
  methodRestrictions: string[];
  /** 釣り禁止・注意区域 */
  restrictedAreas: string[];
  /** その他の海面ルール */
  otherNotes: string[];
}

export interface PrefectureFishingRule {
  prefSlug: string;
  prefName: string;
  /** 遊漁券が必要な主な河川 */
  yugyokenRivers: string[];
  /** 主な禁漁期間情報（内水面） */
  closedSeasons: { fish: string; period: string; note?: string }[];
  /** サイズ制限（内水面） */
  sizeLimits: { fish: string; minSize: string }[];
  /** 特記事項 */
  specialNotes: string[];
  /** 内水面漁業調整規則の管轄機関 */
  authority: string;
  /** 参考情報（公式リンクのテキスト説明） */
  referenceText: string;
  /** 公式ルールページURL */
  referenceUrl?: string;
  /** referenceUrl を当サイトが最後に実アクセスで確認した日（YYYY-MM-DD）。URL追加・再確認時に必ず更新する */
  lastVerified?: string;
  /** 海面の釣りルール */
  seaRules?: SeaFishingRules;
}

/**
 * 共通ルール（全国共通）
 */
export const COMMON_RULES = {
  fishingRights: "漁業権の対象となる貝類・海藻（アワビ、サザエ、ウニ、ナマコ、ワカメ等）の採取は全国的に禁止されています。",
  closedSeason: "渓流魚（ヤマメ、イワナ等）は多くの地域で10月〜翌2月頃が禁漁期間です。アユは概ね10月〜翌5月頃が禁漁です。",
  yugyoken: "河川での釣り（特に淡水域）では遊漁券（入漁券）の購入が必要な場合があります。各漁協に確認してください。",
  sizeLimit: "小さすぎる魚はリリースしましょう。地域の漁業調整規則で定められたサイズ制限がある場合はそちらを優先してください。",
  penalty: "漁業権を侵害した場合、100万円以下の罰金が科される可能性があります（漁業法第197条。2020年12月施行の改正で20万円から引き上げ）。",
};

/**
 * 都道府県別データ
 * 最低限の共通情報 + 都道府県固有の特記事項
 */
export const prefectureFishingRules: PrefectureFishingRule[] = [
  {
    prefSlug: "hokkaido",
    prefName: "北海道",
    yugyokenRivers: ["阿寒湖・阿寒川", "支笏湖（ヒメマス）", "洞爺湖", "朱鞠内湖"],
    closedSeasons: [
      { fish: "サケ・マス", period: "河川での釣りは原則禁止（一部区間で期間限定許可）", note: "サケは河川での採捕が原則禁止。海でのサケ釣りは地域により可。" },
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌3月31日", note: "河川により異なる場合あり" },
      { fish: "アユ", period: "9月〜翌6月（河川による）" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
      { fish: "イワナ", minSize: "15cm" },
    ],
    specialNotes: [
      "北海道ではサケの河川での採捕は原則禁止です。海面でのサケ釣りは一部地域で許可されています。",
      "ヒグマの出没に注意。特に渓流釣りの際は熊鈴や熊スプレーを携帯しましょう。",
      "冬季は結氷する湖沼でのワカサギ釣りが人気ですが、氷の厚さを必ず確認してください。",
    ],
    authority: "北海道",
    referenceText: "北海道の釣り・遊漁に関するルール・マナーは北海道庁の公式ページで確認できます。サケの河口規制、漁業権対象種、禁漁期間など詳細が掲載されています。",
    referenceUrl: "https://www.pref.hokkaido.lg.jp/sr/ggk/ggs/turi-r-m/rule-manner.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "ケガニ（毛ガニ）は全道で漁業権の対象。遊漁者の採捕は禁止されています。",
        "ウニ・アワビ・ナマコは漁業権の対象。採取すると密漁になります。",
        "昆布・ワカメ等の海藻類も漁業権の対象地域が多く、採取は禁止です。",
        "タコは一部海域で漁業権が設定されています。事前に確認してください。",
      ],
      chumFromShore: "unknown",
      closedSeasons: [
        { fish: "サケ", period: "河口から一定距離（概ね500m〜1km）は周年採捕禁止", note: "河口規制。海面でのサケ釣りは地域・時期により可能な場合あり。" },
        { fish: "ケガニ", period: "周年（遊漁者は採捕禁止）", note: "漁業者のみ許可期間に採捕可能" },
      ],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "35cm" },
        { fish: "マガレイ", minSize: "15cm" },
        { fish: "クロソイ", minSize: "20cm" },
      ],
      methodRestrictions: [
        "サケの引っ掛け釣り（スレ掛け）は禁止されています。",
        "河口付近でのサケ・マス釣りは、地域ごとに規制区域が設定されています。",
      ],
      restrictedAreas: [
        "各河川の河口付近は「さけ・ます河口規制」により採捕禁止区域が設定されています。",
        "漁港内の作業区域は立入禁止の場合があります。漁業者の指示に従ってください。",
        "積丹半島の一部磯場は漁業権区域のため、ウニ・アワビの採取は厳禁です。",
      ],
      otherNotes: [
        "冬季の防波堤は積雪・凍結で滑りやすく、落水事故が多発しています。ライフジャケット必須。",
        "ヒグマが海岸にも出没することがあります。特にサケの遡上時期は注意してください。",
        "北海道では釣り場のゴミ問題が深刻化しています。ゴミは必ず持ち帰りましょう。",
      ],
    },
  },
  {
    prefSlug: "aomori",
    prefName: "青森県",
    yugyokenRivers: ["奥入瀬川", "岩木川", "馬淵川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "十和田湖ではヒメマス釣りが有名。遊漁券が必要です。",
      "陸奥湾でのホタテ養殖エリアでの釣りは制限されています。",
    ],
    authority: "青森県",
    referenceText: "青森県の漁業調整規則・海区漁業調整委員会指示は青森県の公式サイトで確認できます。",
    referenceUrl: "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_umituri.html",
    lastVerified: "2026-08-17",
    seaRules: {
      fishingRightsNotes: [
        "ナマコは全域で漁業権の対象。遊漁者の採取は禁止されています。",
        "アワビ・ウニも漁業権の対象地域が多く、採取は密漁となります。",
        "陸奥湾のホタテ・ホヤは養殖漁業権が設定されています。養殖施設周辺での釣りは避けてください。",
        "昆布・ワカメ等の海藻類の採取も禁止区域があります。",
      ],
      chumRegulation:
        "青森県では、東部・西部の海区漁業調整委員会指示により、遊漁のまき餌釣りが県内19地先で禁止されています（青森県公表）。八戸市の鮫町・白銀町・築港街・湊町・新湊・河原木、深浦町の横磯・深浦・広戸・追良瀬は全区域が対象で、その他の地先は一部区域が対象です。この指示は毎年更新される（現行は令和7年4月1日〜令和8年3月31日）ため、最新の区域・条件は青森県の公式ページでご確認ください。",
      chumFromShore: "area-limited",
      closedSeasons: [
        { fish: "ヒラメ", period: "地域により禁漁期間あり", note: "資源保護のため" },
      ],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [
        "陸奥湾内の養殖施設付近での投げ釣りは、養殖ロープに絡まる恐れがあるため自粛が求められています。",
      ],
      restrictedAreas: [
        "大間崎周辺は漁業者のマグロ漁が盛んなエリア。遊漁船の航行ルールを守ってください。",
        "陸奥湾のホタテ養殖区域は船釣りでの進入が制限されています。",
        "八戸港の一部区域は立入禁止です。",
      ],
      otherNotes: [
        "日本海側（深浦・鰺ヶ沢）は冬季の荒波に注意。防波堤からの高波被害が発生しています。",
        "津軽海峡は潮流が速いため、船釣りでは十分な装備と経験が必要です。",
        "釣り場のゴミ問題が深刻です。ゴミは必ず持ち帰りましょう。",
      ],
    },
  },
  {
    prefSlug: "iwate",
    prefName: "岩手県",
    yugyokenRivers: ["北上川", "閉伊川", "気仙川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "三陸海岸での釣りは複雑な岩場が多いため、安全装備を必ず着用しましょう。",
      "内水面でのサクラマス釣りは遊漁券が必要です。",
    ],
    authority: "岩手県",
    referenceText: "岩手県の漁業調整規則・海区漁業調整委員会指示は岩手県の公式サイトで確認できます。",
    referenceUrl: "https://www.pref.iwate.jp/sangyoukoyou/suisan/1035462/index.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "アワビ・ウニは三陸沿岸全域で漁業権の対象。採取は密漁となります。",
        "ナマコの採取も禁止されています。高値で取引されるため密漁の取り締まりが強化されています。",
        "ワカメ・昆布等の海藻類も漁業権の対象。採取は厳禁です。",
        "三陸沿岸の磯場は広範囲に漁業権区域が設定されています。貝類・海藻の採取はしないでください。",
      ],
      chumRegulation:
        "まき餌（コマセ）釣りについて、岩手県の漁業調整規則および海区漁業調整委員会指示では県独自の禁止規定は確認されていません。ただし漁港・港湾施設の管理者が独自にまき餌を禁止している場合があるため、現地の掲示に従ってください。最新の区域・条件は岩手県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [
        "漁港内での投げ釣りは漁業作業の妨げになるため、禁止・自粛が求められている場所があります。",
      ],
      restrictedAreas: [
        "宮古港・釜石港・大船渡港の一部区域は立入禁止です。",
        "三陸沿岸の養殖施設（ワカメ・カキ・ホタテ等）周辺は釣り禁止の場合があります。",
        "震災復旧工事中のエリアは引き続き立入禁止の場所があります。事前に確認してください。",
      ],
      otherNotes: [
        "三陸海岸はリアス式海岸で足場が悪い磯場が多いです。磯靴・ライフジャケットを必ず着用してください。",
        "秋〜冬の三陸沿岸は急な時化に注意。天候の急変に備えましょう。",
        "釣り場周辺の漁具（カゴ・ロープ等）には絶対に触れないでください。",
      ],
    },
  },
  {
    prefSlug: "miyagi",
    prefName: "宮城県",
    yugyokenRivers: ["広瀬川", "名取川", "北上川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "松島湾周辺は漁業権設定区域が多いため、貝類の採取は厳禁です。",
      "仙台湾でのハゼ釣りは秋のシーズンが特に人気。",
    ],
    authority: "宮城県",
    referenceText: "宮城県の漁業調整規則・海区漁業調整委員会指示は宮城県の公式サイトで確認できます。",
    referenceUrl: "https://www.pref.miyagi.jp/soshiki/suishin/umiduri.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "カキ・ワカメ・ノリは養殖漁業権が設定されています。養殖施設に近づかないでください。",
        "アワビ・ウニ・ナマコは漁業権の対象。採取は密漁となります。",
        "ホヤも養殖漁業権の対象地域があります。",
        "松島湾内はほぼ全域に漁業権が設定されています。貝類・海藻の採取は厳禁です。",
      ],
      chumRegulation:
        "まき餌（コマセ）釣りについて、宮城県の漁業調整規則および海区漁業調整委員会指示では県独自の禁止規定は確認されていません。ただし漁港・港湾施設の管理者が独自にまき餌を禁止している場合があるため、現地の掲示に従ってください。最新の区域・条件は宮城県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [
        "松島湾内の養殖施設付近での投げ釣りは禁止されています。",
      ],
      restrictedAreas: [
        "松島湾内は釣り禁止区域が複数設定されています。現地の看板を確認してください。",
        "塩釜港・石巻港の一部区域は関係者以外立入禁止です。",
        "養殖筏周辺（特にカキ・ワカメ養殖エリア）は船釣りでの進入が制限されています。",
      ],
      otherNotes: [
        "仙台湾のハゼ釣りは秋が最盛期。投げ釣りで気軽に楽しめます。",
        "三陸沿岸は複雑な地形のため、磯場では足元に注意してください。",
        "冬季の金華山沖は荒天になりやすいです。船釣りは天候を十分確認してから出港してください。",
      ],
    },
  },
  {
    prefSlug: "akita",
    prefName: "秋田県",
    yugyokenRivers: ["雄物川", "米代川", "子吉川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
      { fish: "サクラマス", period: "河川により制限あり" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "田沢湖ではクニマスの保護のため、釣りに制限がある場合があります。",
      "男鹿半島では磯釣りが盛んですが、荒天時は波浪に注意。",
    ],
    authority: "秋田県",
    referenceText: "秋田県の漁業調整規則・海区漁業調整委員会指示は秋田県の公式サイトで確認できます。",
    referenceUrl: "https://www.pref.akita.lg.jp/pages/archive/1914",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "タコは一部海域で漁業権が設定されています。タコ釣りの可否を事前に確認してください。",
        "アワビ・サザエ・ウニは漁業権の対象。採取は密漁となります。",
        "ワカメ・昆布等の海藻類も漁業権区域があります。",
      ],
      chumRegulation:
        "秋田県では平成29年3月にまき餌釣りが解禁されましたが、海区漁業調整委員会指示により一部の時期・区域では引き続き禁止されています（秋田県公表）。指示は更新されることがあるため、最新の区域・条件は秋田県の公式ページでご確認ください。",
      chumFromShore: "area-limited",
      closedSeasons: [
        { fish: "ハタハタ", period: "産卵期（12月頃）に規制あり", note: "秋田県の県魚。産卵保護のため地域ごとに規制が設けられています。" },
      ],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [
        "男鹿半島の一部磯場では、漁業者との共存のため釣り方に制限がある場合があります。",
      ],
      restrictedAreas: [
        "秋田港・船川港の一部区域は立入禁止です。",
        "男鹿半島の入道崎周辺は断崖絶壁のため、安全上立入りが制限されている磯場があります。",
      ],
      otherNotes: [
        "ハタハタの接岸シーズン（12月前後）は沿岸が大変混雑します。マナーを守って釣りを楽しんでください。",
        "冬季の日本海は荒天が多く、高波に注意が必要です。天気予報を必ず確認してください。",
        "男鹿半島は磯釣りの好ポイントが多数ありますが、滑りやすい岩場が多いため磯靴を着用してください。",
      ],
    },
  },
  {
    prefSlug: "yamagata",
    prefName: "山形県",
    yugyokenRivers: ["最上川", "赤川", "寒河江川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "最上川は東北有数のアユ釣り河川。遊漁券の購入を忘れずに。",
      "庄内地方の海岸での釣りは、冬季の日本海の荒波に注意してください。",
    ],
    authority: "山形県",
    referenceText: "山形県の漁業調整規則・海区漁業調整委員会指示は山形県の公式サイトで確認できます。",
    referenceUrl: "https://www.pref.yamagata.jp/140033/sangyo/nourinsuisangyou/suisan/tyouseikisoku.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "タコは庄内地方の沿岸で漁業権が設定されているエリアがあります。タコ釣りの可否を事前に確認してください。",
        "アワビ・サザエ・ウニは漁業権の対象。採取は密漁となります。",
        "貝類（岩ガキ等）の採取も禁止されている区域があります。",
        "ワカメ等の海藻類の採取も漁業権区域では禁止です。",
      ],
      chumFromShore: "unknown",
      closedSeasons: [],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [],
      restrictedAreas: [
        "酒田港の一部区域は関係者以外立入禁止です。",
        "飛島周辺の磯場は漁業権区域が多いため、貝類・海藻の採取は厳禁です。",
      ],
      otherNotes: [
        "庄内地方（鶴岡・酒田）の海岸は冬季の日本海の荒波に注意が必要です。",
        "庄内浜ではクロダイ（チヌ）やメジナの磯釣りが人気です。",
        "夏季の岩ガキシーズンは地元の漁協から購入しましょう。自分で採取すると密漁になります。",
      ],
    },
  },
  {
    prefSlug: "fukushima",
    prefName: "福島県",
    yugyokenRivers: ["阿武隈川", "只見川", "久慈川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "桧原湖・猪苗代湖でのワカサギ釣り・バス釣りが人気。",
      "一部河川では放射性物質検査の結果に基づく出荷制限・採捕自粛がある場合があります。最新情報を確認してください。",
    ],
    authority: "福島県",
    referenceText: "福島県の漁業調整規則・海区漁業調整委員会指示は福島県の公式サイトで確認できます。",
    referenceUrl: "https://www.pref.fukushima.lg.jp/sec/36490a/suisanjouhou10.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "アワビ・ウニは漁業権の対象。いわき沿岸を含め採取は密漁となります。",
        "ワカメ・昆布等の海藻類も漁業権区域が設定されています。",
        "貝類（ホッキガイ等）の採取も禁止されている区域があります。",
      ],
      chumRegulation:
        "まき餌（コマセ）釣りについて、福島県の漁業調整規則および海区漁業調整委員会指示では県独自の禁止規定は確認されていません。ただし漁港・港湾施設の管理者が独自にまき餌を禁止している場合があるため、現地の掲示に従ってください。最新の区域・条件は福島県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [],
      restrictedAreas: [
        "小名浜港の一部区域は関係者以外立入禁止です。",
        "福島第一原発周辺の海域は引き続き立入制限があります。最新情報を確認してください。",
      ],
      otherNotes: [
        "いわき市の海岸は比較的穏やかで、投げ釣り・サビキ釣りが楽しめます。",
        "一部の魚種では出荷制限が解除されていますが、最新の情報を福島県のサイトで確認してください。",
        "アクアマリンふくしま周辺の小名浜港は釣り場として人気があります。",
      ],
    },
  },
  {
    prefSlug: "ibaraki",
    prefName: "茨城県",
    yugyokenRivers: ["那珂川", "久慈川", "利根川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "那珂川は関東有数のアユ釣り河川です。",
      "大洗海岸・鹿島灘は波が高いことがあるため、サーフでの釣りは安全に注意。",
      "霞ヶ浦でのバス釣りは人気ですが、リリース禁止条例があります。",
    ],
    authority: "茨城県",
    referenceText: "茨城県の漁業調整規則・海区漁業調整委員会指示（まき餌釣りのルールを含む）は茨城県の公式サイトで確認できます。",
    referenceUrl: "https://www.pref.ibaraki.jp/koho/kurashi-qanda/kyoiku-bunka/yoka-recreation/umituri.html",
    lastVerified: "2026-08-17",
    seaRules: {
      fishingRightsNotes: [
        "ハマグリは鹿島灘で漁業権が設定されています。潮干狩りでの採取は密漁となります。",
        "アワビ・サザエは全域で漁業権の対象。採取は厳禁です。",
        "ウニ・ナマコも漁業権区域が設定されています。",
        "ワカメ・ヒジキ等の海藻類の採取も禁止区域があります。",
      ],
      chumRegulation:
        "茨城県の海面では、まき餌釣りは原則として禁止されています（茨城海区漁業調整委員会指示／茨城県公表）。認められているのは「鹿島港魚釣園」（鹿嶋市新浜地先）と「ふれあい公園」（ひたちなか市海門町1丁目地先）の2箇所のみで、1人1日2kgまで、船上からは行えません。この2箇所以外ではサビキ釣り・カゴ釣りはできません。また霞ヶ浦・北浦などの内水面も、霞ケ浦北浦海区漁業調整規則によりまき餌釣りが全面禁止です。最新の区域・条件は茨城県の公式ページでご確認ください。",
      chumFromShore: "prohibited",
      closedSeasons: [],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [
        "まき餌釣りは県の海面では原則禁止で、鹿島港魚釣園とふれあい公園の2箇所でのみ認められています（1人1日2kgまで、船上不可）。",
        "鹿島灘沿岸の一部区域では投げ釣りに制限がある場合があります。現地の看板を確認してください。",
      ],
      restrictedAreas: [
        "大洗港周辺は一部釣り禁止区域があります。立入禁止の看板に従ってください。",
        "鹿島港の南防波堤は立入禁止です（事故多発のため）。",
        "日立港・那珂湊港の一部区域も立入制限があります。",
      ],
      otherNotes: [
        "鹿島灘はヒラメ・マゴチのサーフ釣りで有名ですが、波が高い日が多いため注意が必要です。",
        "大洗海岸はロックフィッシュの好ポイント。秋〜冬はアイナメが狙えます。",
        "鹿島港の南防波堤は過去に多数の死亡事故が発生しています。絶対に立ち入らないでください。",
      ],
    },
  },
  {
    prefSlug: "tochigi",
    prefName: "栃木県",
    yugyokenRivers: ["鬼怒川", "那珂川", "渡良瀬川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "9月20日〜翌2月末日（解禁日は漁協ごとに違い、4月の所もある）" },
      { fish: "アユ", period: "漁協ごとに違う（解禁は6月ごろが多い）" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "内陸県のため海釣りはできませんが、渓流釣り・川釣りが盛んです。",
      "中禅寺湖ではマス類の釣りが楽しめます。特別な遊漁規則があります。",
    ],
    authority: "栃木県",
    referenceText: "栃木県の内水面漁業調整規則は栃木県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.tochigi.lg.jp/g02/suisan/r6gyogyouken.html",
    lastVerified: "2026-12-31",
  },
  {
    prefSlug: "gunma",
    prefName: "群馬県",
    yugyokenRivers: ["利根川", "渡良瀬川", "吾妻川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "9月21日〜翌2月末日" },
      { fish: "アユ", period: "漁協ごとに違う（解禁は6月〜7月上旬が多い）" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "内陸県のため海釣りはできませんが、利根川水系の渓流釣りが有名。",
      "榛名湖でのワカサギ釣り（冬季）やバス釣りが人気。",
    ],
    authority: "群馬県",
    referenceText: "群馬県の内水面漁業調整規則は群馬県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.gunma.jp/page/217085.html",
    lastVerified: "2026-12-31",
  },
  {
    prefSlug: "saitama",
    prefName: "埼玉県",
    yugyokenRivers: ["荒川", "入間川", "秩父の渓流"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "内陸県のため海釣りはできませんが、荒川・秩父エリアの渓流釣りが楽しめます。",
      "荒川水系のバス釣りが人気。一部河川ではリリース禁止の場合あり。",
    ],
    authority: "埼玉県",
    referenceText: "埼玉県の内水面漁業調整規則は埼玉県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.saitama.lg.jp/a0904/kisoku/index.html",
    lastVerified: "2026-08-10",
  },
  {
    prefSlug: "chiba",
    prefName: "千葉県",
    yugyokenRivers: ["養老川", "小櫃川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [
      { fish: "ヒラメ", minSize: "30cm" },
    ],
    specialNotes: [
      "千葉県は外房・内房・東京湾と多彩な海釣りスポットがあります。",
      "九十九里浜でのサーフ釣りは離岸流に注意してください。",
      "アワビ・サザエの採取は漁業権侵害で厳しく取り締まられています。",
    ],
    authority: "千葉県",
    referenceText: "千葉県の漁業調整規則は千葉県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.chiba.lg.jp/suisan/makiesa.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "アワビ・サザエは千葉県全域で漁業権の対象。採取は密漁となり厳しく取り締まられています。",
        "ウニ・ナマコも漁業権の対象です。",
        "テングサ・ヒジキ等の海藻類の採取も禁止区域があります。",
        "ハマグリは九十九里・富津等で漁業権が設定されています。潮干狩り場以外での採取は禁止です。",
      ],
      chumRegulation:
        "千葉県では、陸からのまき餌釣りは必要最小限の量であれば行えますが、船からのまき餌には上限があり、東京湾は1人1日3kgまで、その他の海域は5kgまでとされています（千葉県公表）。また鴨川、勝浦〜御宿、銚子の3地先ではまき餌釣りが禁止されています。最新の区域・条件は千葉県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [
        { fish: "イセエビ", period: "6月1日〜7月31日", note: "産卵保護のための禁漁期間。外房を中心に厳格に運用されています。" },
      ],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
        { fish: "イセエビ", minSize: "体長13cm" },
      ],
      methodRestrictions: [
        "内房の一部海水浴場では夏季の投げ釣りが禁止されています。",
      ],
      restrictedAreas: [
        "館山港・勝浦港の一部区域は立入禁止です。",
        "九十九里浜は離岸流が発生しやすいため、ウェーディングは非常に危険です。",
        "富津岬周辺の干潟は潮干狩り場以外は漁業権区域です。",
      ],
      otherNotes: [
        "外房はヒラメ・マダイ・青物の好釣り場が多数あります。磯場では磯靴・ライフジャケットを着用してください。",
        "内房は穏やかな海域でファミリーフィッシングに最適。アジ・イワシのサビキ釣りが人気です。",
        "千葉県では漁業権侵害の取り締まりが強化されています。貝類・海藻は絶対に採取しないでください。",
      ],
    },
  },
  {
    prefSlug: "tokyo",
    prefName: "東京都",
    yugyokenRivers: ["多摩川", "秋川", "日原川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "東京湾では多くの釣り公園（若洲海浜公園など）が無料で利用できます。",
      "多摩川での釣りには遊漁券が必要な区間があります。",
      "伊豆諸島・小笠原諸島では離島特有のルールがあるため、事前確認が必要。",
    ],
    authority: "東京都",
    referenceText: "東京都の漁業調整規則・海区漁業調整委員会指示は東京都の公式サイトで確認できます。",
    referenceUrl: "https://www.sangyo-rodo.metro.tokyo.lg.jp/nourin/suisan/yuugyo/recreation/sea",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "伊豆諸島ではイセエビ・サザエ・トコブシは漁業権の対象。採取は密漁となります。",
        "東京湾内でもアサリ・ハマグリ等の貝類は漁業権が設定されている区域があります。",
        "ウニ・アワビも伊豆諸島・小笠原諸島で漁業権の対象です。",
        "テングサ等の海藻類も漁業権区域があります。",
      ],
      chumRegulation:
        "東京都では、令和6年11月15日の漁業調整規則の改正により、まき餌釣りが解禁されました（東京都公表）。ただし船から行う場合は、まき餌かごの規格や使用量（9kg・3kg）などの制限が定められています。最新の区域・条件は東京都の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [
        { fish: "イセエビ", period: "島ごとに異なる（概ね5月〜8月頃）", note: "伊豆諸島での禁漁期間。各島の漁協に確認してください。" },
      ],
      sizeLimits: [],
      methodRestrictions: [
        "東京湾奥の港湾施設内は釣り禁止の場所が多いです。許可された釣り場のみで釣りをしてください。",
      ],
      restrictedAreas: [
        "東京港（お台場・品川埠頭等）の港湾施設内は原則釣り禁止です。",
        "羽田空港周辺は保安上の理由から立入禁止です。",
        "豊洲ぐるり公園は釣り可能ですが、ルアー釣り禁止等のルールがあります。",
        "若洲海浜公園は利用時間に制限があります。夜間は閉鎖されます。",
      ],
      otherNotes: [
        "東京湾奥はハゼ・シーバス・クロダイ（チヌ）が主なターゲットです。",
        "伊豆諸島は磯釣りの聖地。大型のイシダイ・メジナが狙えます。",
        "東京都では釣り場のマナー向上キャンペーンが実施されています。ゴミの持ち帰りを徹底してください。",
      ],
    },
  },
  {
    prefSlug: "kanagawa",
    prefName: "神奈川県",
    yugyokenRivers: ["相模川", "酒匂川", "早川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "相模湾はカツオ・マグロの釣りで有名。遊漁船の利用が一般的。",
      "芦ノ湖ではトラウト釣りが人気。特別な遊漁規則があります。",
      "三浦半島の磯場はアクセスしやすく、人気の釣り場が多い。",
    ],
    authority: "神奈川県",
    referenceText: "神奈川県の漁業調整規則は神奈川県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.kanagawa.jp/docs/kb2/cnt/f790/p8874.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "イセエビは相模湾沿岸で漁業権が設定されています。遊漁者の採捕は禁止です。",
        "タコは東京湾側（横須賀・横浜周辺）で漁業権が設定されているエリアがあります。",
        "サザエ・アワビ・ウニは全域で漁業権の対象。採取は密漁となります。",
        "テングサ・ワカメ等の海藻類の採取も禁止区域があります。",
      ],
      chumRegulation:
        "神奈川県では、海区漁業調整委員会指示第4号により、まき餌かごは外径5.5cm以下・長さ16cm以下、1仕掛けにつき1個までと定められています（神奈川県公表）。指示は更新されることがあるため、最新の区域・条件は神奈川県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [
        { fish: "イセエビ", period: "5月1日〜8月31日", note: "相模湾沿岸での禁漁期間。産卵保護のため。" },
      ],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [
        "江の島周辺の一部区域では投げ釣り・ルアー釣りが制限されています。",
        "湘南海岸の海水浴場では夏季（7〜8月）の釣りが禁止されます。",
      ],
      restrictedAreas: [
        "三崎港の一部区域は漁業関係者以外立入禁止です。",
        "江の島の裏磯は波が高い日は立入禁止になります。",
        "横浜港（みなとみらい・大さん橋周辺）は釣り禁止区域が多いです。",
        "城ヶ島の一部磯場は落石・高波の危険があるため注意が必要です。",
      ],
      otherNotes: [
        "相模湾は黒潮の影響で魚種が豊富。カツオ・マグロ・シイラ等の回遊魚が狙えます。",
        "三浦半島の磯場はクロダイ・メジナの好ポイントが多数あります。",
        "東京湾側（横浜・横須賀）はアジ・イワシのサビキ釣りがファミリーに人気です。",
        "神奈川県では釣り場閉鎖が相次いでいます。マナーを守って釣り場を維持しましょう。",
      ],
    },
  },
  {
    prefSlug: "niigata",
    prefName: "新潟県",
    yugyokenRivers: ["信濃川", "阿賀野川", "三面川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
      { fish: "サケ", period: "河川での採捕は原則禁止" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "三面川のサケの遡上時期は河口付近での釣りが制限されます。",
      "佐渡島での磯釣りは絶好のポイントが多数ありますが、渡船の利用が必要な場合も。",
    ],
    authority: "新潟県",
    referenceText: "新潟県の漁業調整規則は新潟県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.niigata.lg.jp/sec/suisan/1229889672774.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "サザエ・アワビ・ウニは全域で漁業権の対象。採取すると密漁となります。",
        "ワカメ・モズクなどの海藻類も漁業権が設定されています。",
        "佐渡島周辺は漁業権区域が広く設定されているため、磯場での貝類・海藻類の採取は特に注意が必要です。",
      ],
      chumRegulation:
        "新潟県では、佐渡海区漁業調整委員会指示により、姫津・大杉・杉野浦・南新保・柳沢・真浦・赤泊・徳和・三川・莚場・梅津・羽吉・椿などの各地先で、オキアミ以外のまき餌の使用が禁止されています（新潟県公表）。サビキ釣りで一般的なアミエビは使用できません。加茂湖は全域でまき餌が禁止です。最新の区域・条件は新潟県の公式ページでご確認ください。",
      chumFromShore: "area-limited",
      closedSeasons: [
        { fish: "クロマグロ（小型）", period: "漁獲量上限あり（国の管理）", note: "遊漁でも30kg未満のクロマグロには報告義務あり" },
      ],
      sizeLimits: [
        { fish: "クロマグロ", minSize: "30kg未満は採捕制限あり（時期による）" },
      ],
      methodRestrictions: [
        "一部港湾施設では投げ釣りが禁止されている場合があります。",
      ],
      restrictedAreas: [
        "佐渡島の各漁港周辺は漁業権区域が広いため、磯場での採取行為に注意。",
        "信濃川・阿賀野川河口付近はサケの遡上期に規制がかかる場合があります。",
        "新潟港周辺の一部区域は立入禁止。",
      ],
      otherNotes: [
        "日本海側は冬季の荒天時に高波が発生しやすいため、テトラポッド上での釣りは特に危険です。",
        "佐渡島への渡船を利用する際は、天候の急変に備えた計画を。",
      ],
    },
  },
  {
    prefSlug: "toyama",
    prefName: "富山県",
    yugyokenRivers: ["神通川", "庄川", "黒部川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "富山湾はホタルイカの名所。漁業権に注意。",
      "神通川はアユ釣りの名所として全国的に有名。",
    ],
    authority: "富山県",
    referenceText: "富山県の漁業調整規則は富山県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.toyama.jp/1615/kurashi/sportsleisure/leisure/kj00014689.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "ホタルイカは漁業権の対象です。網・たも網等を使用した採捕は漁業権侵害や富山県漁業調整規則違反となる可能性があります。採捕の可否は場所によって扱いが異なるため、事前に富山県または地元漁協にご確認ください。",
        "シロエビは富山湾の漁業権対象。一般の採取は禁止です。",
        "サザエ・アワビ・ウニは全域で漁業権の対象。",
        "ワカメ・テングサ等の海藻類も漁業権が設定されています。",
      ],
      chumFromShore: "unknown",
      closedSeasons: [
        { fish: "クロマグロ（小型）", period: "漁獲量上限あり（国の管理）", note: "遊漁でも30kg未満のクロマグロには報告義務あり" },
      ],
      sizeLimits: [
        { fish: "クロマグロ", minSize: "30kg未満は採捕制限あり（時期による）" },
      ],
      methodRestrictions: [
        "定置網周辺での釣りは禁止。特に富山湾内の定置網に注意。",
      ],
      restrictedAreas: [
        "富山湾内の定置網・刺し網周辺は航行・釣り禁止区域。",
        "富山新港周辺の一部区域は立入禁止。",
        "ホタルイカの身投げシーズン（3〜5月）は海岸が混雑します。漁港内での捕獲が禁止されている場合があるため、現地の掲示に従ってください。",
      ],
      otherNotes: [
        "ブリ・マダイなどは遊漁船での釣りが盛ん。漁業権の対象外で釣りOKです。",
        "富山湾は急深の地形で波が穏やかなことが多いですが、冬季の寄り回り波には十分注意。",
      ],
    },
  },
  {
    prefSlug: "ishikawa",
    prefName: "石川県",
    yugyokenRivers: ["手取川", "犀川", "浅野川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "能登半島は全国有数の磯釣りスポット。アクセスの悪い場所もあるため安全対策を。",
      "手取川はサクラマス・アユの名川。遊漁券が必要です。",
    ],
    authority: "石川県",
    referenceText: "石川県の漁業調整規則は石川県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.ishikawa.lg.jp/suisanka/gyogyoutyouseikisoku/tyouseikisoku.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "サザエ・アワビ・ウニは全域で漁業権の対象。採取すると密漁となります。",
        "ワカメ・テングサ等の海藻類も漁業権が設定されています。",
        "能登半島の磯場は漁業権区域が特に広く設定されているため注意が必要です。",
      ],
      chumRegulation:
        "石川県では、海区漁業調整委員会指示第3号により、かき養殖施設から50m以内の区域、いわのり漁場、舳倉島等の周囲5海里の区域の3区域でまき餌の使用が禁止されています（石川県公表）。最新の区域・条件は石川県の公式ページでご確認ください。",
      chumFromShore: "area-limited",
      closedSeasons: [
        { fish: "クロマグロ（小型）", period: "漁獲量上限あり（国の管理）", note: "遊漁でも30kg未満のクロマグロには報告義務あり" },
      ],
      sizeLimits: [
        { fish: "クロマグロ", minSize: "30kg未満は採捕制限あり（時期による）" },
      ],
      methodRestrictions: [
        "能登半島の一部磯場では、漁協の管理区域内での釣りに制限がある場合があります。",
      ],
      restrictedAreas: [
        "能登半島先端部（珠洲・輪島）の磯場は漁業権区域が広い。貝類・海藻の採取は厳禁。",
        "金沢港周辺の一部区域は立入禁止。",
        "七尾湾など、かき養殖施設の周辺（施設から50m以内）ではまき餌の使用が禁止されています（海区漁業調整委員会指示）。養殖施設やロープには近づかないでください。",
      ],
      otherNotes: [
        "能登半島は外浦（日本海側）と内浦（七尾湾側）で海況が大きく異なります。外浦は荒天時の高波に注意。",
        "冬季の日本海側は時化が多く、磯場での釣りは特に危険です。",
      ],
    },
  },
  {
    prefSlug: "fukui",
    prefName: "福井県",
    yugyokenRivers: ["九頭竜川", "足羽川", "日野川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "九頭竜川は日本屈指のアユ釣り河川。全国から釣り人が集まります。",
      "越前海岸はエギングの好スポット。秋のアオリイカシーズンが特に人気。",
    ],
    authority: "福井県",
    referenceText: "福井県の漁業調整規則は福井県庁のウェブサイトで確認できます。",
    referenceUrl: "https://info.pref.fukui.lg.jp/suisan/rlmn/umi/rule/chousei-kisoku.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "サザエ・アワビ・ウニは全域で漁業権の対象。採取すると密漁となります。",
        "ワカメ・テングサ等の海藻類も漁業権が設定されています。",
        "越前海岸は磯釣りの名所ですが、磯場周辺の貝類・海藻は漁業権区域のため採取禁止。",
      ],
      chumRegulation:
        "福井県では、海区漁業調整委員会指示第5-4号により「船舶を使用した（磯渡りを含む）まきえ釣り」が禁止されています（福井県公表）。対象は雄島漁協・福井市漁協・越廼漁協の全海域と、敦賀市漁協の区画漁業権全海域です。かごや袋に入れて海中に散布するものもまきえに該当するため、渡船を利用した磯釣りやサビキカゴも対象になります。有効期間は令和5年9月1日〜令和10年8月31日です。最新の区域・条件は福井県の公式ページでご確認ください。",
      chumFromShore: "area-limited",
      closedSeasons: [
        { fish: "ズワイガニ（越前がに）", period: "1月20日〜11月5日（オス）/ 1月11日〜11月5日（メス）", note: "遊漁での採捕も禁止期間あり" },
      ],
      sizeLimits: [
        { fish: "ズワイガニ（オス）", minSize: "甲幅9cm以上" },
      ],
      methodRestrictions: [
        "若狭湾内の一部区域では刺し網が設置されているため、根掛かりに注意。",
      ],
      restrictedAreas: [
        "越前海岸の漁港内は一部釣り禁止区域あり。各漁港の案内を確認してください。",
        "敦賀港・小浜港周辺の一部区域は立入禁止。",
        "若狭湾の養殖施設（カキ・フグ等）周辺は釣り禁止。",
      ],
      otherNotes: [
        "若狭湾はアオリイカ・マダイ・グレの好漁場。秋のエギングシーズンは特に混雑します。",
        "越前海岸は冬季の北西風で高波が発生しやすいため、天候確認を徹底してください。",
      ],
    },
  },
  {
    prefSlug: "yamanashi",
    prefName: "山梨県",
    yugyokenRivers: ["富士川", "桂川", "笛吹川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "内陸県のため海釣りはできませんが、渓流釣りの名所が多数。",
      "山中湖・河口湖でのバス釣り・ワカサギ釣りが人気。",
    ],
    authority: "山梨県",
    referenceText: "山梨県の内水面漁業調整規則は山梨県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.yamanashi.jp/shokusui/86113308216.html",
    lastVerified: "2026-08-10",
  },
  {
    prefSlug: "nagano",
    prefName: "長野県",
    yugyokenRivers: ["千曲川", "犀川", "天竜川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月15日（漁協によっては2月末日や3月まで）" },
      { fish: "アユ", period: "漁協ごとに違う（解禁は6月〜7月が多い）" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
      { fish: "イワナ", minSize: "15cm" },
    ],
    specialNotes: [
      "内陸県のため海釣りはできませんが、日本屈指の渓流釣りエリア。",
      "諏訪湖でのワカサギ釣りは冬の風物詩。",
      "木曽川・千曲川水系は遊漁券が必要な区間が多い。",
    ],
    authority: "長野県",
    referenceText: "長野県の内水面漁業調整規則は長野県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.nagano.lg.jp/enchiku/sangyo/nogyo/engei-suisan/suisan/2020tyouseikisoku/2020tyouseikisoku.html",
    lastVerified: "2026-12-31",
  },
  {
    prefSlug: "gifu",
    prefName: "岐阜県",
    yugyokenRivers: ["長良川", "揖斐川", "飛騨川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌1月末日か2月末日（宮川・高原川・庄川などは9月10日から）" },
      { fish: "アユ", period: "漁協ごとに違う（解禁は5月11日以降で漁協が決める）" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "内陸県のため海釣りはできませんが、長良川は日本三大清流の一つでアユ釣りの聖地。",
      "長良川の鵜飼い期間中は一部区間で釣りが制限される場合があります。",
    ],
    authority: "岐阜県",
    referenceText: "岐阜県の内水面漁業調整規則は岐阜県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.gifu.lg.jp/page/5270.html",
    lastVerified: "2026-12-31",
  },
  {
    prefSlug: "shizuoka",
    prefName: "静岡県",
    yugyokenRivers: ["狩野川", "天竜川", "大井川", "安倍川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [
      { fish: "ヤマメ", minSize: "15cm" },
    ],
    specialNotes: [
      "駿河湾は深海魚釣りのメッカ。タチウオやアカムツなどの深場の魚が狙えます。",
      "伊豆半島は磯釣り・堤防釣りの人気スポットが集中。",
      "狩野川はアユ釣りの名所として全国的に知られています。",
    ],
    authority: "静岡県",
    referenceText: "静岡県の漁業調整規則は静岡県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.shizuoka.jp/sangyoshigoto/suisan/suisanshigen/1047550/1028113.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "サクラエビは駿河湾の漁業権対象。一般の採取は禁止です。",
        "テングサ・ワカメ等の海藻類は漁業権が設定されています。",
        "アワビ・サザエ・ウニは全域で漁業権の対象。",
        "伊豆半島の磯場は漁業権区域が広いため、貝類・海藻の採取は厳禁。",
      ],
      chumRegulation:
        "静岡県では、海区漁業調整委員会指示第9号により、船を使用する場合のまき餌かごは直径5cm・長さ15cm以内で1個までと定められています（静岡県公表）。最新の区域・条件は静岡県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [
        { fish: "イセエビ", period: "5月15日〜9月15日", note: "産卵保護のため。伊豆半島全域で適用" },
      ],
      sizeLimits: [
        { fish: "イセエビ", minSize: "体長13cm以上" },
        { fish: "キンメダイ", minSize: "地域により規定あり" },
      ],
      methodRestrictions: [
        "伊豆半島の一部磯場では、夜間の釣りが制限される場合があります。",
        "遠州灘のサーフでの投げ釣りは離岸流に注意（規制ではなく安全上の注意）。",
      ],
      restrictedAreas: [
        "清水港・田子の浦港周辺の一部区域は立入禁止。",
        "御前崎周辺は漁業権区域が広い。イセエビの密漁取り締まりが厳しいエリア。",
        "沼津港内は一部釣り禁止。",
      ],
      otherNotes: [
        "駿河湾は日本一深い湾で、深海釣り（アカムツ・キンメダイ等）が楽しめます。",
        "遠州灘は外洋に面しているためうねりが入りやすく、サーフ釣りは波の状況を十分確認してください。",
      ],
    },
  },
  {
    prefSlug: "aichi",
    prefName: "愛知県",
    yugyokenRivers: ["木曽川", "矢作川", "豊川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "三河湾・伊勢湾はハゼ・クロダイ釣りが盛んです。",
      "知多半島は堤防釣り・サビキ釣りの好スポットが多い。",
      "木曽川河口はシーバス釣りの人気ポイント。",
    ],
    authority: "愛知県",
    referenceText: "愛知県の漁業調整規則は愛知県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.aichi.jp/soshiki/suisan/0000003320.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "アサリは三河湾・知多半島全域で漁業権の対象。許可された潮干狩り場以外での採取は密漁です。",
        "タコは一部海域で漁業権が設定されています。特に篠島・日間賀島周辺は注意。",
        "ワカメ・ノリ等の海藻類も漁業権が設定されています。",
      ],
      chumRegulation:
        "まき餌（コマセ）釣りについて、愛知県の漁業調整規則および海区漁業調整委員会指示では県独自の禁止規定は確認されていません。ただし漁港・港湾施設の管理者が独自にまき餌を禁止している場合があるため、現地の掲示に従ってください。最新の区域・条件は愛知県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [],
      methodRestrictions: [
        "三河湾内の一部区域では、たこ壺漁が行われているため根掛かりに注意。",
      ],
      restrictedAreas: [
        "名古屋港周辺の一部区域は立入禁止。",
        "中部国際空港（セントレア）周辺は釣り禁止区域。",
        "三河湾内の養殖施設（ノリ・アサリ）周辺は立入禁止。",
        "知多半島の一部漁港は釣り禁止となっている場所があります。",
      ],
      otherNotes: [
        "三河湾はハゼ・クロダイ・シーバスの好漁場。秋のハゼ釣りシーズンは堤防が混雑します。",
        "師崎・豊浜は大物釣りの遊漁船が多数出ています。",
        "伊勢湾内は船舶の往来が多いため、遊漁船利用時は航路に注意。",
      ],
    },
  },
  {
    prefSlug: "mie",
    prefName: "三重県",
    yugyokenRivers: ["宮川", "櫛田川", "雲出川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [
      { fish: "イセエビ", minSize: "採取禁止（漁業権対象）" },
    ],
    specialNotes: [
      "三重県はイセエビの名産地ですが、一般の採取は厳禁です。",
      "志摩半島・紀伊半島は磯釣りの好ポイントが多数。",
      "宮川はアユ釣り・渓流釣りの名所。",
    ],
    authority: "三重県",
    referenceText: "三重県の漁業調整規則は三重県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.mie.lg.jp/SUISAN/HP/38869033664.htm",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "イセエビは三重県全域で漁業権の対象。一般の採取は厳禁です。違反すると厳しく罰せられます。",
        "アワビ・サザエ・ウニは全域で漁業権の対象。",
        "真珠養殖区域（英虞湾・五ヶ所湾等）は立入注意。養殖筏周辺での釣りは禁止されています。",
        "ナマコ・ワカメ・テングサ等も漁業権が設定されています。",
      ],
      chumRegulation:
        "三重県では、海区漁業調整委員会告示第5号により広い海域でまき餌釣りが禁止されています（ただし漁業権者の同意を得た区域は除きます／三重県公表）。この告示は令和8年8月31日で失効し更新される予定のため、対象区域が変わる可能性があります。釣行前に必ず三重県の公式ページで最新の区域・条件をご確認ください。",
      chumFromShore: "area-limited",
      closedSeasons: [
        { fish: "イセエビ", period: "5月1日〜9月30日", note: "産卵保護のため。三重県は特に取り締まりが厳格" },
      ],
      sizeLimits: [
        { fish: "イセエビ", minSize: "体長13cm以上（禁漁期間外でも漁業権対象で採取不可）" },
      ],
      methodRestrictions: [
        "志摩・南伊勢エリアでは、漁業者の操業を妨げないよう注意が必要です。",
      ],
      restrictedAreas: [
        "英虞湾・五ヶ所湾の真珠養殖区域は立入禁止。",
        "鳥羽港・尾鷲港周辺の一部区域は立入禁止。",
        "熊野灘沿岸の磯場はイセエビの密漁監視が厳しいエリア。夜間の磯場への立入に注意。",
      ],
      otherNotes: [
        "伊勢志摩はグレ・イシダイの磯釣りメッカ。渡船を利用した沖磯釣りが盛んです。",
        "紀伊長島・尾鷲エリアは大型マダイやブリが狙える好漁場。",
        "熊野灘は外洋に面しているため、うねりや突風に注意してください。",
      ],
    },
  },
  {
    prefSlug: "shiga",
    prefName: "滋賀県",
    yugyokenRivers: ["安曇川", "愛知川の上流", "野洲川の上流", "余呉湖"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "内陸県のため海釣りはできませんが、琵琶湖は日本最大の湖で多彩な魚が釣れます。",
      "琵琶湖ではブラックバスのリリース禁止条例があります（外来魚回収BOXに入れる）。",
      "ビワマス釣りは許可が必要な場合があります。",
    ],
    authority: "滋賀県",
    referenceText: "滋賀県の内水面漁業調整規則は滋賀県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.shiga.lg.jp/ippan/shigotosangyou/suisan/18705.html",
    lastVerified: "2026-08-10",
  },
  {
    prefSlug: "kyoto",
    prefName: "京都府",
    yugyokenRivers: ["鴨川", "由良川", "桂川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "京都は日本海側と内陸部で釣り環境が大きく異なります。",
      "舞鶴・宮津方面は日本海での釣りが楽しめます。",
      "鴨川での釣りは一部区間で制限があります。",
    ],
    authority: "京都府",
    referenceText: "京都府の漁業調整規則は京都府庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.kyoto.jp/suiji/12400023.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "サザエ・アワビ・ウニは全域で漁業権の対象。採取すると密漁となります。",
        "ワカメ・テングサ等の海藻類も漁業権が設定されています。",
        "丹後半島の磯場は漁業権区域が設定されているため、貝類・海藻の採取は厳禁。",
      ],
      chumRegulation:
        "まき餌（コマセ）釣りについて、京都府の漁業調整規則および海区漁業調整委員会指示では府独自の禁止規定は確認されていません。ただし漁港・港湾施設の管理者が独自にまき餌を禁止している場合があるため、現地の掲示に従ってください。最新の区域・条件は京都府の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [],
      methodRestrictions: [
        "天橋立周辺は景勝地保護のため、一部区域で釣りが制限されています。",
      ],
      restrictedAreas: [
        "天橋立周辺の一部区域は釣り禁止。",
        "舞鶴港（海上自衛隊基地周辺）は立入禁止区域あり。",
        "伊根の舟屋周辺は観光エリアのため、釣りが制限される場合があります。",
        "宮津港周辺の一部区域は立入禁止。",
      ],
      otherNotes: [
        "丹後半島は日本海の好漁場。アオリイカ・マダイ・ヒラマサが人気のターゲット。",
        "冬季の日本海は時化が多く、磯場での釣りは特に危険です。天候確認を徹底してください。",
        "経ヶ岬周辺は強風が吹きやすいため注意が必要。",
      ],
    },
  },
  {
    prefSlug: "osaka",
    prefName: "大阪府",
    yugyokenRivers: ["芥川", "安威川", "余野川", "水無瀬川", "大路次川"],
    closedSeasons: [
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "大阪湾沿岸は堤防釣り・サビキ釣りの好スポットが多く、アクセスも良好。",
      "南港・泉南地域はタチウオ釣りの人気スポット。",
      "淀川でのシーバス釣りは全国的に有名。",
    ],
    authority: "大阪府",
    referenceText: "大阪府の漁業調整規則は大阪府庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.osaka.lg.jp/o120130/suisan/ru-ru/index.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "タコは大阪湾の一部海域で漁業権が設定されています。特に泉南地域の磯場周辺は注意。",
        "アワビ・サザエ・ウニは漁業権の対象（大阪湾では生息数は少ないが規制は全国共通）。",
        "ワカメ等の海藻類も漁業権が設定されている場合があります。",
      ],
      chumRegulation:
        "まき餌（コマセ）釣りについて、大阪府の漁業調整規則および海区漁業調整委員会指示では府独自の禁止規定は確認されていません。ただし港湾施設の管理者が独自にまき餌を禁止している場合があるため、現地の掲示に従ってください。最新の区域・条件は大阪府の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [],
      methodRestrictions: [
        "港湾施設内では投げ釣りが禁止されている場所が多い。周囲の安全に配慮してください。",
      ],
      restrictedAreas: [
        "大阪港・堺泉北港の多くの区域は釣り禁止。立入禁止の防波堤が多数あります。",
        "関西国際空港周辺は釣り禁止区域。",
        "南港ATC周辺など一部開放された護岸以外での釣りは原則禁止。",
        "淀川河口周辺の一部区域は規制あり。",
      ],
      otherNotes: [
        "大阪湾はタチウオ・アジ・サバのサビキ釣りが人気。秋のタチウオシーズンは岸壁が大変混雑します。",
        "無料の釣り公園や開放された護岸が限られているため、事前に釣り可能な場所を確認してください。",
        "夢舞大橋周辺など、立入禁止区域への侵入は厳しく取り締まられています。",
      ],
    },
  },
  {
    prefSlug: "hyogo",
    prefName: "兵庫県",
    yugyokenRivers: ["加古川", "揖保川", "円山川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "兵庫県は瀬戸内海と日本海の両方に面しており、多彩な釣りが楽しめます。",
      "明石海峡周辺はタイ釣りの名所。",
      "淡路島は四方を海に囲まれ、年間を通じて釣りが楽しめます。",
    ],
    authority: "兵庫県",
    referenceText: "兵庫県の漁業調整規則は兵庫県庁のウェブサイトで確認できます。",
    referenceUrl: "https://web.pref.hyogo.lg.jp/nk16/gyosei.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "明石のタコは漁業権の対象。明石海峡周辺でのタコ釣り（タコエギ・タコテンヤ含む）は禁止されています。",
        "日本海側（香住・浜坂・竹野等）のサザエ・アワビ・ウニは漁業権の対象。",
        "瀬戸内海側でもワカメ・ノリ等の海藻類は漁業権が設定されています。",
        "淡路島周辺もタコ・サザエ等に漁業権が設定されている区域があります。",
      ],
      chumRegulation:
        "兵庫県漁業調整規則第40条第1号は、遊漁で使用できる漁具・漁法を「さお釣又は手釣り（船舶を使用してのまき餌釣りを除く）」と定めています（兵庫県公表）。陸からのまき餌釣りは可能ですが、船を使用してのまき餌釣りはできません。最新の区域・条件は兵庫県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [
        { fish: "ズワイガニ（松葉がに）", period: "1月20日〜11月5日（オス）/ 1月11日〜11月5日（メス）", note: "日本海側のみ。遊漁での採捕も禁止期間あり" },
      ],
      sizeLimits: [
        { fish: "ズワイガニ（オス）", minSize: "甲幅9cm以上（日本海側）" },
      ],
      methodRestrictions: [
        "神戸港周辺は港湾施設内での釣りが禁止されている区域が多い。",
        "明石海峡は潮流が速いため、遊漁船利用時は船長の指示に従ってください。",
      ],
      restrictedAreas: [
        "神戸港（ポートアイランド・六甲アイランド含む）の多くの護岸は釣り禁止。",
        "明石海峡周辺はタコの漁業権区域。タコ釣りは禁止です。",
        "姫路港周辺の一部区域は立入禁止。",
        "日本海側の各漁港は釣り禁止・制限がある場合があります。事前確認を。",
      ],
      otherNotes: [
        "兵庫県は瀬戸内海と日本海の両方に面しており、季節に応じた多彩な釣りが楽しめます。",
        "明石海峡周辺はマダイ・メバルの好漁場。遊漁船での釣りが盛んです。",
        "淡路島は四方を海に囲まれ、アジ・メバル・アオリイカなど年間を通じて釣りが楽しめます。",
        "日本海側は冬季の荒天に注意。波高3mを超える日も珍しくありません。",
      ],
    },
  },
  {
    prefSlug: "nara",
    prefName: "奈良県",
    yugyokenRivers: ["吉野川", "大和川上流"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "内陸県のため海釣りはできませんが、吉野川（紀ノ川上流）でのアユ釣りが有名。",
      "渓流釣りは十津川・天川エリアが人気。",
    ],
    authority: "奈良県",
    referenceText: "奈良県の内水面漁業調整規則は奈良県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.nara.lg.jp/n118/16650.html",
    lastVerified: "2026-08-10",
  },
  {
    prefSlug: "wakayama",
    prefName: "和歌山県",
    yugyokenRivers: ["紀ノ川", "日高川", "古座川", "熊野川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "和歌山県は磯釣り・エギングの聖地として全国的に有名。",
      "串本・白浜エリアはグレ・イシダイの好ポイント。",
      "古座川はアユの名川として知られています。",
    ],
    authority: "和歌山県",
    referenceText: "和歌山県の漁業調整規則は和歌山県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.wakayama.lg.jp/prefg/071500/yuugyo/sensuiki/ru-ru.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "アワビ・サザエ・ウニは全域で漁業権の対象。採取すると密漁となります。",
        "ナマコ・ワカメ・テングサ等も漁業権が設定されています。",
        "紀伊半島南部の磯場は漁業権区域が広いため注意が必要。",
      ],
      chumRegulation:
        "和歌山県では、海区漁業調整委員会指示第1号（有効期間 令和8年4月24日〜令和9年4月23日）により、船からのまき餌釣りが12区域で禁止されています（和歌山県公表）。和歌山市加太地先の全域のほか、美浜町三尾、白浜町椿、有田市千田、宮崎町逢井、串本町樫野・田原、太地町、那智勝浦町宇久井などが対象です。また大型定置網の垣網周辺100mでも禁止されています。陸からのまき餌釣りは規制の対象外です。指示は毎年更新されるため、最新の区域・条件は和歌山県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [
        { fish: "イセエビ", period: "5月1日〜9月15日", note: "産卵保護のため" },
      ],
      sizeLimits: [
        { fish: "イセエビ", minSize: "体長13cm以上（禁漁期間外でも漁業権対象で一般の採取不可）" },
      ],
      methodRestrictions: [
        "船からのまき餌釣りは、海区漁業調整委員会指示により加太地先をはじめ12区域で禁止されています（陸からのまき餌釣りは対象外）。詳細は上の「撒き餌（コマセ）の規制」をご確認ください。",
        "磯場でのピトン（竿受け）設置は岩場を傷つけないよう配慮してください。",
      ],
      restrictedAreas: [
        "和歌山下津港・日高港周辺の一部区域は立入禁止。",
        "串本海中公園周辺はサンゴ保護のため釣り禁止区域あり。",
        "白浜・田辺湾内の養殖施設周辺は立入禁止。",
      ],
      otherNotes: [
        "和歌山県は磯釣り・エギングの聖地。グレ（メジナ）・イシダイ・アオリイカの好漁場が多数。",
        "串本はクロマグロのキャスティングゲームも盛んなエリア。",
        "紀伊半島南部は黒潮の影響で冬でも水温が比較的高く、年間を通じて多彩な魚種が狙えます。",
        "枯木灘・すさみエリアは渡船を利用した沖磯釣りが人気。天候の急変に注意。",
      ],
    },
  },
  {
    prefSlug: "tottori",
    prefName: "鳥取県",
    yugyokenRivers: ["千代川", "天神川", "日野川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "鳥取砂丘周辺でのキス釣り（投げ釣り）が人気。",
      "境港周辺はアジ・サバのサビキ釣りが好調。",
    ],
    authority: "鳥取県",
    referenceText: "鳥取県の漁業調整規則は鳥取県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.tottori.lg.jp/305750.htm",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "サザエ・アワビは漁業権の対象。遊漁者の採取は密漁となります。",
        "ワカメ・モズク等の海藻類も漁業権が設定されており、採取は禁止です。",
        "ウニ・ナマコも漁業権区域が広く設定されています。",
        "白イカ（ケンサキイカ）は竿釣り・エギングでの釣りはOKです。",
      ],
      chumRegulation:
        "まき餌（コマセ）釣りについて、鳥取県の漁業調整規則および海区漁業調整委員会指示では県独自の禁止規定は確認されていません。ただし漁港・港湾施設の管理者が独自にまき餌を禁止している場合があるため、現地の掲示に従ってください。最新の区域・条件は鳥取県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [
        "漁港内での撒き餌（コマセ）は禁止されている場所があります。各漁港の看板を確認してください。",
      ],
      restrictedAreas: [
        "境港周辺の漁港は一部立入禁止区域があります。",
        "鳥取砂丘付近は遊泳区域との兼ね合いで、夏季は釣り場が制限されることがあります。",
      ],
      otherNotes: [
        "冬季の日本海は荒天が多く、防波堤からの高波に注意が必要です。",
        "白イカ（ケンサキイカ）は夏〜秋がシーズン。夜釣りが主体です。",
        "境港はアジ・サバのサビキ釣りが好調で、ファミリーにも人気のエリアです。",
      ],
    },
  },
  {
    prefSlug: "shimane",
    prefName: "島根県",
    yugyokenRivers: ["斐伊川", "高津川", "江の川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "高津川は日本有数の清流でアユ釣りの名所。",
      "宍道湖・中海でのシーバス釣りが人気。",
      "隠岐諸島は大型の磯魚が狙える穴場的存在。",
    ],
    authority: "島根県",
    referenceText: "島根県の漁業調整規則は島根県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.shimane.lg.jp/industry/suisan/kanri/iji/awabi_sazae.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "サザエ・アワビは漁業権の対象。遊漁者が採取すると密漁になります。",
        "ウニ・ナマコ・ワカメも漁業権が設定されている区域があります。",
        "隠岐諸島は本土以上に漁業権区域が広く設定されています。磯場での採取には特に注意。",
      ],
      chumRegulation:
        "島根県では、一部海域で船舶（ゴムボートを含む）によるまき餌釣りが禁止されています（島根県公表）。最新の区域・条件は島根県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [
        "隠岐諸島の磯場は漁業者の操業区域と重なる場所が多いため、渡船業者や地元漁協の指示に従ってください。",
      ],
      restrictedAreas: [
        "隠岐諸島の磯場は漁業権区域が広いため、事前に地元漁協に確認することを推奨します。",
        "浜田港・大田港の一部は立入禁止区域があります。",
      ],
      otherNotes: [
        "日本海側は冬季の荒天が特に厳しく、高波による落水事故に注意してください。",
        "宍道湖・中海はシーバスの好ポイントですが、内水面漁業権も設定されています。",
        "隠岐諸島へは渡船が必要な磯場が多く、天候による欠航に備えた計画を。",
      ],
    },
  },
  {
    prefSlug: "okayama",
    prefName: "岡山県",
    yugyokenRivers: ["旭川", "高梁川", "吉井川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "児島湾・倉敷水域はチヌ（クロダイ）釣りの好ポイント。",
      "下津井瀬戸周辺は潮通しが良く、多彩な魚種が狙えます。",
    ],
    authority: "岡山県",
    referenceText: "岡山県の漁業調整規則は岡山県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.okayama.jp/page/detail-2855.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "タコは全域で漁業権の対象。竿釣り・タコエギでも採捕禁止です。",
        "アサリ・ワカメ・カキは養殖漁業権が設定されています。",
        "ウニ・ナマコ・サザエも漁業権の対象地域があります。",
      ],
      chumRegulation:
        "岡山県漁業調整規則第42条第4号は、遊漁で使用できる漁具・漁法を「手釣及び竿釣（船舶を使用するまきえ釣を除く）」と定めています（岡山県公表）。陸からのまき餌釣りは可能ですが、船を使用してのまき餌釣りはできません。最新の区域・条件は岡山県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [],
      methodRestrictions: [
        "タコ釣り（タコエギ・タコジグ含む）は漁業権侵害となるため、岡山県沿岸では行わないでください。",
      ],
      restrictedAreas: [
        "下津井瀬戸周辺は漁業権区域が広く設定されています。",
        "カキ養殖筏周辺は立入禁止。ロープに仕掛けが絡まる事故も発生しています。",
        "児島湾締切堤防周辺は一部立入禁止区域があります。",
      ],
      otherNotes: [
        "児島湾はチヌ（クロダイ）釣りの好ポイントとして全国的に有名。",
        "瀬戸内海は潮の干満差が大きく、干潮時は足場が大きく変わります。潮見表を必ず確認。",
        "船舶の往来が多いエリアでは、仕掛けを航路に流さないよう注意してください。",
      ],
    },
  },
  {
    prefSlug: "hiroshima",
    prefName: "広島県",
    yugyokenRivers: ["太田川", "芦田川", "江の川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "瀬戸内海の島々周辺は多彩な釣りが楽しめます。",
      "カキ養殖エリアでの釣りは制限される場合があります。",
      "太田川でのアユ釣りは広島市内からもアクセス良好。",
    ],
    authority: "広島県",
    referenceText: "広島県の漁業調整規則は広島県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.hiroshima.lg.jp/soshiki/88/yuugyohenositumonmatome.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "タコは漁業権の対象。タコエギ・タコジグでの採捕も禁止されています。",
        "カキは養殖漁業権が設定されており、養殖区域への立入・採取は厳禁です。",
        "アサリ・ワカメも漁業権の対象地域があります。",
        "ウニ・ナマコ・サザエの採取も漁業権侵害となります。",
      ],
      chumRegulation:
        "広島県漁業調整規則第44条により、船からのまきえ釣りは禁止されています。さらに海区漁業調整委員会指示により、陸からのまき餌も30区域（周年25区域、7月10日〜9月30日の期間限定5区域）で禁止されています（広島県公表）。この指示は毎年9月1日に更新されるため、最新の区域・条件は広島県の公式ページでご確認ください。",
      chumFromShore: "area-limited",
      closedSeasons: [],
      sizeLimits: [],
      methodRestrictions: [
        "タコ釣りは漁業権侵害となるため、広島県沿岸では行わないでください。",
        "カキ養殖区域付近での投げ釣りは、養殖ロープに絡まる恐れがあるため避けてください。",
      ],
      restrictedAreas: [
        "広島湾のカキ養殖区域は立入禁止。養殖筏には近づかないでください。",
        "広島湾は船舶航路が多いため、船釣りでは航路を避けて操船してください。",
        "宮島周辺は世界遺産エリアのため、一部区域で釣りが制限されています。",
      ],
      otherNotes: [
        "瀬戸内海の島々（倉橋島・江田島など）は堤防釣り・磯釣りの好ポイント。",
        "潮の干満差が大きいため、干潮・満潮の時間を必ず確認してから釣行してください。",
        "広島港周辺は都市型の釣りが楽しめますが、フェリー発着場付近は釣り禁止です。",
      ],
    },
  },
  {
    prefSlug: "yamaguchi",
    prefName: "山口県",
    yugyokenRivers: ["錦川", "佐波川", "阿武川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "山口県は日本海・瀬戸内海・関門海峡と三方を海に囲まれ、釣りの名所が豊富。",
      "下関周辺はフグ釣りで有名。",
      "角島周辺は透明度の高い海で釣りが楽しめます。",
    ],
    authority: "山口県",
    referenceText: "山口県の漁業調整規則は山口県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.yamaguchi.lg.jp/soshiki/108/21930.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "サザエ・アワビは漁業権の対象。遊漁者の採取は密漁となります。",
        "ウニ・ナマコ・ワカメも漁業権が設定されている区域があります。",
        "日本海側・瀬戸内海側ともに磯場での貝類・海藻類の採取は禁止です。",
      ],
      chumRegulation:
        "山口県の瀬戸内海側では、瀬戸内海海区漁業調整委員会指示第6号により、錨で船を固定して生きエビのまき餌でマダイ・スズキ・ヤズを釣る行為が禁止されています（山口県公表）。最新の区域・条件は山口県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [
        "関門海峡は潮流が非常に速いため、船釣りでは十分な装備と経験が必要です。",
      ],
      restrictedAreas: [
        "関門海峡は船舶の往来が激しいため、航路付近での釣りには十分注意してください。",
        "下関港・徳山港の一部は立入禁止区域です。",
        "瀬戸内海側の養殖区域付近での釣りは制限されている場合があります。",
      ],
      otherNotes: [
        "山口県は日本海側と瀬戸内海側で釣れる魚種が大きく異なります。",
        "下関はフグの本場。釣ったフグの自己処理は危険ですので、専門店に依頼してください。",
        "角島周辺は透明度が高く、エギング・ショアジギングの人気ポイント。",
        "日本海側は冬季の荒天に注意。瀬戸内海側は比較的穏やかです。",
      ],
    },
  },
  {
    prefSlug: "tokushima",
    prefName: "徳島県",
    yugyokenRivers: ["那賀川", "勝浦川", "鮎喰川", "海部川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "吉野川は四国最大の河川でアユ釣りの名所。",
      "鳴門海峡周辺はタイ・アジ釣りの好ポイント。",
      "南部の海岸線は磯釣りに適したポイントが多い。",
    ],
    authority: "徳島県",
    referenceText: "徳島県の漁業調整規則は徳島県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.tokushima.lg.jp/ippannokata/sangyo/suisangyo/7302507",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "アワビ・サザエは漁業権の対象。遊漁者の採取は密漁となります。",
        "ウニ・ナマコ・ワカメも漁業権が設定されている区域があります。",
        "イセエビも漁業権の対象となっている地域があり、釣りでの採捕にも注意が必要です。",
      ],
      chumRegulation:
        "まき餌（コマセ）釣りについて、徳島県の漁業調整規則および海区漁業調整委員会指示では県独自の禁止規定は確認されていません。ただし漁港・港湾施設の管理者が独自にまき餌を禁止している場合があるため、現地の掲示に従ってください。最新の区域・条件は徳島県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [
        { fish: "イセエビ", period: "5月〜8月頃（地域により異なる）", note: "資源保護のための禁漁期間" },
      ],
      sizeLimits: [
        { fish: "イセエビ", minSize: "体長13cm" },
      ],
      methodRestrictions: [
        "鳴門海峡は潮流が非常に速いため、釣りの際は潮見表を必ず確認してください。",
      ],
      restrictedAreas: [
        "鳴門海峡の渦潮観光船航路付近での釣りは避けてください。",
        "小松島港・徳島港の一部は立入禁止区域です。",
        "南部の磯場は漁業権区域が設定されている場所があります。",
      ],
      otherNotes: [
        "鳴門海峡は潮流に乗ったタイやアジが釣れる好ポイントですが、潮の変化に注意。",
        "南部の太平洋側はグレ・イシダイの磯釣りが盛んです。",
        "紀伊水道側は穏やかな海況が多く、ファミリーフィッシングにも適しています。",
      ],
    },
  },
  {
    prefSlug: "kagawa",
    prefName: "香川県",
    yugyokenRivers: ["財田川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "瀬戸内海に面し、穏やかな海で堤防釣りが楽しめます。",
      "小豆島周辺はタイやメバルの好ポイント。",
    ],
    authority: "香川県",
    referenceText: "香川県の漁業調整規則は香川県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.kagawa.lg.jp/suisan/yugyo/rule/index.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "香川県漁業調整規則では、船を使用してのまだこ釣りが禁止されています。陸からのタコ釣りは規則上の禁止対象ではありませんが、共同漁業権が設定されている区域ではタコが漁業権の対象となっている場合があるため、現地の掲示や地元漁協の指示に従ってください。",
        "サザエ・アワビ・ウニも漁業権の対象です。",
        "ワカメ・ヒジキなどの海藻類も漁業権区域があります。",
      ],
      chumRegulation:
        "香川県漁業調整規則第40条は、遊漁で使用できる漁具・漁法をさお釣・手釣りとしたうえで「船を使ったまき餌釣りとまだこ釣りを除く」と定めています（香川県公表）。陸からのまき餌釣りは可能ですが、船を使用してのまき餌釣りはできません。最新の区域・条件は香川県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [],
      methodRestrictions: [
        "船を使用してのまだこ釣りは香川県漁業調整規則で禁止されています。陸からのタコ釣りは規則上の禁止対象ではありませんが、漁業権区域では地元漁協のルールに従ってください。",
      ],
      restrictedAreas: [
        "瀬戸大橋周辺は釣り禁止区域が設定されています。橋脚付近での釣りはできません。",
        "小豆島周辺は漁業権区域が広く設定されています。磯場での貝類採取は厳禁。",
        "高松港のフェリー発着場付近は立入禁止です。",
      ],
      otherNotes: [
        "瀬戸内海は穏やかな海況が多く、堤防釣り・ファミリーフィッシングに最適。",
        "小豆島周辺はタイ・メバルの好ポイントとして知られています。",
        "潮の干満差が大きいため、干潮・満潮の時間を確認してから釣行してください。",
      ],
    },
  },
  {
    prefSlug: "ehime",
    prefName: "愛媛県",
    yugyokenRivers: ["肱川", "仁淀川上流", "重信川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "宇和海は養殖が盛んなエリア。養殖筏周辺での釣りには注意が必要。",
      "しまなみ海道の橋脚周辺は潮通しが良く、大型魚が狙えます。",
    ],
    authority: "愛媛県",
    referenceText: "愛媛県の漁業調整規則は愛媛県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.ehime.jp/page/4120.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "アワビ・サザエは漁業権の対象。遊漁者の採取は密漁となります。",
        "タコは一部海域で漁業権が設定されています。事前に確認してください。",
        "ウニ・ナマコ・ワカメも漁業権区域があります。",
      ],
      chumRegulation:
        "愛媛県漁業調整規則第44条により、船からのまきえ釣りは禁止されています。さらに海区漁業調整委員会指示により、陸からのまき餌が禁止されている区域もあります（愛媛県公表）。指示は更新されることがあるため、最新の区域・条件は愛媛県の公式ページでご確認ください。",
      chumFromShore: "area-limited",
      closedSeasons: [],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [
        "宇和海の養殖筏周辺での投げ釣りは、養殖ロープに絡まる恐れがあるため避けてください。",
        "しまなみ海道の橋梁上からの釣りは禁止されています。",
      ],
      restrictedAreas: [
        "宇和海の養殖区域は立入禁止。タイ・ブリの養殖筏には近づかないでください。",
        "しまなみ海道の橋脚周辺は一部釣り禁止区域があります。",
        "松山港・今治港の一部は立入禁止です。",
      ],
      otherNotes: [
        "宇和海側は磯釣りの名所が多く、グレ・イシダイの大物が狙えます。",
        "しまなみ海道周辺は潮通しが良く、大型の回遊魚も期待できます。",
        "瀬戸内海側は比較的穏やかで、堤防釣りやサビキ釣りに適しています。",
      ],
    },
  },
  {
    prefSlug: "kochi",
    prefName: "高知県",
    yugyokenRivers: ["四万十川", "仁淀川", "物部川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "四万十川は「日本最後の清流」として有名。アユ釣りの聖地です。",
      "仁淀川は「仁淀ブルー」で知られる清流。アユ・アマゴ釣りが人気。",
      "太平洋側の磯場ではグレ・イシダイなどの大物が狙えます。",
    ],
    authority: "高知県",
    referenceText: "高知県の漁業調整規則は高知県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.kochi.lg.jp/doc/2021110900132/",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "アワビ・サザエ・ウニは漁業権の対象。遊漁者の採取は密漁となります。",
        "イセエビも漁業権の対象地域があります。",
        "サンゴは採取禁止。宝石サンゴの密漁は厳しく取り締まられています。",
        "ナマコ・ワカメも漁業権が設定されている区域があります。",
      ],
      chumRegulation:
        "まき餌（コマセ）釣りについて、高知県の漁業調整規則および海区漁業調整委員会指示では県独自の禁止規定は確認されていません。ただし漁港・港湾施設の管理者が独自にまき餌を禁止している場合があるため、現地の掲示に従ってください。最新の区域・条件は高知県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [
        { fish: "イセエビ", period: "5月〜8月頃（地域により異なる）", note: "資源保護のための禁漁期間" },
      ],
      sizeLimits: [
        { fish: "イセエビ", minSize: "体長13cm" },
      ],
      methodRestrictions: [
        "サンゴの採取は一切禁止されています。サンゴ礁付近での釣りは根がかりに注意。",
      ],
      restrictedAreas: [
        "足摺岬周辺の一部磯場は漁業権区域です。",
        "柏島周辺はダイビングスポットと釣り場が近接しているため、ダイバーへの配慮が必要。",
        "高知港・須崎港の一部は立入禁止区域です。",
      ],
      otherNotes: [
        "太平洋に面した長い海岸線を持ち、磯釣り・サーフフィッシングのポイントが豊富。",
        "カツオの一本釣りは高知の伝統。遊漁船でもカツオ釣りが楽しめます。",
        "黒潮の影響で大型の回遊魚（ブリ・カンパチ・キハダマグロ）が狙える好ポイント。",
        "太平洋側は波が高い日が多いため、磯釣りではライフジャケットを必ず着用してください。",
      ],
    },
  },
  {
    prefSlug: "fukuoka",
    prefName: "福岡県",
    yugyokenRivers: ["筑後川", "矢部川", "今川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "博多湾は都市型の釣りが楽しめるエリア。シーバス・チヌが人気。",
      "筑後川は有明海に注ぐ九州最大の河川。エツ漁期間中は一部制限あり。",
      "玄界灘は潮通し抜群で、大型の回遊魚も狙えます。",
    ],
    authority: "福岡県",
    referenceText: "福岡県の漁業調整規則は福岡県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.fukuoka.lg.jp/life/4/38/168/",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "サザエ・アワビは漁業権の対象。遊漁者の採取は密漁となります。",
        "ウニ・ナマコ・ワカメも漁業権が設定されている区域があります。",
        "タコは一部海域で漁業権が設定されています。玄界灘側は特に注意。",
      ],
      chumRegulation:
        "まき餌（コマセ）釣りについて、福岡県の漁業調整規則および海区漁業調整委員会指示では県独自の禁止規定は確認されていません。ただし漁港・港湾施設の管理者が独自にまき餌を禁止している場合があります。個別の区域の扱いについては福岡県漁業管理課または各施設の管理者にご確認ください。最新の区域・条件は福岡県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [
        "漁港・港湾施設ごとに独自のルールが定められている場合があります。現地の掲示に従ってください。",
      ],
      restrictedAreas: [
        "博多湾の一部は釣り禁止区域が設定されています。博多ポートタワー周辺など。",
        "北九州市の門司港周辺は立入禁止区域があります。",
        "関門海峡は船舶航路のため、岸壁からの投げ釣りには注意が必要です。",
      ],
      otherNotes: [
        "玄界灘は日本有数の好漁場。ヒラマサ・ブリなどの大型回遊魚が狙えます。",
        "博多湾はシーバス・チヌの都市型フィッシングが人気。",
        "北九州は関門海峡の潮流を利用した釣りが楽しめます。",
        "冬季の玄界灘は荒天が多く、防波堤からの高波に注意してください。",
      ],
    },
  },
  {
    prefSlug: "saga",
    prefName: "佐賀県",
    yugyokenRivers: ["嘉瀬川の上流", "玉島川", "伊岐佐川", "筑後川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "有明海ではムツゴロウなど独特の生態系がある。漁業権に注意。",
      "玄界灘側は磯釣り・船釣りの好ポイント。",
      "呼子周辺はイカ釣りの名所として全国的に有名。",
    ],
    authority: "佐賀県",
    referenceText: "佐賀県の漁業調整規則は佐賀県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.saga.lg.jp/kiji00350576/index.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "有明海のタイラギ・アゲマキは漁業権の対象。遊漁者の採取は禁止です。",
        "サザエ・アワビは玄界灘側で漁業権が設定されています。",
        "ウニ・ナマコ・ワカメも漁業権区域があります。",
        "有明海独特の生物（ムツゴロウ等）は保護対象の場合があります。",
      ],
      chumRegulation:
        "佐賀県では、松浦海区漁業調整委員会指示第90号（令和5年9月1日〜令和10年8月31日）により、佐賀玄海漁協唐津市統括支所管内の共同漁業権漁場でまき餌の使用が禁止されています（佐賀県公表）。漁港・港湾施設は対象から除かれているため、堤防からの釣りは規制の対象外です。最新の区域・条件は佐賀県の公式ページでご確認ください。",
      chumFromShore: "area-limited",
      closedSeasons: [],
      sizeLimits: [],
      methodRestrictions: [
        "有明海側は干潟が広大で、潮の干満差が日本最大級。干潮時は沖まで干上がるため注意。",
      ],
      restrictedAreas: [
        "有明海の干潟は漁業権区域が広く設定されています。潮干狩りも指定区域以外は禁止。",
        "唐津港・呼子港の一部は立入禁止区域です。",
        "玄界灘側の磯場は漁業権区域に注意してください。",
      ],
      otherNotes: [
        "呼子のイカ釣りは名物。竿釣り・エギングでの釣りはOKです。",
        "玄界灘側は潮通しが良く、ヒラマサ・ブリなどの大型回遊魚が狙えます。",
        "有明海側は干潟特有の釣り（ハゼ・チヌなど）が楽しめます。",
        "有明海の潮位変化は最大6mに達するため、潮見表を必ず確認してください。",
      ],
    },
  },
  {
    prefSlug: "nagasaki",
    prefName: "長崎県",
    yugyokenRivers: ["本明川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "日本有数の海岸線の長さを誇り、釣りスポットが非常に豊富。",
      "五島列島・壱岐・対馬は磯釣りの聖地。大型のヒラマサ・クエが狙えます。",
      "長崎港周辺でも手軽に釣りが楽しめます。",
    ],
    authority: "長崎県",
    referenceText: "長崎県の漁業調整規則は長崎県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.nagasaki.lg.jp/bunrui/shigoto-sangyo/suisangho/gyogyo-shinko/gyogyo-tyosei/tyosei-kisoku/",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "五島列島・壱岐・対馬ではアワビ・サザエが広範囲で漁業権の対象です。",
        "ウニ・ナマコ・ワカメも漁業権が設定されている区域が多数あります。",
        "離島の磯場は漁業権区域が特に多いため、事前に地元漁協に確認を推奨します。",
        "イセエビも漁業権の対象地域があります。",
      ],
      chumRegulation:
        "長崎県の対馬海域では、対馬海区漁業調整委員会指示第2号により、まき餌の使用量が1人1日8kgまで・1釣行あたり10kgまでに制限され、12月1日〜3月31日の21時から翌6時までは使用が禁止されています（長崎県公表）。最新の区域・条件は長崎県の公式ページでご確認ください。",
      chumFromShore: "area-limited",
      closedSeasons: [
        { fish: "イセエビ", period: "5月〜8月頃（地域により異なる）", note: "資源保護のための禁漁期間" },
      ],
      sizeLimits: [
        { fish: "イセエビ", minSize: "体長13cm" },
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [
        "離島の磯場では渡船を利用する場合が多く、渡船業者のルールに従ってください。",
      ],
      restrictedAreas: [
        "五島列島の磯場は漁業権区域が広く設定されています。貝類・海藻類の採取は厳禁。",
        "壱岐・対馬も同様に漁業権区域が多数あります。",
        "長崎港のフェリーターミナル周辺は立入禁止です。",
        "軍艦島（端島）周辺は上陸・釣りともに制限されています。",
      ],
      otherNotes: [
        "長崎県は日本一海岸線が長い県。釣りスポットが非常に豊富です。",
        "五島列島はヒラマサ・クエなど大物が狙える磯釣りの聖地。",
        "壱岐・対馬は韓国に近く、対馬海流の影響で多彩な魚種が釣れます。",
        "離島への渡航は天候に左右されるため、余裕を持った計画を立ててください。",
      ],
    },
  },
  {
    prefSlug: "kumamoto",
    prefName: "熊本県",
    yugyokenRivers: ["球磨川", "白川", "緑川"],
    closedSeasons: [
      { fish: "ヤマメ・イワナ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "球磨川は日本三大急流の一つ。アユ釣りの名所。",
      "天草はエギング・磯釣りの好スポットが多数。",
      "有明海側はハゼ・チヌなどの釣りが楽しめます。",
    ],
    authority: "熊本県",
    referenceText: "熊本県の漁業調整規則は熊本県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.kumamoto.jp/soshiki/94/122478.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "天草ではタコに漁業権が設定されているエリアがあります。タコ釣りは事前に確認を。",
        "サザエ・アワビ・ウニは漁業権の対象。遊漁者の採取は密漁となります。",
        "ナマコ・ワカメも漁業権区域があります。",
        "車エビの養殖区域は立入禁止です。",
      ],
      chumRegulation:
        "熊本県では、有明海を除く海域で、ばくだん釣り（アミ団子を使用する釣り）が禁止されています。また漁港・港湾内および防波堤の外縁から30m以内の区域では、まき餌に土砂を使用することが禁止されています（熊本県公表）。最新の区域・条件は熊本県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [],
      methodRestrictions: [
        "車エビ養殖区域付近での投げ釣りは、養殖施設への被害防止のため避けてください。",
      ],
      restrictedAreas: [
        "天草のタコ漁業権設定エリアでは、タコ釣り（タコエギ含む）が禁止されている場合があります。",
        "車エビ養殖区域は立入禁止。養殖施設には近づかないでください。",
        "熊本港・八代港の一部は立入禁止区域です。",
      ],
      otherNotes: [
        "天草はエギング・磯釣りの好スポットが多数あり、年間を通じて多彩な魚種が狙えます。",
        "有明海側はハゼ・チヌなどの干潟特有の釣りが楽しめます。",
        "天草五橋周辺は潮通しが良く、釣りの好ポイントですが船舶往来に注意。",
        "有明海は潮位変化が大きいため、潮見表を必ず確認してから釣行してください。",
      ],
    },
  },
  {
    prefSlug: "oita",
    prefName: "大分県",
    yugyokenRivers: ["大野川", "大分川", "番匠川"],
    closedSeasons: [
      { fish: "ヤマメ（アマゴ）", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "豊後水道は潮通しが良く、タイ・ブリなどの大物が狙えます。",
      "佐伯・蒲江エリアは磯釣りのメッカ。",
      "別府湾周辺でも手軽な堤防釣りが楽しめます。",
    ],
    authority: "大分県",
    referenceText: "大分県の漁業調整規則は大分県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.oita.jp/soshiki/16350/yugyo.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "サザエ・アワビは漁業権の対象。遊漁者の採取は密漁となります。",
        "ウニ・ナマコ・ワカメも漁業権が設定されている区域があります。",
        "関サバ・関アジのブランド産地周辺は漁業権区域に注意してください。",
      ],
      chumRegulation:
        "大分県では、海区漁業調整委員会告示第6号により、いそ釣りでのあみ（おきあみを含む）のまきえ使用禁止区域が指定されています（大分県公表）。佐賀関の高島・牛島、四浦、保戸島（最大高潮時海岸線から700m以内）、スカ漁場、鶴見などが対象です。告示の有効期間は年度単位で更新されるため、最新の区域・条件は大分県の公式ページでご確認ください。",
      chumFromShore: "area-limited",
      closedSeasons: [],
      sizeLimits: [
        { fish: "ヒラメ", minSize: "30cm" },
      ],
      methodRestrictions: [
        "豊後水道は潮流が速いため、船釣りでは十分な装備が必要です。",
      ],
      restrictedAreas: [
        "佐賀関周辺の関サバ・関アジ漁場付近は漁業権区域が設定されています。遊漁船は許可区域で操業。",
        "別府港・大分港の一部は立入禁止区域です。",
        "蒲江・佐伯の磯場は一部漁業権区域があります。",
      ],
      otherNotes: [
        "豊後水道は潮通しが良く、タイ・ブリなどの大物が狙える日本有数の漁場。",
        "関サバ・関アジは遊漁船でも釣ることができますが、漁業権区域には注意。",
        "佐伯・蒲江エリアは磯釣りのメッカ。グレ・イシダイの大物が期待できます。",
        "別府湾は穏やかな海況が多く、堤防釣り・ファミリーフィッシングにも最適。",
      ],
    },
  },
  {
    prefSlug: "miyazaki",
    prefName: "宮崎県",
    yugyokenRivers: ["五ヶ瀬川", "大淀川", "耳川"],
    closedSeasons: [
      { fish: "ヤマメ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "五ヶ瀬川はアユ釣りの名川。毎年全国から釣り人が訪れます。",
      "日南海岸はサーフ釣り・磯釣りの好ポイント。",
      "延岡・日向エリアはショアジギングでブリやカンパチが狙えます。",
    ],
    authority: "宮崎県",
    referenceText: "宮崎県の漁業調整規則は宮崎県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.miyazaki.lg.jp/gyogyo-kanri/shigoto/suisangyo/20201221153542.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "アワビ・サザエは漁業権の対象。遊漁者の採取は密漁となります。",
        "ウニ・ナマコ・ワカメも漁業権が設定されている区域があります。",
        "イセエビも漁業権の対象地域があり、採捕には注意が必要です。",
      ],
      chumRegulation:
        "宮崎県では、海区漁業調整委員会指示第27号により、門川町の海域でアミ餌を使用した釣りが禁止されています（昭和47年発出・終期の定めなし）。川南〜高鍋の海域にもまき餌の禁止（ただし書きあり）が定められているほか、県全域であぶらえさの使用が禁止されています（宮崎県公表）。最新の区域・条件は宮崎県の公式ページでご確認ください。",
      chumFromShore: "area-limited",
      closedSeasons: [
        { fish: "イセエビ", period: "5月〜8月頃（地域により異なる）", note: "資源保護のための禁漁期間" },
      ],
      sizeLimits: [
        { fish: "イセエビ", minSize: "体長13cm" },
      ],
      methodRestrictions: [
        "サーフィンエリアとの共存に注意。サーファーの近くでのキャスティングは避けてください。",
      ],
      restrictedAreas: [
        "日南海岸の一部は漁業権区域が設定されています。",
        "青島周辺は自然保護区域のため、一部釣りが制限されています。",
        "宮崎港・延岡港の一部は立入禁止区域です。",
        "サーフィンが盛んなビーチでは、釣り人とサーファーのエリア分けに従ってください。",
      ],
      otherNotes: [
        "日南海岸はサーフフィッシング・磯釣りの好ポイント。",
        "延岡・日向エリアはショアジギングでブリ・カンパチが狙える人気ポイント。",
        "黒潮の影響で大型の回遊魚が接岸することがあります。",
        "太平洋側は波が高い日が多いため、安全装備を必ず着用してください。",
      ],
    },
  },
  {
    prefSlug: "kagoshima",
    prefName: "鹿児島県",
    yugyokenRivers: ["川内川", "肝属川"],
    closedSeasons: [
      { fish: "ヤマメ", period: "10月1日〜翌2月末日" },
      { fish: "アユ", period: "10月〜翌5月" },
    ],
    sizeLimits: [],
    specialNotes: [
      "鹿児島湾（錦江湾）は独特の地形で多彩な魚種が狙えます。",
      "屋久島・種子島・奄美大島は南国の大型魚が釣れる憧れのフィールド。",
      "桜島周辺でも手軽に堤防釣りが楽しめます。",
    ],
    authority: "鹿児島県",
    referenceText: "鹿児島県の漁業調整規則は鹿児島県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.kagoshima.jp/af05/suisan/gyochou/kisoku.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "サザエ・アワビ・ウニは漁業権の対象。遊漁者の採取は密漁となります。",
        "ナマコ・ワカメも漁業権区域があります。",
        "イセエビも漁業権の対象地域が広く設定されています。",
        "屋久島・奄美大島ではサンゴの採取は厳禁（自然公園法・種の保存法）。",
      ],
      chumRegulation:
        "まき餌（コマセ）釣りについて、鹿児島県の漁業調整規則および海区漁業調整委員会指示では県独自の禁止規定は確認されていません。ただし漁港・港湾施設の管理者が独自にまき餌を禁止している場合があるため、現地の掲示に従ってください。最新の区域・条件は鹿児島県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [
        { fish: "イセエビ", period: "5月〜8月頃（地域により異なる）", note: "資源保護のための禁漁期間" },
      ],
      sizeLimits: [
        { fish: "イセエビ", minSize: "体長13cm" },
      ],
      methodRestrictions: [
        "サンゴ礁域での釣りは根がかりに注意。サンゴを傷つけない釣り方を心がけてください。",
      ],
      restrictedAreas: [
        "屋久島は世界自然遺産区域内で釣りが制限されている場所があります。",
        "奄美大島はサンゴ礁保全区域での釣りに制限がある場合があります。",
        "鹿児島港・志布志港の一部は立入禁止区域です。",
        "桜島周辺は噴火活動に伴う警戒区域に注意してください。",
      ],
      otherNotes: [
        "鹿児島湾（錦江湾）は独特の地形で多彩な魚種が狙えます。カンパチの養殖も盛ん。",
        "離島（屋久島・種子島・奄美）は南国の大型魚が釣れる憧れのフィールド。",
        "東シナ海側は黒潮の影響で大型回遊魚が期待できます。",
        "桜島の噴火活動には常に注意し、降灰時は視界不良に気をつけてください。",
      ],
    },
  },
  {
    prefSlug: "okinawa",
    prefName: "沖縄県",
    yugyokenRivers: [],
    closedSeasons: [],
    sizeLimits: [],
    specialNotes: [
      "沖縄は亜熱帯特有の魚種が多く、本州とは異なる釣りが楽しめます。",
      "サンゴ礁域での釣りは自然保護区域に注意。サンゴを傷つけない釣り方を心がけましょう。",
      "ウミガメの産卵地では特に配慮が必要です。",
      "タマン（ハマフエフキ）やガーラ（カスミアジ）など沖縄特有のターゲットが人気。",
    ],
    authority: "沖縄県",
    referenceText: "沖縄県の漁業調整規則は沖縄県庁のウェブサイトで確認できます。",
    referenceUrl: "https://www.pref.okinawa.lg.jp/shigoto/suisangyo/1011042/1011043/index.html",
    lastVerified: "2026-08-10",
    seaRules: {
      fishingRightsNotes: [
        "サンゴ礁の採取は厳禁。自然公園法により厳しく規制されています。",
        "ウミガメの捕獲は禁止されています。偶然釣れた場合は速やかにリリースしてください。",
        "シャコガイ・夜光貝などの貝類は漁業権の対象です。採取は密漁となります。",
        "リーフエッジ（サンゴ礁の外縁部）周辺は漁業権区域に注意してください。",
      ],
      chumRegulation:
        "まき餌（コマセ）釣りについて、沖縄県の漁業調整規則および海区漁業調整委員会指示では県独自の禁止規定は確認されていません。ただし漁港・港湾施設の管理者が独自にまき餌を禁止している場合があるため、現地の掲示に従ってください。最新の区域・条件は沖縄県の公式ページでご確認ください。",
      chumFromShore: "allowed",
      closedSeasons: [],
      sizeLimits: [
        { fish: "ハマダイ（アカマチ）", minSize: "30cm（リリース推奨）" },
        { fish: "シロクラベラ（マクブ）", minSize: "30cm（リリース推奨）" },
        { fish: "フエフキダイ（タマン）", minSize: "25cm（リリース推奨）" },
      ],
      methodRestrictions: [
        "サンゴ礁の上を歩いたり、サンゴを傷つける釣り方は避けてください。",
        "毒魚（オニダルマオコゼ・ハブクラゲ等）に注意。素手での取り扱いは厳禁。",
      ],
      restrictedAreas: [
        "慶良間諸島周辺は海域公園地区に指定されており、釣りが制限されている区域があります。",
        "西表島周辺は自然保護区域のため、一部で釣りが禁止されています。",
        "那覇港・中城湾港の一部は立入禁止区域です。",
        "米軍施設周辺の海域は立入禁止区域です。",
      ],
      otherNotes: [
        "亜熱帯特有の魚種が多く、タマン（ハマフエフキ）やガーラ（カスミアジ）が人気ターゲット。",
        "リーフ（サンゴ礁）での釣りは満潮時が基本。干潮時はリーフ内に取り残される危険があります。",
        "夏季はハブクラゲに注意。防護ネットの外側での釣りは長袖・長ズボン着用を推奨。",
        "沖縄の魚は本州と異なる種類が多いため、毒魚の判別知識が重要です。",
        "台風シーズン（6月〜10月）は急な天候変化に備えてください。",
      ],
    },
  },
];

export function getFishingRuleByPrefSlug(slug: string): PrefectureFishingRule | undefined {
  return prefectureFishingRules.find((r) => r.prefSlug === slug);
}

export function getFishingRuleByPrefName(name: string): PrefectureFishingRule | undefined {
  return prefectureFishingRules.find((r) => r.prefName === name);
}
