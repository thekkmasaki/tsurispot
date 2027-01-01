# 釣り禁止・制限208か所の確かめ直し（2026-12-25）

2027-01-01 追記: 釣具店イシグロの規約が無断のリンクを断っているため、同じ内容を確かめられる別の出典に替えた。「残る疑問」などの欄の「イシグロ」は、調べたときの記録。

2026-11-25の監査（`scripts/sns/ranking-reel/ban-audit.json`）で禁止・制限の指摘があったのに、画面に出していなかった208か所を、元の情報で1か所ずつ確かめ直した。解除・開放の有無も調べた。

| 判定 | 公式で確認 | 未確認情報 | 計 |
|---|---|---|---|
| 全面禁止 | 4 | 16 | 20 |
| 一部禁止 | 94 | 36 | 130 |
| 釣り方・魚種の制限 | 19 | 4 | 23 |
| 外した | | | 35 |

- 未確認情報: 釣りサイト・新聞・観光サイトなどの情報だけで、管理者の公表を確認できていないもの。画面にも「未確認情報」と出る
- 釣り方・魚種の制限は「釣り禁止」とは分けて表示する（`src/lib/data/spot-fishing-limits.ts`）
- 確認の限界: 福島県の釣りマップと高松港の禁止区域図は画像の色分けを読めていない。釧路市の条例は条文を開けず、新聞2紙の報道による

## 表示する場所

