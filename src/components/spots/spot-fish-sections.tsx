import Link from "next/link";
import { Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FishLikeButton } from "@/components/spots/fish-like-button";
import { explainMethod, explainTime } from "@/lib/fishing-term-helper";
import { formatConfirmedMonth } from "@/lib/data/last-confirmed-catch";
import { formatCatchMonthDay } from "@/lib/spot-catch-summary";
import { fishAnchorId, seasonRangeText } from "@/lib/spot-fish-entries";
import type { FishRecordEntry } from "@/lib/spot-fish-records";

interface SpotFishSectionsProps {
  spotSlug: string;
  spotName: string;
  /** 日付つきの釣果で確かめられた魚だけ（lib/spot-fish-records.ts） */
  entries: FishRecordEntry[];
}

/**
 * 「沼津港のアジ」のように、魚ごとに釣果の記録がある月・時期・釣り方をまとめた欄。
 * 「○○港 アジ」で探した人が、ページを移らずに答えを読めるようにする（#fish-aji で直接開ける）。
 */
export function SpotFishSections({ spotSlug, spotName, entries }: SpotFishSectionsProps) {
  return (
    <div className="space-y-2">
      {entries.map((e) => (
        <article key={e.slug} id={fishAnchorId(e.slug)} className="scroll-mt-28 rounded-lg border p-3 text-sm">
          <div className="flex items-center justify-between gap-2">
            <h4 className="min-w-0 font-bold">{spotName}の{e.name}</h4>
            {e.peak && <Badge variant="secondary" className="shrink-0 text-xs">旬あり</Badge>}
          </div>
          <p className="mt-1">
            この釣り場で釣果の記録があるのは{e.recordedMonths.map((m) => `${m}月`).join("・")}で、
            <span className="font-medium">いちばん新しい記録は{formatConfirmedMonth(e.latestMonth)}です。</span>
          </p>
          <ul className="mt-1.5 space-y-1.5">
            {e.rows.map((r, i) => {
              const explanation = explainMethod(r.method);
              return (
                <li key={`${r.method}-${i}`}>
                  <p>
                    {/* 釣り方が空の行がある（禁止の釣り方を外し、代わりを推測で埋めていない釣り場。spot-rule-source-fixes.ts） */}
                    時期の目安は{seasonRangeText(r.monthStart, r.monthEnd)}{r.method && `、釣り方は${r.method}`}です。
                    {r.recommendedTime && <>時間帯の目安は{explainTime(r.recommendedTime)}です。</>}
                  </p>
                  {explanation && (
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      <Lightbulb className="mr-1 inline size-3 text-sunset-gold" aria-hidden="true" />
                      {r.method}とは… {explanation}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
          {e.catches.length > 0 && (
            <ul className="mt-1.5 space-y-0.5 text-xs">
              {e.catches.map((c, i) => (
                <li key={`${c.articleHref}-${i}`} className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-medium">
                    {formatCatchMonthDay(c.publishedAt)}の釣果週報: {[c.fish, c.size, c.method].filter(Boolean).join("、")}
                  </span>
                  <Link prefetch={false} href={c.articleHref} className="text-primary underline-offset-2 hover:underline">出典</Link>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
            <FishLikeButton spotSlug={spotSlug} fishSlug={e.slug} />
            <Link prefetch={false} href={`/fish/${e.slug}`} className="text-xs text-primary hover:underline">{e.name}の釣り方・旬を見る</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
