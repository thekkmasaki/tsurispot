/**
 * GA4 イベント計測ユーティリティ（検索・お気に入り・Push購読）
 *
 * 送信パターンは affiliate-config.ts の trackAffiliateClick /
 * ads-tracking.ts の trackAdEvent に揃えている
 * （SSR・gtag 未ロード時は早期 return で何もしない）。
 *
 * - search / select_content / add_to_wishlist は GA4 標準（推奨）イベント
 * - remove_from_wishlist / push_subscription はカスタムイベント
 */

/** サイト内検索の実行を GA4 標準イベント `search` として送信 */
export function trackSearch(params: { searchTerm: string; resultCount: number }) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "search", {
    search_term: params.searchTerm,
    result_count: params.resultCount,
  });
}

/** 検索結果の選択を GA4 標準イベント `select_content` として送信 */
export function trackSearchSelect(params: { itemType: string; slug: string }) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "select_content", {
    content_type: params.itemType,
    item_id: params.slug,
  });
}

/**
 * お気に入りの追加/削除を送信
 * - add: GA4 標準イベント `add_to_wishlist`
 * - remove: カスタムイベント `remove_from_wishlist`
 */
export function trackFavorite(params: { action: "add" | "remove"; slug: string }) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag(
    "event",
    params.action === "add" ? "add_to_wishlist" : "remove_from_wishlist",
    { item_id: params.slug },
  );
}

/** 回遊リンクの種別（GA4 の content_type に入る） */
export type InternalLinkContentType =
  | "nearby_spot"
  | "same_pref_spot"
  | "pref_all"
  | "related_post";

/**
 * サイト内の回遊リンクのクリックを GA4 標準イベント `select_content` として送信
 *
 * PV/セッション改善施策の効果測定用。どの導線が実際に次のページへ繋がったかを
 * link_placement（設置箇所）と link_position（同一モジュール内の並び順）で切り分ける。
 * 次元名の link_placement は ads-tracking.ts の ad_placement と衝突させないために分けている。
 */
export function trackInternalLink(params: {
  contentType: InternalLinkContentType;
  itemId: string;
  linkPlacement: string;
  position?: number;
}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "select_content", {
    content_type: params.contentType,
    item_id: params.itemId,
    link_placement: params.linkPlacement,
    ...(params.position !== undefined ? { link_position: params.position } : {}),
  });
}

/**
 * 釣果投稿の完了をカスタムイベント `post_submit` として送信
 *
 * 投稿促進施策のファネル計測用（フォーム到達→完了→2件目）。
 * has_comment でチップ任意化後の「作文なし投稿」の割合を追える。
 */
export function trackPostSubmit(params: {
  spotSlug: string;
  loggedIn: boolean;
  hasComment: boolean;
  hasPhoto: boolean;
  pioneer?: boolean;
  /** 投稿経路（"mcp" = AI アシスタントの下書きから） */
  via?: string;
}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "post_submit", {
    ...(params.via ? { via: params.via } : {}),
    item_id: params.spotSlug,
    logged_in: params.loggedIn,
    has_comment: params.hasComment,
    has_photo: params.hasPhoto,
    pioneer: params.pioneer ?? false,
  });
}

/**
 * 投稿リザルト画面の表示をカスタムイベント `post_result_view` として送信
 *
 * post_submit とのペアで「完了→リザルト到達→2件目」の継続ファネルを計測する。
 */
export function trackPostResultView(params: {
  promoted: boolean;
  anonymous: boolean;
  newDexCount: number;
  pioneer?: boolean;
}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "post_result_view", {
    promoted: params.promoted,
    anonymous: params.anonymous,
    new_dex_count: params.newDexCount,
    pioneer: params.pioneer ?? false,
  });
}

export type PushSubscriptionAction = "subscribe" | "unsubscribe" | "permission_denied" | "error";

/** Web Push 購読状態の変化をカスタムイベント `push_subscription` として送信（list: どの通知か） */
export function trackPush(params: { action: PushSubscriptionAction; list: "weekly" | "morning" | "news" }) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "push_subscription", {
    subscription_action: params.action,
    push_list: params.list,
  });
}

export type TideCalendarMethod = "apple" | "google" | "copy";

/**
 * 潮見表の「カレンダーに追加」のクリックをカスタムイベント `tide_calendar_add` として送信
 *
 * 登録が終わったかどうかはカレンダーアプリの中で決まるため、ここで分かるのは押した数まで。
 * 登録後にサイトへ戻ってきた人数は utm_source=calendar で見る。
 */
export function trackTideCalendar(params: { method: TideCalendarMethod; station: string }) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "tide_calendar_add", {
    method: params.method,
    item_id: params.station,
  });
}

/** 現地の1タップ報告の完了をカスタムイベント `field_report` として送信（目標: 月300件） */
/** 1タップ報告。釣行の結果は、件数をイベント名だけで数えられるように trip_caught / trip_no_catch も送る */
export function trackFieldReport(params: { spotSlug: string; kind: string; source?: "spot" | "followup" }) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "field_report", {
    item_id: params.spotSlug,
    report_kind: params.kind,
    report_source: params.source ?? "spot",
  });
  if (params.kind === "caught" || params.kind === "no_catch") {
    window.gtag("event", `trip_${params.kind}`, { item_id: params.spotSlug, report_source: params.source ?? "spot" });
  }
}
