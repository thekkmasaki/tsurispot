/**
 * 運営向けモデレーション通知（Discord・ベストエフォート）。
 * 失敗しても呼び出し元の処理は成功させる。
 */
export function notifyModeration(text: string): void {
  const url =
    process.env.DISCORD_MODERATION_WEBHOOK_URL || process.env.DISCORD_WEBHOOK_URL;
  if (!url) return;
  // fire-and-forget（レスポンスをブロックしない。App Runnerの常駐Nodeで完了する）
  void fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content: text, allowed_mentions: { parse: [] } }),
  }).catch(() => {
    /* 通知失敗は無視 */
  });
}
