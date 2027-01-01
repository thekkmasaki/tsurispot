import { fishSpecies } from "./fish";
import { fishingSpots } from "./spots";
import type { FishSpecies, FishingSpot } from "@/types";

// ===== 釣り方定義 =====
export interface FishingMethodDef {
  slug: string;
  name: string;
  methods: string[]; // fish.fishingMethods.methodName or spot.catchableFish.method に一致するキー
  /**
   * 釣り方名の一致に加えて「この魚をこの釣り方で釣った記録」もこの釣り方とみなす条件。
   * 例: アジングは釣果データで「アジング」と書かれた記録が少ないため、
   * アジ・メバルを「ルアー」「ワーム」で釣った記録も含める（同じ道具・同じ釣り場で成り立つため）。
   * スポットの釣果（catchableFish）の判定にだけ使う。魚種側の釣り方（fishingMethods）には使わない。
   */
  extraCatches?: { fishSlugs: string[]; methods: string[] };
  /**
   * 「ショアジギング・弓角」「ブラクリ・穴釣り」のように、2つ以上の釣り方を並べて書いた記録も数えるための語。
   * 記録を「・」「／」「（ ）」などで区切り、どれかの語と完全に一致すればこの釣り方とみなす。
   * 「氷上の穴釣り」（ワカサギ）は区切っても「穴釣り」にならないので混ざらない。
   */
  methodWords?: string[];
  /** 釣り方の名前が一致しても、この釣り方の「狙える魚」に数えない魚（毒のある外道など） */
  excludeFishSlugs?: string[];
  icon: string;
  guide: string;
  description: string;
}

export const FISHING_METHODS: FishingMethodDef[] = [
  {
    slug: "sabiki",
    name: "サビキ釣り",
    methods: ["サビキ釣り", "ジグサビキ"],
    icon: "🎣",
    guide: "/guide/sabiki",
    description:
      "コマセ（撒き餌）で魚を寄せて、疑似餌の付いたサビキ仕掛けで釣る最も手軽な方法。初心者やファミリーにおすすめ。",
  },
  {
    slug: "choinage",
    name: "ちょい投げ",
    methods: ["ちょい投げ", "投げ釣り", "ぶっこみ釣り", "ぶっ込み釣り", "ブッコミ釣り", "ブッコミ", "チョイ投げ"],
    icon: "🏖️",
    guide: "/guide/choinage",
    description:
      "仕掛けを軽く投げて底物を狙う釣り方。キスやカレイなどの砂底の魚が主なターゲット。",
  },
  {
    slug: "float-fishing",
    name: "ウキ釣り",
    methods: ["ウキ釣り", "ウキフカセ", "フカセ釣り", "ウキフカセ釣り"],
    icon: "🔴",
    guide: "/guide/float-fishing",
    description:
      "ウキを使って仕掛けを一定の深さに漂わせて釣る方法。メジナやクロダイなど多彩な魚種が狙える。",
  },
  {
    slug: "eging",
    name: "エギング",
    methods: ["エギング"],
    icon: "🦑",
    guide: "/guide/eging",
    description:
      "エギ（餌木）と呼ばれるルアーでアオリイカやコウイカを狙う釣り方。独特のシャクリアクションが特徴。",
  },
  {
    slug: "lure",
    name: "ルアー",
    methods: [
      "ルアー",
      "メバリング",
      "アジング",
      "ショアジギング",
      "サーフルアーフィッシング",
      "ワーム",
      "ルアー釣り",
      "ルアーフィッシング",
      "ルアー全般",
      "ルアー（スプーン）",
      "ルアー（ミノー）",
      "ルアー（トップウォーター）",
      "ルアー（クランク）",
      "ルアー（トラウト）",
      "ルアー（サーフ）",
    ],
    icon: "🐟",
    guide: "/guide/lure",
    description:
      "疑似餌（ルアー）を使って魚を誘い出す釣り方。メバリング、アジング、ショアジギングなど多彩なスタイルがある。",
  },
  {
    slug: "anazuri",
    name: "穴釣り",
    methods: ["穴釣り", "ブラクリ釣り", "ブラクリ", "穴釣り（磯）", "穴釣り・石積み釣り", "穴釣り・根魚釣り"],
    methodWords: ["穴釣り", "ブラクリ", "ブラクリ釣り"],
    // ハオコゼは背びれに毒がある外道、マゴチは砂底の魚で、どちらも穴釣りで狙う魚ではない
    excludeFishSlugs: ["haokoze", "magochi"],
    icon: "🪨",
    guide: "/guide/anazuri",
    description:
      "テトラポッドや岩の隙間に仕掛けを落とし込んでカサゴやメバルなどの根魚を狙う釣り方。",
  },
  {
    slug: "jigging",
    name: "ショアジギング",
    methods: ["ショアジギング", "ジギング", "ショアルアー", "ショアプラッギング", "磯からのキャスティング"],
    methodWords: ["ショアジギング", "ショアジギ", "ライトショアジギング", "ジギング", "ショアプラッギング"],
    icon: "💪",
    guide: "/guide/jigging",
    description:
      "メタルジグを遠投して青物やヒラメなどを狙うパワフルな釣り方。堤防や磯から大物が狙える。",
  },
  {
    slug: "oyogase",
    name: "泳がせ釣り",
    methods: ["泳がせ釣り", "泳がせ釣り（ノマセ釣り）", "泳がせ釣り（堤防）", "のませ釣り"],
    icon: "🐠",
    guide: "/guide/oyogase",
    description:
      "サビキで釣った小魚を生きエサにして大物を狙う釣り方。ヒラメやブリなどが対象。",
  },
  {
    slug: "entou-kago",
    name: "遠投カゴ釣り",
    methods: ["カゴ釣り", "遠投カゴ釣り"],
    icon: "🧺",
    guide: "/guide/entou-kago",
    description:
      "カゴにコマセを詰めて遠投し、マダイやアジなどを狙う本格的な釣り方。",
  },
  {
    slug: "ajing",
    name: "アジング",
    methods: ["アジング"],
    extraCatches: {
      fishSlugs: ["aji", "mebaru"],
      methods: ["ルアー", "ワーム", "ルアー釣り"],
    },
    icon: "🌙",
    guide: "/guide/lure",
    description:
      "1〜2g前後の軽いジグヘッドとワームでアジを狙うルアー釣り。常夜灯のある漁港や堤防で、夕方から夜に釣果が出やすい。",
  },
];

