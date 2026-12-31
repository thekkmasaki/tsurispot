import { createHash } from "node:crypto";
import { dbGet } from "@/lib/dynamodb";
import { FIELD_REPORT_SK, isFieldReportKind, type FieldReport } from "@/lib/field-report";
import { rateLimitKey } from "@/lib/rate-limit";

/** スポットの1タップ報告を読む（ビルド時は DynamoDB を叩かない。UGC の他の読み込みと同じ） */
export async function getFieldReportsAsync(spotSlug: string): Promise<FieldReport[]> {
  if (process.env.NEXT_PHASE === "phase-production-build") return [];
  try {
    const raw = await dbGet<FieldReport[]>(`SPOT#${spotSlug}`, FIELD_REPORT_SK);
    if (!Array.isArray(raw)) return [];
    return raw.filter((r) => isFieldReportKind(r?.kind) && typeof r?.date === "string");
  } catch (err) {
    console.error("[field-report] DynamoDB fetch error:", err);
    return [];
  }
}

/** 二重報告を防ぐキー。最長30日持つので、IP はそのまま置かずハッシュにする */
export function reporterKey(ip: string): string {
  const hash = createHash("sha256")
    .update(`${process.env.AUTH_SECRET ?? ""}:${rateLimitKey(ip)}`)
    .digest("hex")
    .slice(0, 32);
  return `FIELDONCE#${hash}`;
}
