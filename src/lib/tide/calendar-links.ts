// 潮見表のカレンダー登録（/tides/[station]/calendar.ics）で使うURLの組み立て。
// クライアント安全（fs等のサーバー依存なし）。

const HOST = "tsurispot.com";
/** GA4 でカレンダー経由の流入を見分けるための印（canonical はページ側で固定されている） */
const UTM = "utm_source=calendar&utm_medium=ics";

/** カレンダーアプリが定期的に読みに来るURL */
export function tideCalendarUrl(slug: string): string {
  return `https://${HOST}/tides/${slug}/calendar.ics`;
}

/** iPhone・iPad・Mac の登録画面を開くURL（webcal: は端末のカレンダーに渡される） */
export function tideWebcalUrl(slug: string): string {
  return `webcal://${HOST}/tides/${slug}/calendar.ics`;
}

/** Googleカレンダー（パソコンのブラウザ）の登録画面を開くURL。cid は webcal: 形式で渡す */
export function tideGoogleCalendarUrl(slug: string): string {
  return `https://www.google.com/calendar/render?cid=${encodeURIComponent(tideWebcalUrl(slug))}`;
}

/**
 * 予定の中に入れる、その日の潮見表へのリンク。
 * 日付は #YYYY-MM-DD で渡す（クエリにすると日付の数だけ別URLになり、エッジの控えが効かなくなるため）。
 */
export function tidePageUrlForDate(slug: string, dateStr: string): string {
  return `https://${HOST}/tides/${slug}?${UTM}#${dateStr}`;
}

/** location.hash から日付（"YYYY-MM-DD"）を取り出す。実在しない日付や別のアンカーは null */
export function parseTideDateHash(hash: string): string | null {
  const m = /^#(\d{4}-\d{2}-\d{2})$/.exec(hash);
  if (!m) return null;
  const d = new Date(`${m[1]}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  // 2027-02-30 のような日付は Date が翌月に繰り越すため、往復で一致するかを見る
  return d.toISOString().slice(0, 10) === m[1] ? m[1] : null;
}
