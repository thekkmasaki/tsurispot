const B = "https://tsurispot.com", RE = /ishiguro-gr\.com|point-i\.jp/g;
const get = async (u) => { const r = await fetch(u, { headers: { "user-agent": "tsurispot-link-check" }, signal: AbortSignal.timeout(40000) }); return { s: r.status, t: await r.text() }; };
for (const s of ["chouka-shuho-setouchi-hiroshima-2026-10-week3", "chouka-shuho-fukuoka-kitakyushu-2026-05-week3"]) {
  const { t, s: st } = await get(`${B}/blog/${s}`);
  const c = [...t.matchAll(RE)].map((m) => t.slice(Math.max(0, m.index - 110), m.index + 70).replace(/\s+/g, " "));
  console.log("RESULT", s, st, c.length); c.slice(0, 5).concat(c.slice(-2)).forEach((x) => console.log("CTX", x));
}
for (const s of "tokoname-rinku-tsuri centrair-tokoname-maejima isshiki-gyoko-teibo nishio-isshiki-gyokou-add5 nishio-isshiki-sakana-e8 nishiura-kou nishiura-gyokou-gamagori-a11".split(" ")) {
  await new Promise((r) => setTimeout(r, 6000));
  const { t, s: st } = await get(`${B}/spots/${s}?v=lc2`); console.log("RESULT", s, st, (t.match(RE) ?? []).length);
}
