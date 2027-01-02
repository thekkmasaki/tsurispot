/** 構造物カテゴリ（特許 衛星画像解析 9分類） */
export type StructureCategory =
  | "seawall"          // 護岸
  | "tetrapod"         // テトラポッド
  | "rocky"            // 岩礁
  | "sandy"            // 砂浜
  | "pier"             // 桟橋
  | "port-facility"    // 港湾施設
  | "other-structure"  // その他構造物
  | "water"            // 水域
  | "land";            // 陸地

export const STRUCTURE_CATEGORY_LABELS: Record<StructureCategory, string> = {
  seawall: "護岸",
  tetrapod: "テトラポッド",
  rocky: "岩礁",
  sandy: "砂浜",
  pier: "桟橋",
  "port-facility": "港湾施設",
  "other-structure": "その他構造物",
  water: "水域",
  land: "陸地",
};

/** 8地域（regions-group.ts 準拠） */
export type RegionSlug =
  | "hokkaido"
  | "tohoku"
  | "kanto"
  | "chubu"
  | "kinki"
  | "chugoku"
  | "shikoku"
  | "kyushu";

/** 地域別シーズンオーバーライド */
export interface RegionalSeasonData {
  seasonMonths: number[];
  peakMonths: number[];
}

export interface Region {
  id: string;
  prefecture: string;
  areaName: string;
  slug: string;
}

export interface FishingSpot {
  id: string;
  name: string;
  slug: string;
  isManagedPond?: boolean; // 管理釣り場 (営業時間あり): 混雑予想・タマヅメ等のおすすめ時間帯を非表示
  /** isManagedPond の施設の種類。managed=管理釣り場(トラウト等) / tsuribori=釣り堀(コイ・ヘラ・エビ等) / kaijo=海上釣り堀。省略時は managed */
  facilityKind?: "managed" | "tsuribori" | "kaijo";
  description: string;
  latitude: number;
  longitude: number;
  address: string;
  accessInfo: string;
  region: Region;
  spotType: "port" | "beach" | "rocky" | "river" | "pier" | "breakwater" | "surf" | "lake" | "pond";
  /** "banned" は全面釣り禁止。元データには書かず、fishingBan から自動で付く（lib/full-ban.ts） */
  difficulty: "beginner" | "intermediate" | "advanced" | "all" | "banned";
  isFree: boolean;
  /**
   * 川・湖で遊漁券の案内が要る場所（lib/data/fishing-ticket.ts が付ける。元データには書かない）。
   * 付いている釣り場は isFree=false になる。"required"=必要と確認済み、"check"=要確認
   */
  fishingTicket?: "required" | "check";
  feeDetail?: string;
  hasParking: boolean;
  parkingDetail?: string;
  hasToilet: boolean;
  hasConvenienceStore: boolean;
  hasFishingShop: boolean;
  hasRentalRod: boolean;
  rentalDetail?: string;
  mainImageUrl: string;
  imageAttribution?: string;
  images: string[];
  rating: number;
  reviewCount: number;
  catchableFish: CatchableFish[];
  bestTimes: BestTime[];
  tackleRecommendations: TackleRecommendation[];
  tideAdvice?: TideAdvice;
  mazumeInfo?: MazumeInfo;
  gearGuides?: GearGuide[];
  safetyLevel?: "safe" | "caution" | "danger";
  safetyNotes?: string[];
  isKuchikomiSpot?: boolean;
  youtubeLinks?: YouTubeSearchLink[];
  rules?: SpotRules;
  /** 現在釣りが禁止されている場合の情報。設定すると警告バナーを出し、釣果投稿を封鎖する */
  fishingBan?: FishingBan;
  /** 釣りはできるが釣り方・時間・魚種に制限がある（lib/data/spot-fishing-limits.ts） */
  fishingLimit?: FishingLimit;
  /** 閉店・閉業した施設（lib/data/spot-closures.ts）。元データには書かない。付いている施設は fishingSpots に入らない */
  closure?: SpotClosure;
  parkingPeakInfo?: ParkingPeakInfo;
  parkingGuide?: ParkingGuide;
  familyInfo?: FamilyInfo;
  spotPhotos?: SpotPhoto[];
  googleRating?: number;
  googleReviewCount?: number;
  managementInfo?: ManagementInfo;
  officialUrl?: string;
  /** 施設公式の交通アクセス案内。あれば「ナビで行く」を座標の経路案内ではなくこのURLにする（座標が番地まで合っていない施設向け） */
  accessUrl?: string;
  /** 構造物カテゴリ（特許: 衛星画像解析による自動分類） */
  structureTypes?: StructureCategory[];
  /** 衛星画像URL */
  satelliteImageUrl?: string;
  /**
   * 実績サイト等から裏取りした、このスポット固有の攻略メモ。
   * AI創作ではなく既存の一次情報（釣果サイト・釣具店情報・ブログ等）の要約で、
   * 出典(source)必須。ユーザー投稿(SpotContribution/CatchReport)とは別系統の編集情報。
   * spot-tips-add.ts で定義し、spots.ts の統合パイプラインで後付けマージする。
   */
  localTips?: { text: string; source: string }[];
}

