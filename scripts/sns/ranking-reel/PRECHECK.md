# SNSランキングリールの事前チェック（週1回・Claude が実行）

2026-11 にリールへ「釣り禁止じゃね？」「何年も前の情報」「聞いたことない」とコメントが続いたため、投稿前に Claude が1件ずつ確認する。
**承認の無い枠は投稿されない**（run.mjs。`SNS_REQUIRE_APPROVAL=false` で従来の自動選定に戻せる）。
承認データが1件も無い間（導入直後）は従来どおり自動選定で投稿し、最初の apply から承認制になる。承認を読めなかった回も投稿しない。

## いつ
毎週水曜 13時台（JST、週報の後）。
**GitHub に push できるセッションで行う。** 定期タスクが毎回新しく作るセッションには、リポジトリを追加する道具（add_repo）も共有フォルダも付かず、手順1の push が拒否される（2026-12-23・12-30 に確認）。
定期タスクは、リポジトリがつながっている作業用のタスクに合図を送るだけにする。
対象は翌日（木曜）から7日間・14枠（朝 am / 夜 pm）。

検索は WebSearch の mode=extended を使う（standard は公的 PDF ばかりで釣り場の情報が出ない）。結果は題名だけなので、公式ページと釣りサイトを開いて読む。

## 手順

### 1. 予定を作る（GitHub Actions に作らせる）
投稿の台帳と承認は Redis にあり、鍵は GitHub の Secrets だけに置く。Claude の環境から Redis には直接つながない。
`sns-precheck/YYYYMMDD` ブランチ（YYYYMMDD は実行日）に依頼ファイルを push すると、`sns-reel-precheck.yml` が動く。このブランチは PR にしない・merge しない。

```bash
git fetch origin master && git checkout -B sns-precheck/20261230 origin/master
echo '{"mode":"plan","days":7}' > scripts/sns/ranking-reel/precheck-request.json   # 開始日を変えるなら "from":"YYYY-MM-DD"
git add -f scripts/sns/ranking-reel/precheck-request.json && git commit -m "SNSリール事前チェック: 予定を作る" && git push -u origin HEAD
gh api "repos/thekkmasaki/tsurispot/actions/workflows/sns-reel-precheck.yml/runs?branch=sns-precheck/20261230"   # 完了を待つ
gh api repos/thekkmasaki/tsurispot/actions/runs/<run_id>/logs > logs.zip   # 中の ===PLAN-JSON=== を読む
```
push できない・ワークフローが失敗したときは、別の方法を探さず、理由と「次の水曜まで承認の無い枠は投稿されない」ことを報告して終える。

### 2. 予定を読む
ログの `===PLAN-JSON===` 〜 `===PLAN-JSON-END===` の間の JSON を読む（成果物の `plan.json` も同じ）。
その上の「承認済みで未投稿の枠」に、実行日の夜など、まだ投稿していない承認が出る。予定はこの枠も数えて重複を避けている。
各枠: `date, slot, pref, fish, prefName, fishName, spots[10], pool[最大20], alternatives`。spots / pool は `slug|名前|市区町村|種別`。

### 3. 確認する（枠ごと）
**a. お題（県×魚）**: 1〜2回検索。`{県} {魚} 岸 釣果 {今年}`、必要なら `{魚} 激減 {県}`。
 - 近年岸から釣れていない・激減・船が主・生息域外 → お題を差し替える（下の 4）。
 - `docs/sns-spot-audit-2026-11-25.md` の追記と select-topic.ts の TOPIC_SKIP も参照。
