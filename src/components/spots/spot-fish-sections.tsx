import Link from "next/link";
import { Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FishLikeButton } from "@/components/spots/fish-like-button";
import { LastConfirmedLabel } from "@/components/spots/last-confirmed-label";
import { explainMethod, explainTime } from "@/lib/fishing-term-helper";
import { formatCatchMonthDay, type SpotWeeklyCatchRow } from "@/lib/spot-catch-summary";
import { fishAnchorId, seasonRangeText, type FishEntry } from "@/lib/spot-fish-entries";

interface SpotFishSectionsProps {
  spotSlug: string;
  spotName: string;
  entries: FishEntry<SpotWeeklyCatchRow>[];
  /** 最終確認の月。比較の対象外のページでは null（lib/last-confirmed-ab.ts） */
  lastConfirmed: Map<string, string> | null;
}

/**
 * 「沼津港のアジ」のように、魚ごとに時期・釣り方・時間帯・日付つきの釣果をまとめた欄。
 * 「○○港 アジ」で探した人が、ページを移らずに答えを読めるようにする（#fish-aji で直接開ける）。
 */
export function SpotFishSections({ spotSlug, spotName, entries, lastConfirmed }: SpotFishSectionsProps) {
  return (
    <div className="space-y-2">
      {entries.map((e) => (
        <article key={e.slug} id={fishAnchorId(e.slug)} className="scroll-mt-28 rounded-lg border p-3 text-sm">
          <div className="flex items-center justify-between gap-2">
            <h4 className="min-w-0 font-bold">{spotName}の{e.name}</h4>
            {e.peak && <Badge variant="secondary" className="shrink-0 text-xs">旬あり</Badge>}
          </div>
          {lastConfirmed && <LastConfirmedLabel month={lastConfirmed.get(e.slug)} />}
          <ul className="mt-1.5 space-y-1.5">
            {e.rows.map((r, i) => {
              const explanation = explainMethod(r.method);
              return (
                <li key={`${r.method}-${i}`}>
                  <p>
                    {/* 釣り方が空の行がある（禁止の釣り方を外し、代わりを推測で埋めていない釣り場。spot-rule-source-fixes.ts） */}
                    時期は{seasonRangeText(r.monthStart, r.monthEnd)}{r.method && `、釣り方は${r.method}`}です。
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
