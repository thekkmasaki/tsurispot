import type { SpotClosure } from "@/types";

/**
 * 閉店・閉業した（または閉店日が決まった）施設の表。重複統合後の slug → 閉店の情報。
 *
 * ここに書いた施設は spots.ts で fishingSpots から外れる。一覧・検索・地図・ランキング・おすすめ・
 * sitemap・llms.txt・MCP・SNSリールは fishingSpots 由来なので、1行足すだけで全部から消える。
 * 個別ページ（/spots/:slug）だけは残し、閉店の案内と近くの釣り場を出す
 * （名前で検索して来た人に「閉まった」と伝えるため。404 にはしない）。
 *
 * - 店頭のお知らせ・公式の告知・現地を見た報道など、閉店日が分かる情報があるものだけを書く。
 *   噂や「営業していないらしい」だけのときは本文の先頭に書き、spot-exclude.json でリールから外す
 * - 冬季休業や工事などの一時的な休みは書かない
 */
export const spotClosures: Readonly<Record<string, SpotClosure>> = {
  // つり堀 中の島センター（地元サイトでの表記は「中之島ヘラセンター」。住所が同じ藤兵衛新田254で、同じ施設）。
  // 2026-12-27 リールのコメントで閉店の指摘を受けて確認
  "saitama-kawaguchi-nakanoshima-center": {
    closedOn: "2026-12-31",
    note: "店頭に「十二月三十一日で閉店致します」とのお知らせが出ていたことを、川口市の地域情報サイトが2026年11月12日に現地で確認しています。年内の営業がすでに終わっている場合もあります。",
    sourceUrls: ["https://kawaguchi-magazine.com/archives/189928"],
    confirmedAt: "2026-12-27",
  },
  // 上越市海洋フィッシングセンター。2024年度は休止、「令和6年度をもって廃止」（市の告知。日付の記載はないので年度末の日にする）
  "joetsu-kaiyou-fishing-center": {
    closedOn: "2025-03-31",
    note: "上越市が「令和6年度をもって海洋フィッシングセンターを廃止しました」と告知しています。2024年度は営業を休止していて、2025年度に管理棟と標識が撤去されました。桟橋が今どうなっているかは、市の告知に書かれていません。",
    sourceUrls: ["https://www.city.joetsu.niigata.jp/soshiki/nosuisei/park-fishing.html", "https://www.joetsutj.com/2024/10/29/174740"],
    confirmedAt: "2026-12-31",
  },
  // 篠島釣り天国（篠島の海上釣り堀）。登録の本文は「島の南端の磯」と書いていたが、同じ名前の施設は釣り堀だけ
  "shinojima-tsuri-tengoku": {
    closedOn: "2025-12-25",
    note: "篠島の海上釣り堀で、篠島観光協会が「令和7年12月25日をもって閉店」と案内していると、愛知の釣り堀をまとめたサイトが2026年9月30日時点で確認しています。中日新聞も2025年12月に閉業を伝えています。このページは以前、島の磯として紹介していましたが、誤りでした。",
    sourceUrls: ["http://www.shinojima-aichi.com/turitengoku/", "https://cat-land-fishing.jp/aichi-tsuribori/", "https://www.chunichi.co.jp/article/1179666"],
    confirmedAt: "2026-12-31",
  },
};
