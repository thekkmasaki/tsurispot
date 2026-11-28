# 釣り禁止の表示の統一（2026-11-28）

西浦漁港で、立入禁止の告知が本文の中だけにあり、警告バナーが出ていなかった（ユーザー指摘）。
本文・ルール欄にだけ書かれていた具体的な立入禁止・釣り禁止を洗い出し（全スポット中、施設ルールや「高波時は立入禁止」など一般的な注意を除いた27件）、1件ずつ根拠を調べた。

- official: 管理者・自治体の公式で確認 → 通常の警告バナー
- unofficial: 公式は未確認だが具体的な二次情報あり → 同じバナーに「未確認情報」と表示（`basis: "unofficial"`）
- not_found: 根拠なし → バナーなし（坂田港）

堺・大浜埠頭は、堺泉北港の府の立入制限区域の告示に大浜5号岸壁が含まれるため追加した。

| slug | 判定 | 範囲 | 出典 |
|---|---|---|---|
| katsuura-port | unofficial | partial | https://tsuritasu.com/diary_katsuuragyokou_ban_20240320/ https://tsuribaannai.com/katsuurafishingport/ https://www.anahazetaro.com/entry/2024/12/20/000000 https://a-libertyblog.com/katsuura-gyoko-fishing-guide-new/ |
| katsuura-suminawa-breakwater | unofficial | partial | https://tsuritasu.com/diary_katsuuragyokou_ban_20240320/ https://tsuribaannai.com/katsuurafishingport/ https://www.anahazetaro.com/entry/2024/12/20/000000 |
| katsuura-kou-e8 | unofficial | partial | https://tsuritasu.com/diary_katsuuragyokou_ban_20240320/ https://tsuribaannai.com/katsuurafishingport/ https://tsurimap.net/chiba/katsuurakou |
| choshi-port | unofficial | partial | https://anglers.jp/areas/3367 https://tsuriyoho.com/port/choshi-gyokou https://jpcmap.com/fishing/map/chiba/sotobou/kurohae-port https://fish-on-search.jp/fishing-spot/kurohae-harbor/ |
| choshi-gaiko | unofficial | partial | https://anglers.jp/areas/3367 https://tsuriyoho.com/port/choshi-gyokou https://tsuribaannai.com/tyoshioutsidefishingport/ |
| choshi-soto-boutei-e8 | unofficial | partial | https://anglers.jp/areas/3367 https://tsuriyoho.com/port/choshi-gyokou |
| choshi-marina-teibo | unofficial | partial | https://tsurimap.net/chiba/choshi-marina-teibou https://fish-on-search.jp/fishing-spot/choshi-marina/ https://fishing.nabeconblog.com/chiba-07-tyoushimarina/ https://www.gyonet.jp/place/kanto/chiba/2/4112.html |
| shimonoseki-port | unofficial | partial | https://www.turi-search.jp/2018/09/14/%E4%B8%8B%E9%96%A2%E5%B8%82-%E5%8D%97%E9%A2%A8%E6%B3%8A%E6%B8%AF/ https://fishcast.jp/restrictions/yamaguchi https://tsuriyoho.com/port/shimonoseki-kou |
| hikoshima-hayatomari-w6 | unofficial | partial | https://www.turi-search.jp/2018/09/14/%E4%B8%8B%E9%96%A2%E5%B8%82-%E5%8D%97%E9%A2%A8%E6%B3%8A%E6%B8%AF/ https://fishcast.jp/restrictions/yamaguchi http://d-tako0701.cocolog-nifty.com/blog/2017/10/post-82aa.html |
| bandakou | not_found | partial | https://bonjourphoto.yokohama/point-chiba.html https://fish-on-search.jp/feature/tsuriba/close/ https://fishing-port.jp/fishingpordetail/banda/ |
| nishiura-gyoko-teibo-fukuoka | unofficial | partial | https://fishhook-line.com/2026/08/19/%E6%82%B2%E5%A0%B1-%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%EF%BC%9F%E7%A6%8F%E5%B2%A1%E5%B8%82%E5%86%85%E3%81%A7%E3%82%82%E5%B1%88%E6%8C%87%E3%81%AE%E4%BA%BA%E6%B0%97%E6%BC%81%E6%B8%AF%E3%81%AB/ https://fukuoka-leapup.jp/city/202507.59018 https://plaza.rakuten.co.jp/uchounotawagoto/diary/202608120000/ |
| mera-gyokou-shizuoka | official | partial | https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/040/189/meragyokoushinnsuishisetsu.pdf https://tsuribaannai.com/merafishport/ https://uosoku.com/home/tokai/shizuoka/izu/mera/ |
| sado-himezu-gyokou | official | partial | https://www.pref.niigata.lg.jp/sec/gyoko/kaihouturiba.html https://www.pref.niigata.lg.jp/sec/gyoko/turi-raihousya.html |
| tomakomai-nishi-port | official | partial | https://www.jptmk.com/040citizens/05keepoff.html |
| oiso-port-west-breakwater | official | partial | https://www.town.oiso.kanagawa.jp/soshiki/sangyokankoubu/sangyo/tanto/oisoko/1358496911892.html https://hama-angler.com/archives/38118 |
| otomi-oohato | unofficial | full | https://wakasa-takahama.jp/2024037382/ https://wakasa-takahama.jp/2024047672/ https://tsuritasu.com/diary_otomiohato_ban_20240320/ https://canpblog.com/2026/02/25/%E3%80%902026%E5%B9%B4%E6%9C%80%E6%96%B0%E3%80%91%E9%9F%B3%E6%B5%B7%E5%A4%A7%E6%B3%A2%E6%AD%A2%E3%81%AF%E9%87%A3%E3%82%8A%E7%A6%81%E6%AD%A2%E3%83%BB%E9%96%89%E9%8E%96%E4%B8%AD%EF%BC%81%E7%A6%8F/ |
| nishinomiyahama | official | partial | https://web.pref.hyogo.lg.jp/org/amagasakikokanri/documents/nishinomiya.pdf https://tsuriba-navi.com/nishinomiya_caisson/ https://tsurikatsu.com/6511/ |
| shioya-gyoko | unofficial | partial | https://fishcast.jp/restrictions/hyogo https://fishingnavi-kansai.com/shioya-fishing-point-underwater/ https://tsuriba-navi.com/shioya-gyoko/ |
| maiko-gyoko | unofficial | partial | https://lifewak.com/nishimaiko/ https://lifewak.com/kobe-nishimaiko/ https://tsuriba-navi.com/%E3%80%902025%E5%B9%B4%E6%9C%80%E6%96%B0%E6%83%85%E5%A0%B1%E3%80%91%E5%A4%A7%E8%94%B5%E6%B5%B7%E5%B2%B8%E3%83%BB%E8%88%9E%E5%AD%90%E5%85%AC%E5%9C%92%E3%83%BB%E3%82%A2%E3%82%B8%E3%83%A5%E3%83%BC/ |
| minato-ko-minamiawaji | unofficial | partial | https://hyougo-awajisima.okaturitai.com/4awajishima-nishi/05minato/ |
| ine-gyoko | unofficial | partial | https://tsuriyoho.com/port/ine-gyokou https://kitakinki-turiba-navi.com/inegyokou/ https://www.ine-kankou.jp/first |
| okinawa-naha-migusuku-bulk | unofficial | partial | https://turido.net/migusuku/ https://fukase-fishing-info.com/fishing-point-01/ https://tokyo360photo.com/miegusuku-harbor |
| chigasaki-headland | unofficial | partial | https://tsuribaannai.com/chigasakiheadland/ https://turiba.tokyo/2021/06/19/chigasaki-hedland-fishing/ https://tokyo360photo.com/chigasaki-coast-fishing |
| numazu-port | unofficial | partial | https://ameblo.jp/salt-angler1990/entry-12427661120.html https://suzuki-shounika.com/fishing-prohibited-at-numazu-port/ https://fishcast.jp/spots/numazu-port |
| sakai-senboku-port | official | partial | https://www.pref.osaka.lg.jp/houbun/reiki/reiki_honbun/k201RG00001270.html https://www.pref.osaka.lg.jp/o150010010/kowan/bousai-kikikanri/hoantaisaku.html https://jpcmap.com/fishing/map/osaka/senshu/sakai-senboku-port |
| hakata-wharf | unofficial | partial | https://tsuritai.com/hakatawan/chuoufuto/ https://yumuya-brog.com/hakatahutou20260914/ https://fukuoka-leapup.jp/city/202407.34117 |
| tateyama-jieitai-breakwater | unofficial | full | https://tsuricast.jp/chiba/uchibo/tateyama/tateyama-jieitai-breakwater https://news.yahoo.co.jp/articles/95ab588812a315f67a3376b792533867e92f538d https://jpcmap.com/fishing/map/chiba/nanbou/tateyama-embankment https://www.pref.chiba.lg.jp/kouwan/press/2024/documents/press-r6tsuribunka.pdf |
