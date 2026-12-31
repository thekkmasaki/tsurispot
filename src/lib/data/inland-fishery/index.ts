import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";
import { KYOTO_COOPS, KYOTO_SPOT_LINKS } from "./kyoto";
import { SAITAMA_COOPS, SAITAMA_SPOT_LINKS } from "./saitama";
import { GUNMA_COOPS, GUNMA_SPOT_LINKS } from "./gunma";
import { TOCHIGI_COOPS, TOCHIGI_SPOT_LINKS } from "./tochigi";
import { TOKYO_COOPS, TOKYO_SPOT_LINKS } from "./tokyo";
import { GIFU_COOPS, GIFU_SPOT_LINKS } from "./gifu";
import { SHIGA_COOPS, SHIGA_SPOT_LINKS } from "./shiga";
import { NAGANO_COOPS, NAGANO_SPOT_LINKS } from "./nagano";
import { YAMANASHI_COOPS, YAMANASHI_SPOT_LINKS } from "./yamanashi";
import { HOKKAIDO_COOPS, HOKKAIDO_SPOT_LINKS } from "./hokkaido";
import { AOMORI_COOPS, AOMORI_SPOT_LINKS } from "./aomori";
import { IWATE_COOPS, IWATE_SPOT_LINKS } from "./iwate";
import { AKITA_COOPS, AKITA_SPOT_LINKS } from "./akita";
import { TOYAMA_COOPS, TOYAMA_SPOT_LINKS } from "./toyama";
import { ISHIKAWA_COOPS, ISHIKAWA_SPOT_LINKS } from "./ishikawa";
import { FUKUI_COOPS, FUKUI_SPOT_LINKS } from "./fukui";

export type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/** 都道府県ごとのデータ。県を足すときはここに並べる */
const PREFECTURES: { coops: InlandFisheryCoop[]; links: Record<string, InlandFisherySpotLink> }[] = [
  { coops: KYOTO_COOPS, links: KYOTO_SPOT_LINKS },
  { coops: SAITAMA_COOPS, links: SAITAMA_SPOT_LINKS },
  { coops: GUNMA_COOPS, links: GUNMA_SPOT_LINKS },
  { coops: TOCHIGI_COOPS, links: TOCHIGI_SPOT_LINKS },
  { coops: TOKYO_COOPS, links: TOKYO_SPOT_LINKS },
  { coops: GIFU_COOPS, links: GIFU_SPOT_LINKS },
  { coops: SHIGA_COOPS, links: SHIGA_SPOT_LINKS },
  { coops: NAGANO_COOPS, links: NAGANO_SPOT_LINKS },
  { coops: YAMANASHI_COOPS, links: YAMANASHI_SPOT_LINKS },
  { coops: HOKKAIDO_COOPS, links: HOKKAIDO_SPOT_LINKS },
  { coops: AOMORI_COOPS, links: AOMORI_SPOT_LINKS },
  { coops: IWATE_COOPS, links: IWATE_SPOT_LINKS },
  { coops: AKITA_COOPS, links: AKITA_SPOT_LINKS },
  { coops: TOYAMA_COOPS, links: TOYAMA_SPOT_LINKS },
  { coops: ISHIKAWA_COOPS, links: ISHIKAWA_SPOT_LINKS },
  { coops: FUKUI_COOPS, links: FUKUI_SPOT_LINKS },
];

export const inlandFisheryCoops: InlandFisheryCoop[] = PREFECTURES.flatMap((p) => p.coops);

const coopById = new Map(inlandFisheryCoops.map((c) => [c.id, c]));

export const inlandFisherySpotLinks: Record<string, InlandFisherySpotLink> = Object.assign(
  {},
  ...PREFECTURES.map((p) => p.links),
);

export function getInlandFisheryCoop(id: string): InlandFisheryCoop | undefined {
  return coopById.get(id);
}

export type SpotInlandFishery =
  | { kind: "coop"; coop: InlandFisheryCoop; link: Extract<InlandFisherySpotLink, { coopId: string }> }
  | { kind: "outside"; link: Extract<InlandFisherySpotLink, { outside: true }> };

/** スポットの管轄漁協（未確認なら undefined） */
export function getSpotInlandFishery(slug: string): SpotInlandFishery | undefined {
  const link = inlandFisherySpotLinks[slug];
  if (!link) return undefined;
  if ("outside" in link) return { kind: "outside", link };
  const coop = coopById.get(link.coopId);
  return coop ? { kind: "coop", coop, link } : undefined;
}
