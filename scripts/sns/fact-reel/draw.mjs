/** 声と字幕つきのリールの絵。1コマを SVG 文字列で返す。上に見出し、まん中に絵、下に字幕（重ならない位置に固定） */
import { W, H, text, water, FISH, RIG, eye, ease, f1 } from "../tip-reel/draw.mjs";
const N = "#0E2A43", SUN = "#FFC53D", F = "#FF7A6B", M = "#4DA3FF", RED = "#FF5A4E";
const at = (x, y, s, inner, r = 0, op = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${f1(s * 100) / 100})"${op < 1 ? ` opacity="${f1(op)}"` : ""}>${inner}</g>`;
const flip = (inner) => `<g transform="scale(-1 1)">${inner}</g>`;
const card = (x, y, w, h, fill = "#fff", op = 1) => `<rect x="${x}" y="${f1(y)}" width="${w}" height="${h}" rx="40" fill="${fill}" stroke="${N}" stroke-width="7"${op < 1 ? ` opacity="${op}"` : ""}/>`;
const T = (s, x, y, size, o = {}) => text(s, x, y, size, { sw: 0, anchor: "middle", fill: N, max: 800, ...o });

// ── 魚（左向き・長さ約200） ──
const bass = (w, body = "#C9D6DE", back = "#6F8796") => `
  <path d="M74 -4 L112 -30 L100 0 L112 30 L74 6Z" fill="${back}" stroke="${N}" stroke-width="3" stroke-linejoin="round" transform="rotate(${f1(w * 6)} 74 0)"/>
  <path d="M-34 -28 L-26 -52 L-8 -44 L6 -29Z M14 -27 L24 -46 L50 -20 L48 -14Z M18 26 L30 42 L48 18Z" fill="${back}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M-106 4 Q-70 -28 -18 -31 Q40 -28 78 -8 L78 8 Q36 28 -24 29 Q-78 26 -106 4Z" fill="${body}" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M-96 -4 Q-66 -26 -18 -29 Q40 -26 76 -7 Q30 -13 -20 -12 Q-62 -10 -96 -4Z" fill="${back}"/>
  <path d="M-106 4 Q-92 12 -74 6" fill="none" stroke="${N}" stroke-width="3.5" stroke-linecap="round"/><path d="M-46 -22 Q-34 2 -46 23" fill="none" stroke="${N}" stroke-width="2.5" opacity=".5"/>
  <path d="M-40 6 Q-18 0 -14 14 Q-24 22 -40 18Z" fill="${back}" stroke="${N}" stroke-width="2.5"/>${eye(-74, -6, 9)}`;