// ===== 月定義 =====
export interface MonthDef {
  slug: string;
  num: number;
  name: string;
  season: string;
}

export const MONTHS: MonthDef[] = [
  { slug: "january", num: 1, name: "1月", season: "冬" },
  { slug: "february", num: 2, name: "2月", season: "冬" },
  { slug: "march", num: 3, name: "3月", season: "春" },
  { slug: "april", num: 4, name: "4月", season: "春" },
  { slug: "may", num: 5, name: "5月", season: "春" },
  { slug: "june", num: 6, name: "6月", season: "夏" },
  { slug: "july", num: 7, name: "7月", season: "夏" },
  { slug: "august", num: 8, name: "8月", season: "夏" },
  { slug: "september", num: 9, name: "9月", season: "秋" },
  { slug: "october", num: 10, name: "10月", season: "秋" },
  { slug: "november", num: 11, name: "11月", season: "秋" },
  { slug: "december", num: 12, name: "12月", season: "冬" },
];

// ===== ヘルパー =====

/** 並べて書いた釣り方の区切り */
const METHOD_SEPARATORS = /[・、，,／/（）()]/;

/**
 * スポットの釣果1件（catchableFish）が、この釣り方に当てはまるか。
 * 釣り方名の一致に加え、methodWords（並べて書いた釣り方）と extraCatches（魚種×釣り方）の条件も見る。
 */
export function catchMatchesMethod(
  method: Pick<FishingMethodDef, "methods" | "extraCatches" | "methodWords" | "excludeFishSlugs">,
  cf: { method: string; fish: { slug: string } }
): boolean {
  if (method.excludeFishSlugs?.includes(cf.fish.slug)) return false;
  if (method.methods.includes(cf.method)) return true;
  const words = method.methodWords;
  if (words && cf.method.split(METHOD_SEPARATORS).some((w) => words.includes(w.trim()))) return true;
  const extra = method.extraCatches;
  return (
    extra !== undefined &&
    extra.fishSlugs.includes(cf.fish.slug) &&
    extra.methods.includes(cf.method)
  );
}

export function getMethodBySlug(slug: string): FishingMethodDef | undefined {
  return FISHING_METHODS.find((m) => m.slug === slug);
}

export function getMonthBySlug(slug: string): MonthDef | undefined {
  return MONTHS.find((m) => m.slug === slug);
}

/**
 * 指定釣り方で釣れる魚一覧（月を問わず）
 * ガイドページの「この釣り方で釣れる魚」セクション用
 */
export function getFishForMethod(
  method: FishingMethodDef,
  limit: number = 15
): FishSpecies[] {
  return fishSpecies
    .filter((f) => {
      if (!f.fishingMethods || f.fishingMethods.length === 0) return false;
      return f.fishingMethods.some((fm) =>
        method.methods.some(
          (m) => fm.methodName === m || fm.methodName.includes(m)
        )
      );
    })
    .sort((a, b) => (a.popularity ?? 999) - (b.popularity ?? 999))
    .slice(0, limit);
}

/**
 * ガイドslugから釣れる魚を取得するショートカット
 */
