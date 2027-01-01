import { describe, it, expect } from "vitest";
import { fishingSpots } from "../spots";
import { pondVerifications } from "../managed-pond-verification";
import { buildManagedLead, isOfficialCheckNote, verifiedText } from "@/lib/managed-pond";
import { isClosedOn } from "@/lib/spot-closed-days";

const bySlug = new Map(fishingSpots.map((s) => [s.slug, s]));

describe("管理釣り場・釣り堀の公式確認（managed-pond-verification）", () => {
  it("公開中の管理釣り場にだけ書かれ、値が反映されている", () => {
    for (const [slug, v] of Object.entries(pondVerifications)) {
      const s = bySlug.get(slug);
      expect(s, `${slug}: 公開中のスポットに無い（統合後の slug を指定する）`).toBeDefined();
      expect(s!.isManagedPond, slug).toBe(true);
      if (v.feeDetail) expect(s!.feeDetail, slug).toBe(v.feeDetail);
      if (v.openingHours) expect(s!.managementInfo?.openingHours, slug).toBe(v.openingHours);
      if (v.closedDays) expect(s!.managementInfo?.closedDays, slug).toBe(v.closedDays);
      expect(s!.managementInfo?.verifiedAt, slug).toBe(v.verifiedAt);
    }
  });

  it("確認日・出典・確かめた項目がそろっている", () => {
    for (const [slug, v] of Object.entries(pondVerifications)) {
      expect(v.verifiedAt, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(v.sourceUrl, slug).toMatch(/^https?:\/\//);
      expect(v.items.length, slug).toBeGreaterThan(0);
      // 確かめたと書いた項目は、実際に値が載っている
      const s = bySlug.get(slug)!;
      const mi = s.managementInfo!;
      if (v.items.includes("fee")) expect(s.feeDetail || mi.fishingFee, `${slug}: 料金が無い`).toBeTruthy();
      if (v.items.includes("hours")) expect(mi.openingHours, `${slug}: 営業時間が無い`).toBeTruthy();
      if (v.items.includes("closedDays")) expect(mi.closedDays, `${slug}: 定休日が無い`).toBeTruthy();
      if (v.fishingFee) expect(v.fishingFee.length, `${slug}: 代表料金が長い`).toBeLessThanOrEqual(30);
    }
  });

  it("全項目を確かめた施設には、古い「確認日」の備考を残さない", () => {
    const s = bySlug.get("saitama-hanno-arima-keikoku-kanko-tsuriba")!;
    expect(s.managementInfo?.notes?.some((n) => n.startsWith("確認日"))).toBe(false);
    expect(verifiedText(s.managementInfo)).toBe("2026年12月31日（料金・営業時間・定休日を公式サイトで確認）");
  });

  it("有間渓谷は1〜2月を休みと判定し、3月は開いている", () => {
    const closed = bySlug.get("saitama-hanno-arima-keikoku-kanko-tsuriba")!.managementInfo?.closedDays;
    expect(isClosedOn(closed, "2027-01-09")).toBe(true);
    expect(isClosedOn(closed, "2027-02-10")).toBe(true);
    expect(isClosedOn(closed, "2027-03-10")).toBe(false);
  });

  it("冬季休業・休業中の施設に、休みの日の釣行指数を出さない", () => {
    const closed = (slug: string, ymd: string) => isClosedOn(bySlug.get(slug)!.managementInfo?.closedDays, ymd);
    // 上野原市営: 2026-12-01〜2027-03-12 が冬期休業、3/13(土)再開。8月は水曜も開く
    expect(closed("yamanashi-uenohara-akiyama-masu-tsuriba", "2027-01-09")).toBe(true);
    expect(closed("yamanashi-uenohara-akiyama-masu-tsuriba", "2027-03-13")).toBe(false);
    expect(closed("yamanashi-uenohara-akiyama-masu-tsuriba", "2027-04-07")).toBe(true); // 水曜
    expect(closed("yamanashi-uenohara-akiyama-masu-tsuriba", "2027-08-04")).toBe(false); // 8月の水曜
    // 日川渓谷: 12〜3月は冬季休業
    expect(closed("yamanashi-koshu-nikkawa-keikoku-leisure", "2027-02-11")).toBe(true);
    expect(closed("yamanashi-koshu-nikkawa-keikoku-leisure", "2027-04-10")).toBe(false);
    // 米沢池: 営業期間の外は休み、年末年始は営業
    expect(closed("shizuoka-hamamatsu-tenryu-yonezawa-ike", "2027-01-01")).toBe(false);
    expect(closed("shizuoka-hamamatsu-tenryu-yonezawa-ike", "2027-06-01")).toBe(true);
    // 開成水辺: 施設ごと休業中
    expect(closed("kanagawa-kaisei-forest-springs", "2027-01-09")).toBe(true);
    expect(isClosedOn("休業中の可能性あり(再開未確認)", "2027-01-09")).toBe(false);
  });

  it("雪国の冬休みと、氷上ワカサギの期間外を休みと判定する", () => {
    const closed = (slug: string, ymd: string) => isClosedOn(bySlug.get(slug)!.managementInfo?.closedDays, ymd);
    // ながわ: 11/23で終了し、来春の雪解け後に再開
    expect(closed("nagano-matsumoto-nagawa-fishing-area", "2027-01-10")).toBe(true);
    // 網走湖・女満別: 今季は 1/30 開始。始まる前と春以降は休み
    for (const slug of ["hokkaido-abashiri-yobitoura-wakasagi", "hokkaido-ozora-memanbetsu-wakasagi"]) {
      expect(closed(slug, "2027-01-10")).toBe(true);
      expect(closed(slug, "2027-02-13")).toBe(false);
      expect(closed(slug, "2027-06-10")).toBe(true);
    }
    // 秋保: 月・火曜休み(祝日は営業)
    expect(closed("miyagi-sendai-akiu-fishing-area", "2027-01-12")).toBe(true);
    expect(closed("miyagi-sendai-akiu-fishing-area", "2027-01-13")).toBe(false);
  });

  it("西日本と東海の釣り場の、冬休みと年末年始を休みと判定する", () => {
    const closed = (slug: string, ymd: string) => isClosedOn(bySlug.get(slug)!.managementInfo?.closedDays, ymd);
    // 近江あまごの里: 12〜3月は冬季休業
    expect(closed("shiga-takashima-omi-amagonosato", "2027-01-09")).toBe(true);
    expect(closed("shiga-takashima-omi-amagonosato", "2027-04-10")).toBe(false);
    // 安威川: 秋は12/13で終わり、春は3/6から
    expect(closed("osaka-ibaraki-aigawa-masu-amago", "2027-01-09")).toBe(true);
    expect(closed("osaka-ibaraki-aigawa-masu-amago", "2027-03-07")).toBe(false);
    // 地蔵原: 年末年始の長い休み
    expect(closed("oita-kokonoe-jizobaru-tsuribori-center", "2027-01-08")).toBe(true);
    expect(closed("oita-kokonoe-jizobaru-tsuribori-center", "2027-01-09")).toBe(false);
  });

  it("釣り堀と海上釣り堀の、冬の休業と定休日を休みと判定する", () => {
    const closed = (slug: string, ymd: string) => isClosedOn(bySlug.get(slug)!.managementInfo?.closedDays, ymd);
    // 湯浅: 2027年は1・2月を休む
    expect(closed("wakayama-yuasa-kaijo-tsuribori-yuasa", "2027-02-10")).toBe(true);
    expect(closed("wakayama-yuasa-kaijo-tsuribori-yuasa", "2027-03-10")).toBe(false);
    // フィッシングレインボー: 1/31まで営業し、3/19に再開
    expect(closed("fukui-mihama-fishing-rainbow", "2027-01-03")).toBe(true);
    expect(closed("fukui-mihama-fishing-rainbow", "2027-01-08")).toBe(false);
    expect(closed("fukui-mihama-fishing-rainbow", "2027-02-10")).toBe(true);
    // 小さな釣り堀屋: 火・水・木曜は貸切だけ
    expect(closed("osaka-konohana-chiisana-tsuriboriya", "2027-01-13")).toBe(true);
    expect(closed("osaka-konohana-chiisana-tsuriboriya", "2027-01-15")).toBe(false);
  });

  it("冬は休む釣り場と、工事で長く休む釣り場を、休みと判定する", () => {
    const closed = (slug: string, ymd: string) => isClosedOn(bySlug.get(slug)!.managementInfo?.closedDays, ymd);
    // 段戸湖: 2027/1/1から2028年秋ごろまで工事で休業
    expect(closed("aichi-shitara-dandoko-lure-fly", "2027-05-02")).toBe(true);
    // 養沢: 12/5〜2月末は休業、3月から無休
    expect(closed("yozawa-kebari-senyo", "2027-02-10")).toBe(true);
    expect(closed("yozawa-kebari-senyo", "2027-03-02")).toBe(false);
    // 平谷湖: 冬は休業、春からは水曜休み
    expect(closed("nagano-hirayako-fishing-spot", "2027-01-16")).toBe(true);
    expect(closed("nagano-hirayako-fishing-spot", "2027-07-14")).toBe(true);
    expect(closed("nagano-hirayako-fishing-spot", "2027-07-15")).toBe(false);
    // 氷川国際: 冬も営業し、1/5までは年末年始の休み
    expect(closed("tokyo-okutama-hikawa-kokusai-masu-tsuriba", "2027-01-05")).toBe(true);
    expect(closed("tokyo-okutama-hikawa-kokusai-masu-tsuriba", "2027-01-16")).toBe(false);
    // 日進のプール: 冬だけ営業
    expect(closed("aichi-nisshin-sogo-undokoen-pool-fishing", "2027-01-16")).toBe(false);
    expect(closed("aichi-nisshin-sogo-undokoen-pool-fishing", "2027-05-16")).toBe(true);
  });

  it("もう一度見て確かめた施設の、冬の休みと定休日を休みと判定する", () => {
    const closed = (slug: string, ymd: string) => isClosedOn(bySlug.get(slug)!.managementInfo?.closedDays, ymd);
    // 作並: 2026年は11/29で終わり、2027年は3月に再開
    expect(closed("miyagi-sendai-sakunami-keiryu-tsuriba", "2027-01-16")).toBe(true);
    expect(closed("miyagi-sendai-sakunami-keiryu-tsuriba", "2027-05-02")).toBe(false);
    // 神流川の冬季釣り場: 2/23まで営業し、火曜が休み
    expect(closed("uenomura-kannagawa-winter-hakosuchi", "2027-01-16")).toBe(false);
    expect(closed("uenomura-kannagawa-winter-hakosuchi", "2027-01-12")).toBe(true);
    expect(closed("uenomura-kannagawa-winter-hakosuchi", "2027-05-02")).toBe(true);
    // 互いの森PARK: 不定休ではなく水曜休み
    expect(closed("aichi-toyota-tagainomori-park-tsuribori", "2027-01-13")).toBe(true);
  });

  it("「公式サイトを見る」が、釣り場の情報サイトにつながらない", () => {
    for (const s of fishingSpots) if (s.isManagedPond) expect(s.officialUrl ?? "", s.slug).not.toContain("herabunatengoku.com");
  });

  it("「公式の営業カレンダーで告知」と添えてあっても、定休曜日を読む", () => {
    expect(isClosedOn("水曜(臨時休業は公式の営業カレンダーで告知)", "2027-01-06")).toBe(true);
    expect(isClosedOn("水曜(臨時休業は公式の営業カレンダーで告知)", "2027-01-07")).toBe(false);
  });

  it("管理釣り場の駐車場は、料金の記載がなければ「無料」と言い切らない", () => {
    for (const s of fishingSpots) {
      if (!s.isManagedPond || !s.hasParking || s.parkingGuide) continue;
      // 表示側（parking-guide-card の inferFee）は、下のどれも書かれていないと「無料」と出す
      expect(s.parkingDetail, s.slug).toMatch(/無料|有料|円|込み|料金は要確認/);
    }
  });

  it("公式でない出典を「公式情報」と書かない", () => {
    expect(isOfficialCheckNote("確認日 2026-11-17(公式サイト)")).toBe(true);
    expect(isOfficialCheckNote("確認日 2026-11-17(横瀬町観光サイト)")).toBe(true);
    expect(isOfficialCheckNote("確認日 2026-11-17(公式なし。食べログ・Yahoo!マップの口コミ)")).toBe(false);
    expect(isOfficialCheckNote("確認日 2026-11-17(へら鮒天国の釣行記。公式サイトなし)")).toBe(false);
    const hotel = bySlug.get("yamagata-yamagata-hotel-shinzan-tsuribori")!;
    expect(buildManagedLead(hotel)).not.toContain("公式情報より");
  });
});
