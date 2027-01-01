/**
 * 夜のリール（釣りの「なぜ」）の絵。1コマを SVG 文字列で返す。
 * 魚は SVG の絵で描く（AI生成の魚写真は使わない＝リポジトリの決まり）。文字は少なく、画面の主役は水の中の動き。
 */
export const W = 1080, H = 1920;
const N = "#0E2A43", SUN = "#FFC53D", RED = "#FF5A4E", GREEN = "#35B36B", POISON = "#FF3B30";
const FONT = `font-family="'M PLUS 1', 'Noto Sans CJK JP', IPAGothic, sans-serif"`;

export const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = (x) => { const c = clamp(x); return c * c * (3 - 2 * c); };
export const f1 = (n) => Number(n.toFixed(1));

/** [[秒, 値...], ...] を滑らかに補間する。範囲の外は端の値 */
export function track(keys, t) {
  if (t <= keys[0][0]) return keys[0].slice(1);
  for (let i = 1; i < keys.length; i++) {
    const [a, b] = [keys[i - 1], keys[i]];
    if (t <= b[0]) { const p = ease((t - a[0]) / (b[0] - a[0] || 1)); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * p); }
  }
  return keys.at(-1).slice(1);
}
const mix = (a, b, p) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - p) + parseInt(b.slice(i, i + 2), 16) * p).toString(16).padStart(2, "0")).join("");

// ── 文字 ──
const units = (s) => [...s].reduce((a, c) => a + (c.codePointAt(0) < 0x2000 ? 0.58 : 1), 0);
/** 幅に収まる大きさで縁取り文字を書く */
export function text(s, x, y, size, { fill = "#fff", stroke = N, sw = 0.2, max = 940, anchor = "start", weight = 900, op = 1 } = {}) {
  const fs = Math.min(size, max / units(s));
  return `<text x="${x}" y="${y}" ${FONT} font-weight="${weight}" font-size="${f1(fs)}" text-anchor="${anchor}" fill="${fill}"${sw ? ` stroke="${stroke}" stroke-width="${f1(fs * sw)}" stroke-linejoin="round" paint-order="stroke"` : ""}${op < 1 ? ` opacity="${f1(op)}"` : ""}>${esc(s)}</text>`;
}

