import { ExternalLink, MapPinned } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatConfirmedMonth } from "@/lib/data/last-confirmed-catch";
import { fieldPointLabel, type FieldPointStatus, type SpotFieldGuide } from "@/lib/spot-field-guide";

const STATUS_VARIANT: Record<FieldPointStatus, "success" | "warning" | "danger" | "outline"> = {
  ok: "success",
  limited: "warning",
  banned: "danger",
  unknown: "outline",
};

function hostOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

function formatDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return `${y}年${m}月${d}日`;
}

/** 1か所ずつ調べて書いた現地ガイド（どこに入れるか・設備・日付つきの釣果・出典） */
export function SpotFieldGuideSection({ spotName, guide }: { spotName: string; guide: SpotFieldGuide }) {
  return (
    <section id="field-guide" className="mb-6 sm:mb-8" aria-labelledby="field-guide-heading">
      <h2 id="field-guide-heading" className="mb-2 flex items-center gap-2 text-lg font-bold sm:text-xl">
        <MapPinned className="size-5 text-primary" aria-hidden="true" />
        {spotName}はどこで釣りができる？
      </h2>
      <p className="text-sm leading-relaxed">{guide.summary}</p>

      <h3 className="mb-2 mt-4 text-base font-bold">場所ごとの可否</h3>
      <ul className="divide-y rounded-xl border">
        {guide.points.map((p) => (
          <li key={p.name} className="px-3 py-2.5 text-sm">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-bold">{p.name}</span>
              <Badge variant={STATUS_VARIANT[p.status]} className="text-xs">{fieldPointLabel(p)}</Badge>
            </div>
            <p className="mt-1 leading-relaxed text-muted-foreground">{p.note}</p>
          </li>
        ))}
      </ul>

      {guide.catches.length > 0 && (
        <>
          <h3 className="mb-2 mt-4 text-base font-bold">{spotName}の日付つきの釣果</h3>
          <ul className="space-y-1.5 text-sm">
            {guide.catches.map((c, i) => (
              <li key={`${c.month}-${i}`} className="flex gap-2">
                <span className="shrink-0 font-medium tabular-nums">{formatConfirmedMonth(c.month)}</span>
                <span className="text-muted-foreground">{c.text}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      {guide.facilities.length > 0 && (
        <>
          <h3 className="mb-2 mt-4 text-base font-bold">{spotName}の駐車場・トイレなど</h3>
          <dl className="space-y-1.5 text-sm">
            {guide.facilities.map((f, i) => (
              <div key={`${f.label}-${i}`} className="flex gap-3">
                <dt className="w-20 shrink-0 font-medium">{f.label}</dt>
                <dd className="text-muted-foreground">{f.text}</dd>
              </div>
            ))}
          </dl>
        </>
      )}

      <details className="mt-3 text-xs text-muted-foreground">
        <summary className="cursor-pointer py-1">
          {formatDate(guide.confirmedAt)}に確認。出典{guide.sourceUrls.length}件を見る
        </summary>
        <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
          {guide.sourceUrls.map((url) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-2">
                {hostOf(url)}
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </details>
      <p className="mt-1 text-xs text-muted-foreground">可否は変わることがあります。現地の看板と管理者の案内に従ってください。</p>
    </section>
  );
}
