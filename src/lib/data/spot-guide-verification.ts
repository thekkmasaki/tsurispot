// 日付つきの釣果は見つからないが、互いに別の書き手の案内（釣り場ガイド・釣具店・ブログ）2つ以上が
// 「その釣り場の岸で釣れる」と名前を挙げている魚（2026-12-25、出典0件の海の釣り場30か所から）。
//
// - 釣果ではないので「釣果報告」とは書かない。時期も変えない（案内の時期は目安で、ばらつくため）。
// - 日付つきの釣果が見つかった魚は spot-catch-verification.ts に入れる。
// - 案内が1つだけの魚は入れない。記録（URLつき）は scripts/output/spot-verification/guide-01.json にある。
import type { FishingSpot } from "@/types";

/** slug → 魚の slug → 出典 */
export const spotGuideSources: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  "shimizu-kou-miho": { // 清水港（三保半島）
    aji: "釣り場案内（tokyo360photo.com・activel.jp ほか1件）",
    kurodai: "釣り場案内（fish-beginner.com・tsuribitocycling.com ほか2件）",
    suzuki: "釣り場案内（tokyo360photo.com・ameblo.jp ほか3件）",
  },
  "shimizu-miho-uchihama": { // 清水港・三保内浜
    kisu: "釣り場案内（uosoku.com・fish-beginner.com ほか2件）",
    kurodai: "釣り場案内（fish-beginner.com・tsuribitocycling.com ほか2件）",
    aji: "釣り場案内（tokyo360photo.com・activel.jp ほか1件）",
    magochi: "釣り場案内（uosoku.com・fish-beginner.com ほか1件）",
  },
  "miho-todai-shita": { // 三保灯台下護岸
    inada: "釣り場案内（fish-beginner.com・tokyo360photo.com）",
  },
  "nomozaki-gyokou": { // 野母崎漁港
    aoriika: "釣り場案内（fishing-ogawa.com・turihiroba.com）",
    kurodai: "釣り場案内（fishing-ogawa.com・turihiroba.com）",
  },
  "ooma-kou": { // 大間港
    ainame: "釣り場案内（tsuri-tohoku.com・uosoku.com）",
    hokke: "釣り場案内（tsuri-tohoku.com・uosoku.com）",
  },
  "tannowa-gyoko": { // 淡輪漁港
    aoriika: "釣り場案内（turihiroba.com・muttonbiriyani.info ほか2件）",
    buri: "釣り場案内（ameblo.jp・fishingnavi-kansai.com）",
  },
  "kanmon-bridge-bank": { // 関門橋下護岸
    inada: "釣り場案内（turi-search.jp・fukuokaturi.net）",
    suzuki: "釣り場案内（turi-search.jp・tsuriba.info ほか1件）",
    aji: "釣り場案内（tsuriba.info・fukuokaturi.net）",
    mebaru: "釣り場案内（turi-search.jp・tsuriba.info）",
    madai: "釣り場案内（fukuokaturi.net・q.turi.ne.jp）",
    kasago: "釣り場案内（turi-search.jp・tsuriba.info ほか1件）",
    aoriika: "釣り場案内（turi-search.jp・tsuriba.info ほか1件）",
  },
  "shonan-ko-kita-ryokuchi": { // 湘南港北緑地広場
    aji: "釣り場案内（bonjourphoto.yokohama・enoshima-fishing.com）",
    iwashi: "釣り場案内（uosoku.com・tsuriba.info ほか3件）",
    kasago: "釣り場案内（tsurihack.com・bonjourphoto.yokohama）",
    mebaru: "釣り場案内（tsuriba.info・jpcmap.com ほか3件）",
    karei: "釣り場案内（uosoku.com・jpcmap.com ほか2件）",
    suzuki: "釣り場案内（jpcmap.com・bonjourphoto.yokohama）",
  },
  "urari-mae": { // うらり前岸壁
    iwashi: "釣り場案内（uosoku.com・bonjourphoto.yokohama）",
  },
  "suo-oshima-katazoe": { // 周防大島・片添ヶ浜
    kisu: "釣り場案内（uosoku.com・mk-freestyle.work ほか3件）",
    kurodai: "釣り場案内（turihiroba.com・morifuji.me ほか1件）",
    aoriika: "釣り場案内（mk-freestyle.work・turihiroba.com ほか2件）",
    tachiuo: "釣り場案内（mk-freestyle.work・turiinfo.com ほか3件）",
  },
  "ishigaki-port": { // 石垣港
    aoriika: "釣り場案内（uosoku.com・bluecoral-ishigaki.com ほか1件）",
  },
  "tahara-kou": { // 田原港
    kisu: "釣り場案内（ameblo.jp・jpcmap.com ほか3件）",
    karei: "釣り場案内（ameblo.jp・jpcmap.com ほか1件）",
    aji: "釣り場案内（ameblo.jp・jpcmap.com ほか3件）",
  },
  "izumisano-gyoko": { // 泉佐野漁港
    tachiuo: "釣り場案内（tsurisoku.com・activel.jp）",
  },
  "hachinohe-tatehana-ganpeki": { // 八戸港館鼻岸壁
    karei: "釣り場案内（turihiroba.com・traveroom.jp）",
    ainame: "釣り場案内（turihiroba.com・uosoku.com）",
  },
  "hachinohe-ferry-futo": { // 八戸港フェリーふ頭
    iwashi: "釣り場案内（traveroom.jp・uosoku.com）",
    saba: "釣り場案内（hazebbs.com・traveroom.jp ほか1件）",
  },
  "kushimoto-fukuro-port": { // 串本・袋港
    mejina: "釣り場案内（fishing-walker.com・tsurispot.jp）",
    aoriika: "釣り場案内（fishing-walker.com・tsurispot.jp ほか1件）",
    aji: "釣り場案内（fishing-walker.com・tsurispot.jp）",
  },
};

/** 規則で採ってはいけないと公的なページで確かめて、掲載から外す魚 */
export const spotFishRemovals: Readonly<Record<string, Readonly<Record<string, { reason: string; sourceUrls: readonly string[] }>>>> = {
  "tannowa-gyoko": { // 淡輪漁港
    madako: {
      reason: "大阪府は、泉佐野市以南の海（海岸から約1〜2km）のタコを漁業権の対象とし、遊漁者は採れないとしている",
      sourceUrls: [
        "https://www.pref.osaka.lg.jp/o120130/suisan/gyogyoken/index.html",
        "https://www.pref.osaka.lg.jp/documents/7970/chirashi_tako.pdf",
      ],
    },
  },
};

/** 出典が空の魚に案内の出典を付け、採ってはいけない魚を外す。既にある出典は変えない */
export function applyGuideVerification(spots: FishingSpot[]): FishingSpot[] {
  return spots.map((spot) => {
    const sources = spotGuideSources[spot.slug];
    const removals = spotFishRemovals[spot.slug];
    if (!sources && !removals) return spot;
    const catchableFish = spot.catchableFish
      .filter((cf) => !(removals && Object.hasOwn(removals, cf.fish.slug)))
      .map((cf) => (sources && Object.hasOwn(sources, cf.fish.slug) && !cf.source ? { ...cf, source: sources[cf.fish.slug] } : cf));
    return { ...spot, catchableFish };
  });
}
