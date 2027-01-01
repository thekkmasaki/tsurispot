/**
 * 「行く日」の予定（このブラウザの localStorage だけ。サーバーには送らない）。
 * 釣り場ページの「◯/◯にいく！」で入れ、行く日の翌日から7日のあいだ、次にサイトを開いたときに
 * 「釣れた／釣れなかった」を1回だけ聞く（components/trip-followup.tsx）。通知やメールは送らない。
 */
export interface TripPlan {
  slug: string;
  name: string;
  /** 行く日 YYYY-MM-DD */
  date: string;
}

export const TRIP_PLANS_KEY = "tsurispot-trip-plans";
/** 行く日の何日後まで聞くか。API が受け取る日付の範囲も同じ */
export const TRIP_ASK_DAYS = 7;
const MAX_PLANS = 30;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** to − from の日数。日付でない文字列は NaN */
export function daysFrom(from: string, to: string): number {
  if (!DATE_RE.test(from) || !DATE_RE.test(to)) return NaN;
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

/** 報告できる釣行の日か（今日から7日前まで） */
export function isReportableTripDate(date: string, today: string): boolean {
  const age = daysFrom(date, today);
  return age >= 0 && age <= TRIP_ASK_DAYS;
}

const same = (a: TripPlan, slug: string, date: string) => a.slug === slug && a.date === date;

export function withPlan(plans: TripPlan[], plan: TripPlan): TripPlan[] {
  return [...plans.filter((p) => !same(p, plan.slug, plan.date)), plan].slice(-MAX_PLANS);
}

export function withoutPlan(plans: TripPlan[], slug: string, date: string): TripPlan[] {
  return plans.filter((p) => !same(p, slug, date));
}

/** いま聞く予定を1つ選ぶ（行く日が過ぎていて7日以内のもののうち、いちばん新しい日） */
export function dueTripPlan(plans: TripPlan[], today: string): TripPlan | null {
  const due = plans.filter((p) => daysFrom(p.date, today) >= 1 && daysFrom(p.date, today) <= TRIP_ASK_DAYS);
  return due.sort((a, b) => b.date.localeCompare(a.date))[0] ?? null;
}

export function readTripPlans(): TripPlan[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(TRIP_PLANS_KEY) ?? "[]");
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (p): p is TripPlan => typeof p?.slug === "string" && typeof p?.name === "string" && DATE_RE.test(p?.date),
    );
  } catch {
    return [];
  }
}

export function saveTripPlans(plans: TripPlan[]): void {
  try {
    localStorage.setItem(TRIP_PLANS_KEY, JSON.stringify(plans));
  } catch {
    /* localStorage が使えない環境では聞かないだけ */
  }
}
