import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import type { FishingSpot } from "@/types";
import { banShortLabel } from "@/lib/fishing-ban-label";

/** このページの釣り場に禁止の登録はないが、同じ名前の近くの釣り場にはあるときの案内 */
export function SameNameBanNotice({ spotName, bans }: { spotName: string; bans: FishingSpot[] }) {
  return (
    <section className="rounded-xl border border-amber-300 bg-amber-50 p-4">
      <h2 className="flex items-center gap-2 text-base font-bold text-amber-900">
        <AlertTriangle className="size-5 shrink-0 text-amber-600" aria-hidden="true" />
        {spotName}の近くには、釣り禁止の情報がある場所があります
      </h2>
      <ul className="mt-2 space-y-1.5 text-sm text-amber-900">
        {bans.map((b) => (
          <li key={b.slug}>
            <Link prefetch={false} href={`/spots/${b.slug}`} className="inline-flex min-h-[44px] items-center font-medium underline underline-offset-2 sm:min-h-0">
              {b.name}
            </Link>
            {b.fishingBan && <span className="ml-1.5">（{banShortLabel(b.fishingBan)}）</span>}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-amber-800">現地の看板と柵に従い、立入禁止の場所には入らないでください。</p>
    </section>
  );
}