/**
 * 一覧カード表示用の軽量スポット型。
 * SpotCard / SpotListClient のフィルタが使うフィールドのみを持つ。catchableFish の重い
 * FishSpecies(24フィールド) を fishNames/methods(文字列配列) に削減し、穴場/高級魚判定は
 * サーバーで事前計算したフラグ(isHiddenGem/hasPremiumFish)として持つ。全 FishingSpot を
 * クライアントへ渡す代わりにこの型へ map することで JS バンドルと RSC ペイロードを削減する。
 * 変換は lib/data/list-spot.ts の toListSpot（サーバー専用）で行う。
 */
export interface ListSpot {
  id: string;
  slug: string;
  name: string;
  address: string;
  region: Region;
  latitude: number;
  longitude: number;
  spotType: FishingSpot["spotType"];
  /** 大分類（海・川・湖池・釣り堀・管理釣り場）。サーバーで計算して渡す */
  category: import("@/lib/spot-category").SpotCategoryKey;
  categoryDetail: string | null;
  difficulty: FishingSpot["difficulty"];
  isFree: boolean;
  fishingTicket?: FishingSpot["fishingTicket"];
  hasParking: boolean;
  hasToilet: boolean;
  hasConvenienceStore: boolean;
  hasFishingShop: boolean;
  hasRentalRod: boolean;
  mainImageUrl: string;
  rating: number;
  /** サーバー事前計算: 人気順の点数（/ranking と同じ計算。lib/ranking-score.ts） */
  popularity?: number;
  /** 釣れる魚の名前（first-seen 順で unique。表示・対象魚フィルタ用） */
  fishNames: string[];
  /** 釣法（unique。釣法フィルタ用） */
  methods: string[];
  /** サーバー事前計算: 穴場判定 */
  isHiddenGem: boolean;
  /** サーバー事前計算: 口コミが少なく混みにくい釣り場（「近くの穴場」。lib/quiet-spot.ts） */
  isQuietSpot?: boolean;
  /** サーバー事前計算: 高級魚が釣れるか */
  hasPremiumFish: boolean;
  /**
   * サーバー事前計算: 地形（水深）タイプ（海しる等深線による目安。lib/depth-terrain.ts）。
   * 海のスポットのみ。川・池・湖やデータが無いスポットは undefined
   */
  depthTerrain?: "steep" | "moderate" | "shallow";
  /** サーバー事前計算: 釣り禁止の短いラベル（例:「一部区域が釣り禁止」）。禁止の登録が無ければ undefined */
  banLabel?: string;
}

/**
 * 地図ページ(/map)用の軽量スポット型。マーカー描画・ポップアップ・混雑予想・spotType色分け・
 * アフィリエイト導線・魚種フィルタ・検索に必要なフィールドのみを持つ。FishingSpot 全件を
 * クライアントへ渡す代わりにこの型へ map することで JS バンドルと RSC ペイロードを削減する。
 * 変換は lib/data/list-spot.ts の toMapSpot（サーバー専用）で行う。
 */
export interface MapSpot {
  id: string;
  slug: string;
  name: string;
  address: string;
  region: Region;
  latitude: number;
  longitude: number;
  spotType: FishingSpot["spotType"];
  difficulty: FishingSpot["difficulty"];
  isFree: boolean;
  hasParking: boolean;
  mainImageUrl: string;
  rating: number;
  reviewCount: number;
  /** 釣れる魚の名前と slug。slug で first-seen unique 化し、両配列は同じ順序・同じ長さで対応する（表示・魚種フィルタ用）。 */
  fishNames: string[];
  fishSlugs: string[];
  /** 釣法（unique）。アフィリエイト導線用。 */
  methods: string[];
  /** 夜釣り対象が含まれるか。アフィリエイト導線用。 */
  isNightFishing: boolean;
  /** 管理釣り場か。混雑予想を出さない判定用。 */
  isManagedPond: boolean;
}

