import Link from "next/link";
import { contactHref } from "@/lib/contact-prefill";
import { Building2 } from "lucide-react";

/** 施設・管理者の方が、掲載内容を無料で直せる窓口への案内 */
export function FacilityOwnerNote({ spotSlug, spotName }: { spotSlug: string; spotName: string }) {
  return (
    <section className="mt-4 rounded-xl border bg-card p-4 text-sm">
      <h2 className="flex items-center gap-1.5 text-sm font-bold">
        <Building2 className="size-4 text-primary" aria-hidden="true" />
        {spotName}の関係者の方へ
      </h2>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        料金・営業時間・定休日・釣ってよい場所などの変更は、こちらからご連絡ください。内容を確認してから直します。費用も会員登録もいりません。
      </p>
      <Link
        prefetch={false}
        href={contactHref({ from: "facility", spot: spotSlug })}
        className="mt-2 inline-flex min-h-[44px] items-center rounded-lg border px-4 text-sm font-medium text-primary hover:bg-primary/5"
      >
        変更を連絡する
      </Link>
    </section>
  );
}
