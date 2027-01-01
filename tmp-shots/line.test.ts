// @vitest-environment node
import fs from "node:fs";
import { it } from "vitest";
import { buildNearbyFlex, nearestSpots } from "@/lib/line/nearby-reply";
import { buildUsualEditFlex, buildUsualEmptyFlex, buildUsualFlex, buildUsualPickFlex, searchSpotsByName } from "@/lib/line/usual-spots";

/* eslint-disable @typescript-eslint/no-explicit-any */
const SZ: any = { xxs: 11, xs: 13, sm: 14, md: 16, lg: 19, xl: 22 }, SP: any = { none: 0, xs: 2, sm: 4, md: 8, lg: 12, xl: 16, xxl: 20 };
const px = (v: any) => (v in SP ? SP[v] + "px" : v);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
function draw(c: any, parent = "vertical", gap?: string, first = true): string {
  let s = "box-sizing:border-box;min-width:0;";
  const m = c.margin ?? (first ? undefined : gap);
  if (m && !first) s += `margin-${parent === "vertical" ? "top" : "left"}:${px(m)};`;
  if (parent !== "vertical") s += c.flex === 0 ? "flex:0 0 auto;" : `flex:${c.flex ?? 1} 1 0;`;
  if (c.type === "text") {
    s += `font-size:${SZ[c.size ?? "md"] ?? 16}px;color:${c.color ?? "#111"};font-weight:${c.weight === "bold" ? 700 : 400};text-align:${c.align ?? "left"};line-height:1.45;`;
    if (c.gravity === "center") s += "align-self:center;";
    s += c.wrap ? "overflow-wrap:anywhere;" : "white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
    return `<div style="${s}">${esc(c.text)}</div>`;
  }
  if (c.type === "separator") return `<div style="${s}border-top:1px solid #ddd"></div>`;
  if (c.type === "button") {
    const p = c.style === "primary", q = c.style === "secondary";
    return `<div style="${s}text-align:center;border-radius:8px;padding:9px;font-size:15px;font-weight:600;background:${p ? c.color : q ? "#dcdfe5" : "none"};color:${p ? "#fff" : q ? "#111" : (c.color ?? "#42659a")}">${esc(c.action.label)}</div>`;
  }
  const h = c.layout !== "vertical";
  s += `display:flex;flex-direction:${h ? "row" : "column"};`;
  if (c.layout === "baseline") s += "align-items:baseline;";
  if (c.justifyContent) s += `justify-content:${c.justifyContent};`;
  if (c.alignItems) s += `align-items:${c.alignItems};`;
  for (const [k, v] of [["paddingAll", "padding"], ["paddingTop", "padding-top"], ["backgroundColor", "background"], ["cornerRadius", "border-radius"], ["width", "width"]]) if (c[k]) s += `${v}:${px(c[k])};`;
  if (c.borderWidth) s += `border:${c.borderWidth} solid ${c.borderColor};`;
  return `<div style="${s}">${c.contents.map((x: any, i: number) => draw(x, h ? "h" : "vertical", c.spacing, i === 0)).join("")}</div>`;
}
const bubble = (f: any) => `<div style="width:300px;background:#fff;border-radius:16px;overflow:hidden">${["header", "body", "footer"].filter((k) => f.contents[k]).map((k) => draw(f.contents[k])).join("")}</div>
<div style="margin-top:10px;display:flex;gap:6px;overflow:hidden">${[...(f.askLocation ? [f.askLocation] : []), ...f.quickReply].map((q: string) => `<span style="flex:0 0 auto;background:#fff;border-radius:99px;padding:6px 12px;font-size:13px">${q}</span>`).join("")}</div>`;
const page = (name: string, said: string, f: any) =>
  fs.writeFileSync(`tmp-shots/out/${name}.html`, `<meta charset=utf8><body style="margin:0;width:390px;background:#8cabd8;font-family:'Noto Sans CJK JP'"><div style="background:#7594c0;color:#fff;font-weight:700;padding:14px 16px;font-size:15px">ツリスポ<span style="font-weight:400;font-size:11px">　（見本）</span></div><div style="padding:16px"><div style="text-align:right;margin-bottom:14px"><span style="display:inline-block;background:#8de055;border-radius:16px;padding:8px 13px;font-size:14px;text-align:left;max-width:260px">${said}</span></div>${bubble(f)}</div>`);

it("LINE の見本", async () => {
  const B = "http://localhost:3000";
  const coords = (await (await fetch(B + "/api/spots/coords")).json()) as any[];
  const slugs = ["tsuruga-shinko-fukui", "kemigawahama-tottei", "azure-maiko"];
  const { spots } = (await (await fetch(`${B}/api/spots/brief?slugs=${slugs}`)).json()) as any;
  fs.writeFileSync("tmp-shots/out/brief.json", JSON.stringify(spots, null, 1));
  page("line-1-usual", "いつもの", buildUsualFlex(spots));
  page("line-2-nearby", "（位置情報を送信）", buildNearbyFlex(nearestSpots(coords, 34.64, 134.99)));
  page("line-3-pick", "由良漁港", buildUsualPickFlex(searchSpotsByName(coords, "由良漁港"), "由良漁港"));
  page("line-4-edit", "いつもの編集", buildUsualEditFlex(spots));
  page("line-5-empty", "いつもの", buildUsualEmptyFlex());
}, 240_000);
