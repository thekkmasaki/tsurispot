import { redis } from "@/lib/redis";
import { sendPush, type PushPayload } from "@/lib/push";
import { parsePushSubscription, type ValidPushSubscription } from "@/lib/push-endpoint";

/** 毎週の釣果の通知の登録先（Redis の SET。1件 = PushSubscription の JSON） */
export const WEEKLY_PUSH_KEY = "push:subscriptions";

/** 同時に送る数。1件ずつだと、登録が増えたときに時間切れになる */
const SEND_BATCH = 20;

/**
 * Redis から読んだ登録を宛先に直す。
 * Upstash の読み取りは JSON の文字列を自動でオブジェクトに変えて返すため、文字列とオブジェクトの両方を受ける。
 * （文字列だと決めて JSON.parse していたので、登録があっても全件を読み飛ばす作りになっていた）
 */
export function parseStoredSubscription(raw: unknown): ValidPushSubscription | null {
  let value = raw;
  if (typeof raw === "string") {
    try {
      value = JSON.parse(raw);
    } catch {
      return null;
    }
  }
  return parsePushSubscription(value);
}

export interface PushSendSummary {
  /** 登録の数 */
  total: number;
  sent: number;
  /** 期限切れなどで消した登録 */
  removed: number;
  failed: number;
}

/** 毎週の釣果の通知を、登録している全員に送る */
export async function sendWeeklyPush(payload: PushPayload): Promise<PushSendSummary> {
  const members = ((await redis.smembers(WEEKLY_PUSH_KEY)) as unknown[] | null) ?? [];
  const summary: PushSendSummary = { total: members.length, sent: 0, removed: 0, failed: 0 };

  for (let i = 0; i < members.length; i += SEND_BATCH) {
    await Promise.all(
      members.slice(i, i + SEND_BATCH).map(async (raw) => {
        const sub = parseStoredSubscription(raw);
        const res = sub ? await sendPush(sub, payload) : { ok: false, status: 410, error: "読み取れない登録" };
        if (res.ok) {
          summary.sent++;
        } else if (res.status === 404 || res.status === 410) {
          await redis.srem(WEEKLY_PUSH_KEY, raw);
          summary.removed++;
        } else {
          summary.failed++;
          console.warn("[push/weekly] 送信に失敗", res.status, res.error);
        }
      }),
    );
  }
  return summary;
}
