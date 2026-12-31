/** 日本時間の日付（YYYY-MM-DD）の計算。見る人の端末の時間帯や、サーバーの UTC に左右されない */

/** いまの日本時間の「時」（0〜23） */
export const nowHourJST = (now: Date = new Date()): number => (now.getUTCHours() + 9) % 24;

/** 0=日曜 */
export const weekdayOf = (date: string): number => new Date(`${date}T00:00:00Z`).getUTCDay();

/** その日から14日分 */
export function next14Days(from: string): string[] {
  const start = Date.parse(`${from}T00:00:00Z`);
  return Array.from({ length: 14 }, (_, i) => new Date(start + i * 86_400_000).toISOString().slice(0, 10));
}
