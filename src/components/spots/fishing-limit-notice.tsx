import { ExternalLink, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { FishingLimit } from "@/types";
import { limitLabel } from "@/lib/fishing-ban-label";
import { sourceHostOf } from "@/lib/spot-restrictions";

/** 釣りはできるが、釣り方・時間・魚種に制限がある釣り場の案内。釣り禁止のバナーより弱い見た目にする */
export function FishingLimitNotice({ limit }: { limit: FishingLimit }) {
  const [y, m, d] = limit.confirmedAt.split("-").map(Number);
  return (
    <Card className="overflow-hidden border border-amber-300 bg-amber-50/60 py-0">
      <CardContent className="p-4">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Info className="size-5 shrink-0 text-amber-600" />
          <Badge variant="warning" className="text-xs">
            釣り方などの制限
          </Badge>
          <span className="text-xs text-amber-700/80">
            {y}年{m}月{d}日時点の情報
          </span>
        </div>
        <h2 className="text-base font-bold text-amber-900">{limitLabel(limit)}</h2>
        <p className="mt-2 text-sm leading-relaxed text-amber-800">{limit.reason}</p>
        {limit.basis === "unofficial" && (
          <p className="mt-2 text-xs leading-relaxed text-amber-700/90">
            管理者の公式の公表は確認できていません。
            {limit.sourceNote ? `情報の出どころ: ${limit.sourceNote.replace(/。$/, "")}。` : ""}
          </p>
        )}
        <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="font-medium text-amber-700">出典:</span>
          {limit.sourceUrls.map((url) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-amber-700 underline underline-offset-2 hover:text-amber-900"
            >
              {sourceHostOf(url)}
              <ExternalLink className="size-3" />
            </a>
          ))}
        </p>
        <p className="mt-3 text-xs leading-relaxed text-amber-700/90">
          決まりは変わることがあります。釣行前に現地の看板・管理者の案内をご確認ください。
        </p>
      </CardContent>
    </Card>
  );
}
