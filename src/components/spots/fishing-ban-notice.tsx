import { Ban, AlertTriangle, ExternalLink, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrackedSpotLink } from "@/components/spots/tracked-spot-link";
import { pickBanAlternatives } from "@/lib/ban-alternatives";
import { recommendableSpots } from "@/lib/data/spots";
import type { FishingBan, FishingSpot } from "@/types";
import { banShortLabel, isUnofficialBan } from "@/lib/fishing-ban-label";

/** "2026-08-17" → "2026年8月17日" */
function formatConfirmedAt(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${m[1]}年${Number(m[2])}月${Number(m[3])}日`;
}

/** 出典URLのホスト名（表示用）。不正なURLはそのまま返す */
function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/**
 * 釣り禁止スポットの警告バナー。
 *
 * ファーストビューに出すことが目的なので、スポット詳細ページのヘッダー直下
 * （SafetyWarning より上）に置く。禁止情報そのものが検索者にとって有益なため、
 * ページは削除せず・noindex にもせず、代替スポットへ誘導する方針。
 */
export function FishingBanNotice({
  ban,
  spot,
}: {
  ban: FishingBan;
  spot: FishingSpot;
}) {
  const spotName = spot.name;
  const isFull = ban.scope === "full";
  const unofficial = isUnofficialBan(ban);
  // 釣りができる所では、別の釣り場へ誘導しない
  const alternatives = ban.open ? [] : pickBanAlternatives(spot, recommendableSpots);

  return (
    <Card
      className={cn(
        "google-anno-skip overflow-hidden border-2 py-0",
        isFull ? "border-red-300 bg-red-50" : "border-amber-300 bg-amber-50"
      )}
    >
      <CardContent className="p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          {isFull ? (
            <Ban className="size-5 shrink-0 text-red-600" />
          ) : (
            <AlertTriangle className="size-5 shrink-0 text-amber-600" />
          )}
          <Badge variant={isFull ? "danger" : "warning"} className="text-xs">
            {banShortLabel(ban)}
          </Badge>
          <span
            className={cn(
              "text-xs",
              isFull ? "text-red-700/80" : "text-amber-700/80"
            )}
          >
            {ban.announcedAt ? (
              <>
                <span className="inline-block">最新の発表 {formatConfirmedAt(ban.announcedAt)}</span>
                {"・"}
                <span className="inline-block">ツリスポが確かめた日 {formatConfirmedAt(ban.confirmedAt)}</span>
              </>
            ) : (
              `${formatConfirmedAt(ban.confirmedAt)}時点の情報`
            )}
          </span>
        </div>

        <h2
          className={cn(
            "text-base font-bold sm:text-lg",
            isFull ? "text-red-900" : "text-amber-900"
          )}
        >
          {ban.open
            ? ban.open.headline
            : unofficial
            ? isFull
              ? `${spotName}は立入禁止になっているとの情報があります`
              : `${spotName}には立入禁止の場所があるとの情報があります`
            : isFull
              ? `${spotName}は現在、釣りが禁止されています`
              : ban.headline ?? `${spotName}には釣り禁止区域があります`}
        </h2>

        <p
          className={cn(
            "mt-2 text-sm leading-relaxed",
            isFull ? "text-red-800" : "text-amber-800"
          )}
        >
          {ban.reason}
        </p>

        {unofficial && (
          <p className={cn("mt-2 text-xs leading-relaxed", isFull ? "text-red-700/90" : "text-amber-700/90")}>
            港の管理者（県・市など）の公式の公表は確認できていません。
            {ban.sourceNote ? `情報の出どころ: ${ban.sourceNote.replace(/。$/, "")}。` : ""}
            立入禁止の掲示やフェンスがある場所には入らないでください。
          </p>
        )}

        {ban.sourceUrls.length > 0 && (
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <span
              className={cn(
                "font-medium",
                isFull ? "text-red-700" : "text-amber-700"
              )}
            >
              出典:
            </span>
            {ban.sourceUrls.map((url) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center gap-1 underline underline-offset-2",
                  isFull
                    ? "text-red-700 hover:text-red-900"
                    : "text-amber-700 hover:text-amber-900"
                )}
              >
                {hostOf(url)}
                <ExternalLink className="size-3" />
              </a>
            ))}
          </p>
        )}

        {alternatives.length > 0 && (
          <div className="mt-4 rounded-md bg-white/70 p-3">
            <p className="text-sm font-semibold text-slate-800">
              近くの別の釣り場（禁止の情報が登録されていない場所）
            </p>
            <ul className="mt-1.5 divide-y divide-slate-200">
              {alternatives.map(({ spot: alt, distanceKm, staffed }, i) => {
                const notes = [
                  `約${distanceKm < 10 ? distanceKm.toFixed(1) : Math.round(distanceKm)}km`,
                  alt.region.prefecture !== spot.region.prefecture && alt.region.prefecture,
                  staffed && "管理者のいる施設",
                  alt.hasToilet && "トイレあり",
                ].filter(Boolean);
                return (
                  <li key={alt.slug}>
                    <TrackedSpotLink
                      href={`/spots/${alt.slug}`}
                      contentType="nearby_spot"
                      itemId={alt.slug}
                      linkPlacement="spot_ban_alternative"
                      position={i}
                      className="flex min-h-[44px] items-center gap-1.5 py-1.5 text-sm text-blue-700 hover:text-blue-900"
                    >
                      <MapPin className="size-4 shrink-0" aria-hidden="true" />
                      <span>
                        <span className="font-medium underline underline-offset-2">{alt.name}</span>
                        <span className="ml-2 text-xs text-slate-600">{notes.join("・")}</span>
                      </span>
                    </TrackedSpotLink>
                  </li>
                );
              })}
            </ul>
            <p className="mt-1.5 text-xs text-slate-600">
              釣りができることを保証するものではありません。現地の看板と案内に従ってください。
            </p>
          </div>
        )}

        <p
          className={cn(
            "mt-3 text-xs leading-relaxed",
            isFull ? "text-red-700/90" : "text-amber-700/90"
          )}
        >
          規制の状況は変わることがあります。釣行前に必ず現地の看板・管理者の案内をご確認ください。
          情報に誤りがある場合はお問い合わせからご連絡いただけると助かります。
        </p>
      </CardContent>
    </Card>
  );
}