/**
 * 釣り禁止スポットの情報。
 *
 * 「そこで釣りが合法か」を表現する唯一のフィールド。SpotRules は釣法ごとの可否
 * （投げ釣り/ルアー/コマセ）しか表せず、「釣り自体が禁止」を表現できなかったため追加した。
 *
 * 運用ルール:
 * - sourceUrls は**一次情報のみ**（自治体・港湾管理者・漁協・県の公式ページ）。
 *   釣り情報サイト由来の「全面禁止」情報は誇張が多く、検証した6件すべてが
 *   実際には一部区域のみの禁止だった。裏が取れないものは fishingBan を設定せず、
 *   rules.restrictedAreas の注意喚起にとどめる。
 * - confirmedAt から時間が経つと規制状況は変わる。定期的な再確認が必要。
 */
export interface FishingBan {
  /** full=釣り自体が禁止 / partial=一部区域・条件付きの禁止 */
  scope: "full" | "partial";
  /** 禁止の内容と根拠（ページに表示される本文） */
  reason: string;
  /**
   * 根拠の種類。official（省略時）= 管理者・自治体の一次情報で確認済み。
   * unofficial = 公式の公表は未確認だが、漁協の告知を伝える報道・釣りサイト・利用者の指摘など具体的な二次情報がある。
   * どちらも同じ警告バナーで表示し、unofficial は「未確認情報」と明示する（2026-11 表示の統一）。
   */
  basis?: "official" | "unofficial";
  /** 出典URL。official は一次情報のみ。unofficial は二次情報のURL（無い場合は sourceNote に出どころを書く） */
  sourceUrls: string[];
  /** 出典の説明（unofficial で URL が無い・URLだけでは出どころが分からないとき。例: 「2026年11月、利用者からの指摘」） */
  sourceNote?: string;
  /** 確認日 "YYYY-MM-DD" */
  confirmedAt: string;
  /** 代替として案内する釣り可能スポットの slug */
  alternativeSpotSlugs?: string[];
  /**
   * 一部禁止のうち「釣りはできて、柵の中や時期だけが禁止」と公式の案内で確かめた所。
   * 「一部区域が釣り禁止」だけだと釣りができない場所に見えるので、釣りができることを先に出す。
   */
  open?: {
    /** バナーの見出し（例: 「海側の護岸は釣りができます。立入禁止は陸側の柵の中だけです」） */
    headline: string;
    /** 短いラベル（例: 「釣り可・柵の中は立入禁止」） */
    label: string;
  };
  /** 禁止の場所や条件を名指しするバナーの見出し（無ければ「◯◯には釣り禁止区域があります」）。短いラベルや色は変えない */
  headline?: string;
  /** 管理者の最新の発表日 "YYYY-MM-DD"。confirmedAt（ツリスポが確かめた日）と分けて見せる */
  announcedAt?: string;
}

/** 場所全体で一年中できない釣り方（FishingLimit.forbidden） */
export type ForbiddenFishingStyle = "casting" | "lure" | "chum" | "night";

/**
 * 釣りはできるが、釣り方・時間・魚種などに制限がある（釣り禁止とは分けて表示する）。
 * データは lib/data/spot-fishing-limits.ts。
 */
export interface FishingLimit {
  /** 要約（例: 「まき餌釣り禁止」） */
  label: string;
  /** 制限の内容と根拠（ページに表示される本文） */
  reason: string;
  /** 場所全体で一年中できない釣り方。おすすめの釣り方からも外す。区域・期間が限られるものは書かない */
  forbidden?: ForbiddenFishingStyle[];
  /** 根拠の種類。FishingBan と同じ（省略時は official） */
  basis?: "official" | "unofficial";
  sourceUrls: string[];
  sourceNote?: string;
  /** 確認日 "YYYY-MM-DD" */
  confirmedAt: string;
}

/** 閉店・閉業の情報。データは lib/data/spot-closures.ts。 */
export interface SpotClosure {
  /** 閉店日（最終営業日） "YYYY-MM-DD" */
  closedOn: string;
  /** 閉店の根拠（ページに表示される本文） */
  note: string;
  sourceUrls: string[];
  /** 確認日 "YYYY-MM-DD" */
  confirmedAt: string;
}