export function getFishForGuideSlug(
  guideSlug: string,
  limit: number = 15
): FishSpecies[] {
  const method = getMethodBySlug(guideSlug);
  if (!method) return [];
  return getFishForMethod(method, limit);
}

/**
 * monthStart/monthEnd のラップ対応判定（10月〜3月のような年またぎ）
 */
export function isMonthInRange(
  month: number,
  start: number,
  end: number
): boolean {
  if (start <= end) {
    return month >= start && month <= end;
  }
  // 年またぎ（例: 10月〜3月）
  return month >= start || month <= end;
}

/**
 * 指定月 × 指定釣り方で釣れる魚一覧
 * fishingMethods に該当メソッド名がある＋seasonMonths にその月が含まれる魚を抽出
 */
export function getFishForMethodAndMonth(
  method: FishingMethodDef,
  monthNum: number
): (FishSpecies & { isPeak: boolean })[] {
  return fishSpecies
    .filter((f) => {
      if (!f.seasonMonths.includes(monthNum)) return false;
      if (!f.fishingMethods || f.fishingMethods.length === 0) return false;
      return f.fishingMethods.some((fm) =>
        method.methods.includes(fm.methodName)
      );
    })
    .map((f) => ({
      ...f,
      isPeak: f.peakMonths.includes(monthNum),
    }))
    .sort((a, b) => {
      // 最盛期の魚を先に
      if (a.isPeak !== b.isPeak) return a.isPeak ? -1 : 1;
      return (a.popularity ?? 999) - (b.popularity ?? 999);
    });
}

/**
 * 指定月 × 指定釣り方でおすすめスポットTOP10
 * catchableFish の method が該当し、monthStart〜monthEnd にその月が含まれるスポットを抽出
 */
export function getSpotsForMethodAndMonth(
  method: FishingMethodDef,
  monthNum: number,
  limit: number = 10
): (FishingSpot & { matchingFishCount: number })[] {
  return fishingSpots
    .filter((spot) =>
      spot.catchableFish.some(
        (cf) =>
          catchMatchesMethod(method, cf) &&
          isMonthInRange(monthNum, cf.monthStart, cf.monthEnd)
      )
    )
    .map((spot) => ({
      ...spot,
      matchingFishCount: spot.catchableFish.filter(
        (cf) =>
          catchMatchesMethod(method, cf) &&
          isMonthInRange(monthNum, cf.monthStart, cf.monthEnd)
      ).length,
    }))
    .sort((a, b) => {
      // まずマッチする魚数 → 次に rating
      if (b.matchingFishCount !== a.matchingFishCount)
        return b.matchingFishCount - a.matchingFishCount;
      return b.rating - a.rating;
    })
    .slice(0, limit);
}

/**
 * 月ごとの概要テキスト（水温特徴）
 */
export const MONTH_CONDITIONS: Record<
  number,
  { waterTemp: string; feature: string }
> = {
  1: { waterTemp: "8〜12℃", feature: "年間でも水温が最も低い部類に入り、魚の活性は全体に低め。カレイ・カサゴ・メバルなど低水温に強い根魚・底物が中心になる。アタリは小さく粘りが必要だが、ヒラメやメジナなど寒い時期に良型が出る魚もいる。凍結や強い北風で釣行できない日も多く、防寒と天候確認を最優先にしたい" },
  2: { waterTemp: "7〜10℃", feature: "年間最低水温期で魚の動きが鈍く、釣れる場所や時間帯が絞られやすい。メバルは夜の常夜灯周りが定番で、カサゴの穴釣りやカレイ・ヒラメも狙える。ワカサギやトラウトなど管理釣り場の釣りも選択肢になる。寒波や積雪の日は無理をせず、日中や夕マヅメの時間帯に集中したい" },
  3: { waterTemp: "10〜14℃", feature: "水温が徐々に上昇し始め、春の魚が動き出す時期" },
  4: { waterTemp: "13〜17℃", feature: "乗っ込みシーズン開始。チヌやメバルの活性が高まる" },
  5: { waterTemp: "16〜20℃", feature: "多くの魚が活発に。回遊魚も接岸し始める好シーズン" },
  6: { waterTemp: "19〜23℃", feature: "梅雨時期で濁りが入りやすいが、魚の活性は高い" },
  7: { waterTemp: "22〜27℃", feature: "夏本番。回遊魚の回遊が活発化し数釣りが楽しめる" },
  8: { waterTemp: "25〜29℃", feature: "水温ピーク。朝夕のマズメ時を狙うのが効果的" },
  9: { waterTemp: "23〜27℃", feature: "残暑で水温は高めだが下旬から下がり始め、秋の荒食いシーズンが開幕する。タチウオや新子のアオリイカなど秋の人気ターゲットが釣れ出し、朝夕のマヅメ時に時合いが集中しやすい。台風の接近が多い時期のため、釣行前の海況確認を徹底したい" },
  10: { waterTemp: "19〜23℃", feature: "水温低下とともに魚が越冬へ向けて荒食いに入り、多くの魚種で釣果が安定する。青物の回遊が本格化してショアジギングの好機となる。日没が早まり夕方の時合いが前倒しになる点には注意。ファミリーにはカワハギやハゼ釣りも楽しみやすい" },
  11: { waterTemp: "15〜19℃", feature: "夏の回遊魚から冬の根魚・底物へ主役が移る時期。カワハギは肝が育つ好シーズンで、アオリイカや青物（ブリ・イナダ・サワラなど）が狙える地域もある。水温低下で終盤に入る釣り物もあり地域差が大きい。日没が16時台と早く夕方の時合いが前倒しになるため、ヘッドライトと防寒の準備を早めに整えたい" },
  12: { waterTemp: "11〜15℃", feature: "水温が10℃台前半まで下がり、夏〜秋の回遊魚が減って根魚・底物が中心になる。カサゴ・カレイ・カワハギ・メジナなどが狙い目で、地域によってはブリ（寒ブリ）の接岸もある。日没は16時台と早く釣行時間が短い上、強風や降雪の日も増える。年末は天気予報を確認し、無理のない釣行計画を立てたい" },
};

