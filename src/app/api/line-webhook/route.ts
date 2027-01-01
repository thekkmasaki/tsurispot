import { NextRequest, NextResponse } from "next/server";
import { dbDelete, dbGet, dbPut } from "@/lib/dynamodb";
import {
  MAX_PLACES,
  PLACES_COMMAND,
  addPlace,
  buildPlacesFlex,
  buildPlacesText,
  parsePlacesCommand,
  placeFromPrefecture,
  placeLabelFromAddress,
  type SavedPlace,
} from "@/lib/line/places";
import { createHmac } from "crypto";
import { prefectures } from "@/lib/data/prefectures";
import { safeEqual } from "@/lib/safe-compare";
import { fishSpecies } from "@/lib/data/fish";
import { getLatestWeeklyCatches, type LatestWeeklyCatch } from "@/lib/data/weekly-report-latest";
import {
  buildChoukaFlex,
  nearestReachableArea,
  REACH_KM,
  buildChoukaReplyText,
  buildFishFlex,
  buildFishReplyText,
  type LineFlexReply,
  findFishInText,
  weeklyAreaForPrefecture,
} from "@/lib/line/chouka-reply";
import { buildGearFlex, buildGearMenuFlex, buildGearMenuText, buildGearReplyText, findGearMethod } from "@/lib/line/gear-reply";
import { buildNearbyFlex, buildNearbyText, nearestSpots, parseNearbyKind, type CoordSpot } from "@/lib/line/nearby-reply";
import {
  LOCATION_LABEL,
  UNKNOWN_QUICK,
  buildHelpFlex,
  buildHelpText,
  buildSpotsFlex,
  buildSpotsText,
  buildUnknownText,
  buildWelcomeFlex,
  buildWelcomeText,
} from "@/lib/line/menu-reply";
import { SITE, lineUrl } from "@/lib/line/line-url";
import { parseUsualPostback } from "@/lib/line/usual-postback";
import {
  addUsual,
  buildUsualEditFlex,
  buildUsualEditText,
  buildUsualFlex,
  buildUsualPickFlex,
  buildUsualPickText,
  buildUsualText,
  isSpotName,
  normalizeUsual,
  parseUsualCommand,
  searchSpotsByName,
  usualAddedNote,
  usualNotFoundText,
  type UsualCommand,
} from "@/lib/line/usual-spots";
import type { SpotBrief } from "@/lib/spot-brief";

const CHANNEL_SECRET = process.env.LINE_CHANNEL_SECRET ?? "";
const CHANNEL_ACCESS_TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN ?? "";

interface LineShopMapping {
  shopSlug: string;
  token: string;
  shopName: string;
}

interface BaitStockEntry {
  name: string;
  available: boolean;
  status?: "available" | "low" | "out";
  price?: string;
  updatedAt?: string;
}

/** 署名検証 */
function verifySignature(body: string, signature: string): boolean {
  if (!CHANNEL_SECRET) return false;
  const hash = createHmac("SHA256", CHANNEL_SECRET)
    .update(body)
    .digest("base64");
  return safeEqual(hash, signature);
}

/** 候補ボタン（タップで文字を送る）。askLocation を渡すと先頭に「位置情報を送る」ボタン（スマホのみ表示） */
function quickReplyOf(texts: string[], askLocation?: string) {
  const items = [
    ...(askLocation ? [{ type: "action", action: { type: "location", label: askLocation.slice(0, 20) } }] : []),
    ...texts.map((t) => ({ type: "action", action: { type: "message", label: t.slice(0, 20), text: t } })),
  ].slice(0, 13);
  return items.length ? { items } : undefined;
}

async function postReply(replyToken: string, message: Record<string, unknown>): Promise<Response | null> {
  return fetch("https://api.line.me/v2/bot/message/reply", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${CHANNEL_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({ replyToken, messages: [message] }),
  }).catch((e) => {
    console.error("[line-webhook] 返信の送信に失敗", e);
    return null;
  });
}

