import { AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

/** 釣り禁止・立入禁止に触れたメモ（公式の出典なし）の案内。出典つきの FishingBanNotice より弱い見た目にする */
export function AccessNotesNotice({ notes }: { notes: string[] }) {
  if (notes.length === 0) return null;
  return (
    <Card className="border-amber-300 bg-amber-50/60 py-0">
      <CardContent className="p-4">
        <h2 className="flex items-center gap-2 text-sm font-bold text-amber-900 sm:text-base">
          <AlertTriangle className="size-5 shrink-0 text-amber-600" aria-hidden="true" />
          禁止・立入制限についてのメモ
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-amber-900">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <p className="mt-2 text-xs leading-relaxed text-amber-800">
          公式の案内ではまだ確かめられていない情報です。釣りができる場所と範囲は、現地の看板や管理者の案内で確認してください。
        </p>
      </CardContent>
    </Card>
  );
}