// ── 魚（左向き・長さ約200・中心が原点） ──
export const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F4E9C6" stroke="${N}" stroke-width="2.5"/><circle cx="${x - r * 0.1}" cy="${y}" r="${r * 0.58}" fill="#111"/><circle cx="${x - r * 0.32}" cy="${y - r * 0.28}" r="${r * 0.2}" fill="#fff"/>`;
const tailWag = (inner, x, w) => `<g transform="translate(${x} 0) scale(${f1(1 - Math.abs(w) * 0.25)} 1) rotate(${f1(w * 9)}) translate(${-x} 0)">${inner}</g>`;
const ROCKFISH = (body, belly, fin, spots, eyeR, w, pect) => `
  ${tailWag(`<path d="M72 -13 L104 -30 Q113 0 104 30 L72 13Z" fill="${fin}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>`, 72, w)}
  <path d="M-42 -40 L-36 -62 L-24 -44 L-14 -67 L-3 -46 L8 -66 L18 -43 L30 -58 L38 -36 L62 -44 L66 -14 L-46 -22Z" fill="${fin}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M26 30 Q40 58 60 40 L56 18Z" fill="${fin}" stroke="${N}" stroke-width="3"/>
  <path d="M-100 6 Q-78 -34 -34 -45 Q20 -50 78 -14 L78 14 Q30 46 -26 42 Q-74 36 -100 6Z" fill="${body}" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M-92 14 Q-66 36 -26 40 Q28 44 74 15 Q20 30 -26 26 Q-66 24 -92 14Z" fill="${belly}"/>
  ${spots}
  <path d="M-100 6 Q-86 14 -70 12" fill="none" stroke="${N}" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M-36 -26 Q-24 0 -36 26" fill="none" stroke="${N}" stroke-width="2.5" opacity=".5"/>
  <path d="M-28 8 Q${-6 + pect} 2 ${4 + pect} 24 Q-8 40 -28 26Z" fill="${fin}" stroke="${N}" stroke-width="3"/>
  ${eye(-62, -12, eyeR)}`;
export const FISH = {
  mebaru: (w) => ROCKFISH("#8A7B5E", "#CDBE98", "#5E5340", `<g fill="#5E5340" opacity=".55"><path d="M-20 -44 L-6 -46 L-8 8 L-18 6Z"/><path d="M14 -42 L28 -38 L24 10 L12 10Z"/><path d="M46 -30 L58 -24 L56 8 L46 8Z"/></g>`, 17, w, 4),
  kasago: (w) => ROCKFISH("#B5533C", "#E9C5A4", "#8C3B2B", `<g fill="#F0CDB0" opacity=".75"><circle cx="-14" cy="-26" r="8"/><circle cx="14" cy="-14" r="10"/><circle cx="42" cy="-20" r="7"/><circle cx="50" cy="2" r="8"/><circle cx="-4" cy="2" r="6"/><circle cx="24" cy="12" r="6"/></g>`, 14, w, 12),
  aji: (w) => `
  ${tailWag(`<path d="M76 0 L112 -30 L98 0 L112 30Z" fill="#E3C54A" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>`, 76, w)}
  <path d="M-20 -28 L-6 -48 L18 -27Z M22 -25 L30 -36 L70 -8 L66 -3Z M10 25 L22 36 L66 7 L62 2Z" fill="#C9B64E" stroke="${N}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M-100 2 Q-70 -29 -20 -30 Q40 -28 82 -4 L82 4 Q40 26 -20 28 Q-70 27 -100 2Z" fill="#DCE8EE" stroke="${N}" stroke-width="3.5"/>
  <path d="M-96 -2 Q-68 -27 -20 -28 Q40 -26 80 -4 Q30 -10 -20 -10 Q-66 -8 -96 -2Z" fill="#4E88A8"/>
  <path d="M-46 -8 Q0 -14 20 2 L80 0" fill="none" stroke="#9A8A3C" stroke-width="5" stroke-dasharray="5 3"/>
  <path d="M-44 -20 Q-34 0 -44 20" fill="none" stroke="${N}" stroke-width="2.5" opacity=".5"/>${eye(-68, -5, 11)}`,
  // ヒラメは底に伏せた横からの姿（目は上側）。体を左右に波打たせて泳ぐ
  hirame: (w) => `
  ${tailWag(`<path d="M84 0 L112 -15 Q118 0 112 14 L84 7Z" fill="#7A6238" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>`, 84, w)}
  <path d="M-84 -8 Q-10 -46 86 -2 Q80 14 0 17 Q-70 18 -84 -8Z" fill="#7A6238" stroke="${N}" stroke-width="3" stroke-dasharray="9 5"/>
  <path d="M-104 2 Q-72 -26 -10 -30 Q50 -26 88 2 Q46 13 -10 13 Q-80 14 -104 2Z" fill="#A88B55" stroke="${N}" stroke-width="3.5"/>
  <path d="M-100 5 Q-60 13 -10 13 Q46 13 84 3 Q40 8 -10 8 Q-64 9 -100 5Z" fill="#EFE6CF"/>
  <g fill="#E8D5A4" opacity=".8"><circle cx="-24" cy="-14" r="5"/><circle cx="6" cy="-18" r="6"/><circle cx="34" cy="-10" r="5"/><circle cx="-4" cy="-3" r="4"/><circle cx="56" cy="-5" r="4"/></g>
  <path d="M-104 2 Q-90 7 -76 0" fill="none" stroke="${N}" stroke-width="3.5" stroke-linecap="round"/>${eye(-70, -20, 8)}${eye(-54, -25, 8)}`,
  // 毒のとげがあるひれは赤（POISON）で塗る。背びれの前のほうがとげ
  gonzui: (w) => `
  <path d="M-34 -30 L-26 -66 L-8 -32Z" fill="${POISON}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>
  ${tailWag(`<path d="M-4 -27 Q50 -44 112 -4 Q116 0 112 4 Q50 40 -2 25Z" fill="#4A3A2C" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>`, 0, w * 0.35)}
  <path d="M-100 6 Q-92 -26 -52 -32 Q20 -32 104 -2 Q30 28 -44 31 Q-88 30 -100 6Z" fill="#5B4632" stroke="${N}" stroke-width="3.5"/>
  <path d="M-94 16 Q-70 31 -44 30 Q14 27 60 13 Q0 18 -46 18 Q-76 20 -94 16Z" fill="#EFE3C2"/>
  <path d="M-88 -14 Q-20 -24 98 -3 M-96 6 Q-20 4 92 1" fill="none" stroke="#F5D54A" stroke-width="6" stroke-linecap="round"/>
  <path d="M-98 6 q-22 -14 -30 -30 M-100 9 q-24 0 -36 -8 M-97 14 q-20 10 -34 8 M-92 19 q-12 16 -26 20" fill="none" stroke="${N}" stroke-width="4" stroke-linecap="round"/>
  <path d="M-48 14 L-12 40 L-34 46 Q-52 34 -48 14Z" fill="${POISON}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>${eye(-74, -6, 8)}`,
  haokoze: (w) => `
  ${tailWag(`<path d="M74 -11 L104 -24 Q112 0 104 24 L74 11Z" fill="#C97B52" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>`, 74, w)}
  <path d="M-70 -30 L-72 -70 L-58 -46 L-50 -82 L-38 -48 L-26 -72 L-16 -46 L-4 -64 L6 -44 L18 -58 L28 -38 L40 -50 L50 -28 L66 -34 L70 -10 L-60 -16Z" fill="${POISON}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M18 28 L24 52 L36 32 L46 48 L60 14Z" fill="${POISON}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M-46 32 L-34 60 L-18 34Z" fill="${POISON}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M-98 10 Q-92 -24 -64 -34 Q0 -44 78 -12 L78 12 Q20 38 -40 38 Q-84 36 -98 10Z" fill="#B9683F" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/>
  <g fill="#7C3F25" opacity=".7"><path d="M-36 -36 L-18 -38 L-22 -4 L-34 0Z M6 -36 L24 -32 L16 0 L4 -4Z M46 -22 L58 -18 L54 6 L42 4Z"/></g><g fill="#F3DDC4" opacity=".8"><circle cx="-6" cy="8" r="6"/><circle cx="30" cy="8" r="6"/><circle cx="-46" cy="20" r="6"/></g>
  <path d="M-98 10 Q-84 18 -68 14" fill="none" stroke="${N}" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M-32 6 Q0 0 12 22 Q-2 44 -32 26Z" fill="#E0A070" stroke="${N}" stroke-width="3"/>${eye(-64, -12, 12)}`,
  aigo: (w) => `
  ${tailWag(`<path d="M78 -8 L108 -34 L102 0 L108 34 L78 8Z" fill="#8C8347" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>`, 78, w)}
  <path d="M-50 -36 L-48 -62 L-34 -48 L-30 -72 L-16 -52 L-10 -74 L4 -52 L12 -70 L22 -48 L32 -62 L42 -36 L54 -46 L70 -10 L-44 -28Z" fill="${POISON}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M-2 40 L4 64 L14 42 L24 60 L34 34 L46 48 L68 10 L0 28Z" fill="${POISON}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M-44 36 L-34 66 L-16 40Z" fill="${POISON}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M-102 4 Q-78 -36 -30 -44 Q34 -46 80 -9 L80 9 Q34 46 -26 45 Q-76 38 -102 4Z" fill="#9A9152" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M-94 12 Q-70 36 -26 43 Q30 44 74 12 Q24 26 -26 26 Q-66 24 -94 12Z" fill="#D9D4A6"/>
  <g fill="#F4F2DC" opacity=".9">${Array.from({ length: 21 }, (_, i) => `<circle cx="${-34 + (i % 7) * 14 + (Math.floor(i / 7) % 2) * 7}" cy="${-26 + Math.floor(i / 7) * 17}" r="3.6"/>`).join("")}</g>
  <path d="M-102 4 q8 6 14 4" fill="none" stroke="${N}" stroke-width="3.5" stroke-linecap="round"/><path d="M-46 -30 Q-36 0 -46 30" fill="none" stroke="${N}" stroke-width="2.5" opacity=".5"/>
  <path d="M-40 2 Q-14 -4 -10 12 Q-22 24 -40 16Z" fill="#C7BE7A" stroke="${N}" stroke-width="2.5"/>${eye(-70, -9, 12)}`,
  bait: (w) => `${tailWag(`<path d="M66 0 L98 -22 L98 22Z" fill="#9FC2D2"/>`, 66, w)}<path d="M-90 0 Q-20 -34 72 0 Q-20 34 -90 0Z" fill="#CFE3EC"/><path d="M-86 -3 Q-20 -30 70 -2Z" fill="#7FB0C6"/><circle cx="-58" cy="-3" r="7" fill="#111"/>`,
};
export const RIG = {
  jig: () => `<circle cx="0" cy="0" r="13" fill="#8D99A3" stroke="${N}" stroke-width="3"/><path d="M12 2 Q40 -8 66 6 Q40 14 12 8Z" fill="#FF9BB0" stroke="${N}" stroke-width="2.5"/>`,
  bait: () => `<circle cx="0" cy="-46" r="15" fill="#6F7B86" stroke="${N}" stroke-width="3"/><path d="M0 -32 V0" stroke="#fff" stroke-width="2.5"/><path d="M0 -6 q16 4 12 24 q-6 14 -18 4 M-6 2 q-6 10 4 16" fill="none" stroke="#F08C6C" stroke-width="9" stroke-linecap="round"/>`,
  lure: () => `<path d="M-52 0 Q0 -24 56 -2 Q0 20 -52 0Z" fill="#F2F6F8" stroke="${N}" stroke-width="3"/><path d="M-50 -2 Q0 -22 54 -3Z" fill="#2F9E73"/><circle cx="-34" cy="-3" r="5" fill="#111"/><path d="M-10 10 q-2 16 8 12 M34 7 q-2 16 8 12" fill="none" stroke="#66727D" stroke-width="3.5"/>`,
  // サビキ: 上に針6本、下にカゴ
  sabiki: () => `<path d="M0 -330 V0" stroke="#fff" stroke-width="2.5"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M0 ${-300 + i * 52} l26 14" stroke="#fff" stroke-width="2.5"/><path d="M26 ${-286 + i * 52} q14 4 8 16 q-8 6 -12 -2" fill="none" stroke="#FFD7DE" stroke-width="5"/>`).join("")}<path d="M-24 0 H24 L18 62 H-18Z" fill="#FF5A4E" stroke="${N}" stroke-width="3.5"/><path d="M-20 16 H20 M-19 32 H19 M-17 47 H17" stroke="${N}" stroke-width="2.5" opacity=".6"/>`,
};

/** 登場するもの。path: [秒, x, y, 大きさ, 傾き]。dir: 1=左向き / -1=右向き（[[秒,向き]] も可） */
function actor(a, t) {
  if (a.from !== undefined && t < a.from) return "";
  if (a.to !== undefined && t > a.to) return "";
  const [x, y, s = 1, rot = 0] = track(a.path, t);
  const op = Math.min(a.from === undefined ? 1 : ease((t - a.from) / 0.4), a.to === undefined ? 1 : ease((a.to - t) / 0.4));
  const dir = Array.isArray(a.dir) ? a.dir.reduce((v, [at, d]) => (t >= at ? d : v), a.dir[0][1]) : a.dir ?? 1;
  const seed = a.seed ?? 0;
  if (a.k === "school") {
    // 小魚の群れ
    return `<g opacity="${f1(op)}">${Array.from({ length: a.n ?? 7 }, (_, i) => {
      const dx = (i % 4) * 74 - 110 + Math.sin(t * 1.3 + i * 2.1) * 12, dy = Math.floor(i / 4) * 52 - 26 + Math.sin(t * 1.7 + i) * 10 + (i % 2) * 16;
      return `<g transform="translate(${f1(x + dx)} ${f1(y + dy)}) scale(${f1(dir * s * 10) / 10} ${s})">${FISH[a.of ?? "bait"](Math.sin(t * 9 + i))}</g>`;
    }).join("")}</g>`;
  }
  if (a.k === "cloud") {
    // コマセの煙
    return `<g opacity="${f1(op * 0.9)}">${Array.from({ length: 46 }, (_, i) => {
      const g = (i * 0.7549 + 0.1) % 1, h = (i * 0.5698 + 0.3) % 1, k = 1 + Math.sin(t * 1.1 + i) * 0.05;
      return `<circle cx="${f1(x + (g - 0.5) * 300 * s * k)}" cy="${f1(y + (h - 0.5) * 330 * s + Math.sin(t * 1.4 + i) * 6)}" r="${f1(5 + (i % 4) * 3)}" fill="${i % 3 ? "#F3A48F" : "#FFD9C9"}"/>`;
    }).join("")}<ellipse cx="${x}" cy="${y}" rx="${180 * s}" ry="${190 * s}" fill="#F7B9A6" opacity=".22"/></g>`;
  }
  if (RIG[a.k] && a.rig !== false && a.line !== false && (a.k in RIG)) {
    const top = a.k === "sabiki" ? y - 330 * s : a.k === "bait" && a.rig ? y - 46 * s : y;
    if (a.rig) return `<g opacity="${f1(op)}"><path d="M${f1(a.anchor ?? x)} -20 L${f1(x)} ${f1(top)}" stroke="#fff" stroke-width="3" opacity=".85"/><g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${RIG[a.k]()}</g></g>`;
  }
  const bob = a.still ? 0 : Math.sin(t * 1.8 + seed) * 7;
  // tether: 竿先の x。口元まで糸を引く（生きエサ・掛かった魚）
  const tie = a.tether === undefined || t < (a.tetherFrom ?? 0) ? "" : `<path d="M${a.tether} -20 L${f1(x - dir * 92 * s)} ${f1(y + bob)}" stroke="#fff" stroke-width="3" opacity="${f1(op * 0.85)}"/>`;
  return `${tie}<g opacity="${f1(op)}" transform="translate(${f1(x)} ${f1(y + bob)}) rotate(${f1(rot * dir)}) scale(${f1(dir * s * 100) / 100} ${s})">${FISH[a.k](Math.sin(t * (a.fast ? 14 : 5) + seed))}</g>`;
}

// ── 目印 ──
function mark(m, t) {
  if (t < m.from || t > m.to) return "";
  const p = ease((t - m.from) / 0.25), op = Math.min(p, ease((m.to - t) / 0.25)), s = 0.6 + 0.4 * p;
  const at = (inner) => `<g opacity="${f1(op)}" transform="translate(${m.x} ${m.y}) scale(${f1(s * 100) / 100})">${inner}</g>`;
  if (m.k === "ng") return at(`<circle r="66" fill="#fff"/><circle r="56" fill="${RED}"/><path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke="#fff" stroke-width="17" stroke-linecap="round"/>`);
  if (m.k === "ok") return at(`<circle r="66" fill="#fff"/><circle r="50" fill="none" stroke="${GREEN}" stroke-width="18"/>`);
  if (m.k === "hit") return at(`<path d="M0 -92 L22 -34 L82 -48 L44 0 L82 48 L22 34 L0 92 L-22 34 L-82 48 L-44 0 L-82 -48 L-22 -34Z" fill="${SUN}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>`);
  if (m.k === "arrow") return `<g opacity="${f1(op)}" transform="translate(${m.x} ${f1(m.y + Math.sin(t * 6) * 10)}) rotate(${m.rot ?? 0})"><path d="M0 90 V-40 M-46 0 L0 -54 L46 0" fill="none" stroke="${N}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 90 V-40 M-46 0 L0 -54 L46 0" fill="none" stroke="${SUN}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  // 高さの目盛り
  if (m.k === "ruler") return `<g opacity="${f1(op)}"><path d="M${m.x} ${m.y} V${m.y + m.h} M${m.x - 28} ${m.y} H${m.x + 28} M${m.x - 28} ${m.y + m.h} H${m.x + 28}" stroke="${N}" stroke-width="18" stroke-linecap="round"/><path d="M${m.x} ${m.y} V${m.y + m.h} M${m.x - 28} ${m.y} H${m.x + 28} M${m.x - 28} ${m.y + m.h} H${m.x + 28}" stroke="${SUN}" stroke-width="9" stroke-linecap="round"/>${text(m.label, m.x + 46, m.y + m.h / 2 + 24, 64, { fill: SUN, max: 400 })}</g>`;
  if (m.k === "label") return `<g opacity="${f1(op)}">${text(m.label, m.x, m.y, m.size ?? 58, { fill: m.fill ?? "#fff", anchor: "middle", max: 520 })}</g>`;
  return "";
}

// ── 背景（水の中） ──
const FLOOR = 1500;
export function water(env, t) {
  const n = env.night ? track(env.night, t)[0] : 0;
  const top = mix("#5CC3E6", "#16395C", n), mid = mix("#1F83B8", "#0C2745", n), bot = mix("#0F5480", "#071829", n);
  const rays = Array.from({ length: 5 }, (_, i) => { const x = 60 + i * 250 + Math.sin(t * 0.5 + i) * 40; return `<path d="M${f1(x)} 0 L${f1(x + 110)} 0 L${f1(x - 70)} 1300 L${f1(x - 290)} 1300Z" fill="#fff" opacity="${f1((0.05 + 0.025 * Math.sin(t + i * 1.7)) * (1 - n) * 100) / 100}"/>`; }).join("");
  const lamp = env.lamp ? `<path d="M${env.lamp - 90} 0 L${env.lamp + 90} 0 L${env.lamp + 420} 1050 L${env.lamp - 420} 1050Z" fill="url(#lamp)" opacity="${f1(n * 0.85)}"/>` : "";
  const bits = Array.from({ length: 34 }, (_, i) => { const x = (i * 173 + Math.sin(t * 0.6 + i) * 26 + 1080) % 1080, y = (i * 311 - t * (10 + (i % 5) * 6) + 4000) % 1480; return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${2 + (i % 3)}" fill="#fff" opacity=".28"/>`; }).join("");
  const weed = (x, h, k) => { const s = Math.sin(t * 1.2 + k) * 24; return `<path d="M${x} ${FLOOR + 20} Q${f1(x - 30 + s * 0.4)} ${FLOOR - h * 0.5} ${f1(x + s)} ${FLOOR - h} Q${f1(x + 34 + s * 0.4)} ${FLOOR - h * 0.5} ${x + 34} ${FLOOR + 20}Z" fill="${mix("#2F7D54", "#12352F", n)}" stroke="${N}" stroke-width="3"/>`; };
  const sand = mix("#D9BE86", "#4A4B55", n), rock = mix("#6E6A66", "#2A313B", n), rock2 = mix("#8A857F", "#39424E", n);
  const stone = (x, y, w, h, c) => `<path d="M${x} ${y} Q${x + w * 0.05} ${y - h} ${x + w * 0.42} ${y - h} Q${x + w * 0.95} ${y - h * 0.95} ${x + w} ${y}Z" fill="${c}" stroke="${N}" stroke-width="5"/>`;
  const bed = {
    sand: `<path d="M0 ${FLOOR} Q270 ${FLOOR - 34} 540 ${FLOOR} T1080 ${FLOOR} V1920 H0Z" fill="${sand}" stroke="${N}" stroke-width="5"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 130 - 20} ${FLOOR + 60 + (i % 3) * 46} q34 -16 68 0" fill="none" stroke="${N}" stroke-width="4" opacity=".25"/>`).join("")}${weed(900, 150, 1)}`,
    rock: `${weed(60, 330, 0)}${weed(130, 240, 2)}${weed(960, 280, 4)}<path d="M0 ${FLOOR + 10} H1080 V1920 H0Z" fill="${rock}" stroke="${N}" stroke-width="5"/>${stone(-70, FLOOR + 30, 370, 190, rock2)}${stone(230, FLOOR + 40, 330, 120, rock)}${stone(640, FLOOR + 40, 500, 230, rock2)}`,
    // すき間のある捨て石（穴釣り）
    hole: `<path d="M0 ${FLOOR + 10} H1080 V1920 H0Z" fill="${rock}" stroke="${N}" stroke-width="5"/>${stone(-160, FLOOR + 40, 500, 420, rock2)}${stone(610, FLOOR + 40, 640, 450, rock2)}<path d="M330 ${FLOOR + 14} Q340 ${FLOOR - 200} 470 ${FLOOR - 206} Q606 ${FLOOR - 200} 620 ${FLOOR + 14}Z" fill="#08131F"/>`,
  }[env.floor ?? "rock"];
  return `<rect width="${W}" height="${H}" fill="url(#w)"/><defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset=".45" stop-color="${mid}"/><stop offset="1" stop-color="${bot}"/></linearGradient><linearGradient id="lamp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".75"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></linearGradient></defs>${rays}${lamp}${bits}<!--bed-->${bed}`;
}