/** LINEにリプライメッセージを送信（quickReply対応）。失敗はログに残す（以前は黙って捨てていた） */
async function replyMessage(
  replyToken: string,
  text: string,
  quickReplyItems?: Array<{ label: string; text: string }>,
  askLocation?: string,
) {
  const quickReply = quickReplyOf(quickReplyItems?.map((i) => i.text) ?? [], askLocation);
  const res = await postReply(replyToken, { type: "text", text: text.slice(0, 5000), ...(quickReply && { quickReply }) });
  if (res && !res.ok) console.error("[line-webhook] テキスト返信失敗", res.status, await res.text().catch(() => ""));
}

/**
 * カード（Flex Message）で返信。LINE に弾かれたら（形式エラー等）同じ replyToken でテキスト版を返す
 * （400 で拒否された replyToken は未使用のまま再利用できる）
 */
async function replyFlex(replyToken: string, flex: LineFlexReply, fallbackText: string) {
  const quickReply = quickReplyOf(flex.quickReply, flex.askLocation);
  const res = await postReply(replyToken, {
    type: "flex",
    altText: flex.altText.slice(0, 400),
    contents: flex.contents,
    ...(quickReply && { quickReply }),
  });
  if (res?.ok) return;
  console.error("[line-webhook] Flex返信失敗→テキストで再送", res?.status, await res?.text().catch(() => ""));
  await replyMessage(replyToken, fallbackText, flex.quickReply.map((t) => ({ label: t.slice(0, 20), text: t })), flex.askLocation);
}

// ─── 近くの釣り場（位置情報） ─────────────────────────────────
/**
 * 全スポットの座標。スポット本体（TS 18MB）は import せず、CDN 配信の軽量 API を1日キャッシュして使う。
 * 取れないときは空（カードは「読み込めませんでした」＋地図リンク）。
 */
