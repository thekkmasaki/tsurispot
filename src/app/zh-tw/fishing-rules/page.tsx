import { ForeignRulesPage, buildForeignRulesMetadata } from "@/components/rules/foreign-rules-page";

export const dynamic = "force-static";
export const revalidate = 604800;

export const metadata = buildForeignRulesMetadata("zh-Hant");

export default function TraditionalChineseFishingRulesPage() {
  return <ForeignRulesPage lang="zh-Hant" />;
}
