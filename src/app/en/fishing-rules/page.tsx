import { ForeignRulesPage, buildForeignRulesMetadata } from "@/components/rules/foreign-rules-page";

export const dynamic = "force-static";
export const revalidate = 604800;

export const metadata = buildForeignRulesMetadata("en");

export default function EnglishFishingRulesPage() {
  return <ForeignRulesPage lang="en" />;
}