/**
 * 月×釣り方の概要テキスト自動生成
 */
export function generateOverview(
  method: FishingMethodDef,
  month: MonthDef
): { waterTemp: string; overview: string } {
  const cond = MONTH_CONDITIONS[month.num];
  const fish = getFishForMethodAndMonth(method, month.num);
  const peakFish = fish.filter((f) => f.isPeak);
  const fishNames = fish.slice(0, 5).map((f) => f.name);

  let overview = `${month.name}（${month.season}）の${method.name}は、水温${cond.waterTemp}の環境で`;

  if (fish.length === 0) {
    overview += `対象魚が少なくオフシーズン気味です。他の釣り方を検討するのも良いでしょう。`;
  } else if (peakFish.length > 0) {
    const peakNames = peakFish.slice(0, 3).map((f) => f.name);
    overview += `${peakNames.join("・")}が最盛期を迎え、絶好のタイミングです。`;
    if (fishNames.length > peakNames.length) {
      const others = fishNames
        .filter((n) => !peakNames.includes(n))
        .slice(0, 3);
      if (others.length > 0) {
        overview += `他にも${others.join("・")}なども狙えます。`;
      }
    }
  } else {
    overview += `${fishNames.join("・")}などが狙えます。`;
  }

  overview += `${cond.feature}。`;

  return { waterTemp: cond.waterTemp, overview };
}

/**
 * FAQ自動生成（3問）
 */
export function generateFAQs(
  method: FishingMethodDef,
  month: MonthDef
): { question: string; answer: string }[] {
  const fish = getFishForMethodAndMonth(method, month.num);
  const spots = getSpotsForMethodAndMonth(method, month.num, 5);
  const peakFish = fish.filter((f) => f.isPeak);

  const fishNames =
    fish.length > 0
      ? fish.slice(0, 5).map((f) => f.name).join("・")
      : "対象魚が少なめ";
  const peakNames =
    peakFish.length > 0
      ? peakFish.slice(0, 3).map((f) => f.name).join("・")
      : "";
  const spotNames =
    spots.length > 0
      ? spots.slice(0, 3).map((s) => s.name).join("・")
      : "データなし";

  const faqs = [
    {
      question: `${month.name}に${method.name}で何が釣れますか？`,
      answer:
        fish.length > 0
          ? `${month.name}の${method.name}では${fishNames}などが釣れます。${peakNames ? `特に${peakNames}は最盛期で、好釣果が期待できます。` : ""}`
          : `${month.name}は${method.name}のオフシーズン気味で、対象魚は限られます。`,
    },
    {
      question: `${month.name}の${method.name}でおすすめのスポットは？`,
      answer:
        spots.length > 0
          ? `${month.name}の${method.name}には${spotNames}などがおすすめです。${spots.length >= 5 ? "他にも多数のスポットで楽しめます。" : ""}`
          : `${month.name}の${method.name}に適したスポット情報は現在準備中です。`,
    },
    {
      question: `${month.name}の${method.name}のコツは？`,
      answer: generateTipsAnswer(method, month),
    },
  ];

  return faqs;
}

