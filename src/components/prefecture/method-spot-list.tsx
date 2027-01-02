"use client";

import { useState } from "react";
import { Car, Toilet, ChevronDown } from "lucide-react";
import Link from "next/link";
import { SPOT_TYPE_LABELS, type FishingSpot } from "@/types";
import { SpotBanBadge } from "@/components/spots/spot-card";
import { FavoriteButton } from "@/components/spots/favorite-button";
import { cn } from "@/lib/utils";

/** 県×釣り方ページの一覧の1行。サーバーで作って渡す */
export interface MethodSpotRow {
  slug: string;
  name: string;
  spotType: FishingSpot["spotType"];
  areaName: string;
  fishNames: string[];
  hasParking: boolean;
  hasToilet: boolean;
  /** 釣り禁止の短いラベル。全面禁止・一部禁止・禁止の場所がある所だけ入る */
  banLabel?: string;
  /** この釣り方の魚の釣果を最後に確かめた月（例:「2026年12月」） */
  confirmedMonth?: string;
}

type FilterKey = "noBan" | "parking" | "toilet";

const FILTERS: { key: FilterKey; label: string; test: (s: MethodSpotRow) => boolean }[] = [
  { key: "noBan", label: "禁止区域のある所を除く", test: (s) => !s.banLabel },
  { key: "parking", label: "駐車場あり", test: (s) => s.hasParking },
  { key: "toilet", label: "トイレあり", test: (s) => s.hasToilet },
];

function SpotRow({ spot, hidden }: { spot: MethodSpotRow; hidden: boolean }) {
  return (
    <li hidden={hidden} className="relative flex items-start gap-2 rounded-xl border bg-card p-3 transition-colors hover:border-primary/40 [&[hidden]]:hidden">
      <div className="min-w-0 flex-1">
        <h3 className="text-base font-bold leading-snug">
          <Link href={`/spots/${spot.slug}`} prefetch={false} className="after:absolute after:inset-0 hover:text-primary">
            {spot.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {SPOT_TYPE_LABELS[spot.spotType]}・{spot.areaName}
          {spot.fishNames.length > 0 && `・${spot.fishNames.slice(0, 3).join("、")}`}
          {spot.confirmedMonth && `（${spot.confirmedMonth}に釣果を確認）`}
        </p>
        {spot.banLabel && <SpotBanBadge label={spot.banLabel} className="mt-1" />}
        {(spot.hasParking || spot.hasToilet) && (
          <p className="mt-1 flex flex-wrap gap-x-3 text-xs">
            {spot.hasParking && (
              <span className="inline-flex items-center gap-1">
                <Car className="size-3.5" aria-hidden="true" />
                駐車場あり
              </span>
            )}
            {spot.hasToilet && (
              <span className="inline-flex items-center gap-1">
                <Toilet className="size-3.5" aria-hidden="true" />
                トイレあり
              </span>
            )}
          </p>
        )}
      </div>
      <div className="relative z-10">
        <FavoriteButton spotSlug={spot.slug} />
      </div>
    </li>
  );
}

/**
 * 県×釣り方ページの釣り場一覧。最初の initialCount か所だけ見せ、残りは同じページで開く。
 * 閉じている行も HTML には入れておき（hidden）、検索エンジンとページ内リンクから見えるようにする。
 */
export function MethodSpotList({ spots, initialCount = 3 }: { spots: MethodSpotRow[]; initialCount?: number }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<FilterKey[]>([]);

  const matches = (s: MethodSpotRow) => FILTERS.every((f) => !active.includes(f.key) || f.test(s));
  const matchCount = spots.filter(matches).length;
  const rest = spots.length - initialCount;

  const toggle = (key: FilterKey) =>
    setActive((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));

  return (
    <div>
      {open && (
        <div className="mb-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="釣り場をしぼる">
            {FILTERS.map((f) => {
              const on = active.includes(f.key);
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(f.key)}
                  className={cn(
                    "google-anno-skip min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors",
                    on ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:bg-muted",
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">
            {active.length > 0 ? `${spots.length}か所中 ${matchCount}か所` : `全${spots.length}か所`}
            {active.length > 0 && (
              <button
                type="button"
                onClick={() => setActive([])}
                className="google-anno-skip ml-3 min-h-[44px] text-primary underline underline-offset-2"
              >
                しぼり込みを外す
              </button>
            )}
          </p>
        </div>
      )}

      <ul className="grid gap-2 lg:grid-cols-2">
        {spots.map((s, i) => (
          // 閉じている間は絞り込みが無いので、最初の数か所だけが見える
          <SpotRow key={s.slug} spot={s} hidden={open ? !matches(s) : i >= initialCount} />
        ))}
      </ul>
      {open && matchCount === 0 && (
        <p className="rounded-xl border p-4 text-center text-sm text-muted-foreground">
          条件に合う釣り場がありません。しぼり込みを外してください。
        </p>
      )}

      {!open && rest > 0 && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="google-anno-skip mt-3 flex min-h-[48px] w-full items-center justify-center gap-1 rounded-xl border border-primary px-4 text-sm font-bold text-primary transition-colors hover:bg-primary/5"
        >
          残り{rest}か所もすべて見る
          <ChevronDown className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
