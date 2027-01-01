import { ShoppingBag } from "lucide-react";
import { RecommendProductCard } from "@/components/affiliate/recommend-product-card";
import { getMethodGear } from "@/lib/data/method-gear";
import { cn } from "@/lib/utils";

interface MethodGearSectionProps {
  method: { slug: string; name: string };
  /** 見出しの頭に付ける魚の名前（魚×釣り方のページ用） */
  fishName?: string;
  className?: string;
  headingClassName?: string;
}

/**
 * 釣り方のページに出す道具の欄。広告なので、見出しのすぐ横に「PR」と出す。
 */
export function MethodGearSection({ method, fishName, className, headingClassName }: MethodGearSectionProps) {
  const products = getMethodGear(method.slug);
  if (products.length === 0) return null;

  // 「ルアーに使う道具」だとルアーに付ける部品に読めるため、釣り方だと分かる言い方にする
  const methodLabel = method.slug === "lure" ? "ルアー釣り" : method.name;

  return (
    <section className={cn("mb-8 sm:mb-10", className)}>
      <div className="mb-4 flex items-center gap-2">
        <ShoppingBag className="size-5 shrink-0 text-primary" aria-hidden="true" />
        <h2 className={cn("text-base font-bold sm:text-lg", headingClassName)}>
          {fishName ? `${fishName}の` : ""}
          {methodLabel}に使う道具
        </h2>
        <span className="shrink-0 rounded border border-foreground/30 px-1.5 py-0.5 text-[11px] font-bold leading-none text-foreground/80">
          PR
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {products.map((product) => (
          <RecommendProductCard key={product.id} product={product} pageType="method" />
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        ※ リンク先で購入されると、ツリスポに紹介料が入ります。価格は目安です。
      </p>
    </section>
  );
}
