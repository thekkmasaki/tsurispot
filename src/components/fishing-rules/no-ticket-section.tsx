import Link from "next/link";
import { ExternalLink, Ticket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { NoTicketGroup } from "@/lib/data/inland-fishery/no-ticket";

const VISIBLE_SPOTS = 8;

function SpotLinks({ spots }: { spots: NoTicketGroup["spots"] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1">
      {spots.map((s) => (
        <li key={s.slug}>
          <Link prefetch={false} href={`/spots/${s.slug}`} className="inline-block py-1 text-sm font-medium text-primary hover:underline">
            {s.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** 県別ルールページの「川・湖の漁協の遊漁券がいらない釣り場」。一次情報で確かめた所だけを理由つきで出す */
export function NoTicketSection({ prefName, groups }: { prefName: string; groups: NoTicketGroup[] }) {
  if (groups.length === 0) return null;
  return (
    <section id="no-ticket">
      <div className="mb-4 flex items-center gap-2">
        <Ticket className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-bold sm:text-2xl">{prefName}で遊漁券がいらない川・湖の釣り場</h2>
      </div>
      <Card>
        <CardContent className="space-y-4 p-4 sm:p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            川や湖の漁協の漁業権の区域に入っていないと、県などの資料で確かめた釣り場です。同じ川でも上流は遊漁券が必要なことがあります。禁漁期間や禁止区間は、各釣り場のページに載せています。
          </p>
          {groups.map((g) => (
            <div key={g.reason.text} className="border-t pt-3">
              <SpotLinks spots={g.spots.slice(0, VISIBLE_SPOTS)} />
              {g.spots.length > VISIBLE_SPOTS && (
                <details className="mt-1">
                  <summary className="cursor-pointer py-1 text-sm text-muted-foreground">ほか{g.spots.length - VISIBLE_SPOTS}か所を見る</summary>
                  <SpotLinks spots={g.spots.slice(VISIBLE_SPOTS)} />
                </details>
              )}
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {g.reason.text}{" "}
                <a
                  href={g.reason.source}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center gap-0.5 underline underline-offset-2"
                >
                  出典
                  <ExternalLink className="size-3" />
                </a>
              </p>
            </div>
          ))}
          <p className="text-xs text-muted-foreground">
            ※ 遊漁券がいらない所でも、県の禁漁期間・サイズ・釣り方の決まりは守る必要があります。ここにない川は、遊漁券がいるかどうかを漁協か県に確かめてください。
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
