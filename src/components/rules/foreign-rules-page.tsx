import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  FOREIGN_LANG_LABELS,
  FOREIGN_RULES_CHECKED_AT,
  FOREIGN_RULES_CONTENT,
  FOREIGN_RULES_PATHS,
  FOREIGN_RULES_SIGNS,
  FOREIGN_RULES_SOURCES,
} from "@/lib/data/foreign-fishing-rules";
import {
  FOREIGN_PREFECTURE_NAMES,
  FOREIGN_REGION_NAMES,
  type ForeignLang,
} from "@/lib/data/foreign-prefecture-names";
import { prefectures, regionGroupOrder } from "@/lib/data/prefectures";
import { countPrefectureBans } from "@/lib/data/prefecture-restricted-spots";
import { safeJsonLd } from "@/lib/safe-json-ld";

const BASE_URL = "https://tsurispot.com";
const LANGS = Object.keys(FOREIGN_RULES_PATHS) as ForeignLang[];

/**
 * 日本語の /fishing-rules は中身が違う（魚種別の禁漁期間・サイズ・マナーが中心）ので hreflang には入れない。
 * hreflang は「同じ内容の別言語版」だけを結ぶもの。日本語ページとは普通のリンクでつなぐ。
 */
export function buildForeignRulesMetadata(lang: ForeignLang): Metadata {
  const { title, description, ogLocale } = FOREIGN_RULES_CONTENT[lang];
  const url = `${BASE_URL}${FOREIGN_RULES_PATHS[lang]}`;
  return {
    title: { absolute: `${title} | TsuriSpot` },
    description,
    openGraph: { title, description, type: "article", url, siteName: "TsuriSpot", locale: ogLocale },
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(LANGS.map((l) => [l, `${BASE_URL}${FOREIGN_RULES_PATHS[l]}`])),
        "x-default": `${BASE_URL}${FOREIGN_RULES_PATHS.en}`,
      },
    },
  };
}

// サイト全体の書体は日本語用。中国語の本文と見出し（globals.css の h1〜h3 は --font-zkg を使う）を
// 中国語用に替えないと、「直」「骨」などが日本の字形になり、簡体字は1文だけ別の書体が混ざる。
const CHINESE_FONTS: Partial<Record<ForeignLang, string>> = {
  "zh-Hans": '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", "Noto Sans SC"',
  "zh-Hant": '"PingFang TC", "Microsoft JhengHei", "Noto Sans CJK TC", "Noto Sans TC"',
};

function fontStyle(lang: ForeignLang): CSSProperties | undefined {
  const fonts = CHINESE_FONTS[lang];
  if (!fonts) return undefined;
  // body の palt（詰め組）のままだと、中国語の「，」「。」が半角幅につまって読みにくい
  return { fontFamily: `${fonts}, sans-serif`, "--font-zkg": fonts, fontFeatureSettings: "normal" } as CSSProperties;
}

function Ja({ children }: { children: ReactNode }) {
  return (
    <span lang="ja" className="font-sans">
      {children}
    </span>
  );
}

/** 文中の [[日本語]] を lang="ja" の要素にする */
function Text({ children }: { children: string }) {
  return children
    .split(/\[\[(.+?)\]\]/)
    .map((part, i) => (i % 2 === 1 ? <Ja key={i}>{part}</Ja> : part));
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed sm:text-base">
      {items.map((item) => (
        <li key={item}>
          <Text>{item}</Text>
        </li>
      ))}
    </ul>
  );
}

const H2_CLASS = "mb-4 text-xl font-bold sm:text-2xl";
const LINK_CLASS = "text-primary underline underline-offset-2";

