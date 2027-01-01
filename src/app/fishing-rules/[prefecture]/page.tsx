import type { Metadata } from "next";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import {
  AlertTriangle,
  Scale,
  Calendar,
  Ruler,
  MapPin,
  ChevronRight,
  Info,
  FileText,
  Fish,
  ShieldAlert,
  HelpCircle,
  Anchor,
  Ban,
  Waves,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { prefectures } from "@/lib/data/prefectures";
import {
  prefectureFishingRules,
  getFishingRuleByPrefSlug,
  COMMON_RULES,
} from "@/lib/data/fishing-rules-data";
import { buildNoTicketAnswer, getNoTicketGroups } from "@/lib/data/inland-fishery/no-ticket";
import { NoTicketSection } from "@/components/fishing-rules/no-ticket-section";
import { fishingSpots, recommendableSpots } from "@/lib/data/spots";
import { InArticleAd } from "@/components/ads/ad-unit";
import { safeJsonLd } from "@/lib/safe-json-ld";
import { getPrefectureRestrictedSpots } from "@/lib/data/prefecture-restricted-spots";
import { PrefectureRulesOverview } from "@/components/rules/prefecture-rules-overview";
import { TakoRuleSection } from "@/components/rules/tako-rule-section";
import { getTakoRule, takoAnswer } from "@/lib/data/tako-rules";
import {
  buildRestrictedCountHeading,
  buildRestrictedCountSentence,
  buildRestrictedCountTitle,
} from "@/lib/seo/pref-rules-meta";
import { trimDescription } from "@/lib/utils/seo";

interface Props {
  params: Promise<{ prefecture: string }>;
}

// dynamicParams=false は Next.js 16 で NoFallbackError を多発させるため撤廃。未知 param は下記で親へ 301。

export async function generateStaticParams() {
  return prefectures.map((pref) => ({ prefecture: pref.slug }));
}

/** 区域名として使えない汎用語で始まる説明文（「各河川の…」「漁港内の…」等）を弾く。 */
const GENERIC_AREA_HEAD = /^(各|漁港内|養殖|震災|沖合|沿岸|港湾|その他|一部|周辺|海岸|河川)/;
/** 地名らしさの手がかり。これを含む区域名を優先して載せる。 */
const PLACE_HINT = /(港|島|湾|岬|崎|浜|川|海峡|半島|橋|公園|空港|砂丘|海中|列島)/;
/** 地名ではなく状態・設備を指す語。載せる優先度を下げる。 */
const NON_PLACE_HINT = /(シーズン|ビーチ|養殖区域|養殖エリア|設定エリア|養殖施設|定置網)/;

/**
 * restrictedAreas の説明文（「松島湾内は釣り禁止区域が複数…」等）から先頭の区域名だけを取り出す。
 *
 * 背景: /fishing-rules/* のクエリの約5割が「石巻漁港 釣り禁止」「呼子港 釣り禁止」のような
 * 地名指定型なのに、description は「釣り禁止・注意区域3件」と件数しか出しておらず、
 * データ上は該当地名を持っているのにスニペットで一致していなかった（GSC実測: 塩釜港 70impでCTR 0%）。
 * 助詞（は/では）の手前までを区域名とみなし、括弧書きと汎用語を落として最大 limit 件返す。
 */
function extractAreaNames(areas: string[], limit = 2): string[] {
  const names: string[] = [];
  for (const area of areas) {
    const withoutParens = area.replace(/[（(][^）)]*[）)]/g, "");
    const matched = withoutParens.match(/^([^はで]{2,20}?)(?:は|では|の一部は)/);
    if (!matched) continue;
    const name = matched[1].replace(
      /(の一部区域|の一部|の多くの区域|の多くの護岸|の各漁港|の作業区域)$/,
      "",
    );
    if (name.length < 2 || name.length > 14 || GENERIC_AREA_HEAD.test(name)) continue;
    names.push(name);
  }
  // 「広島湾のカキ養殖区域」と「広島湾」のような包含重複は短い方に寄せる
  const deduped = names.filter(
    (name, i) =>
      !names.some((other, j) => j !== i && name.includes(other) && other.length < name.length),
  );
  const ranked = deduped
    .map((name, index) => ({ name, index }))
    .sort(
      (a, b) =>
        Number(PLACE_HINT.test(b.name)) - Number(PLACE_HINT.test(a.name)) ||
        Number(NON_PLACE_HINT.test(a.name)) - Number(NON_PLACE_HINT.test(b.name)) ||
        a.index - b.index,
    )
    .slice(0, limit)
    .map((entry) => entry.name);

  // description が冗長にならないよう、2件目以降は合計 18 字までに収める（1件目は必ず残す）
  const picked: string[] = [];
  for (const name of ranked) {
    const joinedLength = [...picked, name].join("・").length;
    if (picked.length > 0 && joinedLength > 18) break;
    picked.push(name);
  }
  return picked;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { prefecture: prefSlug } = await params;
  const pref = prefectures.find((p) => p.slug === prefSlug);
  if (!pref) return {};

  const rule = getFishingRuleByPrefSlug(prefSlug);
  const hasSea = Boolean(rule?.seaRules);
  const prefSpotCount = fishingSpots.filter((s) => s.region.prefecture === pref.name).length;

  const restrictedSpots = getPrefectureRestrictedSpots(pref.name);

  const title = hasSea
    ? (buildRestrictedCountTitle(pref.name, hasSea, restrictedSpots) ??
      `${pref.name}の釣り禁止区域・禁漁期間まとめ【2026年最新】タコ釣りの可否・漁業権・遊漁券`)
    : `${pref.name}の禁漁期間・遊漁券まとめ【2026年最新】川釣り・渓流釣りのルール規制`;

  const details: string[] = [];
  const restrictedAreas = rule?.seaRules?.restrictedAreas ?? [];
  if (restrictedAreas.length > 0) {
    // 件数だけだと地名指定クエリにスニペットが一致しないため、実際の区域名を前方に出す
    const areaNames = extractAreaNames(restrictedAreas);
    details.push(
      areaNames.length > 0
        ? `釣り禁止・注意区域${restrictedAreas.length}件（${areaNames.join("・")}など）`
        : `釣り禁止・注意区域${restrictedAreas.length}件`,
    );
  }
  const closedSeasonFish = (rule?.closedSeasons ?? []).slice(0, 3).map((cs) => cs.fish);
  if (closedSeasonFish.length > 0) details.push(`${closedSeasonFish.join("・")}の禁漁期間`);
  const riverNames = (rule?.yugyokenRivers ?? []).slice(0, 2);
  if (riverNames.length > 0) details.push(`遊漁券が必要な川・湖（${riverNames.join("・")}など）`);
  const detailText = details.length > 0 ? details.join("、") : "禁漁期間・遊漁券・サイズ制限などの釣りルール";

  const baseDescription = `${pref.name}の${detailText}を2026年最新版でまとめ。${hasSea ? "タコ・貝類の漁業権など海釣りのルールも網羅。" : ""}${prefSpotCount > 0 ? `${pref.name}の釣り場${prefSpotCount}箇所の情報も掲載。` : ""}違反すると罰則の対象になる場合もあるため、必ず事前にチェックしましょう。`;

  // 件数を出す県は、ページの表と同じ件数を1文目に置く（県の海面ルールの件数だけだと「4件」に見えるため）
  const countSentence = buildRestrictedCountSentence(pref.name, hasSea, restrictedSpots);
  const countDetails = details.filter((d) => !d.startsWith("釣り禁止・注意区域"));
  const description = countSentence
    ? trimDescription(
        `${countSentence}規制の内容と、確認できたものは出典も載せています。${countDetails.length > 0 ? `${countDetails.join("、")}もまとめています。` : ""}釣行前に現地の掲示も確認してください。`,
      )
    : baseDescription;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      url: `https://tsurispot.com/fishing-rules/${pref.slug}`,
      siteName: "ツリスポ",
      images: [
        {
          url: `https://tsurispot.com/api/og?title=${encodeURIComponent(title)}&emoji=%F0%9F%93%8D`,
          width: 1200,
          height: 630,
        },
      ],
    },
    alternates: {
      canonical: `https://tsurispot.com/fishing-rules/${pref.slug}`,
    },
  };
}