// ── 1コマ ──
const HOOK_END = 2.8; // つかみを大きく見せる秒数
function hook(tip, t) {
  // 説明の字幕がある型は、つかみのあと同じ場所に字幕を出す（魚を隠さない）
  if (tip.beats.length && t > HOOK_END + 0.15) return "";
  const big = t < HOOK_END, p = big ? 1 : 1 - ease((t - HOOK_END) / 0.35);
  const size = 70 + 52 * p, gap = size * 1.22, y0 = 330;
  return tip.hook.map((l, i) => text(l, 70, y0 + i * gap, size, { fill: i === (tip.hot ?? 1) ? SUN : "#fff", max: 600 + 340 * p })).join("");
}
function caption(tip, t) {
  const b = tip.beats.filter((x) => t >= x.at && t < x.to).at(-1);
  if (!b) return "";
  const p = Math.min(ease((t - b.at) / 0.25), ease((b.to - t) / 0.2));
  const lines = [].concat(b.text), h = 60 + lines.length * 84, y = 440 - h / 2;
  // 右下はいいね等のボタン、下 1/4 はアプリの説明文が重なる。魚を隠さないよう上に出す
  return `<g opacity="${f1(p)}"><rect x="60" y="${y}" width="830" height="${h}" rx="34" fill="${N}" opacity=".9"/>${lines.map((l, i) => text(l, 475, y + 90 + i * 84, 62, { sw: 0, anchor: "middle", max: 770, fill: i === lines.length - 1 && lines.length > 1 ? SUN : "#fff" })).join("")}</g>`;
}
const cardIn = (i, n, t, start, step) => ({ on: t >= start + i * step && (i === n - 1 || t < start + (i + 1) * step), local: t - start - i * step });
/** 3つ並べる型（見直す3つ・知っておきたい）。draw があれば魚の絵、なければ番号だけ */
function cards(tip, t) {
  const { start, step } = tip.cards, n = tip.items.length;
  return tip.items.map((it, i) => {
    const c = cardIn(i, n, t, start, step);
    if (!c.on || t > tip.end) return "";
    const p = ease(c.local / 0.3), y = 640 + (1 - p) * 80;
    const h = it.draw ? 780 : 430;
    return `<g opacity="${f1(p)}"><rect x="70" y="${f1(y)}" width="840" height="${h}" rx="44" fill="#fff" stroke="${N}" stroke-width="8"/>
    ${it.draw ? `<rect x="94" y="${f1(y + 24)}" width="792" height="446" rx="28" fill="#BFE6F2"/><g transform="translate(512 ${f1(y + 226 + Math.sin(t * 2) * 6)}) scale(2.55)">${FISH[it.draw](Math.sin(t * 5))}</g>${text("赤いひれに毒のとげ", 866, y + 454, 40, { fill: "#C2372C", stroke: "#fff", anchor: "end", max: 420 })}` : ""}
    <circle cx="104" cy="${f1(y + 14)}" r="62" fill="${RED}" stroke="#fff" stroke-width="8"/>${text(String(i + 1), 104, y + 44, 84, { sw: 0, anchor: "middle" })}
    ${text(it.title, 490, y + (it.draw ? 574 : 170), 92, { fill: N, sw: 0, anchor: "middle", max: 760 })}
    ${[].concat(it.detail).map((l, j) => text(l, 490, y + (it.draw ? 654 : 266) + j * 70, 52, { fill: j ? "#C2372C" : "#35536B", sw: 0, anchor: "middle", max: 760, weight: 800 })).join("")}</g>`;
  }).join("");
}
function ending(tip, t, mascot) {
  if (t < tip.end) return "";
  const p = ease((t - tip.end) / 0.35);
  return `<g opacity="${f1(p)}"><rect x="60" y="690" width="850" height="610" rx="50" fill="${N}" opacity=".93"/>
  <g transform="translate(650 ${f1(1030 + Math.sin(t * 5) * 8)}) scale(1.75)">${mascot}</g>
  ${tip.take.map((l, i) => text(l, 485, 810 + i * 100, 76, { sw: 0, anchor: "middle", max: 770, fill: i === tip.take.length - 1 ? SUN : "#fff" })).join("")}
  ${text("ツリスポ", 110, 1130, 92, { sw: 0 })}${text("フォローで次の「なぜ？」へ", 110, 1210, 44, { sw: 0, max: 540, weight: 800 })}</g>`;
}

