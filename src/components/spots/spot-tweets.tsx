import Link from "next/link";
import { Fish, MessageCircle } from "lucide-react";
import { CatchPhoto } from "@/components/ui/spot-image";
import type { PostMeta } from "@/lib/social-store";

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${y}年${m}月${d}日`;
}

/** 投稿した人が「釣り場のページにも載せる」を選んだつぶやき。1件もなければ何も出さない */
export function SpotTweets({ spotName, tweets }: { spotName: string; tweets: PostMeta[] }) {
  if (tweets.length === 0) return null;
  return (
    <section id="spot-tweets">
      <h3 className="mb-1 flex items-center gap-2 text-lg font-bold">
        <MessageCircle className="size-5 text-sky-700" aria-hidden="true" />
        {spotName}のつぶやき
      </h3>
      <p className="mb-3 text-xs text-muted-foreground">利用者の投稿です。公式の情報や、確かめた釣果ではありません。</p>
      <ul className="divide-y rounded-xl border bg-card">
        {tweets.map((t) => {
          const href = `/posts/${encodeURIComponent(t.id)}`;
          return (
            <li key={t.id} className="p-3 sm:p-4">
              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{t.comment}</p>
              {t.fishName && (
                <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  <Fish className="size-3" aria-hidden="true" />
                  {t.fishName}
                  {t.sizeCm ? ` ${t.sizeCm}cm` : ""}
                </span>
              )}
              <CatchPhoto variant="wide" src={t.photoUrl} alt={`${spotName}のつぶやきの写真`} href={href} />
              <div className="mt-1 flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
                {t.tsuriId ? (
                  <Link prefetch={false} href={`/users/${t.tsuriId}`} className="hover:underline">
                    {t.userName}
                  </Link>
                ) : (
                  <span>{t.userName}</span>
                )}
                <time dateTime={t.date}>{formatDate(t.date)}</time>
                <Link
                  prefetch={false}
                  href={href}
                  className="ml-auto inline-flex min-h-[44px] items-center text-sky-700 hover:underline"
                >
                  投稿を見る
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