export default async function PrefectureFishingRulesPage({ params }: Props) {
  const { prefecture: prefSlug } = await params;
  const pref = prefectures.find((p) => p.slug === prefSlug);
  if (!pref) permanentRedirect("/fishing-rules");

  const rule = getFishingRuleByPrefSlug(prefSlug);
  const hasSea = Boolean(rule?.seaRules);
  const restrictedSpots = getPrefectureRestrictedSpots(pref.name);

  const takoRule = getTakoRule(prefSlug);

  // この都道府県のスポット取得
  const prefSpots = recommendableSpots
    .filter((s) => s.region.prefecture === pref.name)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 10);

  // JSON-LD
  const pageUrl = `https://tsurispot.com/fishing-rules/${pref.slug}`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "ホーム",
        item: "https://tsurispot.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "釣りのルールとマナー",
        item: "https://tsurispot.com/fishing-rules",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${pref.name}の釣りルール`,
        item: pageUrl,
      },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: hasSea
      ? (buildRestrictedCountHeading(pref.name, hasSea, restrictedSpots) ??
        `${pref.name}の釣り禁止区域・禁漁期間・釣りルール｜漁業権・遊漁券・サイズ制限`)
      : `${pref.name}の禁漁期間・遊漁券・釣りルール｜川釣り・渓流釣りの規制情報`,
    description: `${pref.name}で釣りをする前に知っておきたいルールと規制。${hasSea ? "釣り禁止区域、タコ・貝類の漁業権、" : ""}禁漁期間、遊漁券が必要な河川、サイズ制限に関する注意事項を解説。`,
    datePublished: "2025-06-01",
    // ビルド日を毎回入れると「常に今日更新」という偽装になるため、実際に出典を確認した日のみ出す
    ...(rule?.lastVerified && { dateModified: rule.lastVerified }),
    author: {
      "@type": "Organization",
      name: "ツリスポ編集部",
      url: "https://tsurispot.com/about",
    },
    publisher: {
      "@type": "Organization",
      name: "ツリスポ",
      url: "https://tsurispot.com",
      logo: {
        "@type": "ImageObject",
        url: "https://tsurispot.com/logo.svg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };

  // FAQ JSON-LD をルールデータから動的生成
  const faqItems: { question: string; answer: string }[] = [];

  // 釣り禁止・制限スポットの FAQ（答えファースト要約と同じ集計を使う）
  const banSpots = restrictedSpots.filter((r) => r.restriction.level.startsWith("ban"));
  faqItems.push({
    question: `${pref.name}で釣り禁止の場所はどこですか？`,
    answer:
      restrictedSpots.length > 0
        ? `ツリスポ掲載スポットでは${restrictedSpots.length}件に釣り禁止・制限の情報があります${banSpots.length > 0 ? `（釣り禁止: ${banSpots.slice(0, 5).map((r) => r.spot.name).join("、")}${banSpots.length > 5 ? " ほか" : ""}）` : ""}。${rule?.seaRules?.restrictedAreas.length ? `このほか県の海面ルールで釣り禁止・注意区域が${rule.seaRules.restrictedAreas.length}件あります。` : ""}現地の掲示と管理者の案内を必ず確認してください。`
        : `ツリスポ掲載スポットで個別の釣り禁止情報が登録されたものはまだありません。${rule?.seaRules?.restrictedAreas.length ? `県の海面ルールとしては釣り禁止・注意区域が${rule.seaRules.restrictedAreas.length}件あります。` : ""}立入禁止の柵・看板がある場所では釣りをしないでください。`,
  });

  if (rule && rule.yugyokenRivers.length > 0) {
    faqItems.push({
      question: `${pref.name}で遊漁券が必要な川や湖は？`,
      answer: `${pref.name}では${rule.yugyokenRivers.join("、")}などで遊漁券が必要です。${COMMON_RULES.yugyoken}`,
    });
  }

  const noTicketGroups = getNoTicketGroups(pref.name);
  const noTicketAnswer = buildNoTicketAnswer(pref.name, noTicketGroups);
  if (noTicketAnswer) {
    faqItems.push({ question: `${pref.name}に遊漁券がいらない川や湖はありますか？`, answer: noTicketAnswer });
  }

  if (rule && rule.closedSeasons.length > 0) {
    const seasonTexts = rule.closedSeasons
      .map((cs) => `${cs.fish}: ${cs.period}`)
      .join("。");
    faqItems.push({
      question: `${pref.name}の禁漁期間はいつですか？`,
      answer: `${pref.name}の主な禁漁期間は以下の通りです。${seasonTexts}。河川によって異なる場合がありますので、各漁協にご確認ください。`,
    });
  }

  if (rule && rule.sizeLimits.length > 0) {
    const sizeTexts = rule.sizeLimits
      .map((sl) => `${sl.fish}: ${sl.minSize}以上`)
      .join("、");
    faqItems.push({
      question: `${pref.name}の釣りのサイズ制限は？`,
      answer: `${pref.name}では${sizeTexts}のサイズ制限があります。${COMMON_RULES.sizeLimit}`,
    });
  }

  // 海面ルールのFAQ
  if (takoRule) {
    faqItems.push({
      question: `${pref.name}でタコ釣りは禁止ですか？`,
      answer: `${takoAnswer(takoRule)}${takoRule.note ?? ""}`,
    });
  }
  if (rule?.seaRules) {
    if (rule.seaRules.fishingRightsNotes.length > 0) {
      faqItems.push({
        question: `${pref.name}の海で貝や海藻を採ってもいいですか？`,
        answer: `${pref.name}では${rule.seaRules.fishingRightsNotes[0]} 漁業権を侵害すると罰則の対象となるため、事前に確認が必要です。`,
      });
    }
    if (rule.seaRules.closedSeasons.length > 0) {
      const seaSeasonTexts = rule.seaRules.closedSeasons.map((cs) => `${cs.fish}: ${cs.period}`).join("。");
      faqItems.push({
        question: `${pref.name}の海釣りに禁漁期間はありますか？`,
        answer: `${pref.name}の海面の主な禁漁期間は以下の通りです。${seaSeasonTexts}。`,
      });
    }
  }

  // ルールデータがない場合でも汎用FAQを追加
  if (faqItems.length === 0) {
    faqItems.push({
      question: `${pref.name}で釣りをする際に注意することは？`,
      answer: `${pref.name}で釣りをする際は、漁業権の対象となる貝類・海藻の採取禁止、渓流魚の禁漁期間、遊漁券の必要性を事前に確認してください。${COMMON_RULES.penalty}`,
    });
  }

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd([breadcrumbJsonLd, articleJsonLd, faqJsonLd]),
        }}
      />

      <main className="container mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <div className="mb-4">
          <Breadcrumb
            items={[
              { label: "ホーム", href: "/" },
              { label: "ルール・マナー", href: "/fishing-rules" },
              { label: pref.name },
            ]}
          />
        </div>

        {/* ヘッダー */}
        <div className="mb-8 text-center sm:mb-10">
          <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
            {hasSea
              ? (buildRestrictedCountHeading(pref.name, hasSea, restrictedSpots) ??
                `${pref.name}の釣り禁止区域・禁漁期間・釣りルール`)
              : `${pref.name}の禁漁期間・遊漁券・釣りルール`}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:mt-3 sm:text-base">
            {hasSea
              ? `釣り禁止区域や漁業権、禁漁期間、遊漁券など、${pref.name}で釣りをする前に確認したいルールをまとめました。`
              : `禁漁期間や遊漁券、サイズ制限など、${pref.name}で川釣り・渓流釣りをする前に確認したいルールをまとめました。`}
          </p>
        </div>

        <div className="space-y-8">
          <PrefectureRulesOverview prefName={pref.name} rule={rule} restricted={restrictedSpots} />

          {takoRule && <TakoRuleSection prefName={pref.name} rule={takoRule} />}

          {/* 共通注意事項 */}
          <section>
            <div className="rounded-lg border-l-4 border-red-500 bg-red-50 p-4 text-red-800 dark:bg-red-950 dark:text-red-200">
              <div className="mb-1 flex items-center gap-2 font-semibold">
                <AlertTriangle className="h-4 w-4" />
                重要な注意事項
              </div>
              <p className="text-sm">
                {COMMON_RULES.penalty}「知らなかった」では済まないため、事前の確認が重要です。
              </p>
            </div>
          </section>

          {/* 漁業権について */}
          <section>
            <div className="mb-4 flex items-center gap-2">
              <Scale className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold sm:text-2xl">漁業権について</h2>
            </div>
            <Card>
              <CardContent className="p-4 sm:p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {COMMON_RULES.fishingRights}
                </p>
                <div className="mt-3 rounded-lg bg-blue-50 p-3 text-blue-800 dark:bg-blue-950 dark:text-blue-200">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Info className="h-4 w-4" />
                    一般的な竿釣り・手釣りで魚を釣ることは、多くの場合漁業権の侵害にはなりません。
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* ===== 海面の釣りルール ===== */}
          {rule?.seaRules && (
            <>
              <section>
                <div className="mb-4 flex items-center gap-2">
                  <Anchor className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-bold sm:text-2xl">海釣りのルール</h2>
                </div>

                {/* 漁業権対象 */}
                {rule.seaRules.fishingRightsNotes.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="flex items-center gap-2 text-base font-semibold">
                      <Ban className="h-4 w-4 text-red-500" />
                      漁業権の対象（採取禁止）
                    </h3>
                    {rule.seaRules.fishingRightsNotes.map((note, idx) => (
                      <div
                        key={idx}
                        className="flex gap-3 rounded-lg border border-red-200 bg-red-50/50 p-4 dark:border-red-900 dark:bg-red-950/30"
                      >
                        <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0 text-red-600" />
                        <p className="text-sm text-red-800 dark:text-red-200">{note}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 撒き餌規制 */}
                {rule.seaRules.chumRegulation && (
                  <div className="mt-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Info className="h-4 w-4 text-amber-600" />
                          <h3 className="text-sm font-semibold">撒き餌（コマセ）の規制</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">{rule.seaRules.chumRegulation}</p>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </section>

              {/* 海面の禁漁期間 */}
              {rule.seaRules.closedSeasons.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <h2 className="text-xl font-bold sm:text-2xl">海面の禁漁期間</h2>
                  </div>
                  <div className="space-y-3">
                    {rule.seaRules.closedSeasons.map((cs) => (
                      <Card key={cs.fish}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <Waves className="h-4 w-4 text-primary" />
                                <h3 className="font-semibold">{cs.fish}</h3>
                              </div>
                              {cs.note && (
                                <p className="mt-1 text-sm text-muted-foreground">{cs.note}</p>
                              )}
                            </div>
                            <span className="max-w-[55%] shrink-0 rounded-2xl bg-red-100 px-3 py-1 text-xs font-medium text-red-700 dark:bg-red-900 dark:text-red-200">
                              {cs.period}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </section>
              )}

              {/* 海面のサイズ制限 */}
              {rule.seaRules.sizeLimits.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <Ruler className="h-5 w-5 text-primary" />
                    <h2 className="text-xl font-bold sm:text-2xl">海面のサイズ制限</h2>
                  </div>
                  <Card>
                    <CardContent className="p-4 sm:p-6">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b text-left">
                              <th className="pb-2 pr-4 font-medium">魚種</th>
                              <th className="pb-2 font-medium">最小サイズ</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y text-muted-foreground">
                            {rule.seaRules.sizeLimits.map((sl) => (
                              <tr key={sl.fish}>
                                <td className="py-2 pr-4">{sl.fish}</td>
                                <td className="py-2">{sl.minSize}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </section>
              )}

              {/* 釣り方の規制 */}
              {rule.seaRules.methodRestrictions.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <ShieldAlert className="h-5 w-5 text-primary" />
                    <h2 className="text-xl font-bold sm:text-2xl">釣り方の規制</h2>
                  </div>
                  <div className="space-y-3">
                    {rule.seaRules.methodRestrictions.map((note, idx) => (
                      <div key={idx} className="flex gap-3 rounded-lg border p-4">
                        <Info className="h-5 w-5 shrink-0 text-amber-600" />
                        <p className="text-sm text-muted-foreground">{note}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 釣り禁止・注意区域 */}
              {rule.seaRules.restrictedAreas.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <Ban className="h-5 w-5 text-red-500" />
                    <h2 className="text-xl font-bold sm:text-2xl">釣り禁止・注意区域</h2>
                  </div>
                  <div className="space-y-3">
                    {rule.seaRules.restrictedAreas.map((area, idx) => (
                      <div key={idx} className="flex gap-3 rounded-lg border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
                        <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-amber-600" />
                        <p className="text-sm text-amber-800 dark:text-amber-200">{area}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* その他の海面ルール */}
              {rule.seaRules.otherNotes.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <Info className="h-5 w-5 text-primary" />
                    <h2 className="text-xl font-bold sm:text-2xl">その他の海面ルール</h2>
                  </div>
                  <div className="space-y-3">
                    {rule.seaRules.otherNotes.map((note, idx) => (
                      <div key={idx} className="flex gap-3 rounded-lg border p-4">
                        <Info className="h-5 w-5 shrink-0 text-blue-600" />
                        <p className="text-sm text-muted-foreground">{note}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}

          {/* ===== 内水面（川・湖）のルール ===== */}
          {(rule && (rule.yugyokenRivers.length > 0 || rule.closedSeasons.length > 0 || rule.sizeLimits.length > 0)) && (
            <section>
              <div className="mb-4 flex items-center gap-2">
                <Fish className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold sm:text-2xl">川・湖のルール（内水面）</h2>
              </div>
            </section>
          )}

          {/* 遊漁券が必要な河川 */}
          {rule && rule.yugyokenRivers.length > 0 && (
            <section>
              <div className="mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold sm:text-2xl">
                  遊漁券が必要な主な川・湖
                </h2>
              </div>
              <Card>
                <CardContent className="p-4 sm:p-6">
                  <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
                    {COMMON_RULES.yugyoken}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {rule.yugyokenRivers.map((river) => (
                      <Badge key={river} variant="secondary" className="text-sm">
                        {river}
                      </Badge>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    ※ 上記以外の川や湖でも遊漁券が必要な場合があります。各漁協にご確認ください。
                  </p>
                </CardContent>
              </Card>
            </section>
          )}

          <NoTicketSection prefName={pref.name} groups={noTicketGroups} />

          {/* 禁漁期間 */}
          {rule && rule.closedSeasons.length > 0 && (
            <section>
              <div className="mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold sm:text-2xl">
                  主な禁漁期間
                </h2>
              </div>
              <div className="space-y-3">
                {rule.closedSeasons.map((cs) => (
                  <Card key={cs.fish}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <Fish className="h-4 w-4 text-primary" />
                            <h3 className="font-semibold">{cs.fish}</h3>
                          </div>
                          {cs.note && (
                            <p className="mt-1 text-sm text-muted-foreground">
                              {cs.note}
                            </p>
                          )}
                        </div>
                        <span className="max-w-[55%] shrink-0 rounded-2xl bg-red-100 px-3 py-1 text-xs font-medium text-red-700 dark:bg-red-900 dark:text-red-200">
                          {cs.period}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="mt-3 rounded-lg bg-amber-50 p-4 text-amber-800 dark:bg-amber-950 dark:text-amber-200">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <AlertTriangle className="h-4 w-4" />
                  禁漁期間は河川によって異なる場合があります。必ず各漁協に確認してください。
                </div>
              </div>
            </section>
          )}

          {/* サイズ制限 */}
          {rule && rule.sizeLimits.length > 0 && (
            <section>
              <div className="mb-4 flex items-center gap-2">
                <Ruler className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold sm:text-2xl">
                  サイズ制限
                </h2>
              </div>
              <Card>
                <CardContent className="p-4 sm:p-6">
                  <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
                    {COMMON_RULES.sizeLimit}
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b text-left">
                          <th className="pb-2 pr-4 font-medium">魚種</th>
                          <th className="pb-2 font-medium">最小サイズ</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y text-muted-foreground">
                        {rule.sizeLimits.map((sl) => (
                          <tr key={sl.fish}>
                            <td className="py-2 pr-4">{sl.fish}</td>
                            <td className="py-2">{sl.minSize}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </section>
          )}

          {/* 特記事項 */}
          {rule && rule.specialNotes.length > 0 && (
            <section>
              <div className="mb-4 flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold sm:text-2xl">
                  {pref.name}の特記事項
                </h2>
              </div>
              <div className="space-y-3">
                {rule.specialNotes.map((note, idx) => (
                  <div
                    key={idx}
                    className="flex gap-3 rounded-lg border p-4"
                  >
                    <Info className="h-5 w-5 shrink-0 text-blue-600" />
                    <p className="text-sm text-muted-foreground">{note}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 管轄機関 */}
          {rule && (
            <section>
              <Card className="bg-slate-50 dark:bg-slate-900">
                <CardContent className="p-4 sm:p-6">
                  <h3 className="mb-2 font-semibold">規則の確認先</h3>
                  <p className="text-sm text-muted-foreground">
                    {rule.referenceText}
                  </p>
                  {rule.referenceUrl && (
                    <a
                      href={rule.referenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      公式サイトで詳細を確認 →
                    </a>
                  )}
                  <p className="mt-2 text-xs text-muted-foreground">
                    管轄: {rule.authority}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {rule.lastVerified
                      ? `当サイト確認日: ${rule.lastVerified}。規則は変更されることがあります。釣行前に必ず公式情報をご確認ください。`
                      : "規則は変更されることがあります。釣行前に必ず管轄機関の最新情報をご確認ください。"}
                  </p>
                </CardContent>
              </Card>
            </section>
          )}

          <InArticleAd />

          {/* よくある質問 */}
          {faqItems.length > 0 && (
            <section>
              <div className="mb-4 flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold sm:text-2xl">よくある質問</h2>
              </div>
              <div className="space-y-3">
                {faqItems.map((item, idx) => (
                  <Card key={idx}>
                    <CardContent className="p-4">
                      <h3 className="mb-2 text-sm font-bold">
                        Q. {item.question}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        A. {item.answer}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* この県の釣りスポット */}
          {prefSpots.length > 0 && (
            <section>
              <div className="mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold sm:text-2xl">
                  {pref.name}の主な釣りスポット
                </h2>
              </div>
              <div className="space-y-2">
                {prefSpots.map((spot) => (
                  <Link prefetch={false} key={spot.slug} href={`/spots/${spot.slug}`}>
                    <Card className="hover:shadow-md transition-shadow">
                      <CardContent className="p-3 flex items-center gap-3">
                        <MapPin className="h-4 w-4 shrink-0 text-primary" />
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-medium truncate">
                            {spot.name}
                          </h3>
                          <p className="text-xs text-muted-foreground truncate">
                            {spot.address}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400 shrink-0" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
              <div className="mt-3 text-center">
                <Button asChild variant="outline" size="sm">
                  <Link prefetch={false} href={`/prefecture/${pref.slug}`}>
                    {pref.name}のスポットをすべて見る
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </div>
            </section>
          )}
        </div>

        {/* 全国ルールへのリンク */}
        <div className="mt-10 text-center sm:mt-14">
          <p className="mb-4 text-base font-medium sm:text-lg">
            ルールを守って、楽しい釣りライフを！
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="min-h-[48px] gap-1.5 rounded-full px-8">
              <Link prefetch={false} href="/fishing-rules">
                全国共通のルールを見る
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="min-h-[48px] gap-1.5 rounded-full px-8"
            >
              <Link prefetch={false} href="/spots">
                スポットを探す
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </>
  );
}
