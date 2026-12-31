import { ForeignRulesPage, buildForeignRulesMetadata } from "@/components/rules/foreign-rules-page";

export const dynamic = "force-static";
export const revalidate = 604800;

export const metadata = buildForeignRulesMetadata("zh-Hans");

export default function SimplifiedChineseFishingRulesPage() {
  return <ForeignRulesPage lang="zh-Hans" />;
}
