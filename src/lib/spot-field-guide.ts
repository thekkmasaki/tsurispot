import type { FishingSpot } from "@/types";
import { spotFieldGuides } from "@/lib/data/spot-field-guides";

/** ok=管理者が釣り場として案内 / limited=条件・一部の制限あり / banned=立入・釣り禁止 / unknown=可否の公式の案内が見つからない */
export type FieldPointStatus = "ok" | "limited" | "banned" | "unknown";

export interface SpotFieldGuide {
  /** 出典を確かめた日 YYYY-MM-DD */
  confirmedAt: string;
  summary: string;
  points: { name: string; status: FieldPointStatus; /** 可否を管理者・自治体の案内で確かめたか */ official: boolean; note: string }[];
  facilities: { label: string; text: string }[];
  /** 日付の分かる釣果だけ。month は "YYYY-MM"（新しい順） */
  catches: { month: string; text: string }[];
  faqs: { question: string; answer: string }[];
  sourceUrls: string[];
}

export function getSpotFieldGuide(slug: string): SpotFieldGuide | undefined {
  return Object.hasOwn(spotFieldGuides, slug) ? spotFieldGuides[slug] : undefined;
}

/** 可否の札。公式で確かめていない禁止・制限には、ほかの禁止表示と同じく「未確認情報」を付ける */
export function fieldPointLabel(point: { status: FieldPointStatus; official: boolean }): string {
  if (point.status === "ok") return "釣り場の案内あり";
  if (point.status === "unknown") return "公式の案内は未確認";
  const base = point.status === "banned" ? "立入・釣り禁止" : "条件・制限あり";
  return point.official ? base : `${base}（未確認情報）`;
}

/** 検索結果の題名と説明文に使う長さ（seo.ts と同じ） */
const GUIDE_TITLE_MAX = 60;

/**
 * 現地ガイドのある釣り場の題名。場所ごとの可否を確かめた月を見せる。
 * 題名の試し（striking-spot-heading.ts）に入っている釣り場は、比べられるように呼び出し側でそちらを優先する。
 */
export function buildGuideTitle(spot: Pick<FishingSpot, "slug" | "name" | "catchableFish">): string | null {
  const guide = getSpotFieldGuide(spot.slug);
  if (!guide) return null;
  const [y, m] = guide.confirmedAt.split("-").map(Number);
  // 釣れる魚を載せていない釣り場では「釣果」とうたわない
  const head = spot.catchableFish.length > 0
    ? `${spot.name}の釣り・釣果｜釣りができる場所と禁止の場所`
    : `${spot.name}で釣りはできる？立入禁止の場所と駐車場`;
  const title = `${head}【${y}年${m}月確認】`;
  return title.length <= GUIDE_TITLE_MAX ? title : head;
}

type Faq = { question: string; answer: string };

/**
 * 自動で作った質問の前に、調べて書いた質問を足す。
 * 「釣り禁止ですか？」は、禁止の登録から作る答えがあるときはそちらに任せる（答えが2つ並ばないようにする）。
 */
export function mergeGuideFaqs(spot: Pick<FishingSpot, "slug" | "catchableFish">, auto: Faq[]): Faq[] {
  const guide = getSpotFieldGuide(spot.slug);
  if (!guide) return auto;
  const banIndex = auto.findIndex((f) => f.question.endsWith("は釣り禁止ですか？"));
  const own = guide.faqs.filter((f) => banIndex < 0 || !f.question.includes("釣り禁止ですか"));
  // 釣れる魚を載せていない釣り場（真名瀬漁港）では「初心者でも楽しめます」と答えない
  const hasFish = spot.catchableFish.length > 0;
  const ban = banIndex < 0 ? [] : [auto[banIndex]];
  return [...ban, ...own, ...auto.filter((f, i) => i !== banIndex && (hasFish || !/初心者|装備・経験/.test(f.question)))];
}
