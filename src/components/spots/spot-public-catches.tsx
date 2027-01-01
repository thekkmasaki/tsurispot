import { ExternalLink, Store } from "lucide-react";
import { SPOT_CATCH_FRESH_DAYS } from "@/lib/spot-catch-summary";
import { formatPublicCatchDate, type SpotPublicCatches } from "@/lib/spot-public-catches";

/**
 * 釣具店などの公開情報を編集部が1件ずつ読んで確かめた釣果。利用者の投稿とは別の見出しで出す。
 * 直近に無いときは「見つからなかった」とだけ書き、古い釣果を最新のように見せない。
 */
export function SpotPublicCatchList({
  spotName,
  data,
  hasBan,
  hasOlderInGuide,
}: {
  spotName: string;
  data: SpotPublicCatches;
  /** 一部禁止・立入禁止の情報がある釣り場 */
  hasBan: boolean;
  /** 現地ガイドに、これまでの日付つきの釣果がある */
  hasOlderInGuide: boolean;
}) {
  const [, month, day] = data.checkedAt.split("-").map(Number);
  const hasFresh = data.rows.some(
    (r) => (Date.parse(data.checkedAt) - Date.parse(r.date)) / 86_400_000 <= SPOT_CATCH_FRESH_DAYS,
  );
  return (
    <div data-public-catches-checked={data.checkedAt}>
      <h3 className="mb-1 flex flex-wrap items-center gap-x-1.5 text-sm font-bold">
        <Store className="size-4 text-primary" aria-hidden="true" />
        釣具店などの公開情報で確かめた{spotName}の釣果
      </h3>
      <p className="mb-2 text-xs text-muted-foreground">
        <time dateTime={data.checkedAt}>{month}月{day}日</time>に編集部が確認。利用者の投稿ではありません。
        {!hasFresh && "直近4週間の岸からの釣果は、確かめた範囲では見つかりませんでした。"}
      </p>
      {data.rows.length > 0 && (
        <ul className="space-y-2">
          {data.rows.map((r) => (
            <li key={`${r.date}-${r.place}-${r.fish}`} className="text-sm">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <time dateTime={r.date} className="shrink-0 text-xs text-muted-foreground tabular-nums">
                  {formatPublicCatchDate(r.date, data.checkedAt)}
                </time>
                <span className="font-medium">{r.fish}</span>
                <span className="text-xs text-muted-foreground">
                  {[r.count, r.size, r.method, r.place].filter(Boolean).join("／")}
                </span>
              </div>
              <a
                href={r.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-primary underline-offset-2 hover:underline"
              >
                出典: {r.sourceName}
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
      {data.rows.length === 0 && hasOlderInGuide && (
        <a href="#field-guide" className="text-xs text-primary underline-offset-2 hover:underline">
          これまでの日付つきの釣果を見る
        </a>
      )}
      {hasBan && data.rows.length > 0 && (
        <p className="mt-2 rounded-md bg-amber-50 px-2 py-1.5 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
          釣果があっても、そこで釣りをしてよいという意味ではありません。立入禁止・釣り禁止の場所は、上の案内と現地の看板で確かめてください。
        </p>
      )}
    </div>
  );
}