function generateTipsAnswer(
  method: FishingMethodDef,
  month: MonthDef
): string {
  const cond = MONTH_CONDITIONS[month.num];
  const seasonTips: Record<string, string> = {
    冬: "防寒対策を万全にし、日中の暖かい時間帯を狙うのが効果的です。魚の活性が低いため、ゆっくりとした誘いや繊細な仕掛けが有効です。",
    春: "水温上昇に伴い魚の活性が高まる時期です。朝マズメ・夕マズメを中心に、潮通しの良いポイントを攻めましょう。",
    夏: "水温が高く魚の活性は高いですが、暑さ対策・水分補給も重要です。朝夕のマズメ時が特に有効で、日中は深場や日陰のポイントを狙いましょう。",
    秋: "荒食いシーズンで最も釣りやすい時期の一つです。幅広い釣り方が有効で、サイズアップも狙えます。",
  };

  return `${month.name}（水温${cond.waterTemp}）の${method.name}では、${seasonTips[month.season]}`;
}

// ===== HowTo スキーマ用データ =====

interface HowToStepData {
  name: string;
  text: string;
}

interface HowToData {
  steps: HowToStepData[];
  supply: string[];
  tool: string[];
  totalTime: string;
}

const METHOD_HOWTO_DATA: Record<string, HowToData> = {
  sabiki: {
    steps: [
      { name: "仕掛けをセットする", text: "竿にリールをセットし、糸をガイドに通します。サビキ仕掛けのスナップを結び、下カゴ式のコマセカゴを取り付けます。" },
      { name: "コマセをカゴに詰める", text: "コマセカゴにアミエビを7〜8分目まで詰めます。チューブタイプなら絞り入れるだけで簡単です。" },
      { name: "仕掛けを投入する", text: "足元に仕掛けを下ろします。まず底まで沈めてからリールを2〜3回巻き、底から少し浮かせた位置にセットします。" },
      { name: "コマセを振り出す", text: "竿を50cm〜1mほど上下にシャクり、コマセを海中に拡散させます。2〜3回シャクったら竿を止めます。" },
      { name: "アタリを待って合わせる", text: "10〜30秒待ち、竿先にブルブルと振動が伝わったら魚がかかった合図です。ゆっくり竿を立てて合わせましょう。" },
      { name: "魚を取り込む", text: "一定速度でリールを巻いて仕掛けを回収し、魚を針から外してクーラーボックスに入れます。" },
    ],
    supply: ["サビキ仕掛け（針4〜6号）", "コマセカゴ", "コマセ（アミエビまたはチューブ）"],
    tool: ["釣り竿（2〜3mの万能竿）", "スピニングリール（2000〜3000番）", "バケツ", "クーラーボックス"],
    totalTime: "PT3H",
  },
  choinage: {
    steps: [
      { name: "仕掛けをセットする", text: "竿にリールをセットし、道糸にちょい投げ用の天秤オモリを結びます。天秤の先に市販の投げ仕掛け（針7〜9号）をセットします。" },
      { name: "エサを針に付ける", text: "青イソメやジャリメを針に通し刺しにします。タラシは2〜3cmほど残すと食いが良くなります。" },
      { name: "仕掛けを投げる", text: "後方の安全を確認し、竿を振って仕掛けを20〜30mほど投げます。力任せに投げず、竿のしなりを使うのがコツです。" },
      { name: "着底を確認する", text: "オモリが底に着いたら糸フケを取り、竿先に軽くテンションがかかる状態にします。竿立てがあると便利です。" },
      { name: "アタリを待って合わせる", text: "竿先の動きに集中します。コツコツと前アタリが出たら少し待ち、グーッと引き込まれたら竿を立てて合わせます。" },
      { name: "魚を取り込む", text: "リールを巻いて寄せ、波打ち際や足元まで来たら抜き上げて取り込みます。" },
    ],
    supply: ["ちょい投げ仕掛け（針7〜9号）", "天秤オモリ（5〜10号）", "エサ（青イソメ・ジャリメ）"],
    tool: ["釣り竿（2〜3mの万能竿またはコンパクトロッド）", "スピニングリール（2000〜3000番）", "竿立て", "クーラーボックス"],
    totalTime: "PT3H",
  },
  "float-fishing": {
    steps: [
      { name: "仕掛けをセットする", text: "道糸にウキ止め・シモリ玉・ウキを通し、サルカンの下にハリスと針をセットします。ガン玉でウキのバランスを調整します。" },
      { name: "タナ（深さ）を設定する", text: "ウキ止めの位置でタナを決めます。まずは1〜2ヒロ（約1.5〜3m）を目安にセットし、反応を見て調整します。" },
      { name: "エサを針に付ける", text: "オキアミや練りエサを針に付けます。オキアミは尾を切ってから刺すと外れにくくなります。" },
      { name: "仕掛けを投入する", text: "ウキごと仕掛けを狙いのポイントに投入します。コマセを使う場合は同じ位置に撒いて魚を寄せます。" },
      { name: "ウキの動きを見て合わせる", text: "ウキが沈んだり横に走ったりしたらアタリです。一呼吸おいてから竿を立てて合わせましょう。" },
      { name: "魚を取り込む", text: "魚の引きに合わせてリールを巻き、タモ網（玉網）があれば使って取り込みます。" },
    ],
    supply: ["ウキ（円錐ウキまたは棒ウキ）", "ハリス・針", "ガン玉", "エサ（オキアミ・練りエサ）"],
    tool: ["磯竿（1〜1.5号、4.5〜5.3m）", "スピニングリール（2500番）", "タモ網", "バッカン・クーラーボックス"],
    totalTime: "PT4H",
  },
  eging: {
    steps: [
      { name: "エギを選ぶ", text: "水深やイカの活性に合わせてエギ（3〜3.5号）を選びます。日中はナチュラル系、濁りがある日はオレンジやピンクが有効です。" },
      { name: "エギをセットする", text: "PEラインの先端にリーダー（フロロカーボン2〜2.5号）をFGノットで結び、スナップ経由でエギを接続します。" },
      { name: "エギをキャストする", text: "狙いのポイントにエギを投げ、着水したらラインを出しながらボトム（底）まで沈めます。" },
      { name: "シャクリを入れる", text: "竿を2〜3回鋭くシャクり上げてエギを跳ね上げます。これがイカを誘うアクションです。" },
      { name: "フォールさせてアタリを取る", text: "シャクリ後にラインを張った状態でエギをゆっくり沈めます。ラインが不自然に走ったり、テンションが変わったらイカが抱いた合図です。" },
      { name: "イカを取り込む", text: "穏やかに竿を立てて合わせ、一定の速度でリールを巻きます。イカは身切れしやすいのでドラグは緩めに設定しましょう。" },
    ],
    supply: ["エギ（3〜3.5号を数色）", "リーダー（フロロカーボン2〜2.5号）"],
    tool: ["エギングロッド（8〜8.6ft）", "スピニングリール（2500〜3000番）", "ギャフまたはタモ網", "イカ締めピック"],
    totalTime: "PT3H",
  },
  lure: {
    steps: [
      { name: "ルアーを選ぶ", text: "狙う魚種に合わせてルアーを選びます。メバル・アジにはジグヘッド+ワーム、青物にはメタルジグが定番です。" },
      { name: "ルアーをセットする", text: "リーダーの先にスナップを結び、ルアーをセットします。PEラインにはリーダー（フロロ1.5〜5号）を忘れずに接続します。" },
      { name: "キャストする", text: "狙いのポイントにルアーを投げます。着水後、狙うタナ（表層・中層・底層）まで沈めます。" },
      { name: "アクションを加える", text: "リールを巻きながらルアーを泳がせます。ただ巻き・トゥイッチ・リフト＆フォールなど、魚の反応を見て変化をつけます。" },
      { name: "アタリを合わせる", text: "ガツンと衝撃が伝わったらすぐにロッドを立てて合わせます。巻き合わせが基本で、大きく煽る必要はありません。" },
      { name: "魚を取り込む", text: "ドラグを活かしてやり取りし、手前まで寄せたらタモ網や抜き上げで取り込みます。" },
    ],
    supply: ["ルアー各種（ジグヘッド+ワーム、メタルジグ、ミノー等）", "リーダー（フロロカーボン）"],
    tool: ["ルアーロッド（ターゲットに応じた長さ・硬さ）", "スピニングリール（2000〜4000番）", "タモ網", "フィッシュグリップ"],
    totalTime: "PT3H",
  },
  anazuri: {
    steps: [
      { name: "仕掛けをセットする", text: "短めの竿にリールをセットし、道糸の先にブラクリ仕掛け（オモリと針が一体化した仕掛け）を結びます。根掛かりに備えて予備の仕掛けを多めに用意しておきます。" },
      { name: "エサを針に付ける", text: "アオイソメや魚の切り身、サバの身餌などを針に付けます。テトラの奥に落とすため、外れにくいよう針にしっかり刺すのがコツです。" },
      { name: "穴に仕掛けを落とし込む", text: "テトラポッドや石積みの隙間（穴）を見つけ、仕掛けを真っ直ぐ落とし込みます。底まで着いたら糸を張り、オモリで底を小突くように誘います。" },
      { name: "アタリを取って即合わせする", text: "コツコツ・ガツガツという明確なアタリが出たら、間髪入れずに竿を立てて合わせます。根魚は根に潜ろうとするため、合わせが遅れると仕掛けを取られます。" },
      { name: "一気に引き抜いて取り込む", text: "掛けたら根に潜られる前に一気に引き上げます。穴から抜き上げたら魚を針から外し、次の穴へテンポよく移動して探り歩きましょう。" },
    ],
    supply: ["ブラクリ仕掛け（3〜10号、予備多め）", "エサ（アオイソメ・サバの切り身・身餌）"],
    tool: ["短竿（1〜1.5m前後の穴釣り竿・コンパクトロッド）", "小型スピニングまたは両軸リール", "フィッシュグリップ", "クーラーボックス"],
    totalTime: "PT2H",
  },
  jigging: {
    steps: [
      { name: "ジグとタックルを準備する", text: "狙う水深と潮の速さに合わせてメタルジグ（30〜60g）を選びます。PEライン1〜2号にフロロリーダー5〜8号をFGノットで結び、スナップ経由でジグを接続します。" },
      { name: "ポイントへフルキャストする", text: "後方の安全を確認し、堤防先端や潮通しのよいポイントから沖へ向かって思い切り遠投します。飛距離が広範囲を探る鍵になります。" },
      { name: "狙いのタナまで沈める", text: "着水後はラインを送り出し、ジグをカウントしながら底（または狙うタナ）まで沈めます。表層の青物狙いなら着水直後から巻き始めます。" },
      { name: "ジャークでジグを動かす", text: "ロッドを煽りながらリールを巻く「ワンピッチジャーク」が基本。速い動きで誘い、ときどきフォール（沈める間）を入れて食わせの間を作ります。" },
      { name: "ヒットしたらやり取りして取り込む", text: "ガツンと衝撃が来たら大きく合わせます。青物は強烈に走るのでドラグを適正に設定し、無理に巻かず魚の引きをいなしながら寄せ、タモ網で取り込みます。" },
    ],
    supply: ["メタルジグ（30〜60gを複数色・重さ）", "フロロリーダー（5〜8号）", "スナップ・アシストフック"],
    tool: ["ショアジギングロッド（9〜10ft・MH〜H）", "スピニングリール（4000〜6000番）", "PEライン（1〜2号）", "タモ網（長柄）"],
    totalTime: "PT4H",
  },
  oyogase: {
    steps: [
      { name: "エサとなる小魚を確保する", text: "まずサビキ釣りでアジ・イワシ・コアジなどの小魚を釣り、活かしバケツやスカリで生きたまま元気に泳がせておきます。新鮮で元気なエサほど大物に食われやすくなります。" },
      { name: "泳がせ仕掛けをセットする", text: "道糸にウキ仕掛け、または飲ませ用の遊動仕掛け（オモリ・ハリス・親針＋孫針）をセットします。狙う層に応じてウキ下やオモリを調整します。" },
      { name: "生きエサを針に付ける", text: "小魚の鼻先または背中に親針を、尻尾付近に孫針を掛けます。魚が弱らないよう手早く付け、海面にそっと投入します。" },
      { name: "仕掛けを投入してアタリを待つ", text: "堤防先端や潮通しのよい沖目に仕掛けを送り込み、生きエサを自然に泳がせます。竿を置き竿にしてドラグを緩め、大物のアタリをじっくり待ちます。" },
      { name: "本アタリで合わせて取り込む", text: "ウキが消し込む・竿先が大きく舞い込むなど本アタリが出たら、糸を送って魚が完全に食い込むのを待ってから大きく合わせます。大型はタモ網で確実に取り込みましょう。" },
    ],
    supply: ["泳がせ仕掛け（親針＋孫針、ハリス6〜10号）", "オモリ・ウキ", "生きエサ用サビキ仕掛け"],
    tool: ["強めの磯竿・万能竿（3〜4号）", "中〜大型スピニングリール（4000〜6000番）", "活かしバケツ・エアーポンプまたはスカリ", "タモ網"],
    totalTime: "PT5H",
  },
  "entou-kago": {
    steps: [
      { name: "仕掛けをセットする", text: "道糸の先に遠投ウキ、その下にコマセを詰める天秤カゴ、さらにハリス（2〜4号）と針を接続します。ウキ・カゴ・ハリスのバランスを整えるのが遠投と食いの鍵です。" },
      { name: "カゴにコマセを詰める", text: "天秤カゴにオキアミやアミエビのコマセを詰めます。詰めすぎると飛距離が落ちるため、7〜8分目を目安にします。針にも刺しエサ（オキアミ）を付けます。" },
      { name: "沖のポイントへ遠投する", text: "後方の安全を確認し、磯竿のしなりを活かして沖の潮目やナブラへ向かって大きく遠投します。50〜80mの飛距離で広範囲の魚を狙えます。" },
      { name: "タナを合わせてコマセを振り出す", text: "ウキが立ったら設定したタナ（3〜5ヒロが基本）までなじませ、軽く竿をあおってカゴのコマセを海中に拡散させ、刺しエサと同調させます。" },
      { name: "ウキの変化で合わせて取り込む", text: "ウキが勢いよく消し込んだらアタリです。一呼吸おいて大きく合わせ、マダイやイサキの強い引きをドラグでいなしながら寄せ、タモ網で取り込みます。" },
    ],
    supply: ["天秤カゴ（遠投用）", "遠投ウキ", "ハリス・針（ハリス2〜4号）", "コマセ（オキアミ・アミエビ）", "刺しエサ（オキアミ）"],
    tool: ["遠投磯竿（3〜4号、5.3m前後）", "大型スピニングリール（4000〜5000番）", "ナイロンまたはPE道糸", "タモ網・バッカン"],
    totalTime: "PT4H",
  },
  ajing: {
    steps: [
      { name: "常夜灯のある釣り場を選ぶ", text: "アジは夜、常夜灯の明かりに集まる小魚やプランクトンを追って岸近くに寄ってきます。明かりが海面に落ちている漁港や堤防の角を選び、夕方から入ると場所を確保しやすくなります。" },
      { name: "ジグヘッドとワームを付ける", text: "細い糸（エステル0.3号前後かPE0.2〜0.3号）の先にフロロカーボンのリーダーを結び、1〜1.5gのジグヘッドに1〜2インチのワームを真っすぐ刺します。曲がって刺さると回転して食いが落ちます。" },
      { name: "明暗の境目に投げてカウントする", text: "明かりと暗がりの境目の少し先に投げ、着水からの秒数を数えて沈めます。5秒、10秒と数える秒数を変えて、アジがいる深さを探します。" },
      { name: "小さく誘ってから止める", text: "竿先を小さく2〜3回あおってワームを跳ね上げ、そのあと止めて沈ませます。アジは止めて沈んでいる間に食うことが多いので、糸の張りを保って手元の変化を待ちます。" },
      { name: "コツッと来たら手首で合わせる", text: "手元にコツッと小さな感触が来たら、手首を返して素早く合わせます。アジは口が柔らかく切れやすいので、強く引き抜かず一定の速さで巻いて取り込みます。" },
    ],
    supply: ["ジグヘッド（0.6〜2g）", "ワーム（1〜2インチ）", "リーダー（フロロカーボン0.8〜1.5号）"],
    tool: ["アジング用ロッド（5〜6.5ft・ソリッドティップ）", "小型スピニングリール（1000〜2000番）", "エステルまたはPEライン（0.2〜0.4号）", "ヘッドライト"],
    totalTime: "PT3H",
  },
};

