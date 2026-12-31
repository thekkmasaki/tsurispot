/** 1時間ぶんの条件（気象庁の3時間ごとの予報を、その3時間のそれぞれに当てたもの） */
export interface HourCondition {
  /** 雨・雪・雷の予報か */
  wet: boolean;
  /** 風速の幅（m/s）。max が null のときは min 以上 */
  windMin: number;
  windMax: number | null;
}

export interface TideInfo {
  moonAge: number;
  tideType: string;
  tideLabel: string;
  fishingScore: number;
  highTides: string[];
  lowTides: string[];
  description: string;
}

export interface BestTimeResult {
  startHour: number;
  endHour: number;
  score: number;
  reasons: string[];
  detail: string; // 具体的な根拠説明
}

// 月齢・潮回りの計算は @/lib/tide/moon（朔テーブル由来）、満干時刻は気象庁 潮位表データ
// （@/lib/tide/tide-data・tide-info）へ移行済み。
// 旧「月齢×0.8h＋経度補正」の近似式は実際の満干と数時間ずれるため削除した（復活させないこと）。

const isCalm = (h: HourCondition) => h.windMax !== null && h.windMax <= 2;

/**
 * おすすめ時間帯の算出。hourly は0〜23時の24個で、予報の無い時間（過ぎた時間など）は null。
 * null を含む時間帯はすすめない。
 */
export function calcBestFishingTime(
  hourly: readonly (HourCondition | null)[],
  sunriseStr: string,
  sunsetStr: string,
  highTides: string[],
  lowTides: string[],
): BestTimeResult | null {
  if (hourly.length < 24) return null;

  const sunriseH = parseInt(sunriseStr.split(":")[0], 10);
  const sunsetH = parseInt(sunsetStr.split(":")[0], 10);

  // 潮の変わり目時刻（時単位 + 元の文字列）
  const tideChanges = [
    ...highTides.map((t) => ({ time: t, type: "満潮" as const, h: parseInt(t.split(":")[0], 10) + parseInt(t.split(":")[1], 10) / 60 })),
    ...lowTides.map((t) => ({ time: t, type: "干潮" as const, h: parseInt(t.split(":")[0], 10) + parseInt(t.split(":")[1], 10) / 60 })),
  ];

  // 各時間のスコア計算
  const scores = hourly.map((h, hour) => {
    if (!h) return null;
    let s = 0;
    const reasons: string[] = [];

    // マズメ（日出前後1h、日没前後1h）
    if (Math.abs(hour - sunriseH) <= 1) {
      s += 4;
      reasons.push(`朝マズメ（日出${sunriseStr}）`);
    } else if (Math.abs(hour - sunsetH) <= 1) {
      s += 4;
      reasons.push(`夕マズメ（日没${sunsetStr}）`);
    }

    // 潮の変わり目（±1.5h）
    for (const tc of tideChanges) {
      if (Math.abs(hour - tc.h) <= 1.5) {
        s += 3;
        reasons.push(`${tc.type}${tc.time}前後`);
        break;
      }
    }

    // 天気: 晴れ〜曇りは良い、雨は減点
    s += h.wet ? -2 : 1;

    // 風速: 弱風は良い、強風は減点
    if (isCalm(h)) {
      s += 2;
    } else if (h.windMin < 6) {
      s += 1;
    } else if (h.windMin >= 10) {
      s -= 3;
    } else {
      s -= 1;
    }

    // 深夜帯は減点（0-3時）
    if (hour >= 0 && hour <= 3) {
      s -= 1;
    }

    return { hour, score: s, reasons };
  });

  // 連続2時間の最高スコアウィンドウを探す
  let best: { start: number; sum: number } | null = null;
  for (let i = 0; i < 23; i++) {
    const [first, second] = [scores[i], scores[i + 1]];
    if (!first || !second) continue;
    const sum = first.score + second.score;
    if (!best || sum > best.sum) best = { start: i, sum };
  }
  if (!best) return null;
  const window = [best.start, best.start + 1];

  // 理由を集約（重複排除、具体時刻付き）
  const reasonSet = new Set<string>(window.flatMap((i) => scores[i]?.reasons ?? []));

  // 風は予報の幅のまま伝える
  const strongest = window
    .map((i) => hourly[i])
    .reduce((top, h) => (h && (!top || h.windMin > top.windMin) ? h : top), null);
  const calm = strongest !== null && isCalm(strongest);
  const detailParts = [...reasonSet];
  if (calm) {
    detailParts.push(`風は${strongest.windMin}〜${strongest.windMax}m/sの予報で穏やか`);
  } else if (strongest && strongest.windMin < 6) {
    detailParts.push(`風は${strongest.windMin}〜${strongest.windMax ?? ""}m/sの予報`);
  }

  // reasonsはタグ用（短いラベル）
  const tags: string[] = [];
  for (const r of reasonSet) {
    if (r.includes("朝マズメ")) tags.push("朝マズメ");
    else if (r.includes("夕マズメ")) tags.push("夕マズメ");
    else if (r.includes("満潮") || r.includes("干潮")) tags.push("潮の変わり目");
  }
  if (calm) tags.push("風が穏やか");

  return {
    startHour: best.start,
    endHour: best.start + 2,
    score: best.sum,
    reasons: tags,
    detail: detailParts.join("、"),
  };
}

// 14日間の日付リストを生成
export function generate14Days(): Date[] {
  const days: Date[] = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}