let coordCache: { at: number; spots: CoordSpot[] } | null = null;
async function loadCoordSpots(): Promise<CoordSpot[]> {
  if (coordCache && Date.now() - coordCache.at < 24 * 3600_000) return coordCache.spots;
  try {
    const res = await fetch(`${SITE}/api/spots/coords`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const spots = (await res.json()) as CoordSpot[];
    coordCache = { at: Date.now(), spots };
    return spots;
  } catch (e) {
    console.error("[line-webhook] スポット座標の取得に失敗", e);
    return coordCache?.spots ?? [];
  }
}

async function handleLocationMessage(replyToken: string, userId: string, lat: number, lng: number, address?: string) {
  const list = nearestSpots(await loadCoordSpots(), lat, lng);
  // 以後の「釣果」「魚の名前」を行ける範囲に絞るために、場所として登録（最大3か所・約1kmに丸める）
  const label = placeLabelFromAddress(address, list[0] && list[0].km <= 50 ? list[0].spot.p : undefined);
  const added = addPlace(await getUserPlaces(userId), { lat, lng, label });
  await setUserPlaces(userId, added.list);
  // マイエリア未登録なら、いちばん近い釣り場の都道府県で自動登録（50km 以内のときだけ）
  let areaNote: string | undefined;
  const near = list[0];
  const pref = near && near.km <= 50 ? prefectures.find((p) => p.name === near.spot.p) : undefined;
  const quick: string[] = [];
  if (pref) {
    const current = await getUserArea(userId);
    if (!current) {
      await setUserArea(userId, pref.slug);
      areaNote = `📍 マイエリアを「${pref.nameShort}」に登録しました`;
    } else if (current !== pref.slug) {
      quick.push(pref.nameShort); // タップでマイエリアを変更
    }
  }
  const placeNote = added.updated
    ? `📍 登録した場所「${label ?? "この場所"}」を更新しました`
    : `📍 場所を登録しました（${added.list.length}/${MAX_PLACES}か所${added.dropped ? `・いちばん古い「${added.dropped.label ?? "場所"}」と入れ替え` : ""}）`;
  const note = [
    areaNote,
    placeNote,
    `🚗 「釣果」や魚の名前は、登録した場所から${REACH_KM}km以内の釣果に絞ってお返しします。ほかの場所（職場・実家など）も位置情報を送ると追加できます。確認・削除は「${PLACES_COMMAND}」`,
  ].filter(Boolean).join("\n");
  const flex = buildNearbyFlex(list, note);
  flex.quickReply = [...quick, ...flex.quickReply];
  await replyFlex(replyToken, flex, buildNearbyText(list, note));
}

/** DynamoDB: LINE userId → 店舗情報 */
async function getShopByLineUser(userId: string): Promise<LineShopMapping | null> {
  try {
    const data = await dbGet<LineShopMapping>(`LINE#${userId}`, "SHOPMAPPING");
    return data ?? null;
  } catch {
    return null;
  }
}

/** 在庫ステータスアイコン */
function statusIcon(s: { available: boolean; status?: string }): string {
  if (s.status === "low") return "▲";
  if (s.status === "out" || !s.available) return "✕";
  return "●";
}

/** 特定店舗の餌在庫をDynamoDBから取得 */
async function getShopBaitStock(shopSlug: string): Promise<BaitStockEntry[]> {
  try {
    const data = await dbGet<BaitStockEntry[]>(`SHOP#${shopSlug}`, "BAITSTOCK");
    return data ?? [];
  } catch {
    return [];
  }
}

/** 今月の釣りガイドURLを生成 */
function getCurrentMonthGuideUrl(): string {
  const month = new Date().getMonth() + 1;
  return lineUrl(`/monthly/${month}`, "season");
}

// ─── エリア記憶 ─────────────────────────────────────────────

/** ユーザーの釣りエリア（都道府県slug）を取得 */
async function getUserArea(userId: string): Promise<string | null> {
  try {
    return await dbGet<string>(`LINE#${userId}`, "AREA");
  } catch {
    return null;
  }
}

/** ユーザーの釣りエリアを保存 */
async function setUserArea(userId: string, prefSlug: string): Promise<void> {
  try {
    await dbPut(`LINE#${userId}`, "AREA", prefSlug);
  } catch {
    // ignore
  }
}

/** 登録した場所（位置情報を送ってもらった場所。最大3か所・約1kmに丸めて保存。180日送り直さなければ使わない） */
const PLACE_TTL_MS = 180 * 86400_000;
async function getUserPlaces(userId: string): Promise<SavedPlace[]> {
  try {
    const list = await dbGet<SavedPlace[]>(`LINE#${userId}`, "PLACES");
    return (Array.isArray(list) ? list : []).filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lng) && Date.now() - (p.at ?? 0) < PLACE_TTL_MS);
  } catch {
    return [];
  }
}

async function setUserPlaces(userId: string, list: SavedPlace[]): Promise<void> {
  try {
    await dbPut(`LINE#${userId}`, "PLACES", list);
  } catch {
    // ignore
  }
}

// ─── いつもの釣り場 ─────────────────────────────────────────
async function getUsualSlugs(userId: string): Promise<string[]> {
  return normalizeUsual(await dbGet<unknown>(`LINE#${userId}`, "USUAL"));
}