/** 字幕の無い型は、つかみのあいだマスコットを大きく出す */
function opening(tip, t, mascotWow) {
  if (!tip.items || t > tip.cards.start) return "";
  const p = ease((tip.cards.start - t) / 0.3);
  return `<g opacity="${f1(p)}" transform="translate(${f1(300 + Math.sin(t * 2) * 14)} ${f1(790 + Math.sin(t * 5) * 14)}) scale(3.4)">${mascotWow}</g>`;
}

/** tip（tips.mjs の1件）の t 秒目を描く。mascot / mascotWow: さかなっちの SVG の中身 */
export function frame(tip, t, { mascot = "", mascotWow = "" } = {}) {
  const behind = (tip.actors ?? []).filter((a) => a.behind), front = (tip.actors ?? []).filter((a) => !a.behind);
  const [bg, bed] = water(tip.env ?? {}, t).split("<!--bed-->");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${bg}${behind.map((a) => actor(a, t)).join("")}${bed}${front.map((a) => actor(a, t)).join("")}${(tip.marks ?? []).map((m) => mark(m, t)).join("")}${opening(tip, t, mascotWow)}${tip.items ? cards(tip, t) : ""}${t < tip.end ? hook(tip, t) + caption(tip, t) : ""}${ending(tip, t, mascot)}</svg>`;
}
