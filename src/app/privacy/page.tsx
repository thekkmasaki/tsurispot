import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description:
    "ツリスポのプライバシーポリシーです。個人情報の取り扱い方針、Cookie・アクセス解析（Google Analytics）の利用目的、広告配信（Amazon・楽天アフィリエイト）、データの保管・管理方法について説明しています。",
  alternates: {
    canonical: "https://tsurispot.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col">
      {/* ヘッダーセクション */}
      <section className="border-b bg-muted/30 py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <Shield className="size-4" />
            <span>Privacy Policy</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            プライバシーポリシー
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            最終更新日: 2027年1月2日
          </p>
        </div>
      </section>

      {/* 本文 */}
      <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <Card className="border">
          <CardContent className="space-y-10 p-6 sm:p-10">
            {/* 前文 */}
            <div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                ツリスポ（以下「当サイト」といいます）は、ユーザーの個人情報の保護を重要視しています。
                本プライバシーポリシーでは、当サイトにおける個人情報の取り扱いについて説明いたします。
                当サイトをご利用いただくことで、本ポリシーに同意したものとみなします。
              </p>
            </div>

            <Separator />

            {/* 1. 収集する情報 */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  第1条
                </Badge>
                <h2 className="text-lg font-semibold">収集する情報</h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>当サイトでは、以下の情報を収集する場合があります。</p>
                <p className="font-medium text-foreground">自動的に収集する情報</p>
                <ul className="ml-4 list-disc space-y-1.5">
                  <li>
                    アクセスログ情報（IPアドレス、ブラウザの種類、アクセス日時、参照元URL等）
                  </li>
                  <li>Cookie及び類似技術により取得される情報</li>
                  <li>
                    釣り場ページの「1タップ報告」を押したときの、重複と連打を防ぐための情報（IPアドレスをハッシュ値に変換したものと、報告した釣り場・種類・日付。「釣れた」「釣れなかった」は9日、「駐車できた」は2日、「釣り禁止の看板があった」は30日で失効し、その後自動的に削除されます。連打を防ぐための回数の記録には、IPアドレスを約20分間使います）
                  </li>
                  <li>
                    釣り場ページで入れた「行く日」の予定は、お使いのブラウザの中だけに保存します。行った日の翌日から7日のあいだにサイトを開くと、結果を画面で1回お聞きします（通知やメールは送りません）
                  </li>
                </ul>
                <p className="font-medium text-foreground">ユーザーが任意で提供する情報</p>
                <ul className="ml-4 list-disc space-y-1.5">
                  <li>
                    お問い合わせ時にご入力いただく情報（メールアドレス、お名前等）
                  </li>
                  <li>
                    釣果報告の投稿時にご入力いただく情報（ニックネーム、コメント等）
                  </li>
                  <li>
                    釣具店掲載申請・有料プランお問い合わせ時にご入力いただく情報（店舗名、ご担当者名、メールアドレス、電話番号、住所等）
                  </li>
                </ul>
                <p className="font-medium text-foreground">ログインした方の情報</p>
                <p>
                  閲覧や検索はログインなしで利用できます。Google または Apple のアカウントでログインした場合は、次の情報を取得・保存します。
                </p>
                <ul className="ml-4 list-disc space-y-1.5">
                  <li>
                    ログインに使ったサービスから受け取る情報（識別子、メールアドレス、お名前、プロフィール画像のURL）。パスワードは受け取りません。
                    メールアドレスはログインの仕組み（Amazon Cognito）の中だけで保管し、当サイトの会員情報には保存しません。
                  </li>
                  <li>
                    会員情報（ニックネーム、プロフィール画像、自己紹介、釣行スタイル、登録日時など）。初期のニックネームには、ログインに使ったサービスのお名前が入ります。マイページで変更できます。
                  </li>
                  <li>
                    ご利用に伴い保存する情報（お気に入り、行きたい釣り場とメモ、釣行の記録、フォロー、釣果などの投稿・写真・コメント・いいね、プッシュ通知の宛先）
                  </li>
                </ul>
                <p>
                  ログイン状態を保つCookieの有効期間は最長30日です。会員情報、お気に入り、釣行の記録、投稿の記録などは、アカウントを削除するまで保存します（投稿の公開ページでの表示は、投稿から1年ほどで終わることがあります）。
                </p>
                <p>
                  アカウントは、マイページの「アカウントを削除」からいつでも削除できます。会員情報と、投稿・写真・コメントなどをあわせて削除します。
                  ログインの仕組みに残るメールアドレスと、釣り場メモなど自動で削除しきれない投稿の削除は、お問い合わせフォームからご依頼ください。
                  削除後の不正利用を防ぐため、削除済みであることを示す記録（当サイト内の会員番号のみ）を最長2年間保存します。
                </p>
                <p className="font-medium text-foreground">スマホの通知を登録した方の情報</p>
                <p>
                  通知の登録にログインは要りません。「毎週の釣果」の通知では、通知の宛先（ブラウザが発行する送信先のURLと暗号化の鍵）を保存します。「朝の釣行指数」の通知では、宛先に加えて、お気に入りの釣り場、最近見た釣り場、位置情報を使っていた場合は約1km単位に丸めた位置を保存し、お知らせする釣り場を選ぶために使います。「お気に入りの動き」の通知では、宛先、お気に入りの釣り場、前回お知らせしたときの釣果の日付と禁止の段階を保存します。
                  画面のボタンで通知をやめると、保存した情報を削除します。ブラウザの設定で通知を止めた場合は、次に送ったときに届かないことが分かった時点で削除します。
                </p>
                <p className="font-medium text-foreground">LINE公式アカウントを利用した方の情報</p>
                <p>
                  LINE公式アカウントに位置情報や都道府県名を送った場合は、LINEのユーザー識別子、都道府県、登録した場所（約1km単位に丸めた位置と名前、最大5か所）を保存し、近くの釣果をお返しするために使います。「いつもの釣り場」に登録した釣り場（最大5か所）も保存し、その釣り場の釣果・風・禁止をお返しするために使います。
                  登録した場所は、トークで「場所をすべて消す」と送ると削除されます。いつもの釣り場は「いつもの編集」と送ると消せます。ブロックすると、都道府県、場所、いつもの釣り場の登録をすべて削除します。
                </p>
              </div>
            </div>

            <Separator />

            {/* 2. Cookieの使用 */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  第2条
                </Badge>
                <h2 className="text-lg font-semibold">Cookieの使用</h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  当サイトでは、ユーザーの利便性向上、アクセス解析、広告配信の目的でCookie（クッキー）を使用しています。
                </p>
                <p>
                  Cookieとは、ウェブサイトがユーザーのブラウザに保存する小さなテキストファイルです。
                  ユーザーはブラウザの設定によりCookieの受け取りを拒否することができますが、その場合、当サイトの一部機能が正常に動作しない可能性があります。
                </p>
              </div>
            </div>

            <Separator />

            {/* 3. アクセス解析ツール */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  第3条
                </Badge>
                <h2 className="text-lg font-semibold">
                  アクセス解析ツールについて
                </h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  当サイトでは、Googleによるアクセス解析ツール「Google
                  Analytics」を使用する場合があります。 Google
                  Analyticsはデータの収集のためにCookieを使用しています。
                  このデータは匿名で収集されており、個人を特定するものではありません。
                </p>
                <p>
                  この機能はCookieを無効にすることで収集を拒否することができますので、
                  お使いのブラウザの設定をご確認ください。Google
                  Analyticsの利用規約については、
                  Google Analyticsのサービス利用規約をご参照ください。
                </p>
              </div>
            </div>

            <Separator />

            {/* 4. 広告配信 */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  第4条
                </Badge>
                <h2 className="text-lg font-semibold">広告配信について</h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  当サイトでは、第三者配信の広告サービス（Google
                  AdSense等）を利用する場合があります。
                  広告配信事業者は、ユーザーの興味に応じた広告を表示するためにCookieを使用することがあります。
                </p>
                <p>
                  当サイトでは、日本を含むEEA（欧州経済領域）・英国・スイス以外の地域からのアクセスについて、初回表示時から広告配信用Cookieを利用します。
                  画面下部のCookie案内で「拒否」を選択すると、広告配信用Cookieおよびアクセス解析用Cookieの利用を停止できます（選択はブラウザに保存され、再訪問時も維持されます）。
                  EEA・英国・スイスからのアクセスについては、同意をいただくまで広告配信用・アクセス解析用Cookieを利用しません。
                </p>
                <p>
                  ユーザーは、Googleの広告設定ページでパーソナライズ広告を無効にすることもできます。
                </p>
              </div>
            </div>

            <Separator />

            {/* 5. アフィリエイト */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  第5条
                </Badge>
                <h2 className="text-lg font-semibold">
                  アフィリエイトリンクについて
                </h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  当サイトは、Amazon.co.jpアソシエイト、楽天アフィリエイト、その他のアフィリエイトプログラムに参加しています。
                  当サイト内のリンクを経由して商品を購入された場合、当サイトに紹介料が支払われることがあります。
                </p>
                <p>
                  アフィリエイトリンクを使用することで、ユーザーに追加費用が発生することはありません。
                  当サイトでは、実際に釣りに役立つと判断した商品のみを紹介しています。
                </p>
              </div>
            </div>

            <Separator />

            {/* 6. 情報の利用目的 */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  第6条
                </Badge>
                <h2 className="text-lg font-semibold">情報の利用目的</h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>収集した情報は、以下の目的で利用いたします。</p>
                <ul className="ml-4 list-disc space-y-1.5">
                  <li>当サイトのコンテンツ改善およびサービス向上</li>
                  <li>アクセス状況の分析</li>
                  <li>
                    お問い合わせに対する回答（個別に連絡先をいただいた場合）
                  </li>
                  <li>釣具店掲載の審査・掲載完了のご連絡</li>
                  <li>有料プランに関するご案内・契約手続き</li>
                  <li>不正アクセスの防止</li>
                </ul>
              </div>
            </div>

            <Separator />

            {/* 7. 第三者提供 */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  第7条
                </Badge>
                <h2 className="text-lg font-semibold">第三者への情報提供</h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  当サイトでは、法令に基づく場合を除き、ユーザーの同意なく個人情報を第三者に提供することはありません。
                  ただし、前述のアクセス解析ツールおよび広告配信サービスにおいて、
                  各サービス提供者がCookie等を通じて情報を収集する場合があります。
                </p>
              </div>
            </div>

            <Separator />

            {/* 8. ポリシーの変更 */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  第8条
                </Badge>
                <h2 className="text-lg font-semibold">
                  プライバシーポリシーの変更
                </h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  当サイトは、必要に応じて本プライバシーポリシーを変更することがあります。
                  変更後のプライバシーポリシーは、当サイトに掲載した時点から効力を生じるものとします。
                </p>
              </div>
            </div>

            <Separator />

            {/* 9. AIアシスタント連携（MCPコネクタ） */}
            <div id="ai-connector" className="scroll-mt-24">
              <div className="mb-4 flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  第9条
                </Badge>
                <h2 className="text-lg font-semibold">
                  AIアシスタント連携（MCPコネクタ）における情報の取り扱い
                </h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  当サイトは、Claude・ChatGPT などの AI アシスタントから釣り場情報を参照できる MCP（Model Context Protocol）サーバー
                  （エンドポイント: https://tsurispot.com/api/mcp、以下「MCPコネクタ」）を提供しています。
                  MCPコネクタにおける情報の取り扱いは以下のとおりです。
                </p>
                <p className="font-medium text-foreground">提供するデータ</p>
                <ul className="list-inside list-disc space-y-1 pl-2">
                  <li>
                    MCPコネクタは読み取り専用で、当サイトが一般に公開している釣り場・魚種・潮汐・釣果・釣具店などの情報のみを返します。広告や商品の購入リンクは返しません。
                  </li>
                  <li>
                    認証は不要で、ユーザーのアカウント情報、マイページ、お気に入り、投稿者の個人情報などにはアクセスしません。
                    データの書き込み・変更・削除も行いません。
                  </li>
                  <li>
                    釣果の下書き機能（draft_catch_report）は、AI アシスタントが入力した魚名・サイズ・日付などを投稿確認ページのリンク（URL）にまとめて返すだけで、
                    サーバーには保存しません。釣果が公開されるのは、利用者が確認ページで内容を確かめて投稿したときだけで、その投稿には通常の釣果投稿と同じ取り扱い（「収集する情報」「情報の利用目的」など）が適用されます。
                  </li>
                </ul>
                <p className="font-medium text-foreground">処理する情報</p>
                <ul className="list-inside list-disc space-y-1 pl-2">
                  <li>
                    AI アシスタントから送られる検索条件（地名・魚種・座標・日付など）は、応答を作成するためだけに処理し、保存しません。
                  </li>
                  <li>
                    障害調査と利用状況の把握のため、リクエストごとに「呼び出されたメソッド名・ツール名」「User-Agent（先頭80文字）」
                    「Authorization ヘッダーの有無」をサーバーログに記録します。このログに IP アドレス、検索条件の内容、会話の内容、個人を特定する情報は含みません。
                  </li>
                  <li>
                    過剰なアクセスを防ぐため、送信元 IP アドレス単位のアクセス回数カウンタを一時的に保持します。
                    カウンタは約20分で失効し、その後自動的に削除されます。
                  </li>
                </ul>
                <p className="font-medium text-foreground">保存期間</p>
                <p>
                  上記のサーバーログは、当サイトのホスティング環境（AWS）のログ保存設定に従い一定期間（現在は3日間）保存した後、自動的に削除されます。
                </p>
                <p className="font-medium text-foreground">リンクの計測</p>
                <p>
                  MCPコネクタが返す当サイトへのリンクには、AI アシスタント経由の訪問であることを識別するパラメータ（utm_source=ai_mcp）が付与されます。
                  リンク先のページを閲覧した場合は、第2条・第3条に記載のアクセス解析の対象となります。
                </p>
                <p>
                  AI アシスタント側での会話内容やデータの取り扱いは、各 AI サービス提供者のプライバシーポリシーに従います。
                  MCPコネクタについてのお問い合わせは、
                  <Link href="/contact" prefetch={false} className="text-primary underline">お問い合わせフォーム</Link>
                  よりご連絡ください。使い方は
                  <Link href="/ai" prefetch={false} className="text-primary underline">「AIアシスタントでツリスポを使う」</Link>
                  をご覧ください。
                </p>
              </div>
            </div>

            <Separator />

            {/* お問い合わせ */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <h2 className="text-lg font-semibold">お問い合わせ</h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  本ポリシーに関するお問い合わせは、当サイトのお問い合わせフォームよりご連絡ください。
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
