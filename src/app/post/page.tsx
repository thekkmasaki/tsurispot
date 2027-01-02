import type { Metadata } from "next";
import Link from "next/link";
import { Send } from "lucide-react";
import { SpotPickerComposer } from "@/components/social/spot-picker-composer";
import { TweetComposer } from "@/components/social/tweet-composer";
import { auth } from "@/lib/auth";

// 投稿ページ: Twitter型のつぶやきコンポーザー（本文のみ必須・場所/写真/釣果は任意添付）。
// ログインしていない人には、釣り場を選んで投稿する釣果フォーム(CatchReportForm)を出す
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "投稿する",
  description: "釣行の様子や釣果をつぶやき投稿。タイムラインに表示されます。",
  robots: { index: false, follow: false },
};

export default async function PostPage({
  searchParams,
}: {
  searchParams: Promise<{ fish?: string }>;
}) {
  const [{ fish }, session] = await Promise.all([searchParams, auth()]);
  const initialFishName =
    typeof fish === "string" && fish.trim() ? fish.trim().slice(0, 30) : undefined;
  return (
    <div className="google-anno-skip mx-auto w-full max-w-2xl px-4 py-8">
      <h1 className="flex items-center gap-2 text-xl font-bold">
        <Send className="size-5 text-sky-700" aria-hidden="true" />
        投稿する
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        投稿は
        <Link prefetch={false} href="/timeline" className="mx-1 text-sky-700 hover:underline">
          タイムライン
        </Link>
        {session?.user
          ? "に表示されます。場所を付けて選ぶと、釣り場のページにも載せられます。"
          : "と、選んだ釣り場のページに載ります。"}
      </p>

      {session?.user ? (
        <div className="mt-4">
          <TweetComposer initialFishName={initialFishName} />
        </div>
      ) : (
        // ログインしていない人には、ログイン不要の釣果フォームをその場で出す
        // （以前は「ログインが必要です」だけの画面で、下の真ん中の投稿ボタンが行き止まりだった）
        <>
          <div className="mt-4">
            <SpotPickerComposer initialFishName={initialFishName} />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            釣果はログインなしで投稿できます。釣果のないつぶやきは、
            <Link prefetch={false} href="/login?callbackUrl=%2Fpost" className="mx-1 text-sky-700 underline">
              ログイン
            </Link>
            すると使えます。
          </p>
        </>
      )}
    </div>
  );
}
