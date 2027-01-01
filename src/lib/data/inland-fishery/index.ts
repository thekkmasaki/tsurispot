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
import { CHUGOKU_COOPS, CHUGOKU_SPOT_LINKS } from "./chugoku";
import { SHIKOKU_COOPS, SHIKOKU_SPOT_LINKS } from "./shikoku";
import { KYUSHU_COOPS, KYUSHU_SPOT_LINKS } from "./kyushu";
import { NARA_COOPS, NARA_SPOT_LINKS } from "./nara";
import { HYOGO_COOPS, HYOGO_SPOT_LINKS } from "./hyogo";
import { WAKAYAMA_MIE_OSAKA_COOPS, WAKAYAMA_MIE_OSAKA_SPOT_LINKS } from "./wakayama-mie-osaka";
import { IBARAKI_COOPS, IBARAKI_SPOT_LINKS } from "./ibaraki";
import { CHIBA_COOPS, CHIBA_SPOT_LINKS } from "./chiba";
import { KANAGAWA_COOPS, KANAGAWA_SPOT_LINKS } from "./kanagawa";
import { SHIZUOKA_COOPS, SHIZUOKA_SPOT_LINKS } from "./shizuoka";
import { AICHI_COOPS, AICHI_SPOT_LINKS } from "./aichi";
import { FUKUSHIMA_COOPS, FUKUSHIMA_SPOT_LINKS } from "./fukushima";
import { YAMAGATA_COOPS, YAMAGATA_SPOT_LINKS } from "./yamagata";
import { MIYAGI_COOPS, MIYAGI_SPOT_LINKS } from "./miyagi";
import { NIIGATA_COOPS, NIIGATA_SPOT_LINKS } from "./niigata";
import { HOKKAIDO_COOPS, HOKKAIDO_SPOT_LINKS } from "./hokkaido";
import { AOMORI_COOPS, AOMORI_SPOT_LINKS } from "./aomori";
import { IWATE_COOPS, IWATE_SPOT_LINKS } from "./iwate";
import { AKITA_COOPS, AKITA_SPOT_LINKS } from "./akita";
import { TOYAMA_COOPS, TOYAMA_SPOT_LINKS } from "./toyama";
import { ISHIKAWA_COOPS, ISHIKAWA_SPOT_LINKS } from "./ishikawa";
import { REST_COOPS, REST_SPOT_LINKS } from "./rest";
import { FUKUI_COOPS, FUKUI_SPOT_LINKS } from "./fukui";

export type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/** 都道府県ごと（登録の少ない西日本は地方ごと）のデータ。県を足すときはここに並べる */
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
  { coops: CHUGOKU_COOPS, links: CHUGOKU_SPOT_LINKS },
  { coops: SHIKOKU_COOPS, links: SHIKOKU_SPOT_LINKS },
  { coops: KYUSHU_COOPS, links: KYUSHU_SPOT_LINKS },
  { coops: NARA_COOPS, links: NARA_SPOT_LINKS },
  { coops: HYOGO_COOPS, links: HYOGO_SPOT_LINKS },
  { coops: WAKAYAMA_MIE_OSAKA_COOPS, links: WAKAYAMA_MIE_OSAKA_SPOT_LINKS },
  { coops: IBARAKI_COOPS, links: IBARAKI_SPOT_LINKS },
  { coops: CHIBA_COOPS, links: CHIBA_SPOT_LINKS },
  { coops: KANAGAWA_COOPS, links: KANAGAWA_SPOT_LINKS },
  { coops: SHIZUOKA_COOPS, links: SHIZUOKA_SPOT_LINKS },
  { coops: AICHI_COOPS, links: AICHI_SPOT_LINKS },
  { coops: FUKUSHIMA_COOPS, links: FUKUSHIMA_SPOT_LINKS },
  { coops: YAMAGATA_COOPS, links: YAMAGATA_SPOT_LINKS },
  { coops: MIYAGI_COOPS, links: MIYAGI_SPOT_LINKS },
  { coops: NIIGATA_COOPS, links: NIIGATA_SPOT_LINKS },
  { coops: HOKKAIDO_COOPS, links: HOKKAIDO_SPOT_LINKS },
  { coops: AOMORI_COOPS, links: AOMORI_SPOT_LINKS },
  { coops: IWATE_COOPS, links: IWATE_SPOT_LINKS },
  { coops: AKITA_COOPS, links: AKITA_SPOT_LINKS },
  { coops: TOYAMA_COOPS, links: TOYAMA_SPOT_LINKS },
  { coops: ISHIKAWA_COOPS, links: ISHIKAWA_SPOT_LINKS },
  { coops: FUKUI_COOPS, links: FUKUI_SPOT_LINKS },
  { coops: REST_COOPS, links: REST_SPOT_LINKS },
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
