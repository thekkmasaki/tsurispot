#!/usr/bin/env node
/**
 * お題JSON → ランキング画像(PNG 1080x1920) + キャプション(Instagram/Threads)
 *   node scripts/sns/ranking-reel/render.mjs <topic.json> <outDir>
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { chromium } from "@playwright/test";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../../..");
const [topicPath, outDir] = process.argv.slice(2);
if (!topicPath || !outDir) { console.error("usage: render.mjs <topic.json> <outDir>"); process.exit(1); }
const t = JSON.parse(fs.readFileSync(topicPath, "utf8"));
fs.mkdirSync(outDir, { recursive: true });

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const LV = { beginner: ["初心者◎", ""], all: ["初心者◎", ""], intermediate: ["中級", "lv"], advanced: ["上級", "lv"] };
const n = t.spots.length;
// お題の種類で文言を切り替える（魚種ランキング / 施設ランキング（管理釣り場・釣り堀・海上釣り堀））
const isFacility = t.kind === "facility";
const isWide = t.pref.scope === "region" || t.pref.scope === "national"; // 地方・全国ランキング
const isSea = (t.fish.category ?? "sea") !== "freshwater";
// 事前チェックで1件ずつ確かめた釣り場だけのときは、順位ではなく「○選」と書く
const isPicked = t.confirmed === true;
const topLabel = isPicked ? `${n}選` : `TOP${n}`;
const FACILITY_COPY = {
  managed: { lead: "冬こそ楽しい", bubble: "冬はマスの<br>ハイシーズン！", tags: ["#管理釣り場", "#エリアトラウト", "#トラウト", "#ニジマス"] },
  tsuribori: { lead: "手軽に釣り体験", bubble: "家族で気軽に<br>釣りデビュー！", tags: ["#釣り堀", "#釣り堀デビュー", "#子連れ釣り", "#家族でお出かけ"] },
  umizuri: { lead: "冬も足場よし", bubble: "足場の良い所で<br>のんびり海釣り！", tags: ["#海釣り公園", "#海釣り施設", "#海釣り", "#堤防釣り"] },
  kaijo: { lead: "大物を手軽に", bubble: "放流魚を<br>手軽に狙えるよ！", tags: ["#海上釣り堀", "#釣り堀", "#マダイ釣り", "#海釣り"] },
};
const fc = isFacility ? FACILITY_COPY[t.fish.slug] ?? FACILITY_COPY.managed : null;
// 見出し・キャプションの1行目
const title = isFacility
  ? `【${t.month.name}】${t.pref.name}の${t.fish.name}おすすめ${topLabel}🎣`
  : `【${t.month.name}】${t.pref.name}で${t.fish.name}が釣れる釣り場${topLabel}🎣`;
// 小見出し。承認に付けたひとこと（営業日など）があればそれを出す
const subText = t.lead ? t.lead
  : isPicked ? (fc ? "公式の案内で営業を確かめた施設だけを紹介します" : "釣り禁止の情報を1か所ずつ確かめて選びました")
  : fc ? "料金・営業時間が分かる施設から順に紹介" : "ツリスポ掲載の釣り場から「釣れる度」順に厳選";
const bigSize = t.fish.name.length <= 4 ? 150 : t.fish.name.length <= 5 ? 130 : t.fish.name.length <= 6 ? 110 : 90;

const photoHtml = (s) => {
  if (!s.photo) return `<div class="ph" data-scene="${esc(s.type)}"></div>`;
  const src = s.photo.src.startsWith("http") ? s.photo.src : "file://" + path.join(root, "public", s.photo.src);
  return `<div class="ph" style="background-image:url('${src}')"></div>`;
};
const cards = t.spots.map((s, i) => {
  const [lv, lvCls] = LV[s.difficulty] ?? ["", ""];
  const cls = s.name.length > 11 ? "xl" : s.name.length > 9 ? "long" : "";
  // 一部だけ禁止の所は、釣れる場所と禁止の場所を必ず出す（難易度や「一緒に釣れる魚」より優先）
  const info = s.ban
    ? `<p class="ban">⚠️${esc(s.ban.label)}</p>`
    : `<p>${lv ? `<span class="${lvCls}">${lv}</span>` : ""}${esc(s.note ?? (s.others.length ? "一緒に: " + s.others.join("・") : ""))}</p>`;
  return `<div class="card"><div class="no n${i < 3 && !isPicked ? i + 1 : 0}">${i + 1}</div>${photoHtml(s)}
  <div class="tx"><b class="${cls}">${esc(s.name)}</b><em>${esc(s.city)}｜${esc(s.type)}</em>
  ${info}</div></div>`;
}).join("");

const shortTip = (arr) => [...arr].sort((a, b) => a.length - b.length).slice(0, 2);
const tipsHtml = t.method
  ? `<li><b>釣り方</b>${esc(t.method.name)}</li>${shortTip(t.method.tips).map((x) => `<li><b>コツ</b>${esc(x.length > 25 ? x.slice(0, 24) + "…" : x)}</li>`).join("")}`
  : "";
const bubble = fc ? fc.bubble : t.fish.isPeakMonth ? `${t.month.name}は<br>${t.fish.name}のシーズン中！` : `${t.month.name}も<br>しっかり狙えるよ！`;
const hasPhotoCredit = t.spots.some((s) => s.photo);

const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${here}/post.css">
<script src="file://${here}/mascot.js"></script><script src="file://${here}/scenes.js"></script></head>
<body style="--big:${bigSize}px">
<header><div class="chip">${t.month.name}｜${esc(t.pref.name)}</div>
${fc
  ? `<h1><span class="s">${fc.lead}</span><span class="big">${esc(t.fish.name)}</span><span class="s2">${esc(t.pref.short)}のおすすめ <span class="top">${topLabel}</span></span></h1>
<p class="sub">${esc(subText)}</p>`
  : `<h1><span class="s">${t.fish.isPeakMonth ? "今が狙い時！" : "今月狙える"}</span><span class="big">${esc(t.fish.name)}</span><span class="s2">が釣れる${esc(t.pref.short)}の釣り場 <span class="top">${topLabel}</span></span></h1>
<p class="sub">${esc(subText)}</p>`}
<div class="mas" id="m1"></div><div class="bub">${bubble}</div></header>
<main${n <= 5 ? ` class="few" style="--h:${Math.min(240, Math.floor(842 / n) - 16)}px"` : ""}>${cards}</main>
${tipsHtml ? `<section class="tips"><div class="mas2" id="m2"></div><div><h2>${esc(t.fish.name)}${fc ? "を楽しむコツ" : "を釣るコツ"}</h2><ul>${tipsHtml}</ul></div></section>` : ""}
<footer><div class="brand"><span class="logo" id="lg"></span>ツリスポ<small>全国5,000か所超の釣り場ガイド</small></div>
<div class="cta">🔖 保存して釣行前にチェック<br><small>駐車場・釣果・詳しい情報はプロフのリンクから</small></div>
<p class="note">${fc ? "※料金・営業日は変わることがあります。出かける前に各施設の公式情報を確認してください。" : `※立入禁止・釣り禁止の場所では釣りをしないでください。${isSea ? "ライフジャケット着用を。" : "氷上・湖畔では安全確認を。"}`}${hasPhotoCredit ? "写真出典はキャプションに記載。" : ""}</p></footer>
<script>
m1.innerHTML=sakanacchi("wow",{point:true}); if(window.m2) m2.innerHTML=sakanacchi("wink",{cap:true}); lg.innerHTML=sakanacchi("smile");
document.querySelectorAll('.ph[data-scene]').forEach(el=>{el.innerHTML=scene(el.dataset.scene)+'<i>'+el.dataset.scene+'</i>'});
</script></body></html>`;
const htmlPath = path.join(outDir, "post.html");
fs.writeFileSync(htmlPath, html);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.goto("file://" + path.resolve(htmlPath), { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);
// レイアウト検査: コツ欄とフッターの重なり、見出しのはみ出し
const check = await page.evaluate(() => {
  const r = (q) => document.querySelector(q)?.getBoundingClientRect();
  const tips = r(".tips") ?? r("main"), foot = r("footer");
  const cardOverflow = [...document.querySelectorAll(".card")].some((c) => c.getBoundingClientRect().right > 1080);
  // 禁止の説明は途中で切れてはいけない
  const banCut = [...document.querySelectorAll(".ban")].some((e) => e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().bottom > e.closest(".card").getBoundingClientRect().bottom - 6);
  return { banCut, overlap: tips.bottom > foot.top, h1Overflow: document.querySelector("h1").scrollWidth > 1080 - 56, cardOverflow };
});
await page.screenshot({ path: path.join(outDir, "post.png") });
await browser.close();
if (check.banCut || check.overlap || check.h1Overflow || check.cardOverflow) { console.error("レイアウト崩れ:", check); process.exit(3); }

// ── キャプション ──
const lines = t.spots.map((s, i) => `${i + 1}. ${s.name}（${s.city}）${s.ban ? `\n　⚠️ ${s.ban.text}` : ""}`).join("\n");
// 文字数の少ない Threads・X では短い説明を付ける（名前だけを出して禁止の場所を省くことはしない）
const shortLine = (s, i) => `${i + 1}. ${s.name}${s.ban ? `（${s.ban.label}）` : ""}`;
const credits = t.spots.filter((s) => s.photo).map((s) => `・${s.name}: ${s.photo.credit}`).join("\n");
const tag = (x) => "#" + x.replace(/[\s・（）()]/g, "");
const areaTags = isWide ? [] : [tag(t.pref.short + "釣り"), tag(t.pref.short + "釣り場")];
const hashtags = (fc
  ? [...fc.tags, ...areaTags, "#釣り", "#釣り初心者", "#冬のお出かけ", "#ツリスポ"]
  : [tag(t.fish.name), tag(t.fish.name + "釣り"), ...areaTags, "#釣り", "#釣り場", "#釣り初心者",
    ...(isSea ? ["#海釣り", "#堤防釣り"] : ["#湖釣り", "#冬の釣り"]), "#ツリスポ"]).join(" ");
const intro = isPicked
  ? `${fc ? "" : `${t.month.name}${t.fish.isPeakMonth ? "は" : "も"}${t.fish.name}が狙えます。`}${t.lead ? `${t.pref.short}で、` : `${t.pref.short}の${fc ? t.fish.name : "釣り場"}を${n}か所紹介します。`}${subText}。`
  : fc
  ? `ツリスポに掲載している${t.pref.short}の${t.fish.name}を、料金・営業時間の情報がそろっている施設から順に紹介します。`
  : `${t.fish.isPeakMonth ? `${t.month.name}は${t.fish.name}のシーズン中！` : `${t.month.name}も${t.fish.name}が狙えます。`}ツリスポに掲載している${t.pref.short}の釣り場から、釣れる度の高い順に選びました。`;
const igCaption = `${title}

${intro}

${lines}

${fc ? "📍 料金・営業時間・釣れる魚など詳しい情報は、プロフィールのリンクから「ツリスポ」で見られます。" : "📍 駐車場・トイレ・最新の釣果など詳しい情報は、プロフィールのリンクから「ツリスポ」で見られます。"}
🔖 保存して釣行前にチェック！

${fc ? "⚠️ 料金・営業日は変わることがあります。出かける前に各施設の公式情報を確認してください。" : "⚠️ 立入禁止区域・釣り禁止エリアでは釣りをしないでください。"}
${credits ? `\n📷 写真\n${credits}\n` : ""}
${hashtags}`;
const more = (k) => (n > k ? (isPicked ? `…ほか${n - k}か所` : `…${k + 1}位以下`) : "");
const threadsText = `${title}\n${t.lead ? `${t.lead}\n` : ""}\n${t.spots.slice(0, 5).map(shortLine).join("\n")}\n${n > 5 ? `${more(5)}と` : ""}${fc ? "料金・営業時間" : "駐車場・釣果情報"}はこちら👇\n${t.url}?utm_source=threads&utm_medium=social&utm_campaign=ranking`;
// X: 本文に URL を入れない（外部リンク付きは表示が絞られやすく、API 料金も約13倍）。
// 文字数は X の重み付き（全角2・半角1）で 280 以内。写真の出典は投稿への返信で別に出す（caption-x-credits.txt）
const xLen = (s) => [...s].reduce((a, c) => a + (c.codePointAt(0) <= 0x10ff ? 1 : 2), 0);
const xTags = fc ? `${fc.tags[0]} ${isWide ? "#冬のお出かけ" : `#${t.pref.short}釣り`} #釣り` : `#${t.fish.name} ${isWide ? `#${t.fish.name}釣り` : `#${t.pref.short}釣り`} #釣り`;
let xTop = 5;
let xText;
do {
  xText = `${title}\n\n${t.spots.slice(0, xTop).map(shortLine).join("\n")}${n > xTop ? `\n${more(xTop)}は動画で` : ""}\n\n${xTags}`;
} while (xLen(xText) > 280 && --xTop > 0);
const xCredits = credits ? `📷 写真\n${credits}` : "";
fs.writeFileSync(path.join(outDir, "caption-instagram.txt"), igCaption);
fs.writeFileSync(path.join(outDir, "caption-threads.txt"), threadsText.slice(0, 500));
fs.writeFileSync(path.join(outDir, "caption-x.txt"), xText);
fs.writeFileSync(path.join(outDir, "caption-x-credits.txt"), xCredits);
console.log(`OK ${outDir}/post.png ig=${igCaption.length}字 threads=${threadsText.length}字 x=${xLen(xText)}/280`);