/** 釣り場の最近の釣果・風・禁止。読めないときは null（登録を消さないために、空の一覧と区別する） */
async function loadBriefs(slugs: readonly string[]): Promise<SpotBrief[] | null> {
  if (!slugs.length) return [];
  try {
    const res = await fetch(`${SITE}/api/spots/brief?slugs=${slugs.map(encodeURIComponent).join(",")}`, {
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return ((await res.json()) as { spots: SpotBrief[] }).spots;
  } catch (e) {
    console.error("[line-webhook] 釣り場の様子の取得に失敗", e);
    return null;
  }
}

const USUAL_RETRY_TEXT = "ただいま情報を読み込めませんでした。少し待って、もう一度「いつもの」と送ってください。";

/** 保存先や釣り場の情報が読めないときも、無返事にしない */
async function replyUsual(replyToken: string, run: () => Promise<void>) {
  try {
    await run();
  } catch (e) {
    console.error("[line-webhook] いつもの釣り場の返信に失敗", e);
    await replyMessage(replyToken, USUAL_RETRY_TEXT, [{ label: "いつもの", text: "いつもの" }]);
  }
}

async function addUsualSpots(replyToken: string, userId: string, slugs: string[]) {
  const saved = await getUsualSlugs(userId);
  // 実在する釣り場だけを登録する。今の登録と合わせて1回で読む（上限を超える分は下で断る）
  const briefs = await loadBriefs([...new Set([...slugs, ...saved])].slice(0, 5));
  if (!briefs) {
    await replyMessage(replyToken, "ただいま登録できませんでした。少し待って、もう一度お試しください。", [{ label: "いつもの", text: "いつもの" }]);
    return;
  }
  const names = new Map(briefs.map((b) => [b.slug, b.name]));
  const found = slugs.filter((s) => names.has(s));
  const r = addUsual(saved, found);
  if (r.added.length) await dbPut(`LINE#${userId}`, "USUAL", r.list);
  const note = usualAddedNote(names, r, slugs.length - found.length);
  const list = r.list.every((s) => names.has(s)) ? briefs : ((await loadBriefs(r.list)) ?? briefs);
  const shown = r.list.flatMap((s) => list.filter((b) => b.slug === s));
  await replyFlex(replyToken, buildUsualFlex(shown, note), buildUsualText(shown, note));
}

async function handleUsualCommand(replyToken: string, userId: string, cmd: UsualCommand) {
  if (cmd.type === "add") {
    await addUsualSpots(replyToken, userId, cmd.slugs);
    return;
  }
  if (cmd.type === "search") {
    const found = cmd.name ? searchSpotsByName(await loadCoordSpots(), cmd.name) : [];
    if (found.length === 1) await addUsualSpots(replyToken, userId, [found[0].s]);
    else if (found.length) await replyFlex(replyToken, buildUsualPickFlex(found, cmd.name), buildUsualPickText(found, cmd.name));
    else await replyMessage(replyToken, usualNotFoundText(cmd.name), [{ label: "いつもの", text: "いつもの" }], LOCATION_LABEL);
    return;
  }
  const slugs = await getUsualSlugs(userId);
  const briefs = await loadBriefs(slugs);
  if (!briefs) {
    await replyMessage(replyToken, USUAL_RETRY_TEXT, [{ label: "いつもの", text: "いつもの" }]);
    return;
  }
  if (cmd.type === "edit") {
    const items = slugs.map((slug) => ({ slug, name: briefs.find((b) => b.slug === slug)?.name ?? "掲載が終わった釣り場" }));
    await replyFlex(replyToken, buildUsualEditFlex(items), buildUsualEditText(items));
    return;
  }
  const gone = slugs.length - briefs.length;
  const note = gone ? `${gone}か所は掲載が終わりました。「いつもの編集」で消せます` : undefined;
  await replyFlex(replyToken, buildUsualFlex(briefs, note), buildUsualText(briefs, note));
}

async function removeUsualSpot(replyToken: string, userId: string, slug: string) {
  const saved = await getUsualSlugs(userId);
  const next = saved.filter((s) => s !== slug);
  if (next.length !== saved.length) await dbPut(`LINE#${userId}`, "USUAL", next);
  const briefs = (await loadBriefs(next)) ?? [];
  const items = next.map((s) => ({ slug: s, name: briefs.find((b) => b.slug === s)?.name ?? s }));
  const note = "いつもの釣り場から消しました";
  await replyFlex(replyToken, buildUsualEditFlex(items, note), buildUsualEditText(items, note));
}

/** テキストから都道府県を検索（「東京」「東京都」「tokyo」など） */
function matchPrefecture(text: string): { slug: string; name: string } | null {
  const normalized = text.trim();
  for (const p of prefectures) {
    if (
      normalized === p.name ||
      normalized === p.nameShort ||
      normalized.toLowerCase() === p.slug
    ) {
      return { slug: p.slug, name: p.nameShort };
    }
  }
  return null;
}

// ─── 店舗オーナー向けメッセージハンドラ ─────────────────────────
async function handleShopOwnerMessage(
  replyToken: string,
  text: string,
  mapping: LineShopMapping
) {
  // 「更新」「餌」「エサ」「在庫」→ 更新URLを返す
  if (/更新|餌|エサ|えさ|在庫|bait/i.test(text)) {
    const updateUrl = `https://tsurispot.com/shops/update?shop=${mapping.shopSlug}&token=${mapping.token}`;
    await replyMessage(
      replyToken,
      `${mapping.shopName}さんの餌在庫更新ページはこちらです👇\n\n${updateUrl}`
    );
    return;
  }

  // 「確認」「状態」→ 現在の在庫を返す
  if (/確認|状態|チェック|check/i.test(text)) {
    try {
      const stock = await getShopBaitStock(mapping.shopSlug);
      if (stock.length === 0) {
        await replyMessage(replyToken, "現在の餌在庫情報はまだ登録されていません。\n「更新」と送って在庫を登録してください。");
      } else {
        const lines = stock.map(
          (s) => `${statusIcon(s)} ${s.name}${s.price ? ` ${s.price}` : ""}${s.updatedAt ? ` (${s.updatedAt})` : ""}`
        );
        await replyMessage(
          replyToken,
          `${mapping.shopName}の在庫状況:\n\n${lines.join("\n")}\n\n● 在庫あり ▲ 残りわずか ✕ 売り切れ`
        );
      }
    } catch {
      await replyMessage(replyToken, "在庫情報の取得に失敗しました。しばらくしてからお試しください。");
    }
    return;
  }

  // ヘルプ
  await replyMessage(
    replyToken,
    `【ツリスポ 釣具店サポート】\n\n「更新」→ 餌の在庫を更新\n「確認」→ 今の在庫状況を確認\n\nお困りの際はお問い合わせください。\nhttps://tsurispot.com/contact`
  );
}

// ─── 最新週報の釣果表 ─────────────────────────────────────────
/**
 * 主要10エリアの最新週報の釣果表（/chouka と共有の1時間キャッシュ）。
 * キャッシュが冷えていて遅いときは待たずに空で返す（reply token の期限切れで無返信になるのを防ぐ）
 */
async function loadWeeklyRows(): Promise<LatestWeeklyCatch[]> {
  return Promise.race([
    getLatestWeeklyCatches(),
    new Promise<LatestWeeklyCatch[]>((r) => setTimeout(() => r([]), 4000)),
  ]).catch(() => []);
}

// ─── 一般ユーザー向けメッセージハンドラ ─────────────────────────
async function handleGeneralUserMessage(replyToken: string, text: string, userId: string) {
  // いつもの釣り場（「釣り場」を含むので、下の「スポット・釣り場」より先に見る）
  const usual = parseUsualCommand(text);
  if (usual) {
    await replyUsual(replyToken, () => handleUsualCommand(replyToken, userId, usual));
    return;
  }

  // 都道府県名 → 場所として登録（県庁所在地。京都の人が「大阪」「兵庫」も足せる）。マイエリアは最初の1県
  const prefMatch = matchPrefecture(text);
  if (prefMatch) {
    const prefFull = prefectures.find((x) => x.slug === prefMatch.slug);
    const place = prefFull ? placeFromPrefecture(prefFull.name, prefFull.nameShort) : null;
    if (!(await getUserArea(userId))) await setUserArea(userId, prefMatch.slug);
    let list = await getUserPlaces(userId);
    let note = `📍 「${prefMatch.name}」を登録しました`;
    if (place) {
      const added = addPlace(list, place);
      list = added.list;
      await setUserPlaces(userId, list);
      note = added.updated
        ? `📍 「${prefMatch.name}」はもう登録されています`
        : `📍 「${prefMatch.name}」を登録しました（${list.length}/${MAX_PLACES}か所${added.dropped ? `・いちばん古い「${added.dropped.label ?? "場所"}」と入れ替え` : ""}）`;
    }
    const flex = buildPlacesFlex(list, note);
    flex.quickReply = ["釣果", "アジ", ...flex.quickReply.filter((q) => q !== "釣果")].slice(0, 12);
    await replyFlex(replyToken, flex, buildPlacesText(list, note));
    return;
  }

  // 近くの釣り場を「海だけ」「川・湖だけ」に絞る（いちばん最近登録した場所から）
  const kind = parseNearbyKind(text);
  if (kind) {
    const latest = (await getUserPlaces(userId)).reduce<SavedPlace | null>((a, b) => (!a || b.at > a.at ? b : a), null);
    if (!latest) {
      await replyFlex(replyToken, buildSpotsFlex(null), buildSpotsText(null));
      return;
    }
    const list = nearestSpots(await loadCoordSpots(), latest.lat, latest.lng, undefined, kind);
    const note = latest.label ? `📍「${latest.label}」から` : undefined;
    await replyFlex(replyToken, buildNearbyFlex(list, note, kind), buildNearbyText(list, note, kind));
    return;
  }

  // 登録した場所の一覧・削除（「登録地」「場所1を消す」「場所をすべて消す」）
  const placesCmd = parsePlacesCommand(text);
  if (placesCmd) {
    let list = await getUserPlaces(userId);
    const byName = placesCmd.type === "deleteByName"
      ? list.findIndex((x) => x.label && (x.label === placesCmd.name || x.label.startsWith(placesCmd.name) || placesCmd.name.startsWith(x.label)))
      : -1;
    // 登録地にない名前（「エサを消す」等）は場所の話ではないので、下の通常処理へ
    if (placesCmd.type !== "deleteByName" || byName >= 0) {
      let note: string | undefined;
      const del = placesCmd.type === "delete" ? placesCmd.index : byName;
      if (placesCmd.type === "clear" && list.length) {
        list = [];
        note = "登録した場所をすべて消しました";
      } else if (del >= 0 && list[del]) {
        note = `「${list[del].label ?? `場所${del + 1}`}」を消しました`;
        list = list.filter((_, i) => i !== del);
      }
      if (note) await setUserPlaces(userId, list);
      await replyFlex(replyToken, buildPlacesFlex(list, note), buildPlacesText(list, note));
      return;
    }
  }

  // ユーザーのエリアを取得
  const userArea = await getUserArea(userId);
  const userPref = userArea ? prefectures.find((p) => p.slug === userArea) : null;
  const myWeeklyArea = weeklyAreaForPrefecture(userPref?.name);
  // 場所を登録していれば、釣果はどれかの場所から行ける範囲（REACH_KM 以内）に絞る
  const places = await getUserPlaces(userId);
  const origin = places.length ? places : null;

  // 魚の名前（「アジ」「タチウオ釣れてる？」）→ その魚が今釣れている場所
  const fish = findFishInText(text, fishSpecies);
  if (fish) {
    // 「アジュール舞子」のように、釣り場の名前に魚の名前が入っているとき
    const sameName = text !== fish.name && isSpotName(await loadCoordSpots(), text);
    if (sameName) {
      const found = searchSpotsByName(await loadCoordSpots(), text);
      await replyFlex(replyToken, buildUsualPickFlex(found, text), buildUsualPickText(found, text));
      return;
    }
    const rows = await loadWeeklyRows();
    await replyFlex(replyToken, buildFishFlex(fish, rows, myWeeklyArea, origin), buildFishReplyText(fish, rows, myWeeklyArea, origin));
    return;
  }

  // スポット・釣り場 → 位置情報ボタン付きのカード（位置を送ると近くの釣り場5か所）
  if (/スポット|釣り場|釣りスポット|ポイント|spot|場所|近く/i.test(text)) {
    await replyFlex(replyToken, buildSpotsFlex(userPref), buildSpotsText(userPref));
    return;
  }

  // 今釣れる・旬・シーズン → 今月のガイド
  if (/今釣れる|旬|シーズン|時期|season|何が釣れる/i.test(text)) {
    const month = new Date().getMonth() + 1;
    const lines = [
      "━━━━━━━━━━━━━━",
      `🐟 ${month}月に釣れる魚`,
      "━━━━━━━━━━━━━━",
      "",
    ];
    if (userPref) {
      lines.push(
        `▼ ${userPref.nameShort}の釣りスポット`,
        lineUrl(`/prefecture/${userPref.slug}`, "season"),
        ""
      );
    }
    lines.push(
      `▼ ${month}月の釣りガイド`,
      getCurrentMonthGuideUrl(),
      "",
      "▼ 今釣れる魚の一覧",
      lineUrl("/catchable-now", "season")
    );
    await replyMessage(replyToken, lines.join("\n"));
    return;
  }

  // 初心者・始め方 → 初心者ガイド
  if (/初心者|始め方|入門|ビギナー|beginner|始めたい/i.test(text)) {
    await replyMessage(
      replyToken,
      [
        "━━━━━━━━━━━━━━",
        "📖 釣り初心者ガイド",
        "━━━━━━━━━━━━━━",
        "",
        "▼ まずはここから！初心者ガイド",
        lineUrl("/guide/beginner", "beginner"),
        "",
        "▼ 持ち物チェックリスト",
        lineUrl("/beginner-checklist", "beginner"),
        "",
        "▼ 道具の選び方",
        lineUrl("/gear", "beginner"),
      ].join("\n")
    );
    return;
  }

  // 釣果・週報 → 最新の釣果週報
  if (/釣果|週報|釣れた|レポート|report/i.test(text)) {
    // マイエリアの今週の釣果＋全国の好調エリア上位＋/chouka
    const rows = await loadWeeklyRows();
    // マイエリアに週報が無い県（京都など）は、行ける範囲でいちばん近い週報エリアをマイエリア扱いに
    const area = myWeeklyArea ?? (origin ? nearestReachableArea(rows, origin) : null);
    await replyFlex(replyToken, buildChoukaFlex(rows, area, origin), buildChoukaReplyText(rows, area, origin));
    return;
  }

  // 釣り方＋道具（「サビキの道具」）→ その釣り方に合う道具だけをカードで（PR表記つき）
  const gearMethod = findGearMethod(text);
  if (gearMethod && /道具|タックル|装備|おすすめ|ギア/i.test(text)) {
    await replyFlex(replyToken, buildGearFlex(gearMethod), buildGearReplyText(gearMethod));
    return;
  }

  // 道具・おすすめ → 釣り方を選ぶカード
  if (/道具|おすすめ|タックル|ロッド|リール|gear|装備/i.test(text)) {
    await replyFlex(replyToken, buildGearMenuFlex(), buildGearMenuText());
    return;
  }

  // 診断・何釣る → 診断ページ
  if (/診断|何釣|どこ釣|クイズ|quiz|finder/i.test(text)) {
    await replyMessage(
      replyToken,
      [
        "━━━━━━━━━━━━━━",
        "🔍 あなたにぴったりの釣り",
        "━━━━━━━━━━━━━━",
        "",
        "▼ 釣り場診断（何を釣る？）",
        lineUrl("/fish-finder", "diagnosis"),
        "",
        "▼ 釣りスタイル診断",
        lineUrl("/quiz", "diagnosis"),
        "",
        "▼ ボウズ確率チェッカー",
        lineUrl("/bouzu-checker", "diagnosis"),
      ].join("\n")
    );
    return;
  }

  // 潮・天気・カレンダー → 釣りカレンダー
  if (/天気|潮|潮汐|タイド|カレンダー|いつ行く/i.test(text)) {
    await replyMessage(
      replyToken,
      [
        "━━━━━━━━━━━━━━",
        "📅 釣りカレンダー",
        "━━━━━━━━━━━━━━",
        "",
        "▼ 潮汐・ベストタイミング",
        lineUrl("/fishing-calendar", "tide"),
        "",
        "潮の動きをチェックして",
        "釣果アップを狙おう！",
      ].join("\n")
    );
    return;
  }

  // 使い方・ヘルプ → タップで送れる使い方カード
  if (/使い方|ヘルプ|help|メニュー|menu/i.test(text)) {
    await replyFlex(replyToken, buildHelpFlex(userPref?.nameShort), buildHelpText(userPref?.nameShort));
    return;
  }

  // エリア変更・設定 → エリア案内
  if (/エリア|地域|変更|設定/i.test(text)) {
    const currentArea = userPref ? `現在の登録: ${userPref.nameShort}` : "まだ登録されていません";
    await replyMessage(
      replyToken,
      [
        "━━━━━━━━━━━━━━",
        "📍 マイエリア設定",
        "━━━━━━━━━━━━━━",
        "",
        currentArea,
        "",
        "都道府県名を送ると、",
        "よく釣りするエリアを登録できます。",
        "",
        "例: 「神奈川」「大阪」「北海道」",
      ].join("\n")
    );
    return;
  }

  // 釣り場の名前だけを送ってきた → 候補を見せて、いつもの釣り場に登録できるようにする
  const named = searchSpotsByName(await loadCoordSpots(), text);
  if (named.length) {
    await replyFlex(replyToken, buildUsualPickFlex(named, text), buildUsualPickText(named, text));
    return;
  }

  // 分からない言葉 → 短く返してボタンで誘導（以前は長いヘルプ全文を毎回返していた）
  await replyMessage(
    replyToken,
    buildUnknownText(text),
    UNKNOWN_QUICK.map((t) => ({ label: t, text: t })),
    LOCATION_LABEL,
  );
}

export async function POST(request: NextRequest) {
  const bodyText = await request.text();
  const signature = request.headers.get("x-line-signature") ?? "";

  // 署名検証
  if (!verifySignature(bodyText, signature)) {
    return NextResponse.json({ error: "invalid signature" }, { status: 403 });
  }

  const body = JSON.parse(bodyText);
  const events = body.events ?? [];

  for (const event of events) {
    // フォローイベント（友だち追加時）
    if (event.type === "follow") {
      const userId = event.source?.userId;
      if (userId && event.replyToken) {
        const mapping = await getShopByLineUser(userId);
        if (mapping) {
          await replyMessage(
            event.replyToken,
            `${mapping.shopName}さん、ツリスポ釣具店サポートへようこそ！\n\n「更新」と送ると、餌の在庫更新ページを開けます。`
          );
        } else {
          // あいさつ＋エリア登録ボタン（位置情報・主な都道府県）。打たなくても登録できる
          await replyFlex(event.replyToken, buildWelcomeFlex(), buildWelcomeText());
        }
      }
      continue;
    }

    // ブロック・友だち削除。返信はできない。本人が登録した場所の情報を消す（釣具店の紐づけは残す）
    if (event.type === "unfollow") {
      const userId = event.source?.userId;
      if (userId) {
        await Promise.all(
          ["AREA", "PLACES", "USUAL"].map((sk) =>
            dbDelete(`LINE#${userId}`, sk).catch((e) => console.error("[line-webhook] 登録の削除に失敗", sk, e)),
          ),
        );
      }
      continue;
    }

    // 位置情報 → 近くの釣り場（店舗オーナーも同じ）
    if (event.type === "message" && event.message?.type === "location") {
      const userId = event.source?.userId;
      const { latitude, longitude, address } = event.message;
      if (userId && event.replyToken && Number.isFinite(latitude) && Number.isFinite(longitude)) {
        await handleLocationMessage(event.replyToken, userId, latitude, longitude, address);
      }
      continue;
    }

    // ボタン（いつもの釣り場の追加・削除）
    if (event.type === "postback") {
      const userId = event.source?.userId;
      const action = parseUsualPostback(event.postback?.data);
      if (userId && event.replyToken && action) {
        await replyUsual(event.replyToken, () =>
          action.type === "add"
            ? addUsualSpots(event.replyToken, userId, [action.slug])
            : removeUsualSpot(event.replyToken, userId, action.slug),
        );
      }
      continue;
    }

    // テキストメッセージ
    if (event.type === "message" && event.message?.type === "text") {
      const userId = event.source?.userId;
      const text = (event.message.text ?? "").trim();
      const replyToken = event.replyToken;

      if (!userId || !replyToken) continue;

      const mapping = await getShopByLineUser(userId);

      if (mapping) {
        await handleShopOwnerMessage(replyToken, text, mapping);
      } else {
        await handleGeneralUserMessage(replyToken, text, userId);
      }
    }
  }

  return NextResponse.json({ ok: true });
}
