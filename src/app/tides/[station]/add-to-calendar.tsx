"use client";

import { useState } from "react";
import { CalendarPlus, Check, ChevronDown, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackTideCalendar } from "@/lib/analytics";
import { tideCalendarUrl, tideGoogleCalendarUrl, tideWebcalUrl } from "@/lib/tide/calendar-links";

const OPTION_CLASS =
  "flex min-h-[44px] items-center justify-center rounded-lg border border-sky-300 bg-white px-3 py-2 text-center text-sm font-medium text-sky-800 transition-colors hover:bg-sky-100";

/** 潮見表をスマホやパソコンのカレンダーに登録するボタン（照会カレンダー。ログイン不要） */
export function AddToCalendar({ slug, name }: { slug: string; name: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const url = tideCalendarUrl(slug);

  const copy = async () => {
    trackTideCalendar({ method: "copy", station: slug });
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // コピーできないブラウザでは、下に出ているURLを長押しで選んでもらう
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-sky-200 bg-sky-50">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="tide-calendar-options"
        className="flex min-h-[44px] w-full items-center gap-2 px-4 py-2.5 text-left text-sm font-semibold text-sky-800"
      >
        <CalendarPlus className="h-5 w-5 shrink-0" />
        <span className="flex-1">{name}の潮をカレンダーに追加</span>
        <ChevronDown className={cn("h-4 w-4 shrink-0 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div id="tide-calendar-options" className="space-y-3 px-4 pb-4 text-sm">
          <p className="text-muted-foreground">
            毎日の満潮・干潮の時刻と潮回りが、終日の予定として入ります。無料で、ログインは要りません。
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <a
              href={tideWebcalUrl(slug)}
              onClick={() => trackTideCalendar({ method: "apple", station: slug })}
              className={OPTION_CLASS}
            >
              iPhone・iPad・Macに追加
            </a>
            <a
              href={tideGoogleCalendarUrl(slug)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackTideCalendar({ method: "google", station: slug })}
              className={OPTION_CLASS}
            >
              Googleカレンダーに追加（パソコン）
            </a>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Androidの方は、パソコンのブラウザでこのページを開いて「Googleカレンダーに追加」を押してください。
            スマホのアプリからは登録できませんが、一度登録すれば同じアカウントのスマホにも表示されます。
          </p>
          <div>
            <p className="mb-1 text-xs text-muted-foreground">ほかのカレンダーには、このURLを登録してください。</p>
            <div className="flex items-center gap-2">
              <code className="min-w-0 flex-1 select-all break-all rounded border bg-white px-2 py-1.5 text-xs">
                {url}
              </code>
              <button
                type="button"
                onClick={copy}
                className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border bg-white px-3 text-xs font-medium hover:bg-sky-100"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "コピーしました" : "コピー"}
              </button>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            やめるときは、カレンダーアプリで「ツリスポ 潮見表（{name}）」を削除してください。
          </p>
        </div>
      )}
    </div>
  );
}
