const B = "https://tsurispot.com";
const RE = /ishiguro-gr\.com|point-i\.jp/g;
const HREF = /<a\b[^>]*href="[^"]*(?:ishiguro-gr\.com|point-i\.jp)[^"]*"/g;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(u) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(u, { headers: { "user-agent": "tsurispot-link-check" }, signal: AbortSignal.timeout(40000) });
      const t = await r.text();
      if (r.ok) return { t, cf: r.headers.get("cf-cache-status") };
      if (r.status === 404 || i === 2) return { err: r.status };
    } catch (e) { if (i === 2) return { err: String(e) }; }
    await sleep(2000);
  }
}
const sm = (await get(B + "/sitemap.xml")).t ?? "";
let locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const subs = locs.filter((l) => l.endsWith(".xml"));
for (const s of subs) locs.push(...[...((await get(s)).t ?? "").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
const blog = [...new Set(locs.filter((l) => l.includes("/blog/")))];
const spots = "atsumi-irago-port irago-ko-add3 irago-ko-teibo heda-gyokou heda-ko-teibo iruka-beach kawana-port oigawa-ko-teibo oigawa-ko-shizuoka shimizu-ejiri-futo osezaki tokoname-rinku-gokan tokoname-rinku-tsuri centrair-tokoname-maejima isshiki-gyoko-teibo nishio-isshiki-gyokou-add5 nishio-isshiki-sakana-e8 nishiura-kou nishiura-gyokou-gamagori-a11 kinuura-tunnel-gogan-a9 kinuura-tunnel-mae-a10 tsuruga-shinko-fukui honjo-jinkoutou nata-port-breakwater toyohama-fishing-pier karadomari-gyoko-teibo okayama-kurashiki-sami-bulk tokoname-rinku-gogan".split(" ");
const groups = {
  "週報": blog.filter((l) => l.includes("chouka-shuho")),
  "ほかの記事": blog.filter((l) => !l.includes("chouka-shuho")),
  "釣り場（新しく作る）": spots.map((s) => `${B}/spots/${s}?v=lc1`),
  "釣り場（普段のURL）": spots.map((s) => `${B}/spots/${s}`),
};
for (const [name, urls] of Object.entries(groups)) {
  const q = [...urls]; let ok = 0, links = 0, raw = 0, named = 0; const bad = [], err = [], cf = {};
  await Promise.all([0, 1, 2, 3].map(async () => {
    for (let u; (u = q.shift()); ) {
      const r = await get(u);
      if (r.err) { err.push(u + " " + r.err); continue; }
      ok++; cf[r.cf] = (cf[r.cf] ?? 0) + 1;
      const a = (r.t.match(HREF) ?? []).length, b = (r.t.match(RE) ?? []).length;
      links += a; raw += b; if (/イシグロ|釣具のポイント/.test(r.t)) named++;
      if (b) bad.push(`${u.replace(B, "")} a=${a} raw=${b} cf=${r.cf}`);
      await sleep(150);
    }
  }));
  console.log(`RESULT ${name}: 対象${urls.length} 読めた${ok} リンク${links} 文字列${raw} 店名あり${named} cf=${JSON.stringify(cf)}`);
  bad.forEach((b) => console.log("BAD", b)); err.forEach((e) => console.log("ERR", e));
}
