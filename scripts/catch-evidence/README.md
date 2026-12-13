# catch-evidence — 釣果週報から「釣れる魚」の根拠データを作る

釣果週報（microCMS の `blogs`、slug が `chouka-shuho-<エリア>-YYYY-MM-weekN`）は
「日付つき・スポットごとの釣果」だが、サイトでは直近4週間の「最新釣果」表示にしか使っていない。
全期間ぶんを集めて、スポット×魚種の根拠（いつ・何回、週報に出たか）にする。

## 使い方

```bash
# 1. 週報の表を全期間ぶん取得（MICROCMS_API_KEY があれば microCMS、無ければ公開サイトから）
node scripts/catch-evidence/fetch-weekly-reports.mjs
#    → scripts/catch-evidence/data/weekly-raw.json（.gitignore 済み。記事1本1行）

# 2. 根拠データを作る
node scripts/catch-evidence/build-weekly-evidence.mjs
#    → src/lib/data/generated/weekly-catch-evidence.json（スポット1件1行）

# 書き込まずに集計だけ見る
node scripts/catch-evidence/fetch-weekly-reports.mjs --stdout
node scripts/catch-evidence/build-weekly-evidence.mjs --report
```

週報は毎週水曜に増えるので、木曜以降に 1→2 を回して差分をコミットすれば根拠が積み上がる。

## 出力の形

```jsonc
{
  "generatedAt": "2026-12-11", "reports": 315, "from": "2026-03-week1", "to": "2026-12-week2",
  "spotCount": 281, "pairCount": 1139,
  "equivalents": { "inada": "buri" },          // 同じ魚として数える slug
  "spots": {
    "hiraiso-fishing-park": {
      "kurodai": { "months": [3, 4, 5], "weeks": 9, "last": "chouka-shuho-akashi-kobe-2026-05-week3" }
    }
  }
}
```

- `months`: その魚が週報に出た月（公開日の3日前の月。週報は前週の釣果をまとめるため）
- `weeks`: 出た週報の本数
- `last`: いちばん新しい週報の slug（`/blog/<slug>` で出典を確認できる）

## 根拠にする行・しない行

判定は `src/lib/catch-evidence/` にあり、テストもそちら（`npx vitest run src/lib/catch-evidence`）。

| 扱い | 条件 |
|------|------|
| 根拠にする | スポット欄が `/spots/<slug>` にリンクされている行（統合済みの slug は統合先に読み替え） |
| 使わない | リンクのない行（「〇〇周辺」「場所非公開」など、スポットを特定できない） |
| 使わない | 船・沖・筏・渡船の釣果（釣り方やスポット欄の表記で判定） |
| 使わない | 「参考」「過去の実績」などの但し書きがある魚 |
| 使わない | 魚種マスタに無い名前、複数の魚にまたがる別名（集計時に一覧を表示） |
| 使わない | 海のスポットに書かれた淡水魚（タナゴ → ウミタナゴ の読み替えを除く） |

## 注意

- このデータはまだどのページからも読み込んでいない（表示は変わらない）。
- 載っている＝その週に釣果があった、という意味。**載っていない＝釣れない、ではない**
  （週報は10エリア・週1回で、取り上げるスポットも魚も一部だけ）。