**b. スポット（上位10件。除外が出たら pool の繰り上がり分も）**: 1件1回 `{スポット名} 釣り禁止`（一般的な名前なら市町村名を足す）。
 結果が「見つからない」でも、`{スポット名} 立入禁止 フェンス 閉鎖 {今年}` でもう1回検索する（2026-11 西浦漁港: 防波堤の立入禁止は釣具店の Instagram と釣りブログにしか出ておらず、1回目の検索で見落とした）。
 管理釣り場・釣り堀・海上釣り堀は、禁止の代わりに `{施設名} 閉店 {今年}` で検索し、別の呼び名（市町村名＋釣り堀 閉店）でも1回調べる（2026-12 中の島センター: 地元サイトは「中之島ヘラセンター」の名前で閉店を伝えていた）。
 住所の市区町村が実在の地名と合っているかも確認する（同: 「糸島市西浦」は存在せず、正しくは福岡市西区西浦）。
 - `scripts/sns/ranking-reel/ban-audit.json` に載っているものはすでに除外済み（選ばれない）。
 - 2026-11-25 の個別調査で `none` だったスポットでも、半年たったら検索し直す。
 - 次のどれかなら `excludeSpots` に入れる: 二次情報でも釣り禁止・立入禁止の指摘がある／その魚がそこで釣れる根拠が乏しい・生息域や地形と合わない／実在や場所が怪しい（内陸の住所など）／被災・工事で使えない。
**c.** 確かめて使える釣り場が**3件以上**あれば、その釣り場だけを `spots` に入れて出せる（画像とキャプションは順位ではなく「○選」になる）。3件に届かない枠はお題を差し替える。
 - 県で足りないときは、確かめた釣り場を地方（`region-kanto` `region-chubu` `region-kinki` `region-chugoku` `region-shikoku` `region-tohoku` `region-kyushu`）や全国（`japan`）でまとめる。
 - 施設（管理釣り場 `managed`・釣り堀 `tsuribori`・海上釣り堀 `kaijo`・海釣り施設 `umizuri`）は釣り禁止の心配が無く、営業日を公式で確かめれば出せる。県×魚が埋まらない週はここから補う。
 - 施設は、投稿の当日か翌日以降に、載せた所が全部開いている日を選び、`lead` に「1/2(土)・3(日)に営業する6か所を紹介します」のように書く。
 - 「6件に届かないから休み」にしない（2026-12-30: 年始の14枠が1枠しか埋まらなかった。県ごとに6件という数え方が原因で、確かめた釣り場は24件あった）。

### 4. お題の差し替え
`alternatives`（`県slug/魚slug`）から選び、ローカルで
`npx --yes tsx@4.23.15 scripts/sns/ranking-reel/select-topic.ts --date {date} --pref {県} --fish {魚}` を実行して上位10件と pool を出し、3 と同じ確認をする。
同じ週に同じ魚・同じ県が続かないようにする（朝夜で同じ魚は避ける）。適当なものが無ければ `"skip": true`（その枠は投稿しない）。

### 5. 承認を保存
同じブランチの `precheck-request.json` を次の形に書き換えて、もう一度 push する。ワークフローが Redis に保存し、Discord に要約を送る。
リポジトリは公開なので、`note` に個人情報や社外秘を書かない。ログに「承認を保存: N枠」と出たことを確かめる。
```json
{"mode":"apply","decisions":[
 {"date":"2026-12-03","slot":"am","pref":"hyogo","fish":"kasago","excludeSpots":["slug-a"],"note":"slug-aは立入禁止の指摘(釣りサイト)"},
 {"date":"2026-12-03","slot":"pm","skip":true,"note":"代わりのお題なし"}
]}
```
確かめた釣り場だけで作る形（こちらを基本にする）。`spots` は3〜10件、`lead` は34文字まで（省略可）。保存の前に同じ選定を動かして、載らない釣り場があれば止まる。
```json
{"date":"2027-01-02","slot":"am","pref":"region-kinki","fish":"managed","spots":["slug-a","slug-b","slug-c"],"lead":"1/3(日)に営業する3か所を紹介します","note":"公式の年末年始の案内で確認"}
```
**予備（`spare`）も入れる。** 承認のあとに禁止や休業が登録されると、その釣り場は載らなくなり、3件を切るとその回は出ない（2027-01-01 夜のワカサギ: 4か所のうち2か所に一部の禁止が登録されて止まった）。
確かめて使える釣り場が余っていれば、`spots` と合わせて10件までを `"spare":["slug-d","slug-e"]` に入れる。`spots` の釣り場が落ちたときだけ、その数だけ前から順に入れ替わる。予備も確認は同じで、`lead` の営業日に開いている所だけを入れる。
予備は本人に見せる一覧に「予備」と書いて並べ、承認をもらってから保存する。余りが無い回は、予備なしと書く。