export interface SpotRules {
  castingAllowed: boolean;
  lureAllowed: boolean;
  chumAllowed: boolean;
  nightFishing?: boolean;
  fishingLicenseRequired: boolean;
  maxRods?: number;
  minKeepSize?: string;
  restrictedAreas?: string[];
  otherRules?: string[];
  /** 公式情報でルールを確認した日（YYYY-MM-DD）。無いものは表示で断定しない */
  verifiedAt?: string;
  /** 釣り方の禁止の公式の出典。データは lib/data/spot-rule-sources.ts */
  restriction?: { label: string; detail?: string; sourceUrls: string[]; confirmedAt: string };
}

export interface ParkingPeakInfo {
  peakStartTime: string;
  recommendedArrival: string;
  alternateParking?: string;
}

export interface ParkingGuide {
  fee: "free" | "paid" | "conditional";
  feeDetail?: string;
  capacity?: number;
  parkingName?: string;
  locationNote?: string;
  parkingLatitude?: number;
  parkingLongitude?: number;
  walkToSpot?: string;
  peakTime?: string;
  alternate?: AlternateParking[];
  notes?: string[];
}

export interface AlternateParking {
  name: string;
  distance?: string;
  fee?: string;
  latitude?: number;
  longitude?: number;
}

export interface FamilyInfo {
  strollerAccessible: boolean;
  hasRailing: boolean;
  hasPlayArea: boolean;
  parkingToSpotDistance?: string;
  hasBabyChanging: boolean;
  hasNursing: boolean;
  familyNotes?: string;
}

export interface SpotPhoto {
  url: string;
  alt: string;
  credit: string;
}

export interface ManagementInfo {
  organizationName: string;
  contactPhone?: string;
  contactUrl?: string;
  openingHours?: string;
  closedDays?: string;
  fishingFee?: string;
  licensingInfo?: string;
  notes?: string[];
  /** 料金・営業時間・定休日を公式情報で確認した日（YYYY-MM-DD）。詳細ページに表示する */
  verifiedAt?: string;
  /** verifiedAt に確かめた項目。省略時は区別なし（料金・営業時間・定休日のどれを見たか記録がない） */
  verifiedItems?: ("fee" | "hours" | "closedDays")[];
  /** 確認に使ったページの種類。省略時は施設・運営者の公式サイト。municipal=自治体・観光協会のページ / sns=公式SNS */
  verifiedBy?: "municipal" | "sns";
  /** 確認に使った公式ページ */
  sourceUrl?: string;
}

export interface FishSpecies {
  id: string;
  name: string;
  nameKana: string;
  nameEnglish: string;
  scientificName: string;
  slug: string;
  description: string;
  category: "sea" | "freshwater" | "brackish";
  family: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  tasteRating: number;
  sizeCm: string;
  /** 実写ヒーロー画像。品質基準を満たす写真が無い魚種は未設定にし、FishImage の
   *  グラデーションプレースホルダーへフォールバックさせる（低品質画像を出さない）。 */
  imageUrl?: string;
  seasonMonths: number[];
  peakMonths: number[];
  cookingTips: string[];
  spots: SpotSummary[];
  spotCount?: number; // /fish リストページ用の軽量化フィールド: spots は先頭3件のみ、総数を保持
  aliases?: string[];
  popularity?: number;
  fishingMethods?: FishingMethod[];
  youtubeLinks?: YouTubeSearchLink[];
  userPhotos?: UserPhoto[];
  isPoisonous?: boolean;
  poisonType?: string;
  dangerLevel?: "low" | "medium" | "high";
  dangerNotes?: string[];
}

export interface UserPhoto {
  url: string;
  alt: string;
  credit: string;
}

export interface FishingMethod {
  methodName: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  description: string;
  bestSeason: string;
  tackle: {
    rod: string;
    reel: string;
    line: string;
    hookOrLure: string;
    otherItems: string[];
  };
  tips: string[];
}

export interface SpotSummary {
  id: string;
  name: string;
  slug: string;
  spotType: FishingSpot["spotType"];
  region: Region;
  rating: number;
  catchRating: "excellent" | "good" | "fair";
  /** 釣れる度スコア（fish-aptitude、並び順用。サーバー内専用でクライアントへは渡さない） */
  catchScore?: number;
  latitude: number;
  longitude: number;
}

