import { cn } from "@/lib/utils";

/** 潮回りだけの目盛り。天気や風は含まないので「釣り日和」とは呼ばない */
export function TideScoreBar({ score }: { score: number }) {
  return (
    <div className="flex shrink-0 items-center gap-1.5" role="img" aria-label={`潮の動き 5段階の${score}`}>
      <span className="whitespace-nowrap text-xs text-muted-foreground">潮の動き</span>
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className={cn("h-2.5 w-2.5 rounded-sm", i < score ? "bg-sky-500" : "bg-gray-200")} />
        ))}
      </div>
    </div>
  );
}