14枠すべて入れる（入っていない枠は投稿されない）。
`excludeSpots` で作るときは、除外したあとの繰り上がりも本番に出る。`select-topic.ts --exclude-spots` で作り直し、確認していない所が残らなくなるまで `excludeSpots` に足す（6件以上残ればよい）。

### 6. 恒久的な修正
- 新しく見つかった禁止の指摘は `scripts/sns/ranking-reel/ban-audit.json` に追記し、県×魚の問題は `TOPIC_SKIP`、データの誤りは該当スポット（`src/lib/data/`）を直す。
- **master へ直接 push しない。** `feature/sns-precheck-YYYYMMDD` ブランチで commit・push し、PR を作る（merge はユーザー）。`npm run verify` が回らない環境なら CI の結果を確認する。
- 公式（県・市・港湾管理者）の根拠で禁止が確認できたものは `src/lib/data/spot-ban-overrides.ts` に `fishingBan` を付ける。

### 7. 承認したあとの点検（自動）
本番に釣り場のデータが入るたびに `sns-reel-approved-check.yml` が承認済みの回を試し、作れない回・釣り場が変わる回を Discord に1回だけ知らせる（ログの「作れない回:」の行でも読める）。投稿も承認の変更もしない。
知らせが出たら、差し替え案を本人に見せ、返事をもらってから承認を保存し直す。

## 投稿後のコメント対応（「釣れない」「釣り禁止」「営業してない」と言われたら）
ユーザーがコメントのスクショを渡したら、1件ずつ検証して直す（2026-12 運用開始）。
- **「釣れない」**: `{県} {魚} 岸 釣果 {今年}` と `{スポット名} {魚} 釣果` で検索し、岸からの釣果があるか確かめる。
  - 船の釣果しか無い・何年も釣果が無い → その県の該当スポットから魚を削除し、`TOPIC_SKIP` に `県/魚` を入れる（例: 2026-12 愛知のサワラ）。
  - 同じテンプレート（同じ method・source）が他県のスポットにも入っていないか確認し、他県も同じ検索で確かめる（福岡・広島のサワラは岸の釣果ありで残した）。
  - 特定スポットだけ釣れない（生息しなくなった等） → そのスポットの catchableFish から削除し本文も直す（例: 聖湖のワカサギ）。
- **「釣り禁止」**: `spot-ban-overrides.ts` に fishingBan（公式未確認なら basis: "unofficial"）。
- **「営業してない」**: 閉店日が分かる根拠（店頭のお知らせ・公式の告知・現地を見た報道）があるかで分ける。
  - ある → `src/lib/data/spot-closures.ts` に1行足し、`spot-exclude.json` にも `"status": "closed"` で追加。一覧・検索・ランキング・リールから外れ、個別ページは閉店の案内になる。
  - 噂や休業の可能性だけ → 本文先頭に明記し、`spot-exclude.json` に status で追加。
  - 同じリールに載せたほかの施設も、営業中かを確かめる。
- 重複統合の敗者から魚が引き継がれる（mergeSpotData）ので、勝者から魚を消すだけで済むか `isFishListedAtSpot` 後の結果で確認する。
- コメントへの返信案（お礼＋直したこと）をユーザーに渡す。

## 注意
- 投稿そのもの（sns-ranking-reel.yml）は起動しない。
- 検索結果は要約なので、根拠の URL と年を note に残す。推測で除外しない（ただし迷ったら除外側に倒す。投稿は拡散されるため）。
- WebSearch は1ターン200回が上限。足りないときは pool の確認を後回しにし、上位10件を優先する。