| 釣り場 | slug | 判定 | 根拠 | 情報の日付 | 出典 |
|---|---|---|---|---|---|
| 三重県 尾鷲港堤防 | owase-ko-teibo | 一部禁止 | 未確認情報 | TSURI HACK は2022年10月20日更新、もう1件は不明 | <https://tsurihack.com/1242/2> <https://uosoku.com/home/tokai/mie/owase/> |
| 三重県 尾鷲港 | owase-kou-k8 | 一部禁止 | 未確認情報 | TSURI HACK は2022年10月20日更新、もう1件は不明 | <https://tsurihack.com/1242/2> <https://uosoku.com/home/tokai/mie/owase/> |
| 京都府 久美浜湾 | kumihama-wan-kyoto | 一部禁止 | 公式 | 京都府ページは2024年10月4日更新、新聞は2025年3月、チラシは不明 | <https://www.pref.kyoto.jp/suiji/isoasobirule.html> <https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf> <https://www.ryoutan.co.jp/fishing/2025/03/97422/> |
| 京都府 天橋立文珠側護岸 | amanohashidate-monju-a11 | 一部禁止 | 未確認情報 | シマノ記事は2026年5月、漁業権の存続期間は2024年1月から2033年12月 | <https://fish.shimano.com/ja-JP/content/fishingstyle/article/nagetsuri_world/2026/260507/index.html> <https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf> <https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-414.pdf> |
| 京都府 天橋立西側護岸 | amanohashidate-nishi-gogan-a9 | 全面禁止 | 未確認情報 | シマノ記事は2026年5月、漁業権の存続期間は2024年1月から2033年12月 | <https://fish.shimano.com/ja-JP/content/fishingstyle/article/nagetsuri_world/2026/260507/index.html> <https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf> <https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-414.pdf> |
| 京都府 天橋立阿蘇海 | amanohashidate-asokai | 全面禁止 | 未確認情報 | シマノ記事は2026年5月、漁業権の存続期間は2024年1月から2033年12月 | <https://fish.shimano.com/ja-JP/content/fishingstyle/article/nagetsuri_world/2026/260507/index.html> <https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf> <https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-414.pdf> |
| 京都府 天橋立 | amanohashidate-k8 | 一部禁止 | 未確認情報 | シマノ記事は2026年5月、漁業権の存続期間は2024年1月から2033年12月 | <https://fish.shimano.com/ja-JP/content/fishingstyle/article/nagetsuri_world/2026/260507/index.html> <https://www.pref.kyoto.jp/suiji/documents/mitsuryou.pdf> <https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-414.pdf> |
| 佐賀県 肥前町・仮屋湾 | hizen-kariya-wan-w6 | 釣り方・魚種の制限 | 公式 | 指示は2023年8月31日付、一覧ページは2026年8月12日更新 | <https://www.pref.saga.lg.jp/kiji00398572/index.html> <https://www.pref.saga.lg.jp/kiji003119760/index.html> |
| 佐賀県 唐津港 | karatsu-kou-w6 | 一部禁止 | 公式 | 2012年5月18日 | <https://www.pref.saga.lg.jp/kiji00327239/3_27239_32_240518-7.pdf> <https://uosoku.com/home/kyuu/saga/myou/> |
| 兵庫県 アジュール舞子 | azure-maiko | 一部禁止 | 公式 | 2025年12月5日（国）、2026年の海水浴場ページ（神戸市） | <https://www.kkr.mlit.go.jp/himeji/kisya/2025/rirsjh00000069ov-att/20250423kisyahappyou.pdf> <https://www.kkr.mlit.go.jp/himeji/kisya/2025/rirsjh000000bdb1-att/251205_kisyahappyou.pdf> <https://www.city.kobe.lg.jp/a53249/252231381419.html> |
| 兵庫県 明石大蔵海岸 | akashi-okura-coast | 一部禁止 | 公式 | 2025年12月5日（国）、2026年の海水浴場ページ（公園） | <https://www-2.kkr.mlit.go.jp/himeji/kisya/2024/v2r7vf0000001fz6-att/cekddo0000002p7t.pdf> <https://www.kkr.mlit.go.jp/himeji/kisya/2025/rirsjh000000bdb1-att/251205_kisyahappyou.pdf> <https://www.okura-beach.jp/kaisuiyoku> |
| 兵庫県 大蔵海岸護岸 | okura-kaigan-gogan-a12 | 一部禁止 | 公式 | 2025年12月5日 | <https://www.kkr.mlit.go.jp/himeji/kisya/2025/rirsjh00000069ov-att/20250423kisyahappyou.pdf> <https://www.kkr.mlit.go.jp/himeji/kisya/2025/rirsjh000000bdb1-att/251205_kisyahappyou.pdf> <https://www-2.kkr.mlit.go.jp/himeji/kisya/2024/v2r7vf0000001fz6-att/cekddo0000002p7t.pdf> |
| 兵庫県 神戸空港親水護岸 | kobe-airport-gogan | 釣り方・魚種の制限 | 公式 | 2026年1月23日更新 | <https://www.city.kobe.lg.jp/a42810/business/kowanjigyo/kobekukonishiryokuchi-tsuri.html> |
| 兵庫県 芦屋浜 | ashiyahama-k8 | 一部禁止 | 公式 | 兵庫県資料は2024年11月末時点、芦屋市ページは2026年10月23日更新 | <https://web.pref.hyogo.lg.jp/org/amagasakikokanri/documents/keiisaisyuu.pdf> <https://www.city.ashiya.lg.jp/gairoju/minamniryokuchi.html> |
| 兵庫県 須磨海岸 | suma-kaigan-k8 | 一部禁止 | 公式 | 立入禁止の案内ページは2026年7月31日更新、図の日付は不明 | <https://www.city.kobe.lg.jp/documents/37319/kisei2.pdf> <https://www.city.kobe.lg.jp/a42810/kouwanshisetu/tachiirikinnshi.html> |
| 北海道 室蘭崎守ふ頭 | muroran-sakimori-futo | 一部禁止 | 公式 | 室蘭市は2024年8月21日更新、国の発表は2024年6月26日 | <https://www.city.muroran.lg.jp/content/?content=933> <https://www.hkd.mlit.go.jp/mr/release/a00ihh000000debg-att/a00ihh000000dxg0.pdf> |
| 北海道 小樽港 | otaru-port | 一部禁止 | 公式 | 防波堤は2026年2月10日、色内埠頭公園の図は不明（ページ番号は2020年） | <https://www.city.otaru.lg.jp/docs/2026011900021/> <https://www.city.otaru.lg.jp/docs/2020111600331/file_contents/ironai.pdf> |
| 北海道 増毛港 | mashike-port | 一部禁止 | 公式 | 不明（2018年6月の事故を受けた案内） | <https://www.town.mashike.hokkaido.jp/menu/kakuka/kensetsu/pdf/kitabouhatei_kinshi.pdf> |
| 北海道 石狩浜海水浴場周辺サーフ | ishikari-hama-surf-a13 | 一部禁止 | 未確認情報 | 2026年 | <https://summer.walkerplus.com/odekake/detail/ar0101s14430/data.html> |
| 北海道 釧路港東港区 | kushiro-higashi-koku | 全面禁止 | 未確認情報 | 新聞は2026年9月、釧路市ページは2024年12月9日更新 | <https://www.hokkaido-np.co.jp/article/1371015/> <https://kushironews.jp/2026/09/16/701925/> <https://www.city.kushiro.lg.jp/sangyou/umisora/1006541/1006542/1006546.html> |
| 北海道 釧路西港 | kushiro-nishi-ko | 全面禁止 | 未確認情報 | 新聞 2026年9月15日・16日 / 市ページ 2024年12月9日更新 | <https://www.city.kushiro.lg.jp/sangyou/umisora/1006541/1006542/1006546.html> <https://kushironews.jp/2026/09/16/701925/> <https://www.hokkaido-np.co.jp/article/1371015/> |
| 北海道 釧路港西港区 | kushiro-nishikouku6 | 全面禁止 | 未確認情報 | 新聞 2026年9月15日・16日 / 市ページ 2024年12月9日更新 | <https://www.city.kushiro.lg.jp/sangyou/umisora/1006541/1006542/1006546.html> <https://kushironews.jp/2026/09/16/701925/> <https://www.hokkaido-np.co.jp/article/1371015/> |
| 北海道 釧路港 | kushiro-port | 全面禁止 | 未確認情報 | 新聞 2026年9月15日・16日 / 市ページ 2024年12月9日更新 | <https://www.city.kushiro.lg.jp/sangyou/umisora/1006541/1006542/1006546.html> <https://kushironews.jp/2026/09/16/701925/> <https://www.hokkaido-np.co.jp/article/1369395/> |
| 千葉県 松部漁港 | matsubu-gyokou | 一部禁止 | 未確認情報 | TSURI HACKは2022年10月更新 | <https://tsurihack.com/653> <https://uosoku.com/home/kanto/chiba/soto/matube/> <https://chiba-tsuri.net/sotobo/matsubeko/> |
| 千葉県 養老川河口 | yorogawa-kakko6 | 一部禁止 | 未確認情報 | TSURI HACKは2022年10月更新 / 別サイトは2026年12月24日更新 | <https://tsurihack.com/937/2> <https://bonjourphoto.yokohama/yrg-park.html> |
| 千葉県 旧江戸川河口 | kyu-edogawa-mouth | 一部禁止 | 未確認情報 | TSURI HACKは2024年1月更新 / 別サイトは2026年12月24日更新 | <https://tsurihack.com/1828> <https://bonjourphoto.yokohama/kyu-edogawa-kakou-fishing.html> |
| 千葉県 幕張の浜 | makuhari-no-hama6 | 一部禁止 | 未確認情報 | 釣り場紹介サイトは2021年6月 / 旅行情報サイトは不明 | <https://tokyoinnerbayfishing.net/chiba-ken/%E5%8D%83%E8%91%89%E5%B8%82%E3%81%AE%E9%87%A3%E3%82%8A%E5%A0%B4/%E5%B9%95%E5%BC%B5%E3%81%AE%E6%B5%9C/> <https://tabi-mag.jp/ch0430/> |
| 和歌山県 串本港 | kushimoto-ko-add5 | 一部禁止 | 未確認情報 | 2023年10月掲載 | <https://kankou-kushimoto.jp/wp-content/uploads/2023/10/3de1f30ac45330154e27f22fed1a6f6a.pdf> <https://tsuriyoho.com/port/kushimoto-gyokou> |
| 和歌山県 磯ノ浦海水浴場 | isonoura-beach-k8 | 一部禁止 | 公式 | 2026年6月10日更新 | <https://www.city.wakayama.wakayama.jp/kankou/nenkangyoji/1006621.html> <https://rurubu.jp/andmore/spot/80031968/beach> |
| 大分県 佐伯・鶴見半島 | tsurumi-hantou-saiki-w6 | 釣り方・魚種の制限 | 公式 | 2026年4月1日から2027年3月31日まで有効 | <https://www.pref.oita.jp/uploaded/attachment/2265596.pdf> <https://www.pref.oita.jp/soshiki/26000/04.html> <https://pref.oita.jp/uploaded/life/2279718_4367470_misc.pdf> |
| 大分県 中津・中津港 | nakatsu-kou-w6 | 一部禁止 | 未確認情報 | TSURI HACKは2022年10月更新 | <https://tsurihack.com/1367> <https://uosoku.com/home/kyuu/ooita/nakatu/> |
| 大阪府 堺浜シーサイドステージ | sakaihama-seaside-k8 | 一部禁止 | 公式 | ふれあいビーチ 2026年5月25日更新 / 海釣りテラス 2025年4月1日更新 | <https://www.city.sakai.lg.jp/shisei/toshi/rinkai/hureaibi-ti.html> <https://www.city.sakai.lg.jp/shisei/toshi/rinkai/umifureai/umizuriterasu.html> |
| 大阪府 シーサイドコスモ（魚釣り開放区域） | seaside-cosmo | 一部禁止 | 公式 | 大阪市の回答 2025年9月19日 / おでかけ情報サイト 2024年5月 | <https://www.city.osaka.lg.jp/seisakukikakushitsu/page/0000666979.html> <https://www.city.osaka.lg.jp/hodoshiryo/cmsfiles/contents/0000629/629455/06-6.pdf> <https://summer.walkerplus.com/odekake/detail/ar0727s77161/> |
| 大阪府 南港フェリーターミナル | nankou-ferry-terminal-k8 | 一部禁止 | 公式 | 大阪市 2026年8月10日 / TSURINEWS 2024年2月25日 | <https://www.city.osaka.lg.jp/port/page/0000062374.html> <https://tsurinews.jp/289518/> |
| 大阪府 貝塚人工島 | kaizuka-artificial-island | 一部禁止 | 未確認情報 | FISHING JAPAN 2021年8月 / 釣具店 2026年1月 | <https://www.excite.co.jp/news/article/FishingJapan_009718/> <https://fishingmax.co.jp/fishingpost/1582248> <https://fishingmax.co.jp/fishingpost/1576484> |
| 大阪府 助松埠頭 | sukematsu-wharf | 一部禁止 | 公式 | 告示は2005年制定で現行の例規集に掲載 / 府のページは2019年3月29日更新 | <https://www.pref.osaka.lg.jp/houbun/reiki/reiki_honbun/k201RG00001270.html> <https://www.pref.osaka.lg.jp/o150010010/kowan/bousai-kikikanri/hoantaisaku.html> <https://ovlier.com/sukematsu-posco/> |
| 大阪府 助松埠頭護岸 | sukenatsu-futou-gogan-a12 | 一部禁止 | 公式 | 告示は2005年制定で現行の例規集に掲載 / 府のページは2019年3月29日更新 | <https://www.pref.osaka.lg.jp/houbun/reiki/reiki_honbun/k201RG00001270.html> <https://www.pref.osaka.lg.jp/o150010010/kowan/bousai-kikikanri/hoantaisaku.html> |
| 宮城県 山元磯浜漁港 | yamamoto-isohama-e8 | 全面禁止 | 未確認情報 | ブログ 2021年5月、2024年6月 | <https://miyagi-bassturi.com/archives/4234> <https://suketarou.livedoor.blog/archives/53461719.html> <https://uosoku.com/home/touhoku/miyagi/isohamag/> |
| 宮城県 山元町磯浜漁港堤防 | yamamoto-isohama-port-a13 | 全面禁止 | 未確認情報 | ブログ 2021年5月、2024年6月 | <https://miyagi-bassturi.com/archives/4234> <https://suketarou.livedoor.blog/archives/53461719.html> <https://uosoku.com/home/touhoku/miyagi/isohamag/> |
| 宮城県 名取閖上漁港 | natori-yuriage-gyokou-e8 | 一部禁止 | 公式 | 2024年1月5日掲載 | <https://www.pref.miyagi.jp/soshiki/sdsgsin-sg/suyuriage.html> |
| 宮城県 名取川河口 | natorigawa-kakou6 | 一部禁止 | 公式 | 2024年1月5日掲載 | <https://www.pref.miyagi.jp/soshiki/sdsgsin-sg/suyuriage.html> <https://fishcast.jp/restrictions/miyagi> |
| 宮城県 七ヶ浜漁港 | shichigahama-gyokou6 | 全面禁止 | 未確認情報 | 宮城県 2025年10月20日 / 釣りサイト 2025年12月、2026年12月更新 | <https://www.pref.miyagi.jp/soshiki/sdsgkown/fishing.html> <https://turi-post.com/%E5%AE%AE%E5%9F%8E%E7%9C%8C%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E6%83%85%E5%A0%B1> <https://prdse.net/oshika-nofishing/> |
| 宮城県 閖上港 | yuriage-port | 一部禁止 | 公式 | 2024年1月5日掲載 | <https://www.pref.miyagi.jp/soshiki/sdsgsin-sg/suyuriage.html> |
| 宮崎県 宮崎・一ツ葉海岸 | hitotsuba-kaigan-w6 | 一部禁止 | 公式 | 2024年4月26日、2025年9月4日 | <https://www.qsr.mlit.go.jp/miyazaki/newstopics_files/20240426/r6annzennriyou.pdf> <https://www.qsr.mlit.go.jp/miyazaki/site_files/file/87gou.pdf> |
| 富山県 射水・海竜マリンパーク | imizu-kairyu-marine-toyama | 全面禁止 | 公式 | 2025年（ファイル名による。文書内に日付なし） | <https://www.pref.toyama.jp/documents/6155/tsuribasho2025.pdf> <https://visit-toyama-japan.com/en/places-to-go/21070> |
| 富山県 岩瀬浜 | iwasehama-toyama | 釣り方・魚種の制限 | 未確認情報 | 2026年 | <https://rurubu.jp/andmore/spot/80015732/beach> |
| 山口県 周防大島・片添ヶ浜 | suo-oshima-katazoe | 一部禁止 | 未確認情報 | 2026年6月時点 | <https://www.walkerplus.com/spot/ar0835s14502/data.html> <https://yamaguchi-tourism.jp/spot/detail_13264.html> |
| 岡山県 白石島 | shiraishijima-okayama-w6 | 一部禁止 | 公式 | 2021-12-22更新 | <https://www.pref.okayama.lg.jp/page/288779.html> <https://www.pref.okayama.jp/uploaded/life/803754_7545841_misc.pdf> |
| 岡山県 笠岡市白石島漁港 | kasaoka-shiraishijima-port | 一部禁止 | 公式 | 2021-12-22更新 | <https://www.pref.okayama.lg.jp/page/288779.html> <https://www.pref.okayama.jp/uploaded/life/803754_7545841_misc.pdf> |
| 岩手県 久慈市長内川河口 | kuji-osanai-river-a13 | 一部禁止 | 公式 | 遊漁規則は年の記載を未確認（県の現行掲載分）、漁業調整規則は2025-06-01 | <https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901kujikawakisoku.pdf> <https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/035/462/r7.6.1_iwateken_tyouseikisoku.pdf> |
| 岩手県 宮古市津軽石川河口 | miyako-tsugaruishigawa-kakou | 一部禁止 | 公式 | 遊漁規則は年の記載を未確認（県の現行掲載分）、漁業調整規則は2025-06-01 | <https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901tugaruishigawakisoku.pdf> <https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/035/462/r7.6.1_iwateken_tyouseikisoku.pdf> |
| 岩手県 釜石市鵜住居川河口 | kamaishi-unosumai-river-a12 | 一部禁止 | 公式 | 遊漁規則は年の記載を未確認（県の現行掲載分）、漁業調整規則は2025-06-01 | <https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/008/532/0901unosumaikisoku.pdf> <https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/035/462/r7.6.1_iwateken_tyouseikisoku.pdf> |
| 島根県 日御碕港 | hinomisaki-kou-c8 | 一部禁止 | 公式 | 不明 | <https://www.pref.shimane.lg.jp/industry/suisan/gyokou/shiryo/02fumishima.html> |
| 島根県 浜田港 | hamada-port | 一部禁止 | 公式 | 不明 | <https://www.pref.shimane.lg.jp/infra/port/kikan/hamadakou/solas.html> |
| 広島県 広島観音マリーナ | hiroshima-kannon-marina | 一部禁止 | 公式 | 2024-12-17 | <https://www.pref.hiroshima.lg.jp/soshiki/221/park-park03.html> |
| 広島県 竹原市忠海港 | takehara-tadanoumi-port | 釣り方・魚種の制限 | 公式 | 2026年 | <https://www.pref.hiroshima.lg.jp/soumu/kenpo-pdf/2026/t067/2026-t067-038.pdf> <https://www.pref.hiroshima.lg.jp/soshiki/142/1173414038660.html> |
| 徳島県 吉野川河口・板野側 | yoshinogawa-kakou-itano-a11 | 一部禁止 | 公式 | 不明 | <https://www.skr.mlit.go.jp/tokushima/river/event/yoshikouza/no15/text15-7-2.pdf> |
| 徳島県 松茂・旧吉野川河口 | matsushige-kyuyoshinogawa-w6 | 一部禁止 | 公式 | 不明 | <https://www.skr.mlit.go.jp/tokushima/river/event/yoshikouza/no15/text15-7-2.pdf> |
| 徳島県 吉野川河口 | yoshinogawa-kakou-w6 | 釣り方・魚種の制限 | 公式 | 不明（県の案内は2026年） | <https://www.skr.mlit.go.jp/tokushima/river/event/yoshikouza/no15/text15-7-2.pdf> <https://www.pref.tokushima.lg.jp/file/attachment/1056722.pdf> |
| 愛知県 渥美半島伊良湖港 | atsumi-irago-port | 一部禁止 | 未確認情報 | イシグロは2025年5月8日に再確認 | <https://tokyo360photo.com/irago-port-fishing> <https://turi-camp.net/2023/04/11/irago-port-fishing/> <https://jpcmap.com/fishing/map/aichi/mikawawan/irago-port> |
| 愛知県 伊良湖港 | irago-ko-add3 | 一部禁止 | 未確認情報 | イシグロは2025年5月8日に再確認 | <https://tokyo360photo.com/irago-port-fishing> <https://turi-camp.net/2023/04/11/irago-port-fishing/> <https://jpcmap.com/fishing/map/aichi/mikawawan/irago-port> |
| 愛知県 伊良湖港堤防 | irago-ko-teibo | 一部禁止 | 未確認情報 | イシグロは2025年5月8日に再確認 | <https://tokyo360photo.com/irago-port-fishing> <https://turi-camp.net/2023/04/11/irago-port-fishing/> <https://jpcmap.com/fishing/map/aichi/mikawawan/irago-port> |
| 愛知県 篠島 | shinojima-tsuri | 一部禁止 | 未確認情報 | 不明 | <https://rurubu.jp/andmore/spot/80024360> |
| 愛知県 衣浦港 高浜エリア | kinuura-ko-takahama | 一部禁止 | 公式 | 2021年10月1日更新 | <https://www.pref.aichi.jp/soshiki/kinuura-komu/0000017710.html> <https://www.pref.aichi.jp/soshiki/kowan/hoantaisaku.html> |
| 愛知県 西尾・寺部海岸 | nishio-terabe-kaigan-a13 | 一部禁止 | 公式 | 2026年の案内 | <https://www.aichinow.pref.aichi.jp/spots/detail/1375/> |
| 新潟県 名立港 | nadachi-kou-niigata | 一部禁止 | 公式 | 2025-08-18（釣り来訪者向けページ）、2026-10-08（県管理漁港の一覧） | <https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html> <https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html> <https://tsurihack.com/856/2> |
| 新潟県 名立漁港 | nadachi-gyokou | 一部禁止 | 公式 | 2025-08-18（釣り来訪者向けページ）、2026-10-08（県管理漁港の一覧） | <https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html> <https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html> <https://tsurihack.com/856/2> |
| 新潟県 新潟港西突堤 | niigata-kou-nishi-tottei | 一部禁止 | 公式 | 2022-07-25（港湾施設の立入禁止）、2026-04-17（突堤の開放） | <https://www.pref.niigata.lg.jp/sec/niigata_kouwan/1356894878931.html> <https://www.pref.niigata.lg.jp/site/niigata-kouwan/westbeach-2024open.html> |
| 新潟県 聖籠・新発田東港 | seiro-shibata-higashi-kou-a11 | 一部禁止 | 公式 | 2022-07-25（県）、2026年の営業案内（観光協会） | <https://www.pref.niigata.lg.jp/sec/niigata_kouwan/1356894878931.html> <https://www.pref.niigata.lg.jp/sec/niigata_kouwan/1356860445805.html> <https://niigata-kankou.or.jp/experience/11907> |
| 新潟県 佐渡小木港 | sado-ogi-port | 一部禁止 | 未確認情報 | 2022-10-20 | <https://tsurihack.com/807> |
| 新潟県 佐渡・鷲崎漁港 | sado-washizaki-gyokou | 一部禁止 | 公式 | 2025-08-18（釣り来訪者向けページ）、2026-10-08（県管理漁港の一覧） | <https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html> <https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html> <https://www.pref.niigata.lg.jp/sec/gyoko/kaihouturiba.html> |
| 新潟県 新潟・日和山浜（突堤） | niigata-hiyoriyama-hama-a13 | 一部禁止 | 公式 | 2026-04-17 | <https://www.pref.niigata.lg.jp/site/niigata-kouwan/westbeach-2024open.html> <https://www.niigata.pa.hrr.mlit.go.jp/file/content/7214afdc.pdf> <https://www.hrr.mlit.go.jp/press/2019/04/190426niigatakouwan.pdf> |
| 新潟県 間瀬港 | maze-kou-niigata | 一部禁止 | 公式 | 2025-08-18（釣り来訪者向けページ）、2026-10-08（県管理漁港の一覧） | <https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html> <https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html> <https://www.pref.niigata.lg.jp/sec/gyoko/kaihouturiba.html> |
| 新潟県 寺泊港 | teradomari-kou-niigata | 一部禁止 | 公式 | 2023-10-25 | <https://www.pref.niigata.lg.jp/sec/nagaoka_seibi/1292792526480.html> |
| 新潟県 岩船港 | iwafune-port-murakami | 全面禁止 | 公式 | 2024-07-26 | <https://www.pref.niigata.lg.jp/sec/murakami_seibi/12003300503571.html> |
| 新潟県 村上市寝屋漁港 | murakami-neya-port | 全面禁止 | 公式 | 2024-07-26 | <https://www.pref.niigata.lg.jp/sec/murakami_seibi/12003300503571.html> <https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html> <https://www.pref.niigata.lg.jp/site/gyoko/1227124912056.html> |
| 新潟県 出雲崎漁港 | izumozaki-gyoko | 一部禁止 | 公式 | 2022-12-05（開放釣り場）、2025-08-18（防波堤の立入禁止） | <https://www.pref.niigata.lg.jp/sec/gyoko/kaihouturiba.html> <https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html> |
| 新潟県 出雲崎港 | izumozaki-kou-niigata | 一部禁止 | 公式 | 2022-12-05（開放釣り場）、2025-08-18（防波堤の立入禁止） | <https://www.pref.niigata.lg.jp/sec/gyoko/kaihouturiba.html> <https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html> |
| 東京都 大井ふ頭中央海浜公園 | ooi-futo-chuo6 | 一部禁止 | 公式 | 不明（公園の公式サイト） | <https://seaside-park.jp/park_nagisa/> <https://seaside-park.jp/park_nagisa/question_nagisa/> <https://kids.rurubu.jp/article/68824/> |
| 東京都 城南島海浜公園 | jonanjima-seaside-park | 一部禁止 | 公式 | 不明（公園の公式サイト）、2025年4月（都の海上公園ガイド） | <https://seaside-park.jp/question> <https://seaside-park.jp/park_jonan/attention/> <https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/guide25_01> |
| 東京都 東京湾奥（若洲海浜公園周辺） | wakasu-kaihin-add2 | 一部禁止 | 公式 | 2025年4月 | <https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/guide25_01> <https://www.kouwan.metro.tokyo.lg.jp/kanko/11_kaijokouen_kwakasu_202404.pdf> <https://www.excite.co.jp/news/article/FishingJapan_011732/> |
| 東京都 荒川河口（葛西臨海公園付近） | arakawa-kakou-kasai | 一部禁止 | 公式 | 2025年4月 | <https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/guide25_01> <https://www.kouwan.metro.tokyo.lg.jp/kanko/10_kaijokouen_kasai_202404.pdf> <https://www.kouwan.metro.tokyo.lg.jp/documents/d/kouwan/27276_kasaikaihinkouen> |
| 沖縄県 名護漁港（城・テラス） | okinawa-nago-port-bulk | 一部禁止 | 未確認情報 | 2019-06-29（2024-07-27更新） | <https://ryukyushimpo.jp/news/entry-945273.html> |
| 沖縄県 名護漁港 | nago-gyoko | 一部禁止 | 未確認情報 | 2019-06-29（2024-07-27更新） | <https://ryukyushimpo.jp/news/entry-945273.html> |
| 沖縄県 石垣島・川平湾周辺磯 | ishigaki-kabira-iso | 釣り方・魚種の制限 | 公式 | 2020-12-01（管理計画書）、2024-01-11（県のページ） | <https://www.pref.okinawa.lg.jp/_res/projects/default_project/_page_/001/011/225/kabira_keikaku.pdf> <https://www.pref.okinawa.jp/shigoto/suisangyo/1011050/1011225.html> <https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/011/225/hogosuimennituite.pdf> |
| 沖縄県 川平湾周辺護岸 | kabira-shuhen-gogan-a10 | 釣り方・魚種の制限 | 公式 | 2020-12-01（管理計画書）、2024-01-11（県のページ） | <https://www.pref.okinawa.lg.jp/_res/projects/default_project/_page_/001/011/225/kabira_keikaku.pdf> <https://www.pref.okinawa.jp/shigoto/suisangyo/1011050/1011225.html> <https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/011/225/hogosuimennituite.pdf> |
| 沖縄県 石垣島名蔵湾 | ishigaki-nagura-bay | 一部禁止 | 公式 | 2024-01-11（県のページ） | <https://www.pref.okinawa.jp/shigoto/suisangyo/1011050/1011225.html> <https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/011/225/nagura_keikaku.pdf> <https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/011/225/hogosuimennituite.pdf> |
| 沖縄県 西崎漁港 | nishizaki-gyokou-a13 | 一部禁止 | 未確認情報 | 2025-07-25 | <https://ryukyushimpo.jp/news/entry-4479916.html> <https://ryukyushimpo.jp/economics/entry-3501322.html> |
| 沖縄県 読谷漁港 | yomitan-port | 全面禁止 | 未確認情報 | 2019-06-29 | <https://ryukyushimpo.jp/news/entry-945273.html> |
| 沖縄県 那覇一文字 | naha-ichimonji | 全面禁止 | 未確認情報 | 2024-09-27、2026-04-06、2026-11-21 | <https://ryukyushimpo.jp/economics/entry-3501322.html> <https://ryukyushimpo.jp/national/entry-5172768.html> <https://www.okinawatimes.co.jp/articles/-/1454580> |
| 沖縄県 糸満漁港（西崎町） | okinawa-itoman-port-bulk | 一部禁止 | 未確認情報 | 2025-07-25 | <https://ryukyushimpo.jp/news/entry-4479916.html> <https://ryukyushimpo.jp/economics/entry-3501322.html> |
| 神奈川県 油壷 | aburatsubo6 | 一部禁止 | 未確認情報 | 2026年の海水浴場案内 | <https://summer.walkerplus.com/odekake/detail/ar0314s12824/data.html> |
| 神奈川県 三崎港 | misaki-fishing-port | 一部禁止 | 未確認情報 | 2022-10-20（禁止場所の記述は2017年7月） | <https://tsurihack.com/894/2> <https://tsurihack.com/894> |
| 神奈川県 天神島 | tenjin-jima | 全面禁止 | 公式 | 2026-05-14 | <https://www.city.yokosuka.kanagawa.jp/8161/sisetu/fc00000399.html> <https://www.museum.yokosuka.kanagawa.jp/satellite-facilities/tenjin> |
| 神奈川県 ふれーゆ裏護岸 | fureyu-ura-gogan | 釣り方・魚種の制限 | 公式 | 2023-11-06 | <https://www.city.yokohama.lg.jp/kanko-bunka/minato/taikan/asobu/spot/promenade/suehiro.html> |
| 神奈川県 平塚新港（ひらつかタマ三郎漁港） | hiratsuka-shinko | 一部禁止 | 公式 | 2026-06-09、2026-09-28 | <https://www.city.hiratsuka.kanagawa.jp/nosui/page-c_00725.html> <https://www.city.hiratsuka.kanagawa.jp/nosui/page-c_00573.html> |
| 神奈川県 湘南江の島堤防 | shonan-enoshima-breakwater | 一部禁止 | 公式 | 2026年（10月からの料金を載せたページ）、2022-01 | <https://www.riviera.co.jp/area/enoshima/guide/> <https://www.s-n-p.jp/global-data/20220123103633738.pdf> <https://tsurihack.com/1162/2> |
| 神奈川県 江の島 | enoshima6 | 一部禁止 | 公式 | 2026年（10月からの料金を載せたページ）、2022-01 | <https://www.riviera.co.jp/area/enoshima/guide/> <https://www.s-n-p.jp/global-data/20220123103633738.pdf> <https://tsurihack.com/1162/2> |
| 神奈川県 平塚新港 | hiratsuka-shinko6 | 一部禁止 | 公式 | 2026-06-09、2026-09-28 | <https://www.city.hiratsuka.kanagawa.jp/nosui/page-c_00725.html> <https://www.city.hiratsuka.kanagawa.jp/nosui/page-c_00573.html> |
| 神奈川県 鶴見川河口 | tsurumigawa-kakko6 | 一部禁止 | 公式 | 2025-11-19、2025-12-03 | <https://www.city.yokohama.lg.jp/kanko-bunka/minato/taikan/asobu/spot/umizuri.html> <https://www.city.yokohama.lg.jp/city-info/yokohamashi/yokohamako/kkihon/kikikanri/seigen.html> |
| 神奈川県 湘南港（江の島ヨットハーバー） | shonan-kou-enoshima-yacht-a12 | 一部禁止 | 公式 | 2026年（10月からの料金を載せたページ）、2022-01 | <https://www.riviera.co.jp/area/enoshima/guide/> <https://www.s-n-p.jp/global-data/20220123103633738.pdf> <https://tsurihack.com/1162/2> |
| 神奈川県 大磯港 | oiso-fishing-port | 一部禁止 | 公式 | 2026-12-10 | <https://www.town.oiso.kanagawa.jp/soshiki/sangyokankoubu/sangyo/tanto/oisoko/1358496911892.html> <https://www.town.oiso.kanagawa.jp/material/files/group/22/yuuhodou.pdf> |
| 神奈川県 酒匂川 | sakawagawa-river | 一部禁止 | 公式 | 2026-01-29、2026-06-01 | <https://www.pref.kanagawa.jp/docs/m2g/cnt/f417344/p431491.html> <https://www.pref.kanagawa.jp/documents/31525/20260601sakawakisoku.pdf> <https://www.pref.kanagawa.jp/documents/4140/sakawagawashiji.pdf> |
| 福井県 三国港（サンセットビーチ前） | mikuni-ko-sunset-beach | 釣り方・魚種の制限 | 未確認情報 | 2026年版（更新日の記載なし） | <https://rurubu.jp/andmore/spot/80017544/beach> <https://summer.walkerplus.com/odekake/detail/ar0518s53736/data.html> |
| 福井県 三国サンセットビーチ | mikuni-sunset-beach-a10 | 釣り方・魚種の制限 | 未確認情報 | 2026年版（更新日の記載なし） | <https://rurubu.jp/andmore/spot/80017544/beach> <https://summer.walkerplus.com/odekake/detail/ar0518s53736/data.html> |
| 福井県 三国サンセットビーチ周辺 | mikuni-sunset-beach | 釣り方・魚種の制限 | 未確認情報 | 2026年版（更新日の記載なし） | <https://rurubu.jp/andmore/spot/80017544/beach> <https://summer.walkerplus.com/odekake/detail/ar0518s53736/data.html> |
| 福井県 水晶浜海水浴場 | suisho-hama-e8 | 一部禁止 | 未確認情報 | 2026年版（更新日の記載なし） | <https://rurubu.jp/andmore/spot/80017646/beach> |
| 福岡県 芦屋漁港堤防 | ashiya-gyoko-teibo-fukuoka | 一部禁止 | 公式 | 県の案内は2026年10月27日更新、町の報告書は2018年10月 | <https://www.pref.fukuoka.lg.jp/contents/ashiyaboatpark.html> <https://www.town.ashiya.lg.jp/uploaded/attachment/8170.pdf> <https://www.town.ashiya.lg.jp/uploaded/attachment/5935.pdf> |
| 福岡県 芦屋漁港 | ashiya-gyokou-fukuoka-w6 | 一部禁止 | 公式 | 県の案内は2026年10月27日更新、町の報告書は2018年10月 | <https://www.pref.fukuoka.lg.jp/contents/ashiyaboatpark.html> <https://www.town.ashiya.lg.jp/uploaded/attachment/8170.pdf> <https://www.town.ashiya.lg.jp/uploaded/attachment/5935.pdf> |
| 福岡県 小倉北区日明港 | hiagari-kou-s8 | 一部禁止 | 公式 | 不明 | <https://ssl.city.kitakyushu.lg.jp/files/001154850.pdf> |
| 福岡県 奈多漁港 | nata-port-fukuoka | 一部禁止 | 未確認情報 | 2022年10月20日更新 | <https://tsurihack.com/1329> |
| 福岡県 新宮漁港 | shingu-port-fukuoka | 一部禁止 | 未確認情報 | 2022年10月20日更新 | <https://tsurihack.com/1385> |
| 福岡県 新宮漁港堤防 | shingu-port-breakwater | 一部禁止 | 未確認情報 | 2022年10月20日更新 | <https://tsurihack.com/1385> |
| 福岡県 柳川・沖端水天宮周辺 | yanagawa-okibata-suitengu-s8 | 釣り方・魚種の制限 | 公式 | 2025年2月7日（有効期間は2025年4月1日から2028年3月31日） | <https://www.pref.fukuoka.lg.jp/uploaded/attachment/252558.pdf> |
| 福岡県 芦屋港 | ashiya-kou-fukuoka | 一部禁止 | 公式 | 県の案内は2026年10月27日更新、町の報告書は2018年10月 | <https://www.pref.fukuoka.lg.jp/contents/ashiyaboatpark.html> <https://www.town.ashiya.lg.jp/uploaded/attachment/8170.pdf> <https://www.town.ashiya.lg.jp/uploaded/attachment/5935.pdf> |
| 福島県 いわき新舞子海岸 | iwaki-shinmaiko6 | 一部禁止 | 公式 | 立入規制は2024年4月1日更新、漁業調整規則は2020年12月1日更新 | <https://www.pref.fukushima.lg.jp/sec/16035b/kisei-natsuigawa.html> <https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html> <https://www.pref.fukushima.lg.jp/sec/36490a/suisanjouhou04.html> |
| 福島県 小名浜港アクアマリンパーク | onahama-aquamarine-park6 | 一部禁止 | 公式 | 2026年5月19日更新（釣りマップ）、2026年9月14日更新（港のルール） | <https://www.pref.fukushima.lg.jp/sec/41400a/turieriamap.html> <https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html> <https://www.pref.fukushima.lg.jp/site/infra/onahama-p.html> |
| 福島県 鮫川河口 | samegawa-kakou6 | 一部禁止 | 公式 | 2020年12月1日更新 | <https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html> <https://www.pref.fukushima.lg.jp/sec/36490a/suisanjouhou04.html> |
| 福島県 いわきサンマリーナ | iwaki-sunmarina | 一部禁止 | 公式 | 2026年5月19日更新（釣りマップ）、2024年11月7日更新（剣浜緑地） | <https://www.pref.fukushima.lg.jp/sec/41400a/turieriamap.html> <https://www.pref.fukushima.lg.jp/sec/41400a/facilities-tsurugi.html> <https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html> |
| 福島県 夏井川河口 | natsuigawa-kakou-e8 | 一部禁止 | 公式 | 立入規制は2024年4月1日更新、漁業調整規則は2020年12月1日更新 | <https://www.pref.fukushima.lg.jp/sec/16035b/kisei-natsuigawa.html> <https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html> <https://www.pref.fukushima.lg.jp/sec/36490a/suisanjouhou04.html> |
| 福島県 小名浜港アクアマリン前 | onahama-aquamarine-e8 | 一部禁止 | 公式 | 2026年5月19日更新（釣りマップ）、2026年9月14日更新（港のルール） | <https://www.pref.fukushima.lg.jp/sec/41400a/turieriamap.html> <https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html> <https://www.pref.fukushima.lg.jp/site/infra/onahama-p.html> |
| 福島県 いわき市夏井川河口左岸 | iwaki-natsuigawa-left-a12 | 一部禁止 | 公式 | 立入規制は2024年4月1日更新、漁業調整規則は2020年12月1日更新 | <https://www.pref.fukushima.lg.jp/sec/16035b/kisei-natsuigawa.html> <https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html> <https://www.pref.fukushima.lg.jp/sec/36490a/suisanjouhou04.html> |
| 福島県 いわき市小名浜港2号埠頭 | onahama-nigo-wharf-a12 | 一部禁止 | 公式 | 2026年5月19日更新（釣りマップ）、2025年12月1日更新（車両対策） | <https://www.pref.fukushima.lg.jp/sec/41400a/turieriamap.html> <https://www.pref.fukushima.lg.jp/sec/41400a/syaryoutaisaku.html> <https://www.pref.fukushima.lg.jp/sec/41400a/port-rule.html> |
| 福島県 いわき市鮫川河口サーフ | iwaki-samegawa-surf-a12 | 一部禁止 | 公式 | 2020年12月1日更新 | <https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html> <https://www.pref.fukushima.lg.jp/sec/36490a/suisanjouhou04.html> |
| 福島県 いわき市夏井川河口右岸 | iwaki-natsuigawa-right-a13 | 一部禁止 | 公式 | 立入規制は2024年4月1日更新、漁業調整規則は2020年12月1日更新 | <https://www.pref.fukushima.lg.jp/sec/16035b/kisei-natsuigawa.html> <https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html> <https://www.pref.fukushima.lg.jp/sec/36490a/suisanjouhou04.html> |
| 福島県 いわき市小名浜港アクアマリン裏堤防 | iwaki-onahama-aquamarine-back-a13 | 一部禁止 | 公式 | 2026年5月19日更新（釣りマップ）、2026年9月14日更新（港のルール） | <https://www.pref.fukushima.lg.jp/sec/41400a/turieriamap.html> <https://www.pref.fukushima.lg.jp/site/infra/onahama-p.html> <https://jafmate.jp/drive/sp_20240717.html> |
| 福島県 新田川河口 | nittakawa-kakou-e8 | 一部禁止 | 公式 | 2020年12月1日更新 | <https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html> <https://www.pref.fukushima.lg.jp/sec/36490a/suisanjouhou04.html> |
| 福島県 浪江町請戸川河口 | namie-ukedo-river-a11 | 一部禁止 | 公式 | 2020-12-01更新 | <https://www.pref.fukushima.lg.jp/sec/36490a/gyogyoukisoku47.html> <https://www.pref.fukushima.lg.jp/sec/36490a/suisanjouhou04.html> |
| 福島県 相馬港 | soma-port | 一部禁止 | 公式 | 看板設置の文書は2020年8月18日、釣りマップは2025年6月13日更新、立入禁止マップは2025年7月29日更新 | <https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf> <https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html> <https://www.pref.fukushima.lg.jp/sec/41045b/kaigankikenmap.html> |
| 福島県 原釜尾浜漁港 | harakama-obama-gyokou6 | 一部禁止 | 公式 | 看板設置の文書は2020年8月18日、釣りマップは2025年6月13日更新、立入禁止マップは2025年7月29日更新 | <https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf> <https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html> <https://hama-angler.com/archives/38130> |
| 福島県 松川浦 | matsukawa-ura6 | 一部禁止 | 公式 | 看板設置の文書は2020年8月18日、釣りマップは2025年6月13日更新、立入禁止マップは2025年7月29日更新 | <https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf> <https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html> <https://www.pref.fukushima.lg.jp/uploaded/attachment/521107.pdf> |
| 福島県 相馬原釜漁港 | soma-haranokama-e8 | 全面禁止 | 未確認情報 | 看板設置の文書は2020年8月18日、釣りマップは2025年6月13日更新、立入禁止マップは2025年7月29日更新 | <https://hama-angler.com/archives/38130> <https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf> <https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html> |
| 福島県 相馬港5号埠頭 | soma-kou-5gou-futou | 一部禁止 | 公式 | 看板設置の文書は2020年8月18日、釣りマップは2025年6月13日更新、立入禁止マップは2025年7月29日更新 | <https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf> <https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html> <https://iko-yo.net/facilities/52881> |
| 福島県 相馬港尾浜堤防 | soma-obama-breakwater-a10 | 一部禁止 | 公式 | 看板設置の文書は2020年8月18日、釣りマップは2025年6月13日更新、立入禁止マップは2025年7月29日更新 | <https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf> <https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html> <https://hama-angler.com/archives/38130> |
| 福島県 相馬港・松川浦 | soma-ko-matsukawa | 一部禁止 | 公式 | 看板設置の文書は2020年8月18日、釣りマップは2025年6月13日更新、立入禁止マップは2025年7月29日更新 | <https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf> <https://www.pref.fukushima.lg.jp/sec/41390a/soumakoumatsukawaurafishingarea.html> <https://www.pref.fukushima.lg.jp/sec/41045b/kaigankikenmap.html> |
| 福島県 相馬港外堤防 | soma-outer-breakwater-a11 | 全面禁止 | 未確認情報 | 看板設置の文書は2020年8月18日、釣りマップは2025年6月13日更新、立入禁止マップは2025年7月29日更新 | <https://hama-angler.com/archives/38130> <https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf> <https://www.pref.fukushima.lg.jp/sec/41045b/kaigankikenmap.html> |
| 福島県 相馬市原釜港北堤防 | soma-harakama-north-breakwater-a13 | 全面禁止 | 未確認情報 | 立入禁止マップは2025年7月29日更新、事故の文書は2022年7月 | <https://hama-angler.com/archives/38130> <https://www.pref.fukushima.lg.jp/sec/41045b/kaigankikenmap.html> <https://www.pref.fukushima.lg.jp/uploaded/attachment/521107.pdf> |
| 福島県 相馬市原釜漁港外堤防 | soma-harakama-outer-a12 | 全面禁止 | 未確認情報 | 看板設置の文書は2020年8月18日、釣りマップは2025年6月13日更新、立入禁止マップは2025年7月29日更新 | <https://hama-angler.com/archives/38130> <https://www.pref.fukushima.lg.jp/sec/41045b/kaigankikenmap.html> <https://www.pref.fukushima.lg.jp/uploaded/attachment/462005.pdf> |
| 秋田県 子吉川河口 | koyoshigawa-river-a11 | 釣り方・魚種の制限 | 公式 | 2024年3月発行 | <https://www.pref.akita.lg.jp/uploads/public/archive_0000066119_00/秋田川釣りガイド.pdf> |
| 秋田県 雄物川河口 | omonogawa-kakou6 | 釣り方・魚種の制限 | 公式 | 2024年3月発行 | <https://www.pref.akita.lg.jp/uploads/public/archive_0000066119_00/秋田川釣りガイド.pdf> |
| 秋田県 秋田港土崎港湾 | akita-tsuchizaki-wharf-a12 | 一部禁止 | 公式 | 2020年8月と2021年7月 | <https://www.pa.thr.mlit.go.jp/akita/090/210701_01.pdf> <https://www.pa.thr.mlit.go.jp/akita/100/CONT000000000000006267.pdf> <https://uosoku.com/home/touhoku/akita/akitako/> |
| 秋田県 秋田市雄物川河口右岸 | akita-omono-right-a13 | 釣り方・魚種の制限 | 公式 | 2024年3月発行 | <https://www.pref.akita.lg.jp/uploads/public/archive_0000066119_00/秋田川釣りガイド.pdf> |
| 秋田県 能代市米代川河口右岸 | noshiro-yoneshiro-right-a12 | 釣り方・魚種の制限 | 公式 | 2024年3月発行 | <https://www.pref.akita.lg.jp/uploads/public/archive_0000066119_00/秋田川釣りガイド.pdf> |
| 茨城県 常陸那珂港 | hitachinaka-kou | 全面禁止 | 未確認情報 | 釣りサイトは2026年12月更新 | <https://bonjourphoto.yokohama/ibaraki-fishing-prohibited-areas.html> <https://hama-angler.com/archives/34615> <https://www.pref.ibaraki.jp/doboku/ibako/hoanntaisaku.html> |
| 茨城県 那珂川河口 | nakagawa-kakou-ibaraki6 | 釣り方・魚種の制限 | 公式 | 2019-02-25更新 | <https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/leasure/sake.html> |
| 茨城県 波崎新港 | hasaki-shinkou | 一部禁止 | 公式 | 2026-12-14更新 | <https://www.pref.ibaraki.jp/doboku/kako/tsuri.html> <https://fishcast.jp/spots/hasaki-shinko> <https://bonjourphoto.yokohama/hasaki-gyoko-shinko.html> |
| 茨城県 鹿島灘サーフ | kashimanada-surf | 一部禁止 | 公式 | 2026-06-04更新 | <https://www.pref.ibaraki.jp/doboku/kasen/coast/070000.html> <https://www.pref.ibaraki.jp/doboku/kasen/kanri/kaiganpato.html> |
| 茨城県 波崎漁港 | hasaki-gyokou6 | 一部禁止 | 公式 | 2026-12-14更新 | <https://www.pref.ibaraki.jp/doboku/kako/tsuri.html> <https://bonjourphoto.yokohama/hasaki-gyoko-shinko.html> |
| 茨城県 神栖市日川浜 | kamisu-nikkawahama6 | 一部禁止 | 公式 | 2026-06-04更新 | <https://www.pref.ibaraki.jp/doboku/kasen/coast/070000.html> <https://www.pref.ibaraki.jp/doboku/kasen/kanri/kaiganpato.html> <https://fishcast.jp/restrictions/ibaraki> |
| 茨城県 鹿島サーフ | kashima-surf-e8 | 一部禁止 | 公式 | 2026-06-04更新 | <https://www.pref.ibaraki.jp/doboku/kasen/coast/070000.html> <https://www.pref.ibaraki.jp/doboku/kasen/kanri/kaiganpato.html> |
| 長崎県 男女群島 | danjo-gunto | 一部禁止 | 未確認情報 | 不明 | <https://mobile.wbsj.org/activity/conservation/habitat-conservation/iba/iba-kyusyu/iba-143_danjyogunto/> <https://www.miraisasebo.com/> <https://www.rinya.maff.go.jp/kyusyu/keikaku/hogorin/shinrin_seibutsu/dannjyogunntou.html> |
| 青森県 奥入瀬川河口 | oirasegawa-kakou | 釣り方・魚種の制限 | 公式 | 2026-09-09（委員会指示）、2026-05-20（遊漁規則） | <https://www.pref.aomori.lg.jp/kenhou/files/20260909b0080.pdf> <https://www.pref.aomori.lg.jp/soshiki/kaiku/r8-kaiku-iinnkaisiji00.html> <https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/files/20260520kouji.pdf> |
| 青森県 高瀬川河口 | takasegawa-kakou-misawa | 一部禁止 | 公式 | 不明 | <https://www.mlit.go.jp/river/basic_info/jigyo_keikaku/gaiyou/seibi/pdf/takase-4.pdf> |
| 青森県 鰺ヶ沢町赤石川河口 | ajigasawa-akaishigawa-river-a12 | 釣り方・魚種の制限 | 公式 | 2026年9月9日(令和8年度の指示) | <https://www.pref.aomori.lg.jp/kenhou/files/20260909b0080.pdf> <https://www.pref.aomori.lg.jp/soshiki/kaiku/files/kiseizuseibu.pdf> |
| 青森県 八戸港沖堤防（新井田川河口） | hachinohe-niida-river-a13 | 釣り方・魚種の制限 | 公式 | 2026年9月9日(令和8年度の指示) | <https://www.pref.aomori.lg.jp/kenhou/files/20260909b0080.pdf> <https://www.pref.aomori.lg.jp/soshiki/kaiku/files/kiseizutoubu.pdf> |
| 青森県 青森港堤川河口 | aomori-tsutsumigawa-kakou6 | 一部禁止 | 公式 | 2014年7月10日(FAQ)、2020年10月27日(港湾施設の利用) | <https://www.pref.aomori.lg.jp/soshiki/kendo/ao-kokan/port-FAQ.html> <https://www.pref.aomori.lg.jp/soshiki/kendo/ao-kokan/port-09-riyou.html> |
| 青森県 今別漁港 | imabetsu-gyokou6 | 釣り方・魚種の制限 | 公式 | 2026年3月4日 | <https://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf> <https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html> |
| 静岡県 初島堤防 | hatsushima-breakwater | 一部禁止 | 未確認情報 | 2022年10月20日(TSURI HACK) | <https://tsurihack.com/738> <https://tsuriba.info/spot/76> |
| 静岡県 戸田漁港 | heda-gyokou | 一部禁止 | 未確認情報 | 2022年10月20日(TSURI HACK) | <https://tsurihack.com/2741> <https://fish-beginner.com/heda> |
| 静岡県 松崎漁港 | matsuzaki-gyokou | 一部禁止 | 未確認情報 | 2026年9月(開放の発表資料) | <https://prtimes.jp/main/html/rd/p/000000001.000190204.html> <https://bunshun.jp/articles/-/83083> <https://fish-beginner.com/nishiizu-matsuzaki> |
| 静岡県 富士川河口 | fujikawa-kakou | 一部禁止 | 公式 | 2025年1月10日改正の現行規則 | <https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/028/135/r6gyogyoutyousei_kisoku_kaisei.pdf> <https://www.city.fuji.shizuoka.jp/documents/4652/fujikawadeturiwosuruminasamahe.pdf> |
| 静岡県 戸田港堤防 | heda-ko-teibo | 一部禁止 | 未確認情報 | 2022年10月20日(TSURI HACK) | <https://tsurihack.com/2741> <https://fish-beginner.com/heda> |
| 静岡県 清水港 | shimizu-port | 一部禁止 | 公式 | 2026年12月11日(静岡市のページ) | <https://www.mlit.go.jp/kowan/content/002026827.pdf> <https://www.city.shizuoka.lg.jp/s2431/s004730.html> <https://fishingoody.com/shimizu-port-fishing/> |
| 静岡県 由比漁港 | yui-gyokou-shizuoka | 一部禁止 | 未確認情報 | 2022年10月20日(TSURI HACK) | <https://tsurihack.com/2581> <https://tsurihack.com/2581/2> <https://tokyo360photo.com/yui-port-fishing> |
| 静岡県 初島港 | hatsushima-kou | 一部禁止 | 未確認情報 | 2022年10月20日(TSURI HACK) | <https://tsurihack.com/738> <https://tsuriba.info/spot/76> |
| 静岡県 松崎港 | matsuzaki-port | 一部禁止 | 未確認情報 | 2026年9月(開放の発表資料) | <https://prtimes.jp/main/html/rd/p/000000001.000190204.html> <https://bunshun.jp/articles/-/83083> <https://fish-beginner.com/nishiizu-matsuzaki> |
| 香川県 高松港 | takamatsu-kou-w6 | 一部禁止 | 公式 | 2026年11月28日 | <https://www.pref.kagawa.lg.jp/takamatsukokanri/port_takamatsu/kisou2nd3rd.html> <https://pukutaku.com/4804/> <https://goofish.jp/spot/kagawa/takamatsu/sunport.php> |
| 香川県 高松港玉藻防波堤 | takamatsu-tamamo-breakwater | 一部禁止 | 公式 | 2026年11月28日 | <https://www.pref.kagawa.lg.jp/takamatsukokanri/port_takamatsu/kisou2nd3rd.html> <https://pukutaku.com/4804/> <https://uosoku.com/home/sikoku/kagawa/takamatu/> |
| 高知県 室戸・室津港 | murotsu-kou-kochi-w6 | 一部禁止 | 公式 | 2022年6月 | <https://www.pa.skr.mlit.go.jp/kouchi/C/pdf/r04/mr-tsuri03.pdf> |
| 鳥取県 日野川河口 | hinogawa-kakou-w7 | 一部禁止 | 公式 | 不明(2026年12月時点の県のページ) | <https://www.pref.tottori.lg.jp/305750.htm> <https://www.pref.tottori.lg.jp/305500.htm> |
| 鳥取県 天神川河口 | tenjingawa-kakou | 一部禁止 | 公式 | 不明(2026年12月時点の県のページ) | <https://www.pref.tottori.lg.jp/305750.htm> <https://www.pref.tottori.lg.jp/305500.htm> |
| 鳥取県 浦富海岸 | uradome-kaigan-w5 | 釣り方・魚種の制限 | 公式 | 2024年3月28日(公園計画書) | <https://www.env.go.jp/park/content/000305055.pdf> <https://www.env.go.jp/press/files/jp/23853.pdf> |
| 鹿児島県 鴨池港 | kamoike-kou | 一部禁止 | 公式 | 2026年3月10日(鹿児島県) | <https://www.pref.kagoshima.jp/ak13/chiiki/kagoshima/kiban/documents/miokuri.html> <https://www.city.kagoshima.lg.jp/seisanryutu/shisetsu/kanko/017.html> <https://uosoku.com/home/kyuu/kagoshima/kamoikek/> |

