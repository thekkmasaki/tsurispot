import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";
import { TrackedSpotLink } from "@/components/spots/tracked-spot-link";
import { banShortLabel } from "@/lib/fishing-ban-label";
import type { SubSpot } from "@/lib/sub-spots";
import { SPOT_TYPE_LABELS, type FishingSpot } from "@/types";

function formatKm(km: number): string {
  return km < 0.1 ? "すぐ近く" : `約${km.toFixed(1)}km`;
}

interface SubSpotsSectionProps {
  spotName: string;
  subSpots: SubSpot<FishingSpot>[];
  /** slug → 日付つきの釣果で確かめられた魚の名前 */
  recordedFish: ReadonlyMap<string, readonly string[]>;
}

/** 「○○港はどこで釣れる？」堤防・岸壁ごとに、禁止の情報と釣果の記録がある魚を並べて選べるようにする */
export function SubSpotsSection({ spotName, subSpots, recordedFish }: SubSpotsSectionProps) {
  if (subSpots.length === 0) return null;
  return (
    <section id="sub-spots" className="mb-6" aria-labelledby="sub-spots-heading">
      <h2 id="sub-spots-heading" className="mb-2 flex items-center gap-2 text-lg font-bold sm:text-xl">
        <MapPin className="size-5 text-primary" aria-hidden="true" />
        {spotName}の堤防・岸壁などの釣り場（{subSpots.length}か所）
      </h2>
      <ul className="divide-y rounded-xl border">
        {subSpots.map((s, i) => {
          const fish = (recordedFish.get(s.slug) ?? []).slice(0, 4);
          return (
            <li key={s.slug}>
              <TrackedSpotLink
                href={`/spots/${s.slug}`}
                contentType="nearby_spot"
                itemId={s.slug}
                linkPlacement="spot_detail_sub_spots"
                position={i}
                className="flex min-h-[44px] items-center gap-2 px-3 py-2.5 text-sm hover:bg-muted/50"
              >
                <span className="min-w-0 flex-1">
                  <span className="font-bold">{s.name}</span>
                  <span className="ml-2 text-xs text-muted-foreground">{SPOT_TYPE_LABELS[s.spotType]}・{formatKm(s.distanceKm)}</span>
                  {s.fishingBan && <span className="block text-xs font-bold text-red-700">{banShortLabel(s.fishingBan)}</span>}
                  {s.fishingBan?.scope !== "full" && fish.length > 0 && (
                    <span className="block text-xs text-muted-foreground">釣果の記録がある魚: {fish.join("・")}</span>
                  )}
                </span>
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </TrackedSpotLink>
            </li>
          );
        })}
      </ul>
      <p className="mt-1.5 text-xs text-muted-foreground">
        禁止の表示がない場所も、釣りが許可されているという意味ではありません。現地の看板に従ってください。
      </p>
    </section>
  );
}

/** 堤防・岸壁のページから、港全体のページへ戻る案内 */
export function ParentSpotLink({ parent }: { parent: Pick<FishingSpot, "slug" | "name" | "fishingBan"> }) {
  return (
    <p className="mb-4 text-sm">
      <Link prefetch={false} href={`/spots/${parent.slug}`} className="inline-flex min-h-[44px] items-center gap-1 font-medium text-primary hover:underline sm:min-h-0">
        <MapPin className="size-4" aria-hidden="true" />
        {parent.name}の釣り情報を見る
      </Link>
      {parent.fishingBan && <span className="ml-2 text-xs text-red-700">{banShortLabel(parent.fishingBan)}</span>}
    </p>
  );
}