export interface CatchableFish {
  fish: FishSpecies;
  monthStart: number;
  monthEnd: number;
  peakSeason: boolean;
  catchDifficulty: "easy" | "medium" | "hard";
  recommendedTime: string;
  method: string;
  /** 釣果情報の出典（釣具店名・釣果サイト等） */
  source?: string;
}

export interface BestTime {
  label: string;
  timeRange: string;
  rating: "best" | "good" | "fair";
}

export interface TackleRecommendation {
  id: string;
  name: string;
  category: "rod" | "reel" | "line" | "hook" | "lure" | "set" | "other";
  brand: string;
  description: string;
  imageUrl: string;
  price: number;
  amazonUrl: string;
  rakutenUrl: string;
  rating: number;
  reviewCount: number;
  isBeginnerFriendly: boolean;
}

export interface TideAdvice {
  bestTide: string;
  bestTidePhase: string;
  description: string;
}

export interface MazumeInfo {
  springSunrise: string;
  springSunset: string;
  summerSunrise: string;
  summerSunset: string;
  autumnSunrise: string;
  autumnSunset: string;
  winterSunrise: string;
  winterSunset: string;
  tip: string;
}

export interface GearGuide {
  targetFish: string;
  method: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  rod: string;
  reel: string;
  line: string;
  hook: string;
  otherItems: string[];
  tip: string;
  shopAdvice?: string;
}

export interface YouTubeSearchLink {
  label: string;
  searchQuery: string;
  description: string;
}

export interface TackleShop {
  id: string;
  name: string;
  slug: string;
  description: string;
  latitude: number;
  longitude: number;
  address: string;
  phone: string;
  website?: string;
  businessHours: string;
  closedDays: string;
  region: Region;
  hasLiveBait: boolean;
  hasFrozenBait: boolean;
  hasRentalRod: boolean;
  hasParking?: boolean;
  parkingDetail?: string;
  services: string[];
  baitStock?: BaitStock[];
  nearbySpotSlugs: string[];
  imageUrl: string;
  photos?: string[];
  ownerMessage?: string;
  rating: number;
  isPremium: boolean;
  /** 掲載プラン: free(デフォルト) / basic(初年度500円・2年目〜980円) / pro(初年度1,980円・2年目〜2,980円) */
  planLevel?: "free" | "basic" | "pro";
  /** クーポン情報（プロプラン） */
  coupon?: { title: string; description: string; validUntil: string };
}

export interface BaitStock {
  name: string;
  available: boolean;
  price?: string;
  updatedAt: string;
}

/** Stripe サブスクリプション情報（DynamoDB保存） */
export interface SubscriptionData {
  stripeSubscriptionId: string;
  plan: "basic" | "pro";
  status: "active" | "past_due" | "canceled" | "unpaid";
  currentPeriodEnd: string;
  cancelAtPeriodEnd?: boolean;
}

export type SpotTypeLabel = {
  [key in FishingSpot["spotType"]]: string;
};

export const SPOT_TYPE_LABELS: SpotTypeLabel = {
  port: "漁港",
  beach: "砂浜",
  rocky: "磯",
  river: "河川",
  pier: "桟橋",
  breakwater: "堤防",
  surf: "サーフ",
  lake: "湖沼",
  pond: "管理釣り場（ポンド）",
};

export const DIFFICULTY_LABELS = {
  beginner: "初心者向け",
  intermediate: "中級者向け",
  advanced: "上級者向け",
  all: "初心者〜上級者向け",
  banned: "釣り禁止情報あり",
} as const;

/** 絞り込み・入力フォームで選ばせる難易度（釣り禁止は難易度ではないので選択肢に出さない） */
export const DIFFICULTY_OPTIONS = Object.entries(DIFFICULTY_LABELS).filter(([key]) => key !== "banned") as [
  "beginner" | "intermediate" | "advanced" | "all",
  string,
][];

export const CATCH_RATING_LABELS = {
  excellent: "◎",
  good: "○",
  fair: "△",
} as const;

export const BEST_TIME_LABELS = {
  best: "◎ 最高",
  good: "○ 良い",
  fair: "△ まずまず",
} as const;

export const SAFETY_LEVEL_LABELS = {
  safe: "安全",
  caution: "注意",
  danger: "危険",
} as const;
