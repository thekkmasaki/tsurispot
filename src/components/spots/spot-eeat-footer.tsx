import Link from "next/link";
import { contactHref } from "@/lib/contact-prefill";
import { ShieldCheck, FileText, Flag } from "lucide-react";

type Props = {
  spotName: string;
  /** 訂正報告リンクにスポットを引き渡すため */
  spotSlug: string;
  prefecture: string;
  /** 管理団体名（spot.managementInfo.organizationName）。無ければ非表示 */
  managementOrg?: string;
  /** 県の公的釣りルール or スポット個別ルールが存在するか */
  hasPublicRules: boolean;
  /** 実ユーザー釣果報告の件数（サンプル cr-* 除外済み） */
  catchReportCount: number;
  /**
   * この釣り場の航空写真を実際に解析した結果があるか（patent/data/structures かつ座標が一致）。
   * structureTypes は spotType から当てはめた値が大半なので、有無の判定に使わない。
   */
  hasAerialAnalysis: boolean;
};

/**
 * スポット詳細末尾の E-E-A-T（情報の出典・編集体制）ブロック。
 * Google コアアップデート対策として「このページの情報が何に基づくか／誰が編集しているか」を明示する。
 * 表示するのは実在する出典のみ（誇張・虚偽なし。件数0の出典は出さない）。揮発的な現在日時は使わない。
 */
export function SpotEeatFooter({
  spotName,
  spotSlug,
  prefecture,
  managementOrg,
  hasPublicRules,
  catchReportCount,
  hasAerialAnalysis,
}: Props) {
  const sources: string[] = ["地図上の位置情報（現地での測量値ではなく、実際の場所とずれることがあります）"];
  if (managementOrg) sources.push(`管理団体「${managementOrg}」の公開情報`);
  if (hasPublicRules) sources.push(`${prefecture}の公的な釣りルール情報`);
  if (catchReportCount > 0) sources.push(`利用者から寄せられた釣果報告 ${catchReportCount}件`);
  if (hasAerialAnalysis) sources.push("航空写真のAI解析による構造物の推定");

  return (
    <section className="mt-8 rounded-xl border bg-muted/20 p-4 text-xs text-muted-foreground">
      <h2 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-foreground">
        <ShieldCheck className="size-4 text-primary" />
        この情報について
      </h2>
      <p className="mb-3 leading-relaxed">
        {spotName}の釣り場情報は、釣り場データベース「ツリスポ」編集部が
        公開情報や地図をもとに編集・管理しています。最新の現地状況・釣り禁止区域は必ず現地表示や管理者にご確認ください。{" "}
        <Link prefetch={false} href="/about" className="text-primary underline underline-offset-2">
          運営者情報
        </Link>
      </p>
      <p className="mb-1 font-medium text-foreground/80">情報の根拠</p>
      <ul className="space-y-1">
        {sources.map((text, i) => (
          <li key={i} className="flex items-start gap-1.5">
            <FileText className="mt-0.5 size-3.5 shrink-0 text-primary/70" />
            <span>{text}</span>
          </li>
        ))}
      </ul>
      {/* 訂正の受付導線。釣り場の規制は変わるため、読者からの指摘が最も早い検知手段になる。
          /contact はカテゴリのプリフィルに対応済みだが、これまでスポット詳細から張られていなかった。 */}
      <p className="mt-3 border-t pt-3">
        <Link
          prefetch={false}
          href={contactHref({ category: "spot-correction", spot: spotSlug })}
          className="inline-flex items-center gap-1.5 font-medium text-primary underline underline-offset-2"
        >
          <Flag className="size-3.5" />
          この釣り場の情報の誤り・釣り禁止化を報告する
        </Link>
      </p>
    </section>
  );
}