/** 側線 n 本。broken: 途切れた線 */
const greenling = (w, { body = "#A8793F", belly = "#E4C58F", n = 5, broken = false, hot = false } = {}) => {
  const ys = n === 1 ? [-6] : n === 3 ? [-24, -6, 14] : [-30, -20, -8, 10, 22];
  return `
  <path d="M78 -12 L108 -22 L108 22 L78 12Z" fill="${body}" stroke="${N}" stroke-width="3" stroke-linejoin="round" transform="rotate(${f1(w * 7)} 78 0)"/>
  <path d="M-52 -32 Q-20 -62 10 -40 Q44 -58 74 -14 L-46 -18Z M-16 30 Q24 54 70 14 L-10 18Z" fill="#7E5729" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M-104 6 Q-82 -28 -40 -36 Q24 -42 82 -13 L82 13 Q26 38 -34 36 Q-84 32 -104 6Z" fill="${body}" stroke="${N}" stroke-width="3.5"/>
  <path d="M-96 14 Q-70 31 -32 34 Q26 35 78 12 Q24 24 -30 24 Q-68 24 -96 14Z" fill="${belly}"/>
  ${ys.map((y, i) => `<path d="M${-40 + Math.abs(y) * 0.3} ${y} Q20 ${y * 1.05} ${76 - Math.abs(y) * 0.5} ${f1(y * 0.42)}" fill="none" stroke="${hot ? "#fff" : "#F6E2B4"}" stroke-width="${hot ? 5 : 3}" stroke-dasharray="${broken && i !== 1 ? "20 14" : "none"}"/>`).join("")}
  <path d="M-104 6 Q-92 14 -78 10" fill="none" stroke="${N}" stroke-width="3.5" stroke-linecap="round"/><path d="M-44 6 Q-18 0 -14 18 Q-26 30 -44 24Z" fill="#C79450" stroke="${N}" stroke-width="2.5"/>${eye(-74, -10, 10)}`;
};
/** アオリイカ（左が頭・腕、右が胴） */
const squid = (t, body = "#E8C9B0") => { const w = Math.sin(t * 5) * 6; return `
  <path d="M-10 -40 Q50 ${f1(-66 - w)} 118 -4 Q50 ${f1(66 + w)} -10 40Z" fill="#F6E4D6" stroke="${N}" stroke-width="3" opacity=".9"/>
  <path d="M-34 -26 Q30 -44 116 0 Q30 44 -34 26Z" fill="${body}" stroke="${N}" stroke-width="3.5"/>
  <g fill="#B9805F" opacity=".6">${[[0, -14], [22, -4], [44, 8], [14, 12], [62, -6], [38, -16], [80, 2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join("")}</g>
  ${[-14, -7, 0, 7, 14].map((y, i) => `<path d="M-64 ${y} Q-96 ${f1(y * 1.6 + Math.sin(t * 4 + i) * 7)} -${122 - Math.abs(y)} ${f1(y * 0.9 + Math.sin(t * 3 + i) * 9)}" fill="none" stroke="${N}" stroke-width="11" stroke-linecap="round"/><path d="M-64 ${y} Q-96 ${f1(y * 1.6 + Math.sin(t * 4 + i) * 7)} -${122 - Math.abs(y)} ${f1(y * 0.9 + Math.sin(t * 3 + i) * 9)}" fill="none" stroke="${body}" stroke-width="6" stroke-linecap="round"/>`).join("")}
  <path d="M-72 0 Q-66 -26 -34 -24 L-34 24 Q-66 26 -72 0Z" fill="${body}" stroke="${N}" stroke-width="3.5"/>
  <circle cx="-50" cy="-4" r="15" fill="#fff" stroke="${N}" stroke-width="3"/><circle cx="-51" cy="-4" r="9" fill="#111"/><circle cx="-54" cy="-8" r="3" fill="#fff"/>`; };
const egi = `<path d="M-60 0 Q-20 -26 40 -12 Q62 -6 72 4 Q30 22 -20 18 Q-48 14 -60 0Z" fill="#FF8A3D" stroke="${N}" stroke-width="3.5"/><path d="M-58 -2 Q-20 -24 40 -11 L30 0 Q-20 -6 -58 -2Z" fill="#FFC46B"/><circle cx="-38" cy="-2" r="6" fill="#111"/><path d="M-26 16 l-8 16 h16Z" fill="#76828C" stroke="${N}" stroke-width="2.5"/><path d="M72 4 q12 -14 20 -8 M72 4 q16 0 20 6 M72 4 q10 12 16 16" fill="none" stroke="#66727D" stroke-width="4" stroke-linecap="round"/>`;
const icon = (c) => `<path d="M52 0 L84 -24 V24Z" fill="${c}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><path d="M-70 0 Q-24 -36 56 0 Q-24 36 -70 0Z" fill="${c}" stroke="${N}" stroke-width="4"/><circle cx="-40" cy="-5" r="6" fill="${N}"/>`;

// ── 場面。lt: その場面に入ってからの秒、p: 出てくる動き 0〜1 ──
const row = (label, v, color, y, p) => `${T(label, 130, y + 44, 50, { anchor: "start", fill: color === F ? "#C2372C" : "#1F6FC4" })}<rect x="280" y="${y}" width="430" height="60" rx="16" fill="#E6EDF2"/><rect x="280" y="${y}" width="${f1(4.3 * v * p)}" height="60" rx="16" fill="${color}"/>${T(`${v}%`, 735, y + 48, 54, { anchor: "start", max: 190 })}`;
const SCENES = {
  "seabass-female": {
    hook: (t) => at(540 - Math.sin(t * 0.8) * 30, 830, 3.5, flip(bass(Math.sin(t * 5)))) + T("？", 540, 1130, 170, { fill: SUN, sw: 0.14 }),
    count: (t, p, lt, l) => card(70, 520, 850, 660) + Array.from({ length: 20 }, (_, i) => { const q = ease((lt - i * 0.05) / 0.25); return at(170 + (i % 5) * 163, 610 + Math.floor(i / 5) * 98, 0.72 * q, icon(i < 18 ? F : M)); }).join("")
      + (l === 2 ? T("メス 182匹", 320, 1090, 72, { fill: "#C2372C", max: 440 }) + T("オス 17匹", 710, 1090, 62, { fill: "#1F6FC4", max: 340 }) + T("川でとれた大人 199匹（仙台湾・丹後海・別府湾の川）", 495, 1148, 34) : T("20匹いたら、18匹", 495, 1112, 92, { fill: "#C2372C" })),
    adult: (t, p, lt, l, prog) => { const old = prog > 0.5; const q = ease(old ? (prog - 0.5) / 0.12 : lt / 0.6);
      return card(70, 560, 890, 560) + T(old ? "5歳" : "0歳", 515, 660, 82) + T("川を使った割合", 515, 725, 42, { fill: "#5B7385" }) + (old ? row("メス", 33.3, F, 790, q) + row("オス", 6.7, M, 900, q) : row("メス", 54.5, F, 790, q) + row("オス", 51.9, M, 900, q)) + T("耳の石に残る成分から、川にいた年を調べた結果", 515, 1060, 34, { fill: "#5B7385" }); },
    eat: (t, p, lt) => { const x = 620 - ease(lt / 2.4) * 120; return at(x, 850, 3.6, bass(Math.sin(t * 7), "#D5DEE4")) + at(x + 60, 905, 1.6 + 0.12 * Math.sin(t * 4), `<ellipse rx="58" ry="26" fill="#FF9F5A" stroke="${N}" stroke-width="3"/>${[-34, -14, 6, 26].map((a, i) => `<circle cx="${a}" cy="${i % 2 ? 6 : -6}" r="7" fill="#FFD2A6"/>`).join("")}`) + [0, 1, 2].map((i) => { const y = 740 + i * 90, fx = 130 + Math.sin(t * 2 + i) * 24 + i * 20; return fx > x - 400 - i * 20 && lt > 1.6 + i * 0.4 ? "" : at(fx, y, 0.6, FISH.bait(Math.sin(t * 9 + i))); }).join("") + T("卵", x + 60, 1040, 66, { fill: "#fff", sw: 0.2 }); },
    winter: (t, p, lt, l, prog) => `<rect x="0" y="520" width="430" height="640" fill="#7CCBB0" opacity=".55"/><path d="M430 520 q24 80 0 160 t0 160 t0 160 t0 160" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="22 16"/>${T("川", 215, 610, 90, { fill: "#fff", sw: 0.18 })}${T("海", 740, 610, 90, { fill: "#fff", sw: 0.18 })}` + at(200 + ease(prog / 0.6) * 480, 850, 2.4, flip(bass(Math.sin(t * 8)))) + `<path d="M250 1040 H700 M650 1000 L704 1040 L650 1080" fill="none" stroke="${SUN}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>` + T("春からは、逆に川へ", 495, 1150, 58, { fill: "#fff", sw: 0.2 }),
  },
  "greenling-clone": {
    hook: (t) => at(520 + Math.sin(t * 0.9) * 20, 860, 3.6, greenling(Math.sin(t * 5), { n: 3, broken: true })) + T("何者？", 540, 1140, 110, { fill: SUN, sw: 0.16 }),
    name: (t) => at(500, 800, 3.5, greenling(Math.sin(t * 5), { n: 3, broken: true })) + card(130, 1010, 730, 130) + T("アブラコは、アイナメの呼び名", 495, 1094, 50, { max: 670 }),
    family: (t, p, lt, l, prog) => { const dad = prog > 0.45;
      return card(70, 540, 410, 300, "#FFE9E4") + T("母", 130, 610, 60, { fill: "#C2372C" }) + at(280, 690, 1.45, greenling(Math.sin(t * 5), { body: "#8E6A3C" })) + T("スジアイナメ", 275, 812, 46, { max: 380 })
      + (dad ? card(510, 540, 410, 300, "#E3F0FF") + T("父", 570, 610, 60, { fill: "#1F6FC4" }) + at(720, 690, 1.45, flip(greenling(Math.sin(t * 5), { n: 1, body: "#7E8A4A" }))) + T("クジメかアイナメ", 715, 812, 46, { max: 380 }) + `<path d="M275 850 L440 960 M715 850 L550 960" stroke="${SUN}" stroke-width="14" stroke-linecap="round"/>` + at(495, 1050, 1.7, greenling(Math.sin(t * 5), { n: 3, broken: true })) + T("雑種", 780, 1080, 64, { fill: "#fff", sw: 0.2 }) : ""); },
    gene: (t, p, lt, l, prog) => { const drop = ease((prog - 0.52) / 0.2); const bar = (x, y, c, s, op = 1) => `<rect x="${x}" y="${f1(y)}" width="150" height="46" rx="23" fill="${c}" stroke="${N}" stroke-width="5"${op < 1 ? ` opacity="${f1(op)}"` : ""}/>${T(s, x + 75, y + 34, 32, { fill: "#fff", op })}`;
      return at(500, 720, 3.9, greenling(Math.sin(t * 4), { n: 3, broken: true })) + bar(370, 660, "#D9483B", "母の分") + bar(370, 715, "#1F6FC4", "父の分", 1)
      + (prog > 0.45 ? `<path d="M495 860 V930 M460 900 L495 936 L530 900" fill="none" stroke="${SUN}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><circle cx="495" cy="1050" r="100" fill="#FFE1B8" stroke="${N}" stroke-width="7"/>${T("卵", 495, 1010, 42)}` + bar(420, 1035, "#D9483B", "母の分") + bar(420 + drop * 280, 1090 - drop * 60, "#1F6FC4", "父の分", 1 - drop * 0.3) + (drop > 0.6 ? `<path d="M700 1010 L850 1096 M850 1010 L700 1096" stroke="${RED}" stroke-width="14" stroke-linecap="round"/>` : "") : ""); },
    first: (t) => card(70, 560, 850, 560) + T("こういう増え方が", 495, 670, 60) + T("半クローン", 495, 830, 140, { fill: "#C2372C", max: 760 }) + at(495, 960, 1.6, greenling(Math.sin(t * 5), { n: 3, broken: true })) + T("海の魚では初、世界で6例目（2014年）", 495, 1085, 38, { fill: "#5B7385" }),
    linesFish: (t, p, lt, l, prog) => [["アイナメ", "5本", { n: 5 }, 0.2], ["クジメ", "1本", { n: 1, body: "#7E8A4A" }, 0.4], ["クジメとの雑種", "3本・途切れる", { n: 3, broken: true, body: "#93803F" }, 0.58]].map(([a, b, o, s], i) => { const on = prog >= s; return `<g opacity="${on ? 1 : 0.35}">${card(70, 520 + i * 228, 890, 208, on ? "#fff" : "#DDE8EE")}${at(290, 628 + i * 228, 1.85, greenling(Math.sin(t * 5 + i), { ...o, hot: true }))}${T(a, 730, 610 + i * 228, 52, { max: 420 })}${T(b, 730, 688 + i * 228, 60, { fill: "#C2372C", max: 420 })}</g>`; }).join(""),
  },
  "squid-eye": {
    hook: (t) => at(520 + Math.sin(t) * 24, 830, 3.5, squid(t)) + T("？", 540, 1150, 170, { fill: SUN, sw: 0.14 }),
    born: (t, p, lt, l, prog) => { const two = prog > 0.52; return card(70, 520, 890, 640) + `<clipPath id="v"><rect x="100" y="550" width="830" height="350" rx="28"/></clipPath><g clip-path="url(#v)"><rect x="100" y="550" width="830" height="350" fill="#2C83B0"/><g filter="url(#b${two ? 2 : 1})">${at(515 + Math.sin(t * 1.4) * 60, 725, 4, egi)}</g></g><defs><filter id="b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter><filter id="b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs>` + T(two ? "生後2か月" : "生まれたて", 515, 970, 50, { fill: "#5B7385" }) + T(two ? "0.07〜0.08" : "0.01〜0.02", 515, 1090, 124, { fill: "#C2372C" }) + T("ぼやけ方はイメージ", 515, 1140, 30, { fill: "#5B7385" }); },
    field: (t, p, lt) => dial(t, ease(lt / 1.8), false),
    behind: (t, p, lt) => dial(t, 1, true),
    source: (t) => card(70, 540, 890, 580) + at(300, 690, 1.3, squid(t)) + T("子ども（2か月）", 690, 660, 46, { max: 440 }) + T("0.07〜0.08", 690, 745, 74, { fill: "#C2372C", max: 440 }) + at(285, 935, 1.62, squid(t + 1)) + T("大人", 690, 910, 46) + T("0.6くらい", 690, 995, 74, { fill: "#C2372C", max: 440 }) + T("測り方が違うので、そのままは比べられません", 515, 1085, 36, { fill: "#5B7385" }),
    egi: (t, p, lt, l, prog) => at(360, 800, 2.7, squid(t)) + at(1000 - prog * 300, 1010 - Math.abs(Math.sin(t * 2.2)) * 70, 1.7, egi) + `<path d="M${f1(900 - prog * 300)} ${f1(1004 - Math.abs(Math.sin(t * 2.2)) * 70)} L720 470" stroke="#fff" stroke-width="3" opacity=".6"/>` + (prog > 0.45 ? T("！", 250, 700, 130, { fill: SUN, sw: 0.16 }) : ""),
  },
};
/** 上から見たイカと、見える範囲 */
function dial(t, q, back) {
  const deg = 60 + q * 280, a = (deg / 2) * Math.PI / 180, cx = 515, cy = 830, r = 270;
  const px = (s) => `${f1(cx - Math.cos(a) * r)} ${f1(cy + s * Math.sin(a) * r)}`;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${N}" opacity=".45"/><path d="M${cx} ${cy} L${px(-1)} A${r} ${r} 0 ${deg > 180 ? 1 : 0} 0 ${px(1)}Z" fill="${SUN}" opacity=".62"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-width="7"/>` + at(cx, cy, 1.35, squid(t))
    + (back ? at(cx + 330 - Math.sin(t * 1.5) * 14, cy, 1, egi) + T("見えにくいのは、このすき間だけ", 515, 1180, 48, { fill: "#fff", sw: 0.2 }) : T("黄色が、見える範囲（2か月）", 515, 1180, 56, { fill: "#fff", sw: 0.18 }));
}
function list(f, line, t) {
  const n = f.list.spots.length, subs = line.subs.slice(-n);
  return card(70, 480, 890, 680) + `<path d="M70 600 V520 Q70 480 110 480 H920 Q960 480 960 520 V600Z" fill="${N}"/>` + T(f.list.title, 515, 562, 60, { fill: "#fff" }) + f.list.spots.map(([name, area], i) => { const on = t >= subs[i][0], hot = on && (i === n - 1 || t < subs[i + 1][0]); const y = 630 + i * 172;
    return `<g opacity="${on ? 1 : 0.25}"><rect x="105" y="${y}" width="820" height="150" rx="28" fill="${hot ? "#FFF1C9" : "#EEF4F7"}" stroke="${hot ? SUN : "#C9D6DE"}" stroke-width="${hot ? 8 : 4}"/><circle cx="180" cy="${y + 75}" r="44" fill="${RED}"/>${T(String(i + 1), 180, y + 98, 64, { fill: "#fff" })}${T(name, 250, y + 80, 68, { anchor: "start", max: 640 })}${T(area, 250, y + 126, 36, { anchor: "start", fill: "#5B7385", max: 640 })}</g>`; }).join("");
}
const end = (f, t, lt, mascot) => `<rect x="60" y="560" width="900" height="560" rx="50" fill="${N}" opacity=".93"/>${f.take.map((l, i) => T(l, 510, 680 + i * 104, 82, { fill: i ? SUN : "#fff" })).join("")}${T("ツリスポ", 120, 960, 92, { fill: "#fff", anchor: "start" })}${T("フォローで次の話も見られます", 120, 1040, 44, { fill: "#fff", anchor: "start", max: 560 })}<g transform="translate(690 ${f1(870 + Math.sin(t * 5) * 8)}) scale(1.7)">${mascot}</g>`;

function subtitle(line, t) {
  const s = line.subs.findLast(([a]) => t >= a) ?? line.subs[0];
  const len = [...s[2]].length, size = Math.min(68, 860 / Math.max(10, len * 0.98));
  return `<rect x="50" y="1232" width="930" height="150" rx="30" fill="${N}" opacity=".92"/>${T(s[2], 515, 1232 + 75 + size * 0.36, size, { fill: "#fff", max: 880 })}`;
}
/** f: 台本、tm: voice.py の timing.json、t: 秒 */
export function frame(f, tm, t, { mascot = "" } = {}) {
  const i = Math.max(0, tm.lines.findLastIndex((l) => t >= l.from)), line = tm.lines[i], lt = t - line.from, prog = Math.min(1, lt / (line.to - line.from)), p = ease(lt / 0.3);
  const [bg, bed] = water({ floor: f.fish === "シーバス" ? "sand" : "rock" }, t).split("<!--bed-->");
  const same = i > 0 && tm.lines[i - 1].show === line.show;
  const scene = line.show === "list" ? list(f, line, t) : line.show === "end" ? end(f, t, lt, mascot) : SCENES[f.slug][line.show](t, p, same ? 9 : lt, i, prog);
  const head = line.show === "hook"
    ? f.hook.map((l, j) => text(l, 515, 330 + j * 140, 118, { anchor: "middle", fill: j ? SUN : "#fff", max: 900 })).join("")
    : `<rect x="215" y="262" width="600" height="86" rx="43" fill="${SUN}" stroke="${N}" stroke-width="6"/>${T(f.tag, 515, 322, 46, { max: 540 })}`;
  const credit = ["hook", "list", "end"].includes(line.show) ? "" : text(`出典: ${line.show === "source" ? f.credit2 ?? f.credit : f.credit}`, 515, 420, 34, { anchor: "middle", max: 860, sw: 0.16 });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${bg}${bed}<g opacity="${same ? 1 : f1(0.2 + 0.8 * p)}">${scene}</g>${head}${credit}${t < line.to ? subtitle(line, t) : ""}</svg>`;
}