export function ForeignRulesPage({ lang }: { lang: ForeignLang }) {
  const c = FOREIGN_RULES_CONTENT[lang];
  const bans = countPrefectureBans();
  const totals = { full: 0, partial: 0, unconfirmed: 0 };
  for (const b of bans.values()) {
    totals.full += b.full;
    totals.partial += b.partial;
    totals.unconfirmed += b.unconfirmed;
  }
  const banSummary = c.prefectures.summary
    .replace("{full}", String(totals.full))
    .replace("{partial}", String(totals.partial))
    .replace("{unconfirmed}", String(totals.unconfirmed));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: c.h1,
            description: c.description,
            url: `${BASE_URL}${FOREIGN_RULES_PATHS[lang]}`,
            inLanguage: lang,
            isPartOf: { "@id": `${BASE_URL}/#website` },
          }),
        }}
      />

      {/* <html lang="ja"> は全ページ共通の layout にあるので、本文の言語はここで指定する */}
      <div lang={lang} style={fontStyle(lang)} className="container mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <nav aria-label={c.languageNav} className="mb-6 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {LANGS.map((l) =>
            l === lang ? (
              <span key={l} aria-current="page" className="py-1 font-bold">
                {FOREIGN_LANG_LABELS[l]}
              </span>
            ) : (
              <Link prefetch={false} key={l} href={FOREIGN_RULES_PATHS[l]} lang={l} hrefLang={l} className={`py-1 ${LINK_CLASS}`}>
                {FOREIGN_LANG_LABELS[l]}
              </Link>
            ),
          )}
        </nav>

        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">{c.h1}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{c.intro}</p>

        <div className="mt-8 space-y-10">
          <section className="rounded-lg border bg-card p-4 sm:p-6">
            <h2 className={H2_CLASS}>{c.answers.heading}</h2>
            <dl className="space-y-3 text-sm leading-relaxed sm:text-base">
              {c.answers.items.map((item) => (
                <div key={item.label}>
                  <dt className="font-bold">{item.label}</dt>
                  <dd>
                    <Text>{item.text}</Text>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2 className={H2_CLASS}>{c.foreignLaw.heading}</h2>
            <BulletList items={c.foreignLaw.items} />
            <p className="mt-3 text-sm sm:text-base">
              <a href={c.foreignLaw.flyer.url} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                {c.foreignLaw.flyer.label}
              </a>
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>{c.rulesHeading}</h2>
            <div className="space-y-6">
              {c.rules.map((rule) => (
                <div key={rule.heading}>
                  <h3 className="mb-2 font-bold sm:text-lg">{rule.heading}</h3>
                  <BulletList items={rule.items} />
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className={H2_CLASS}>{c.signs.heading}</h2>
            <p className="mb-3 text-sm sm:text-base">
              <Text>{c.signs.intro}</Text>
            </p>
            <table className="w-full border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b">
                  <th scope="col" className="py-2 pr-3">{c.signs.columns.sign}</th>
                  <th scope="col" className="py-2">{c.signs.columns.meaning}</th>
                </tr>
              </thead>
              <tbody>
                {FOREIGN_RULES_SIGNS.map((sign) => (
                  <tr key={sign.id} className="border-b align-top">
                    <th scope="row" className="w-1/2 py-2 pr-3 font-normal">
                      <span className="block font-bold">
                        <Ja>{sign.ja}</Ja>
                      </span>
                      <span lang="ja-Latn" className="text-xs text-muted-foreground sm:text-sm">{sign.reading}</span>
                    </th>
                    <td className="py-2">{c.signs.meanings[sign.id]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm sm:text-base">
              {c.signs.askLabel}
              <span className="mt-1 block font-bold">
                <Ja>ここで釣りをしてもいいですか？</Ja>
              </span>
              <span lang="ja-Latn" className="block text-xs text-muted-foreground sm:text-sm">
                Koko de tsuri o shite mo ii desu ka?
              </span>
            </p>
          </section>

          <section>
            <h2 className={H2_CLASS}>{c.prefectures.heading}</h2>
            <p className="text-sm leading-relaxed sm:text-base">{banSummary}</p>
            <p className="mt-3 rounded-lg border-l-4 border-red-500 bg-red-50 p-3 text-sm leading-relaxed text-red-800 dark:bg-red-950 dark:text-red-200 sm:text-base">
              {c.prefectures.warning}
            </p>
            <p className="mb-4 mt-3 text-sm leading-relaxed text-muted-foreground">{c.prefectures.japaneseOnly}</p>
            <table className="w-full border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b">
                  <th scope="col" className="py-2 pr-3">{c.prefectures.columns.prefecture}</th>
                  <th scope="col" className="py-2 pr-3 text-right">{c.prefectures.columns.full}</th>
                  <th scope="col" className="py-2 text-right">{c.prefectures.columns.partial}</th>
                </tr>
              </thead>
              {regionGroupOrder.map((region) => (
                <tbody key={region}>
                  <tr className="border-b bg-muted/50">
                    <th scope="colgroup" colSpan={3} className="px-2 py-1.5 text-xs font-bold text-muted-foreground sm:text-sm">
                      {FOREIGN_REGION_NAMES[region][lang]}
                    </th>
                  </tr>
                  {prefectures
                    .filter((p) => p.regionGroup === region)
                    .map((p) => {
                      const name = FOREIGN_PREFECTURE_NAMES[p.slug][lang];
                      const count = bans.get(p.name);
                      return (
                        <tr key={p.slug} className="border-b">
                          <th scope="row" className="py-1 pr-3 font-normal">
                            <Link prefetch={false} href={`/fishing-rules/${p.slug}`} hrefLang="ja" className={`inline-block py-1.5 ${LINK_CLASS}`}>
                              {name}
                              {name !== p.name && (
                                <span className="ml-2 text-xs text-muted-foreground">
                                  <Ja>{p.name}</Ja>
                                </span>
                              )}
                            </Link>
                          </th>
                          <td className="py-1 pr-3 text-right tabular-nums">{count?.full ?? 0}</td>
                          <td className="py-1 text-right tabular-nums">{count?.partial ?? 0}</td>
                        </tr>
                      );
                    })}
                </tbody>
              ))}
            </table>
          </section>

          <section>
            <h2 className={H2_CLASS}>{c.emergency.heading}</h2>
            <ul className="grid gap-3 sm:grid-cols-3">
              {c.emergency.items.map((item) => (
                <li key={item.number} className="rounded-lg border p-4">
                  <a href={`tel:${item.number}`} className="text-2xl font-bold text-red-700 dark:text-red-300">
                    {item.number}
                  </a>
                  <p className="font-bold">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed sm:text-base">{c.emergency.tip}</p>
            <p className="mt-3 text-sm leading-relaxed sm:text-base">{c.emergency.hotline}</p>
          </section>

          <section>
            <h2 className={H2_CLASS}>{c.disclaimer.heading}</h2>
            <BulletList items={c.disclaimer.items} />
            <p className="mt-4 text-sm sm:text-base">
              <Link prefetch={false} href="/map" hrefLang="ja" className={LINK_CLASS}>
                {c.mapLink}
              </Link>
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-bold">{c.sourcesHeading}</h2>
            <p className="mb-3 text-sm text-muted-foreground">{c.sourcesNote.replace("{date}", FOREIGN_RULES_CHECKED_AT)}</p>
            <ul className="list-disc space-y-1.5 pl-5 text-sm">
              {FOREIGN_RULES_SOURCES.map((source) => (
                <li key={source.id}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className={`break-words ${LINK_CLASS}`}>
                    {c.sources[source.id]}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