## 外した場所と理由

| 釣り場 | slug | 理由 |
|---|---|---|
| 佐賀県 佐賀市・嘉瀬川河口 | saga-kasegawa-kakou-s8 | 別の場所の話。登録住所の『大和町大字川上』だけが禁止区域と重なっており、住所のほうが河口と合っていない。 |
| 兵庫県 浜坂漁港東防波堤 | hamasaka-higashi-bouhatei | 別の場所（東京・若洲海浜公園）の話を取り違えたもの。浜坂の禁止を示す情報は見つからない。 |
| 兵庫県 明石市役所裏ベランダ（中崎展望広場） | akashi-nakasaki-beranda | 隣の大蔵海岸公園の護岸の話で、この釣り場では2026年10月も釣りが続いている。 |
| 兵庫県 生穂漁港 | ikuho-gyoko | 隣の別の釣り場（生穂新島）の話。新島の釣り場を登録しているなら、そちらに付けるべき情報。 |
| 兵庫県 日和山海岸 | hiyoriyama-kaigan-k8 | 指定された動植物の採取の話で、この釣り場の釣りの可否とは関係が薄い。 |
| 北海道 留萌市黄金岬 | rumoi-kogane-misaki-a13 | 2009年の措置で今の根拠が見つからない。岬での釣り自体の禁止でもない。 |
| 和歌山県 勝浦港・築地 | katsuura-kou-tsukiji | 同じ名前の別の港（千葉県勝浦市の勝浦港）の話を取り違えたもの。那智勝浦町の勝浦港について釣り禁止や立入禁止を示す情報は、検索しても見つかりませんでした。 |
| 宮城県 塩釜市浦戸桂島磯 | shiogama-urato-katsurashima-rocky-a13 | 同じ『浦戸』という地名の別の場所（高知県の浦戸湾）の話を取り違えたもの。桂島の磯について釣り禁止を示す情報は、検索しても見つかりませんでした。 |
| 富山県 射水市・新湊漁港 | shinminato-gyokou-e8 | 東隣の富山新港の決まりで、新湊漁港は県の釣り禁止区域図の対象に入っていない。 |
| 富山県 氷見漁港 | himi-gyokou-toyama | 「立ち入り禁止の場所がある」という2021年の記事だけで、どこが禁止かの記載がなく、公式の案内も見つからない。 |
| 岡山県 岡山市岡山港（新岡山港） | okayama-shinko | 根拠のページの施設一覧に岡山港の岸壁がなく、別の港の区域の話。釣りの禁止の記述もない。 |
| 島根県 多古鼻 | takonohana-shimane-w6 | 沖の定置網の周り（網から200m以内）の決まりで、岸や磯からの釣りの可否とは関係が薄い。県の案内PDFも今のURLでは開けなかった。 |
| 愛媛県 日振島・喜路港 | hiburijima-kiro-a11 | 別の島（御五神島）の規制で、日振島の喜路港には当たらない。 |
| 東京都 多摩川河口 | tamagawa-kakko6 | 大田区の案内は堤防の散策者向けの一般的な注意で、釣りの可否や場所の特定がない。国交省の資料は耕作地とゴルフの対策で釣りと関係がない。2026年の検索でも釣り禁止の公表は見つからなかった |
| 東京都 羽田空港周辺・多摩川河口 | haneda-tamagawa-kakou-a13 | 大田区の案内は堤防の散策者向けの一般的な注意で、釣りの可否や場所の特定がない。国交省の資料は耕作地とゴルフの対策で釣りと関係がない。2026年の検索でも釣り禁止の公表は見つからなかった |
| 沖縄県 宮古島・下地島空港周辺 | miyako-shimoji-airport | 車両の通行止めだけで、釣りの可否と関係ない。釣り禁止の公表は検索でも見つからなかった |
| 沖縄県 白保海岸 | shiraho-kaigan-a11 | 規制の対象はサンゴと観賞用の熱帯魚で、タマンなど一般の釣りの対象魚や釣りの行為は制限されていない |
| 石川県 七尾港 | nanao-port | 地震直後の古い立入禁止図が根拠で、その後に主な岸壁の復旧が終わっている。今の立入禁止や釣り禁止の根拠は見つからない。 |
| 石川県 禄剛埼灯台下磯 | rokkosaki-iso-e8 | 釣り禁止の根拠がない。元の指摘も保護区であることからの推測だった。 |
| 石川県 七尾港 府中埠頭 | nanao-ko-fuchu-futo | 地震直後の古い資料だけが根拠で、今も立入禁止だという根拠が見つからない。解除を直接示す資料も見つかっていない。 |
| 石川県 七尾港矢田新埠頭 | nanao-yatashin-wharf | さん橋は復旧済み。第二東岸壁の「利用不可」は船の利用についての表で、復旧の目標は2026年3月ごろだった。今の立入禁止や釣り禁止の根拠は見つからない。 |
| 神奈川県 三崎港・花暮岸壁 | misakikou-hanagure-a9 | 禁止とされるのは港内の別の場所。花暮岸壁の立入禁止は2020年のコロナ対策で、今も続くという根拠はない。 |
| 神奈川県 長井漁港 | nagai-gyokou | 釣り禁止の根拠が元のページにもなく、管理者の横須賀市のページにも見つからない。 |
| 神奈川県 うらり前岸壁 | urari-mae | 禁止とされるのは港内の別の場所で、うらり前の岸壁が禁止だという根拠がない。旧魚市場がどこを指すかは記事では分からない。 |
| 神奈川県 金沢八景・野島公園 | kanazawa-hakkei-nojima-a11 | 隣にある別の公園（海の公園）の規制で、野島公園には当たらない。 |
| 神奈川県 大磯海岸（照ヶ崎） | oiso-terugasaki | 隣の大磯港の規制で、照ヶ崎海岸には当たらない。岩場に近づかないようにという記述は撮影サイトだけで、釣り禁止ではない。 |
| 神奈川県 湘南港北緑地広場 | shonan-ko-kita-ryokuchi | 隣のヨットハーバー内の規制で、北緑地広場には当たらない。 |
| 福岡県 博多湾・奈多海岸 | nata-kaigan-w6 | 釣り禁止とされているのは隣の奈多漁港の東側防波堤で、この砂浜ではない。砂浜については夏の日中の釣りを控えるよう釣りサイトが呼びかけているだけで、禁止の根拠は見つからない。 |
| 福島県 いわき市三崎漁港 | iwaki-misaki-port-a11 | 根拠は小名浜港の決まりで、この釣り場が港の区域に入ると確かめられない。三崎漁港という名前の漁港自体が市や県の資料に見つからないため、禁止の表示より先に、釣り場の実在と場所の確認が必要。 |
| 福島県 相馬市松川浦大州海岸 | soma-matsukawa-oosu-beach-a13 | 別の場所（相馬港と松川浦漁港の港湾施設）の規制で、砂浜の大洲海岸には当たらない。大洲海岸の釣り禁止や立入禁止を示す情報も見つからなかった |
| 静岡県 三保灯台下護岸 | miho-todai-shita | 別の場所の話。注意書きは清水港ドリームプラザ前のもので、三保灯台下に当たらない。 |
| 静岡県 清水港（三保半島） | shimizu-kou-miho | 別の場所の話。注意書きは清水港ドリームプラザ前のもので、三保側に当たらない。 |
| 香川県 高松市・大的場海岸護岸 | takamatsu-omatoba-kaigan | 別の場所の話。禁止区域はサンポート高松のもので、大的場海岸の市の案内に釣りの制限はない。 |
| 高知県 中土佐・上ノ加江港 | kaminokae-kou-w6 | 漁業体験のための漁協内の取り決めの紹介で、一般の岸釣りを禁じる記述がない。 |
| 鳥取県 鳥取港西防波堤 | tottori-kou-nishi-bouhatei-w7 | 元の根拠は別の港（新潟港）の西防波堤の話だった。鳥取港に立入禁止の防波堤があるという2016年の報道はあるが、この防波堤が当たるかを確かめられない。 |

