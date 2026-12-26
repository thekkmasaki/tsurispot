import type { FishingSpot } from "@/types";

/** カード・比較表・要点に出す短い料金表示。遊漁券の案内が要る川・湖は「有料」と言い切らない */
export function feeShortLabel(spot: Pick<FishingSpot, "isFree" | "fishingTicket">): string {
  if (spot.isFree) return "無料";
  if (spot.fishingTicket === "required") return "遊漁券が必要";
  if (spot.fishingTicket === "check") return "遊漁券を確認";
  return "有料";
}
