import { Fish } from "lucide-react";
import { TAKO_RULES_CONFIRMED_AT, takoAnswer, type TakoRule } from "@/lib/data/tako-rules";

/** 県別ルールページの「○○県でタコ釣りは禁止？」。公式資料で確かめた県だけに出す */
export function TakoRuleSection({ prefName, rule }: { prefName: string; rule: TakoRule }) {
  const [y, m, d] = TAKO_RULES_CONFIRMED_AT.split("-").map(Number);
  return (
    <section id="tako" aria-labelledby="pref-tako-heading" className="scroll-mt-20">
      <div className="mb-3 flex items-center gap-2">
        <Fish className="h-5 w-5 text-primary" aria-hidden="true" />
        <h2 id="pref-tako-heading" className="text-xl font-bold sm:text-2xl">
          {prefName}でタコ釣りは禁止？
        </h2>
      </div>
      <div className="rounded-xl border p-4 text-sm leading-relaxed sm:p-5">
        <p className="font-medium">{takoAnswer(rule)}</p>
        {rule.note && <p className="mt-2 text-muted-foreground">{rule.note}</p>}
        <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span>出典:</span>
          {rule.sources.map((s, i) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
              {s.org}
              {rule.sources.filter((x) => x.org === s.org).length > 1 && `（${rule.sources.slice(0, i + 1).filter((x) => x.org === s.org).length}）`}
            </a>
          ))}
          <span>
            確認日 {y}年{m}月{d}日
          </span>
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          漁業権の範囲や決まりは変わることがあります。釣る前に、県の案内と現地の看板を確かめてください。
        </p>
      </div>
    </section>
  );
}