## 次に見直すとき気をつけること

| slug | 内容 |
|---|---|
| owase-ko-teibo | 2022年の記事で、その後の変更は確認できていない。 |
| owase-kou-k8 | 2022年の記事で、その後の変更は確認できていない。 |
| amanohashidate-monju-a11 | 京都府の公園ページ（2026年3月更新）には、小天橋の阿蘇海側は魚釣り等にも利用されているという紹介文が残っており、記述が食い違う。 |
| amanohashidate-nishi-gogan-a9 | 京都府の公園ページ（2026年3月更新）には、小天橋の阿蘇海側は魚釣り等にも利用されているという紹介文が残っており、記述が食い違う。 |
| amanohashidate-asokai | 京都府の公園ページ（2026年3月更新）には、小天橋の阿蘇海側は魚釣り等にも利用されているという紹介文が残っており、記述が食い違う。 |
| amanohashidate-k8 | 京都府の公園ページ（2026年3月更新）には、小天橋の阿蘇海側は魚釣り等にも利用されているという紹介文が残っており、記述が食い違う。 |
| karatsu-kou-w6 | 2012年の告示で、その後の区域の変更は確認できていない。 |
| azure-maiko | 全面解除の発表は、2026年度の記者発表一覧（2026年12月初めの時点）に見当たらない。国の委員会資料では令和8年度まで対策工事の予定で、区域が順次変わる可能性がある。 |
| akashi-okura-coast | 全面解除の発表は、2026年度の記者発表一覧（2026年12月初めの時点）に見当たらない。 |
| okura-kaigan-gogan-a12 | 全面解除の発表は、2026年度の記者発表一覧（2026年12月初めの時点）に見当たらない。国の委員会資料では令和8年度まで対策工事の予定で、区域が順次変わる可能性がある。 |
| ashiyahama-k8 | エリア分けは協議中とされ、今後変わる可能性がある。 |
| mashike-port | 案内に日付がないが、管理者の期限のない案内で、解除の情報は見つからない。 |
| matsubu-gyokou | 2021年から2022年ごろの情報が中心です。松部漁港を『全面開放中』とする別の釣りサイト（FISH ON!）もあり、今の状況は現地の表示で確かめる必要があります。 |
| makuhari-no-hama6 | 突堤の情報は2021年のもので、その後の変更は確認できていません。 |
| kushimoto-ko-add5 | 2023年の大会前に作られた資料です。工事による立入禁止は終わっている可能性があるため、説明に入れていません。 |
| tsurumi-hantou-saiki-w6 | 委員会の指示は1年ごとに更新されるため、2027年4月以降は確かめ直しが必要です。 |
| kaizuka-artificial-island | 立入禁止の範囲は2021年の記事によるものです。 |
| sukematsu-wharf | 府の案内ページの更新は2019年ですが、告示は今の例規集に載っています。 |
| sukenatsu-futou-gogan-a12 | 府の案内ページの更新は2019年ですが、告示は今の例規集に載っています。 |
| yamamoto-isohama-e8 | 看板の情報は2021年、釣り禁止を伝える記事は2024年のものです。解除の情報は見つかっていませんが、今の状況は現地で確かめる必要があります。 |
| yamamoto-isohama-port-a13 | 看板の情報は2021年、釣り禁止を伝える記事は2024年のものです。解除の情報は見つかっていませんが、今の状況は現地で確かめる必要があります。 |
| shiraishijima-okayama-w6 | 読めた委員会指示（令和3年度第1号）の有効期間は令和6年12月31日まで。後継の指示は確認できていない。ただし県のルールのページは今も掲載中で、2026年1月16日更新の県の遊漁案内からもこのルールに案内している。 |
| kasaoka-shiraishijima-port | 読めた委員会指示（令和3年度第1号）の有効期間は令和6年12月31日まで。後継の指示は確認できていない。ただし県のルールのページは今も掲載中で、2026年1月16日更新の県の遊漁案内からもこのルールに案内している。 |
| hinomisaki-kou-c8 | ページに日付はないが、県による恒久的な案内。 |
| hamada-port | ページに更新日の記載がない。県の現行の案内として扱った。 |
| yoshinogawa-kakou-itano-a11 | 資料に作成年の記載がない。堰の前後の採捕禁止は、県の現行の案内（令和8年漁期の記載あり）でも第十堰などについて続いている。 |
| matsushige-kyuyoshinogawa-w6 | 資料に作成年の記載がない。堰の前後の採捕禁止は、県の現行の案内（令和8年漁期の記載あり）でも第十堰などについて続いている。 |
| yoshinogawa-kakou-w6 | 資料に作成年の記載がない。堰の前後の採捕禁止は、県の現行の案内（令和8年漁期の記載あり）でも第十堰などについて続いている。 |
| sado-ogi-port | 2022年の記事で、今のフェンスの状況は未確認 |
| ooi-futo-chuo6 | ルアー禁止は2021年の二次情報だけで、公式ページには記載がない |
| okinawa-nago-port-bulk | 2019年の報道で、今の禁止区域と釣り場の状況は未確認 |
| nago-gyoko | 2019年の報道で、今の禁止区域と釣り場の状況は未確認 |
| yomitan-port | 根拠の記事は2019年6月。解除の情報は見つからず、その後の状況は未確認。 |
| misaki-fishing-port | 禁止場所の記述は2017年7月のもの。県東部漁港事務所のページに釣りの案内はなく、今も同じかは未確認。 |
| oiso-fishing-port | 投げ釣りやまき餌、ルアーの禁止は2014年施行の利用ルールによる。町の今のページ本文には書かれていない。 |
| sakawagawa-river | 河口部の委員会指示は2026年12月31日まで。2027年の更新は要確認。2026年だけアユの期限が10月31日まで延びている。 |
| ashiya-gyoko-teibo-fukuoka | 「全域が釣り禁止」の記述は2018年の資料。魚釣施設の開設後に施設以外の場所がどう扱われているかを明記した今の公式ページは見つからなかった。県の案内は開設前のもので、開設日は「予定」と書かれている（2026年11月16日の県の発表では施設は完成済み）。 |
| ashiya-gyokou-fukuoka-w6 | 「全域が釣り禁止」の記述は2018年の資料。魚釣施設の開設後に施設以外の場所がどう扱われているかを明記した今の公式ページは見つからなかった。県の案内は開設前のもので、開設日は「予定」と書かれている（2026年11月16日の県の発表では施設は完成済み）。 |
| hiagari-kou-s8 | 資料に回答日の記載がない。日明の岸壁を名指しした文ではなく、市の港湾施設全体についての回答。 |
| nata-port-fukuoka | 4年前の記事で、今の範囲は確かめられていない。 |
| shingu-port-fukuoka | 4年前の記事で、今も立入禁止かは公式には確かめられていない。 |
| shingu-port-breakwater | 4年前の記事で、今も立入禁止かは公式には確かめられていない。 |
| ashiya-kou-fukuoka | 「全域が釣り禁止」の記述は2018年の資料。魚釣施設の開設後に施設以外の場所がどう扱われているかを明記した今の公式ページは見つからなかった。県の案内は開設前のもので、開設日は「予定」と書かれている（2026年11月16日の県の発表では施設は完成済み）。 |
| iwaki-shinmaiko6 | 漁業調整規則のページは2020年12月1日の更新だが、県の恒久的な規則の案内で、2024年2月更新の県の遊漁ページからも案内されている。 立入規制の区域は図で示されていて、砂浜のどこまで含むかは読み取れなかった。 |
| samegawa-kakou6 | 漁業調整規則のページは2020年12月1日の更新だが、県の恒久的な規則の案内で、2024年2月更新の県の遊漁ページからも案内されている。 |
| natsuigawa-kakou-e8 | 漁業調整規則のページは2020年12月1日の更新だが、県の恒久的な規則の案内で、2024年2月更新の県の遊漁ページからも案内されている。 立入規制の区域は図で示されていて、左岸と右岸のどこまで含むかは読み取れなかった。 |
| iwaki-natsuigawa-left-a12 | 漁業調整規則のページは2020年12月1日の更新だが、県の恒久的な規則の案内で、2024年2月更新の県の遊漁ページからも案内されている。 立入規制の区域は図で示されていて、左岸と右岸のどこまで含むかは読み取れなかった。 |
| iwaki-samegawa-surf-a12 | 漁業調整規則のページは2020年12月1日の更新だが、県の恒久的な規則の案内で、2024年2月更新の県の遊漁ページからも案内されている。 |
| iwaki-natsuigawa-right-a13 | 漁業調整規則のページは2020年12月1日の更新だが、県の恒久的な規則の案内で、2024年2月更新の県の遊漁ページからも案内されている。 立入規制の区域は図で示されていて、左岸と右岸のどこまで含むかは読み取れなかった。 |
| iwaki-onahama-aquamarine-back-a13 | マップの図は色分けを読み取れておらず、「裏堤防」と指定区域の細かい境目は確かめられていない。 |
| nittakawa-kakou-e8 | 漁業調整規則のページは2020年12月1日の更新だが、県の恒久的な規則の案内で、2024年2月更新の県の遊漁ページからも案内されている。 |
| namie-ukedo-river-a11 | ページは2020年12月更新。恒久的な規則の案内で、解除や改正の案内は見つからなかった。町のサケの有効利用調査（町公認のサケ釣り）も休止中とある（2018年のページ） |
| soma-port | 区域の考え方を書いた文書は2020年。2025年更新の県の釣りマップが今も3区分を示しているので有効と判断。マップの色分けは画像のため自分では読めていない |
| harakama-obama-gyokou6 | 区域の考え方を書いた文書は2020年。2025年更新の県の釣りマップが今も3区分を示しているので有効と判断。マップの色分けは画像のため自分では読めていない |
| matsukawa-ura6 | 区域の考え方を書いた文書は2020年。2025年更新の県の釣りマップが今も3区分を示しているので有効と判断。マップの色分けは画像のため自分では読めていない |
| soma-haranokama-e8 | 区域の考え方を書いた文書は2020年。2025年更新の県の釣りマップが今も3区分を示しているので有効と判断。マップの色分けは画像のため自分では読めていない |
| soma-kou-5gou-futou | 区域の考え方を書いた文書は2020年。2025年更新の県の釣りマップが今も3区分を示しているので有効と判断。マップの色分けは画像のため自分では読めていない |
| soma-obama-breakwater-a10 | 区域の考え方を書いた文書は2020年。2025年更新の県の釣りマップが今も3区分を示しているので有効と判断。マップの色分けは画像のため自分では読めていない |
| soma-ko-matsukawa | 区域の考え方を書いた文書は2020年。2025年更新の県の釣りマップが今も3区分を示しているので有効と判断。マップの色分けは画像のため自分では読めていない |
| soma-outer-breakwater-a11 | 区域の考え方を書いた文書は2020年。2025年更新の県の釣りマップが今も3区分を示しているので有効と判断。マップの色分けは画像のため自分では読めていない |
| soma-harakama-north-breakwater-a13 | 区域の考え方を書いた文書は2020年。2025年更新の県の釣りマップが今も3区分を示しているので有効と判断。マップの色分けは画像のため自分では読めていない |
| soma-harakama-outer-a12 | 区域の考え方を書いた文書は2020年。2025年更新の県の釣りマップが今も3区分を示しているので有効と判断。マップの色分けは画像のため自分では読めていない |
| omonogawa-kakou6 | 登録されている住所（土崎港西）と緯度経度は秋田港のあたりで、今の雄物川の河口とずれている可能性がある |
| akita-tsuchizaki-wharf-a12 | 公式資料は2020年と2021年。2026年も開放が続いていることは釣りサイトの告知で確認した |
| noshiro-yoneshiro-right-a12 | 今の紹介文は3月から6月のサクラマスをすすめていて、この規制と食い違う。資料の海面の欄は「ます」とだけ書かれ、サクラマスを含むとの明記はない |
| hitachinaka-kou | 県のページは今の内容を確認できなかった |
| nakagawa-kakou-ibaraki6 | ページは2019年2月更新。恒久的な規則の案内で、解除の情報は見つからなかった |
| danjo-gunto | 野鳥の会のページは古い内容を含むとみられ、日付が不明 |
| oirasegawa-kakou | サケの指示は毎年出し直される（2025年9月、2026年9月に発出）。2027年の秋は新しい指示を確かめる必要がある。登録の住所（十和田市奥瀬）は河口の場所と合っていない |
| takasegawa-kakou-misawa | 資料の作成年を本文で確認できず、古い計画書の可能性がある。射爆撃場の訓練水域は令和6から7年度の防衛省資料にもあり、施設は今も使われている。 |
| ajigasawa-akaishigawa-river-a12 | 指示は年度ごとに出る。来季の期間は2027年秋の指示で確かめる必要がある。 |
| hachinohe-niida-river-a13 | 指示は年度ごとに出る。沖堤防への立ち入りの可否は公式の記載を見つけられなかった。 |
| aomori-tsutsumigawa-kakou6 | 釣り禁止を書いたFAQは2014年のページ。立入制限は2020年更新のページでも続いており、解除の案内は見つからなかった。 |
| hatsushima-breakwater | TSURI HACKは2022年10月の更新。もう1件は掲載時期がはっきりしない。 |
| heda-gyokou | TSURI HACKは2022年10月の更新、イシグロの記事も2022年ごろの内容。2022年2月からの工事による立入禁止は、今も続くか不明なので表示に入れていない。 |
| matsuzaki-gyokou | 旧港の外向き堤防と内向き護岸の情報は2023年7月の釣りサイトの記事。 |
| fujikawa-kakou | 富士市の案内は年の記載がないが、期間と区域は現行の県規則と一致した。 |
| heda-ko-teibo | TSURI HACKは2022年10月の更新、イシグロの記事も2022年ごろの内容。2022年2月からの工事による立入禁止は、今も続くか不明なので表示に入れていない。 |
| shimizu-port | 公式資料に「普段は立入禁止」と直接書いた文はなく、保安区域の開放という記述と開催日の案内から読み取った。 |
| yui-gyokou-shizuoka | どちらも2022年の記事。 |
| hatsushima-kou | TSURI HACKは2022年10月の更新。もう1件は掲載時期がはっきりしない。 |
| matsuzaki-port | 旧港の外向き堤防と内向き護岸の情報は2023年7月の釣りサイトの記事。 |
| takamatsu-kou-w6 | 禁止区域の地図は画像を開けなかった。釣りができる場所の範囲は2023年の釣りサイトの情報による。 |
| takamatsu-tamamo-breakwater | 禁止区域の地図は画像を開けなかった。防波堤で釣りができるという点は釣りサイトの情報による。 |
| hinogawa-kakou-w7 | 県のページに更新日の記載はない。川側の区域図は開いていない。 |
| tenjingawa-kakou | 県のページに更新日の記載はない。川側の区域図は開いていない。 |
| kamoike-kou | 県のページは船の見送り客への案内で、鴨池港の堤防まで全面禁止かどうかは確かめられない。 |

## 208か所の外で見つかった、港は禁止なのに登録のない場所（未対応）

次の8か所は、同じ港のほかの場所に禁止の登録があるのに、個別の確認がまだのもの。開放中の場所もありうる。

- 酒田北港（sakata-kitakou）
- 酒田・酒田北港（sakata-kitako）
- 酒田本港（sakata-honko）
- 酒田本港防波堤（sakata-honkou-bouhatei-e8）
- 酒田本港埠頭（sakata-honko-wharf-a10）
- 酒田北港緑地（sakata-kitako-ryokuchi-a11）
- 鼠ヶ関漁港・南堤防（nezugaseki-minami-a9）
- 直江津港第3東防波堤（naoetsu-daisan-higashi-teibo）
