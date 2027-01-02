"use client";

import { useId, useState } from "react";
import { ChevronDown, Share, Smartphone } from "lucide-react";

const STEPS: { title: string; note: string }[] = [
  {
    title: "Safariの「共有」を押す",
    note: "四角から矢印が出ている印です。見当たらないときは「…」を押すと出てきます。",
  },
  {
    title: "「ホーム画面に追加」を押す",
    note: "一覧を下へ送ると見つかります。最後に「追加」を押します。",
  },
  {
    title: "ホーム画面にできた「ツリスポ」を開き、通知のボタンを押す",
    note: "このページと同じ場所に、通知のボタンが出ます。",
  },
];

/**
 * iPhone・iPad で通知を受け取るまでの手順。
 * ブラウザのままでは登録のボタンを出せないので、代わりに「押せるもの」を置いて手順を開く
 */
export function IphonePushSteps({ favorites = false }: { favorites?: boolean }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90"
      >
        <Smartphone className="size-4" aria-hidden="true" />
        iPhoneで受け取る手順を見る
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div id={id} hidden={!open} className="mt-3">
        <p className="text-sm">iPhoneでは、ツリスポをホーム画面に追加すると通知を受け取れます。</p>
        <ol className="mt-3 space-y-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span
                aria-hidden="true"
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary"
              >
                {i + 1}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold">
                  {s.title}
                  {i === 0 && <Share className="ml-1.5 inline size-4 align-[-2px] text-primary" aria-hidden="true" />}
                </p>
                <p className="mt-0.5 text-sm text-muted-foreground">{s.note}</p>
              </div>
            </li>
          ))}
        </ol>
        {favorites && (
          <p className="mt-3 text-sm text-muted-foreground">
            お気に入りが空のときは、ホーム画面のツリスポでもログインすると、同じお気に入りが出ます。
          </p>
        )}
        <p className="mt-2 text-sm text-muted-foreground">
          LINEやInstagramの中で開いているときは、先にSafariで開いてください。
        </p>
      </div>
    </div>
  );
}
