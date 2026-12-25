# インスタのコメント収集

ツリスポの Instagram に付いた新しいコメントを自動で集め、Discord とメールで知らせる。
読み取りだけで、返信・非表示・削除はしない。費用はかからない（公式 API・GitHub Actions・既存の Redis）。

## 流れ

1. `sns-ig-comments.yml` が、ランキング投稿の終了時（朝 7:30 ごろ・夜 20:00 ごろほか）と3時間おきに `run.mjs` を動かす
2. 90日以内の投稿のコメントと返信を公式の Instagram API で読む（自分のコメントは除く）
3. Redis のハッシュ `sns:ig:comments` に控える（コメントID ごとに1件・180日で消す）
4. まだ知らせていないものを送る
   - Discord: いつもの通知チャンネル
   - メール: サイトの `/api/admin/sns-comments` → GAS。件名は「【ツリスポ】お問い合わせ: インスタのコメント（要対応2件・全3件）」

「釣り禁止・立入禁止」「休業・閉業」「誤りの指摘」「釣り場の推薦・抜け」「質問」は言葉で見分けて先頭に出す（`collect.mjs` の `RULES`）。
見分けられなかったものも「その他」に全文が出る。自分がすでに返信したコメントには「返信済み」と付く。

初回は直近7日分だけを知らせ、それより前のコメントは控えるだけにする。

公開リポジトリの実行ログは誰でも読めるため、ログには件数だけを出し、コメントの本文や名前は出さない。

## 「コメントを読む権限がありません」と出たら（ユーザー作業）

投稿と同じトークンを使う。読むには `instagram_business_basic` と `instagram_business_manage_comments` の許可が要る。

1. [Meta for Developers](https://developers.facebook.com/apps/) → TsuriSpot → Instagram → API setup with Instagram login（日本語表示では名前が少し違うことがある）を開く
2. Generate access tokens の欄で tsurispotjapan のトークンを作り直す。許可の画面ではコメントの管理もオンのままにする
3. GitHub の Settings → Secrets and variables → Actions で `INSTAGRAM_ACCESS_TOKEN` を新しい値に更新する
4. Upstash の Data Browser で `sns:token:instagram` を消す（Redis の値が Secret より優先されるため）。次の月曜の延長で新しい値が入り直す

トークンはチャットや Issue に貼らない。

## 「中身を読めません」と出たら（ユーザー作業）

コメントの件数は見えるのに中身が空の状態。Meta のアプリが未公開（開発モード）だと、この形になるという報告がある。
Meta for Developers の TsuriSpot で公開状態を確かめる。
