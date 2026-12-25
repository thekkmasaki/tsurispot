import { describe, it, expect } from "vitest";
import { parseReportRows, reportPeriod } from "../weekly-table";

const link = (slug: string, name: string) => `<a href="/spots/${slug}">${name}</a>`;

describe("parseReportRows（週報の表の読み取り）", () => {
  it("見出しセルが tbody の1行目にある5列の表を読む", () => {
    const html = `
      <h2>今週の釣果速報（一覧）</h2>
      <table><tbody>
        <tr><th>スポット</th><th>魚種</th><th>サイズ</th><th>釣り方</th><th>好調度</th></tr>
        <tr><td>${link("hiraiso-fishing-park", "平磯海づり公園")}</td><td>チヌ</td><td>30〜45cm</td><td>フカセ</td><td>🔥🔥🔥🔥</td></tr>
        <tr><td>須磨海づり公園</td><td>メバル・ガシラ</td><td>15〜20cm</td><td>胴突き</td><td>🔥🔥</td></tr>
      </tbody></table>`;
    expect(parseReportRows(html)).toEqual([
      { spot: "平磯海づり公園", spotSlug: "hiraiso-fishing-park", fish: "チヌ", size: "30〜45cm", method: "フカセ", heat: 4 },
      { spot: "須磨海づり公園", spotSlug: null, fish: "メバル・ガシラ", size: "15〜20cm", method: "胴突き", heat: 2 },
    ]);
  });

  it("初期の4列の表（サイズ列なし）は、釣り方をサイズと取り違えない", () => {
    const html = `
      <h2>釣果速報</h2>
      <table><tbody>
        <tr><th>スポット</th><th>魚種</th><th>釣り方</th><th>好調度</th></tr>
        <tr><td>${link("otaru-port", "小樽港")}</td><td>ホッケ</td><td>ウキ釣り</td><td>🔥🔥🔥</td></tr>
      </tbody></table>`;
    expect(parseReportRows(html)).toEqual([
      { spot: "小樽港", spotSlug: "otaru-port", fish: "ホッケ", size: "", method: "ウキ釣り", heat: 3 },
    ]);
  });

  it("見出しが thead にあっても同じように読む", () => {
    const html = `
      <h2>釣果速報</h2>
      <table>
        <thead><tr><th>釣り場</th><th>魚種</th><th>サイズ</th><th>釣り方</th><th>好調度</th></tr></thead>
        <tbody><tr><td>${link("wakasu-seaside-park", "若洲海浜公園")}</td><td>アジ</td><td>15cm</td><td>サビキ</td><td>🔥</td></tr></tbody>
      </table>`;
    const rows = parseReportRows(html);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ spotSlug: "wakasu-seaside-park", fish: "アジ", method: "サビキ", heat: 1 });
  });

  it("列の並びが違っても見出しの言葉で判定する（エリア・釣果）", () => {
    const html = `
      <h2>釣果速報</h2>
      <table><tbody>
        <tr><th>釣果</th><th>エリア</th><th>好調度</th><th>釣り方</th></tr>
        <tr><td>タチウオ</td><td>${link("osaka-nanko-fishing-park", "大阪南港魚つり園")}</td><td>🔥🔥</td><td>ウキ釣り</td></tr>
      </tbody></table>`;
    expect(parseReportRows(html)).toEqual([
      { spot: "大阪南港魚つり園", spotSlug: "osaka-nanko-fishing-park", fish: "タチウオ", size: "", method: "ウキ釣り", heat: 2 },
    ]);
  });

  it("「釣果速報」の見出しが無い記事は、魚種の列がある最初の表を使う", () => {
    const html = `
      <table><tbody><tr><th>日付</th><th>天気</th><th>風</th></tr><tr><td>12/1</td><td>晴れ</td><td>北3m</td></tr></tbody></table>
      <h2>今週のまとめ</h2>
      <table><tbody>
        <tr><th>スポット</th><th>魚種</th><th>サイズ</th><th>釣り方</th><th>好調度</th></tr>
        <tr><td>${link("atami-fishing-pier", "熱海港海釣り施設")}</td><td>メジナ</td><td>25cm</td><td>ウキ</td><td>🔥🔥🔥</td></tr>
      </tbody></table>`;
    const rows = parseReportRows(html);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ spotSlug: "atami-fishing-pier", fish: "メジナ" });
  });

  it("絶対URLのリンクと末尾スラッシュも拾う。表が無ければ空", () => {
    const html = `
      <h2>釣果速報</h2>
      <table><tbody>
        <tr><th>スポット</th><th>魚種</th><th>釣り方</th><th>好調度</th></tr>
        <tr><td><a href="https://tsurispot.com/spots/honmoku-fishing/">本牧海づり施設</a></td><td>イワシ &amp; サバ</td><td>サビキ</td><td>🔥🔥🔥🔥🔥</td></tr>
      </tbody></table>`;
    expect(parseReportRows(html)[0]).toMatchObject({ spotSlug: "honmoku-fishing", fish: "イワシ & サバ", heat: 5 });
    expect(parseReportRows("<p>表のない記事</p>")).toEqual([]);
    expect(parseReportRows(null)).toEqual([]);
  });
});

describe("reportPeriod（対象期間）", () => {
  it("タイトルや冒頭の「3/14〜3/20」を拾う", () => {
    expect(reportPeriod("明石・神戸の釣果週報（3/14〜3/20）", "")).toBe("3/14〜3/20");
    expect(reportPeriod("釣果週報", "<p>対象期間: 12/03 ~ 12/09</p>")).toBe("12/3〜12/9");
    expect(reportPeriod("釣果週報", "<p>期間の記載なし</p>")).toBeNull();
  });
});