/**
 * 釣り方×月のHowTo JSON-LDスキーマを生成
 */
export function generateHowToJsonLd(
  method: FishingMethodDef,
  month: MonthDef,
  fish: { name: string; isPeak: boolean }[]
) {
  const howtoData = METHOD_HOWTO_DATA[method.slug];
  if (!howtoData) return null;

  const cond = MONTH_CONDITIONS[month.num];
  const peakFishNames = fish.filter((f) => f.isPeak).slice(0, 3).map((f) => f.name);
  const fishNames = fish.slice(0, 5).map((f) => f.name);

  const targetFishText = peakFishNames.length > 0
    ? `${peakFishNames.join("・")}が最盛期`
    : fishNames.length > 0
      ? `${fishNames.join("・")}が狙える`
      : "釣れる魚は限られる";

  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `${month.name}の${method.name}ガイド`,
    description: `${month.name}（水温${cond.waterTemp}）の${method.name}の手順を解説。${targetFishText}時期です。`,
    totalTime: howtoData.totalTime,
    supply: howtoData.supply.map((s) => ({
      "@type": "HowToSupply",
      name: s,
    })),
    tool: howtoData.tool.map((t) => ({
      "@type": "HowToTool",
      name: t,
    })),
    step: howtoData.steps.map((step, idx) => ({
      "@type": "HowToStep",
      name: step.name,
      text: step.text,
      position: idx + 1,
    })),
  };
}

/**
 * 月×釣り方のページで使う全データをまとめて取得
 */
export function getMethodMonthPageData(
  methodSlug: string,
  monthSlug: string
) {
  const method = getMethodBySlug(methodSlug);
  const month = getMonthBySlug(monthSlug);
  if (!method || !month) return null;

  const fish = getFishForMethodAndMonth(method, month.num);
  const spots = getSpotsForMethodAndMonth(method, month.num);
  const { waterTemp, overview } = generateOverview(method, month);
  const faqs = generateFAQs(method, month);
  const howToJsonLd = generateHowToJsonLd(method, month, fish);

  const prevMonth = MONTHS[(month.num - 2 + 12) % 12];
  const nextMonth = MONTHS[month.num % 12];

  return {
    method,
    month,
    fish,
    spots,
    waterTemp,
    overview,
    faqs,
    howToJsonLd,
    prevMonth,
    nextMonth,
  };
}
