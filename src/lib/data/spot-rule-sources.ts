import type { SpotRules } from "@/types";

/**
 * 釣り方の禁止（rules）に付ける、公式の出典。
 *
 * rules には出典の欄が無く、県別の釣りルールで370件が「出典未記載」と出ていた（2027-01-01）。
 * 1件ずつ管理者・自治体・漁協の案内を読み、確かめられたものだけを載せる。公式の言い方とずれていた表示は label で言い直した。
 * 公式で見つからなかったもの・読めなかったものは docs/fishing-ban-pref/rule-sources.md の一覧にある。
 */
export interface RuleSource {
  /** 禁止・制限の短い言い方 */
  label?: string;
  /** だれが、どう決めているか */
  detail?: string;
  sourceUrls?: string[];
  /** 公式と食い違っていた印の直し（undefined は「分からない」に戻す） */
  rules?: Partial<SpotRules>;
}

export const RULE_SOURCES_CONFIRMED_AT = "2027-01-01";

export const spotRuleSources: Record<string, RuleSource> = {
  // 神奈川県
  // 本牧海づり施設
  "honmoku-fishing": {
    label: "営業時間外（夜）は釣りができない",
    detail: "横浜市の海づり施設です。開いている時間だけ入って釣りができ、夜は閉まります。時間は季節で変わります。",
    sourceUrls: ["https://yokohama-fishingpiers.jp/honmoku/user-guide/"],
  },
  // 管理釣り場フィッシュオン王禅寺
  "fish-on-ozenji": {
    label: "コマセ（撒き餌）は禁止",
    detail: "管理者の釣りのルールで、ルアー・フライ池ではコマセ類と集魚剤が使えません。エサ釣りは練り餌が禁止です。",
    sourceUrls: ["https://www.fishon-oz.jp/guide/", "https://www.fishon-oz.jp/information/"],
  },
  // 磯子海づり施設
  "isogo-sea-fishing-facility": {
    label: "営業時間外（夜）は釣りができない",
    detail: "横浜市の海づり施設です。開いている時間だけ入って釣りができ、夜は閉まります。時間は季節で変わります。",
    sourceUrls: ["https://yokohama-fishingpiers.jp/isogo/user-guide/"],
  },
  // 大黒海づり施設
  "daikoku-fishing-facility": {
    label: "営業時間外（夜）は釣りができない",
    detail: "横浜市の海づり施設です。4〜10月は6〜19時、11〜2月は7〜17時、3月は6〜18時だけ利用できます。",
    sourceUrls: ["https://yokohama-fishingpiers.jp/daikoku/facility-guide/?index=2"],
  },
  // 金沢水際線緑地（旧福浦岸壁）
  "kanazawa-suisaisen-ryokuchi": {
    label: "投げ釣り（竿を振る釣り）は禁止",
    detail: "横浜市の緑地です。歩く人や漁業者の安全のため、竿を振ったり仕掛けを投げたりする釣りを禁止しています。",
    sourceUrls: ["https://www.city.yokohama.lg.jp/kanko-bunka/minato/taikan/asobu/spot/kz-suisaisenryokuchi.html"],
  },
  "umi-no-koen": { rules: { nightFishing: undefined } }, // 海の公園
  // ふれーゆ裏
  "fureyu-ura": {
    label: "投げ釣りは禁止",
    detail: "横浜市のプロムナードです。竿を振りかぶるなど、まわりの人に危険な投げ釣りを禁止しています。",
    sourceUrls: ["https://www.city.yokohama.lg.jp/kanko-bunka/minato/taikan/asobu/spot/promenade/suehiro.html"],
  },
  // リヴァスポット早戸
  "kanagawa-revaspot-hayato": {
    label: "エサ・ワーム・集魚材は禁止",
    detail: "管理者の利用案内で、ルアー・フライ・テンカラ専用です。エサやワーム、集魚材は使えません。",
    sourceUrls: ["https://www.hayatogawa.com/guide.php"],
  },
  // 中津川マス釣場
  "kanagawa-aikawa-nakatsugawa-masu-tsuriba": {
    label: "ルアー・フライ釣りは禁止",
    detail: "中津川漁協のマス釣場です。エサ釣りだけで、1人に竿1本・針1本と決めています。",
    sourceUrls: ["https://www.nakatugawa-gyokyou.jp/pdf/turibaryoukinR6.pdf", "https://www.nakatugawa-gyokyou.jp/ffnakatugawa.html"],
  },
  // うらたんざわ渓流釣場
  "kanagawa-sagamihara-uratanzawa-keiryu-tsuriba": {
    label: "エサ釣りは禁止",
    detail: "管理者の注意事項で、エサ釣りと引っ掛け釣りを禁止しています。フライ専用の区間もあります。",
    sourceUrls: ["https://uratanzawa.com/precaution/", "https://uratanzawa.com"],
  },
  // 丹沢ヤドリキY.G.L.スポーツフィッシングエリア
  "kanagawa-matsuda-tanzawa-yadoriki-ygl": {
    label: "エサ釣りは禁止",
    detail: "フライ・ルアー・テンカラの釣り場です。エサ釣りをしたい人は隣のます釣場へ、と案内しています。",
    sourceUrls: ["https://www.ygl.jp/regulations.html"],
  },
  // 足柄キャスティングエリア
  "kanagawa-minamiashigara-ashigara-casting-area": {
    label: "エサ・集魚材・ワームは禁止",
    detail: "管理者の遊戯ルールで、エサや集魚材、ワームなどを使えないと決めています。",
    sourceUrls: ["https://www.ashigara-ca.com/aca/rule", "https://www.ashigara-ca.com/aca/business-info"],
  },
  "akatsuki-futo-park": { rules: { nightFishing: undefined } }, // 暁ふ頭公園
  // 東京都
  // お台場海浜公園
  "odaiba-seaside-park": {
    label: "投げ釣り・投げるルアー・まき餌は禁止",
    detail: "東京港埠頭の案内です。投げ釣りと投げるルアー、撒き餌が禁止で、釣りは指定された場所だけです。",
    sourceUrls: ["https://www.tptc.co.jp/park/01_02/fishing"],
  },
  // 東海ふ頭公園
  "tokai-futo-kouen": {
    label: "投げ釣りは禁止",
    detail: "都の海上公園では、仕掛けを振りかぶったり横に振ったりして投げる釣りが禁止されています。",
    sourceUrls: ["https://www.tptc.co.jp/cms/park/pages/park/03_09/camp/tsurimanners.pdf", "https://seaside-park.jp/question"],
  },
  // 東京港野鳥公園
  "tokyo-ko-yacho6": {
    label: "生きものの採取は禁止・夜は閉園",
    detail: "都の野鳥公園です。園内は生きものを採ることが禁止で、開園は9時から17時（11〜1月は16時30分）までです。",
    sourceUrls: ["https://www.kouwan.metro.tokyo.lg.jp/kanko/12_kaijokouen_yatyou_202404.pdf"],
  },
  // 氷川国際ます釣場
  "tokyo-okutama-hikawa-kokusai-masu-tsuriba": {
    label: "ルアー釣りは冬の専用エリアだけ",
    detail: "ルアー釣りは2026年3月末で終了です。別のお知らせで、12月から2月末は一部をルアー専用として開けるとあります。",
    sourceUrls: ["https://www.okutamas.co.jp/kokusai/", "https://www.okutamas.co.jp/kokusai/price/"],
  },
  // 千葉県
  // 館山港（館山夕日桟橋）
  "tateyama-port": {
    label: "上投げ・横投げ・まき餌の散布は禁止",
    detail: "館山市のルールです。投げるのは下投げだけです。コマセはカゴに入れたものに限り使え、まき餌は禁止です。",
    sourceUrls: ["https://www.city.tateyama.chiba.jp/minato/page100352.html", "https://www.city.tateyama.chiba.jp/files/300396571.pdf"],
  },
  // 市原海釣り施設（オリジナルメーカー海づり公園）
  "ichihara-sea-fishing": {
    label: "危険な投げ釣り・営業時間外は禁止",
    detail: "市原市の海づり施設です。危険な投げ釣りは禁止です。4〜10月は6〜19時、11〜3月は7〜17時だけ利用できます。",
    sourceUrls: ["https://ichihara-umizuri.com/guide/"],
  },
  // 木更津沖堤防
  "kisarazu-oki-teibo": {
    label: "クロダイのコマセ釣りは禁止",
    detail: "渡船の宮川丸の案内です。堤防でのクロダイのコマセ釣りは禁止です。2026年末の渡船は6時から16時30分までです。",
    sourceUrls: ["https://www.miyagawamaru.co.jp/tosen.html", "https://www.miyagawamaru.co.jp/tosen-2.html", "https://www.miyagawamaru.co.jp/89993.html"],
  },
  // Y's garden(ワイズガーデン)
  "chiba-ichihara-ys-garden": {
    label: "撒き餌・集魚剤は禁止",
    detail: "管理者の利用規約で、撒き餌と集魚剤、ワームや毛鉤などを禁止しています。",
    sourceUrls: ["https://sites.google.com/view/yg-ichihara/利用規約", "https://sites.google.com/view/yg-ichihara"],
  },
  // 釣パラダイス
  "chiba-sammu-tsuri-paradise": {
    label: "練りエサ以外のエサ・集魚剤は禁止",
    detail: "管理者のルールです。コイ釣りで使えるのは練りエサだけです。後付けの集魚剤も使えません。",
    sourceUrls: ["https://www.tsuripara.com/regulation", "https://www.tsuripara.com/priceinformation"],
  },
  // ウォルトンガーデン
  "chiba-narita-walton-garden": {
    label: "ルアー・フライ以外の釣りは禁止",
    detail: "管理者のルールで、ルアーとフライだけの釣り場です。土日祝はフライの場所が限られます。",
    sourceUrls: ["https://www.waltongarden.net/"],
  },
  // 埼玉県
  // 円良田湖
  "tsurutako-herabuna": {
    label: "へら鮒釣り以外（ルアー等）は禁止",
    detail: "寄居町観光協会の案内です。へら鮒釣り専用で、14時30分以降は釣りができません。",
    sourceUrls: ["https://yorii-kanko.jp/tuburatako.html"],
  },
  // フィッシングステージ彩の国
  "saitama-kawajima-fishing-stage-sainokuni": {
    label: "エサ・ワーム・集魚材は禁止",
    detail: "管理者のルールでルアー専用です。エサやワーム、集魚材を使った釣りは禁止です。",
    sourceUrls: ["https://fs-sainokuni.jp/"],
  },
  // ウォーターパーク長瀞 フィッシングエリア
  "saitama-minano-waterpark-nagatoro-fishing-area": {
    label: "ルアー・フライ区のエサ釣りは禁止",
    detail: "管理者のルールです。ルアー・フライ区ではエサ釣りと集魚材が禁止です。エサ釣りは家族向けの釣り場でできます。",
    sourceUrls: ["https://waterpark.jp/fishing/"],
  },
  // 多摩湖駅前フィッシングエリア
  "saitama-tokorozawa-tamako-ekimae-fishing-area": {
    label: "コマセ（撒き餌）・集魚剤は禁止",
    detail: "管理者のレギュレーションで、コマセ類と集魚剤を禁止しています。エサの持ち込みもできません。",
    sourceUrls: ["https://www.s-fishingarea.com/regulation/"],
  },
  // 伊古の里フイッシングパーク
  "saitama-namegawa-ikonosato-fishing-park": {
    label: "ワーム・集魚剤は禁止",
    detail: "管理者のルールで、ワームや集魚剤、毛付きルアーなどが禁止されています。",
    sourceUrls: ["https://www.ikonosato.jp/pg132.html"],
  },
  // トラウトオン!入川
  "saitama-chichibu-trout-on-irikawa": {
    label: "ルアー・フライ区のエサ釣りは禁止",
    detail: "管理者の禁止事項です。エサ釣りとルアー・フライは区間が分かれ、別の区間での釣りはできません。",
    sourceUrls: ["https://www.trout-irikawa.jp/guide/", "https://www.trout-irikawa.jp/charge/"],
  },
  // 秩父フライフィールド
  "saitama-chichibu-fly-field": {
    label: "フライ・テンカラ以外の釣りは禁止",
    detail: "秩父漁協の釣場です。フライとテンカラ専用で、釣った魚は放す決まりです。完全予約制です。",
    sourceUrls: ["https://gyokyou.com/cff"],
  },
  // 加須はなさき水上公園 マス釣り
  "saitama-kazo-hanasaki-suijo-koen-masu-tsuri": {
    label: "エサ・集魚剤・ワームは禁止（一部可）",
    detail: "公園の利用規約です。エサ釣り用の一画のほかは、エサと集魚剤、ワームが使えません。",
    sourceUrls: ["https://www.parks.or.jp/kazohanasaki/guide/files/031/000031/att_0001027.pdf", "https://www.parks.or.jp/kazohanasaki/guide/000/000031.html"],
  },
  // 茨城県
  // 霞ヶ浦
  "kasumigaura-tsuri": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県の霞ヶ浦・北浦の漁業調整規則で、まき餌を使う釣りが禁止されています。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/kasui/contents/tsuriqa.html", "https://www.pref.ibaraki.jp/nourinsuisan/kasui/contents/ruleandmanner.html", "https://www.pref.ibaraki.jp/somu/somu/hosei/cont/reiki_int/reiki_honbun/o400RG00002066.html"],
  },
  // 那珂湊港（那珂湊漁港）
  "nakaminato-ko-add2": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 日立港（日立会瀬港）
  "hitachi-ko-aise": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 会瀬港
  "ose-kou": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 大津港
  "otsu-kou-ibaraki": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 高萩港
  "takahagi-kou": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 河原子漁港
  "kawarago-gyokou": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 大津漁港
  "ootsu-gyokou-ibaraki6": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 阿字ヶ浦港
  "ajigaura-kou": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 大洗サンビーチサーフ
  "oarai-sunbeach-surf": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html", "https://www.pref.ibaraki.jp/doboku/ibako/okoku/index.html", "https://www.oarai-info.jp/essay/postid_3529/"],
  },
  // 河原子港
  "kawarago-kou": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 那珂湊港おさかな市場前
  "nakaminato-osakana-ichiba6": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 北茨城平潟漁港
  "kitaibaraki-hirakata6": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 河原子海岸
  "kawarago-kaigan-e8": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 大洗海岸サーフ
  "oarai-kaigan-surf-e8": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html", "https://www.pref.ibaraki.jp/doboku/ibako/okoku/index.html"],
  },
  // 鹿島灘サーフ（大竹海岸）
  "kashimanada-otake-surf-a10": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 那珂湊おさかな市場前堤防
  "nakaminato-osakana-ichiba-a12": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 小美玉・霞ヶ浦南岸
  "omitama-kasumigaura-south-a13": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県の霞ヶ浦・北浦の漁業調整規則で、まき餌を使う釣りが禁止されています。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/kasui/contents/tsuriqa.html", "https://www.pref.ibaraki.jp/nourinsuisan/kasui/contents/ruleandmanner.html", "https://www.pref.ibaraki.jp/somu/somu/hosei/cont/reiki_int/reiki_honbun/o400RG00002066.html"],
  },
  // 東海村・豊岡海岸
  "tokai-toyooka-kaigan-a13": {
    label: "コマセ（撒き餌）は禁止",
    detail: "茨城県のルールです。岸からのまき餌釣りは県が認めた2か所だけで、ここは含まれません。",
    sourceUrls: ["https://www.pref.ibaraki.jp/nourinsuisan/gyosei/chosei/documents/makie.html"],
  },
  // 高萩ふれあいの里フィッシングエリア
  "ibaraki-takahagi-fureainosato-fishing-area": {
    label: "ルアー・フライ池の餌釣りは禁止",
    detail: "管理者のルールです。ルアー・フライの池では餌釣りとワームが禁止です。餌釣り用の池は別にあります。",
    sourceUrls: ["https://takahagifureainosato.web.fc2.com/kanturi.html"],
  },
  // TABIMASU BASE
  "ibaraki-takahagi-tabimasu-base": {
    label: "エサ釣り・ワームは禁止",
    detail: "管理者のルールで、エサ釣りとワームなどの柔らかいルアーを禁止しています。",
    sourceUrls: ["https://select-type.com/s/tabimasu_base_yanagisawa"],
  },
  // レジャーパークかさま
  "ibaraki-kasama-leisure-park-kasama": {
    label: "エサ釣り・集魚材は禁止",
    detail: "管理者のルールで、使えるのはルアーとフライだけです。エサ釣りと集魚材は禁止です。",
    sourceUrls: ["https://www.leisure-park-kasama.jp/facility-info.html", "https://www.leisure-park-kasama.jp/sales-info.html"],
  },
  // ミッドクリークフィッシングエリア
  "ibaraki-ishioka-midcreek-fishing-area": {
    label: "餌・ワーム・集魚剤は禁止",
    detail: "管理者のレギュレーションで、餌とワーム、集魚剤を禁止しています。",
    sourceUrls: ["https://midcreek.jp/regulation.html", "https://midcreek.jp/about.html"],
  },
  // フィッシングパーク つくば園
  "ibaraki-ishioka-fishing-park-tsukubaen": {
    label: "餌・ワームは禁止",
    detail: "管理者のルールで、ルアーの池では餌とワーム、ラバージグが使えません。",
    sourceUrls: ["https://tsukuba-en.jp/free/fishing"],
  },
  // 栃木県
  // キングフィッシャー
  "tochigi-kingfisher": {
    label: "餌釣りは禁止",
    detail: "管理者のルールでルアー専用です。餌釣りは禁止されています。",
    sourceUrls: ["https://kingfisher-tochigi.com/spot", "https://kingfisher-tochigi.com/price/"],
  },
  // 加賀フィッシングエリア
  "tochigi-kaga-fishing-area": {
    label: "餌釣り・まき餌は禁止",
    detail: "管理者のレギュレーションで、餌釣りとまき餌、テンカラ、集魚剤を禁止しています。",
    sourceUrls: ["https://kaga-fishingarea.jp/regulation/"],
  },
  // 湯ノ湖
  "yunoko-tsuri6": {
    label: "撒き餌・サビキは禁止",
    detail: "管理する漁協連合会日光支所の決まりです。撒き餌と寄せ餌、サビキ仕掛けが禁止されています。",
    sourceUrls: ["https://www.naisuimen.or.jp/nikko/fishing/regulations.html", "https://www.naisuimen.or.jp/nikko/fishing/fee.html"],
  },
  // 鬼怒川フィッシングエリア
  "tochigi-utsunomiya-kinugawa-fishing-area": {
    label: "ルアー・フライ以外・集魚材は禁止",
    detail: "鬼怒川漁協の規則で、釣り方はルアーとフライに限ります。ワームや集魚材は禁止です。",
    sourceUrls: ["https://www.kinugawa-gyokyou.com/fa/ryoukin/index.html", "https://www.kinugawa-gyokyou.com/fa/index.html"],
  },
  // アウトドアヴィレッジ発光路の森フィッシングエリア
  "tochigi-kanuma-hokkoji-no-mori-fishing-area": {
    label: "エサ釣り・集魚剤は禁止",
    detail: "発光路の森の公式ルールです。釣り方はルアー・フライ・テンカラだけで、エサ釣りや引っかけ釣りはできません。集魚剤付きのルアー・フライも使えません。",
    sourceUrls: ["https://ov-hokkojinomori-fa.jimdosite.com/%E3%83%AB%E3%83%BC%E3%83%AB/"],
  },
  // 古戸中養魚場
  "tochigi-kanuma-kotochu-yougyojo": {
    label: "ルアー・フライは禁止",
    detail: "古戸中養魚場の公式案内です。1日えさ釣りはエサ専用で、ルアーやフライは使えません。めかた釣りはエサ付きの貸し竿だけです。",
    sourceUrls: ["https://kotochu.com/tsuri2.html", "https://kotochu.com/riyou.html"],
  },
  // 那須高原ルアー・フィールド
  "tochigi-nasu-kogen-lure-field": {
    label: "ルアー以外の釣り・集魚剤は禁止",
    detail: "那須高原ルアー・フィールドの公式ルールです。ルアー専用で、ほかの釣り方はできません。集魚剤も使えません。",
    sourceUrls: ["https://lure-f.jp/rule/", "https://lure-f.jp/ryokin2/"],
  },
  // 蛇尾川フィッシングパーク
  "tochigi-nasushiobara-sabigawa-fishing-park": {
    label: "エサ釣り・集魚剤は禁止",
    detail: "蛇尾川フィッシングパークの公式ルールです。エサ釣り、引っかけ釣り、集魚剤の使用を禁じています。",
    sourceUrls: ["https://sabigawafishingpark.com/ru-ru/", "https://sabigawafishingpark.com/price/"],
  },
  // 片平フィッシングエリア
  "tochigi-nakagawa-katahira-fishing-area": {
    label: "エサ釣りは禁止",
    detail: "片平フィッシングエリアの公式レギュレーションです。1本針のルアーとフライだけで、エサ釣りや引っかけ釣りはできません。",
    sourceUrls: ["https://www.katahirafishingarea.com/レギュレーション/", "https://www.katahirafishingarea.com/"],
  },
  // 菊地養魚場(宮川清流)
  "tochigi-yaita-kikuchi-yougyojo": {
    label: "集魚剤は禁止",
    detail: "菊地養魚場の公式レギュレーションです。ルアー・フライの決まりとして、集魚剤、ソフトルアー、トレーラーの使用を禁じています。",
    sourceUrls: ["https://www.kikuchiyo-goyjo.com/menu_kinshi.html", "https://www.kikuchiyo-goyjo.com/menu_price.html"],
  },
  // 308Club
  "tochigi-yaita-308club": {
    label: "エサ・集魚剤は禁止",
    detail: "308Clubの公式レギュレーションです。エサと集魚剤は使えず、返しのない1本針のルアー・フライで釣ります。",
    sourceUrls: ["https://408club.com/308/"],
  },
  // 尚仁沢アウトドアフィールド
  "tochigi-shioya-shojinzawa-outdoor-field": {
    label: "集魚剤は禁止",
    detail: "尚仁沢アウトドアフィールドの公式案内です。集魚剤、ワーム、トレーラー、置き竿などを禁じています。",
    sourceUrls: ["https://shojinzawa.com/fishing.html"],
  },
  // 東古屋湖
  "tochigi-shioya-higashigoyako": {
    label: "まき餌・寄せ餌は禁止",
    detail: "鬼怒川漁協の東古屋湖の決まりです。まき餌と寄せ餌を固く禁じています。エサ・ルアー・毛針の釣りはできます。",
    sourceUrls: ["https://www.kinugawa-gyokyou.com/higasigoyako/ryoukin/index.html"],
  },
  // ならやま沼漁場
  "tochigi-oyama-narayamanuma-gyojo": {
    label: "釣りはルアー・フライのみ",
    detail: "下都賀漁協の釣り場案内です。釣り方はルアーとフライと書かれています。",
    sourceUrls: ["https://www.shimotsuga-fc.org/narayamanuma.html"],
  },
  // 栃木市総合運動公園 フィッシングフィールド
  "tochigi-tochigishi-sogo-undokoen-fishing-field": {
    label: "エサ釣り・集魚剤は禁止",
    detail: "栃木市総合運動公園の公式ルールです。エサ釣り、引っかけ釣り、テンカラ、ワーム、集魚剤など匂いのするものは使えません。",
    sourceUrls: ["https://tochigi-park.com/content/fishingfield_2026/"],
  },
  // 柏倉フィッシングパーク
  "tochigi-tochigishi-kashiwagura-fishing-park": {
    label: "ルアー池でのエサ使用は禁止",
    detail: "柏倉フィッシングパークの公式案内です。ルアーの釣りではエサ、ワーム、フライ、テンカラが使えません。エサ釣りは別にあります。",
    sourceUrls: ["https://kashiwagurafishingpk.g3.xrea.com/question.html"],
  },
  // 名草釣堀
  "tochigi-ashikaga-nagusa-tsuribori": {
    label: "集魚剤を使うルアーは禁止",
    detail: "名草釣堀の公式案内です。ワームなどのソフトルアーや、集魚剤を使ったルアーを禁じています。エサ釣りはエサ付きの貸し竿です。",
    sourceUrls: ["https://hinata21.com/nagusatsuribori/pond/"],
  },
  // 群馬県
  // 利根川 月夜野エリア
  "tonegawa-tsukiyono": {
    label: "撒き餌釣りは禁止",
    detail: "利根漁協の遊漁規則です。アユの友釣りを除き、撒き餌を使う釣りを漁場の全域で一年中禁じています。",
    sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/691065.pdf"],
  },
  // 奥利根フィッシングパーク
  "okutone-fishing-park": {
    label: "集魚剤は禁止",
    detail: "奥利根フィッシングパークの公式案内です。ルアーもフライも集魚剤の使用を禁じています。",
    sourceUrls: ["http://www7.wind.ne.jp/okutone/index_o.htm"],
  },
  // アングラーズベース赤城山
  "gunma-maebashi-anglers-base-akagiyama": {
    label: "エサ釣り・集魚剤は禁止",
    detail: "アングラーズベース赤城山の公式レギュレーションです。ルアー専用で、釣りエサと集魚剤は使うことも持ち込むこともできません。",
    sourceUrls: ["https://anglers-base.com/釣り場：レギュレーション/"],
  },
  // 宮城アングラーズヴィレッジ
  "gunma-maebashi-miyagi-anglers-village": {
    label: "撒き餌・集魚剤は禁止",
    detail: "宮城アングラーズヴィレッジの公式ルールです。撒きエサ、集魚剤、引っかけ釣りを禁じています。ルアー・フライ池ではエサ釣りもできません。",
    sourceUrls: ["https://anglers-village.com/wp/?page_id=641"],
  },
  // 群馬フィッシングセンター中之沢
  "gunma-maebashi-gunma-fishing-center-nakanosawa": {
    label: "池へエサを撒くのは禁止",
    detail: "群馬フィッシングセンター中之沢のルアー・フライのルールです。エサや小石を撒くこと、池へ投げ込むこと、集魚剤を禁じています。",
    sourceUrls: ["https://gfc.sakura.ne.jp/fishing_rule.htm", "https://gfc.sakura.ne.jp/fishing_price.htm"],
  },
  // フィッシングポイント ベリーズ迦葉山
  "gunma-numata-fishing-point-berrys-kashozan": {
    label: "エサ釣り・集魚剤は禁止",
    detail: "ベリーズ迦葉山の公式ルールです。フライとルアー以外の釣り方はすべて禁止で、集魚剤も使えません。",
    sourceUrls: ["https://www.fp-berrys.net/"],
  },
  // 発知渓流つりセンター
  "gunma-numata-hotchi-keiryu-tsuri-center": {
    label: "ルアー・小魚エサは禁止",
    detail: "発知渓流つりセンターの公式案内です。エサと竿は持ち込めますが、ルアーと小魚を使う釣りはできません。",
    sourceUrls: ["http://tsuri-center.com/charge/index.html"],
  },
  // 東山道公園フィッシングエリア
  "gunma-ota-tosando-koen-fishing-area": {
    label: "エサ釣り・集魚剤は禁止",
    detail: "東山道公園フィッシングエリアの公式ルールです。エサ釣り、引っかけ釣り、テンカラと、集魚剤の使用を禁じています。",
    sourceUrls: ["https://emrp-fishing.com/regulation/"],
  },
  // 神流川 冬季ハコスチ釣り場
  "uenomura-kannagawa-winter-hakosuchi": {
    label: "撒き餌を使う釣りは禁止",
    detail: "上野村漁協の遊漁規則です。撒き餌を使った釣りを、漁協が管理する漁場の全域で一年中禁じています。",
    sourceUrls: ["https://www.pref.gunma.jp/uploaded/attachment/691069.pdf", "https://www.pref.gunma.jp/uploaded/attachment/618367.pdf"],
  },
  // 山梨県
  // フィッシングパーク竜華池
  "yamanashi-kofu-ryugaike-fishing-park": {
    label: "エサ・ソフトルアーは禁止",
    detail: "フィッシングパーク竜華池の公式案内です。エサとソフトルアーの使用を禁じています。ボートや深い立ち込みもできません。",
    sourceUrls: ["https://fishingmarketbear.wixsite.com/ryugaike", "https://fishingmarketbear.wixsite.com/ryugaike/blank"],
  },
  // 日川渓谷レジャーセンター
  "yamanashi-koshu-nikkawa-keikoku-leisure": {
    label: "ルアーなど疑似餌は禁止",
    detail: "日川渓谷レジャーセンターの公式案内です。ルアーなどの疑似餌と、釣った魚を放すことを禁じています。エサはイクラやぶどう虫などです。",
    sourceUrls: ["https://daibosatsu-kankou.com/leisure/"],
  },
  // 長野県
  // 木崎湖
  "kizakiko-nagano": {
    label: "コイやワカサギなどの夜釣りは禁止",
    detail: "木崎湖漁協の遊漁規則です。フナ、コイ、ワカサギ、ウグイなどの釣りができるのは、日の出から日の入りまでです。",
    sourceUrls: ["https://www.pref.nagano.lg.jp/enchiku/sangyo/nogyo/engei-suisan/suisan/documents/28kizakiko.pdf"],
    rules: { chumAllowed: true },
  },
  // フィッシングランド 鹿島槍ガーデン
  "nagano-omachi-kashimayari-garden": {
    label: "エサまき・集魚剤は禁止",
    detail: "鹿島槍ガーデンの公式ルールです。魚を集めるためのエサまきや、集魚剤など匂いのするものをまくことを禁じています。",
    sourceUrls: ["https://kashimayari-garden.com/pages/25/", "https://kashimayari-garden.com/pages/7/"],
  },
  // ながわフィッシングエリア
  "nagano-matsumoto-nagawa-fishing-area": {
    label: "エサ釣りは禁止",
    detail: "ながわフィッシングエリアの公式ルールです。ルアー・フライ・テンカラで釣る場所で、えさ釣りとワームは使えません。川への立ち込みも禁止です。",
    sourceUrls: ["https://www.nagawafishing-area.com/blank-3", "https://www.nagawafishing-area.com/blank-2"],
  },
  // 青木屋(お食事処・釣り堀)
  "nagano-achi-aokiya-tsuribori": {
    label: "ルアー・フライは禁止",
    detail: "青木屋の公式案内です。竿とエサは持ち込めますが、ルアーとフライは使えません。",
    sourceUrls: ["https://aokiya.nagano.jp/fishing", "https://aokiya.nagano.jp/"],
  },
  // 静岡県
  // 熱海港海釣り施設
  "atami-fishing-pier": {
    label: "営業時間外（夜）は釣りができない",
    detail: "熱海港海釣り施設の公式案内です。営業は4〜10月が6時、11〜3月が7時から日没までで、時間外は立入禁止です。",
    sourceUrls: ["https://www5d.biglobe.ne.jp/~atami/"],
  },
  // 浜名湖 新居海釣公園
  "hamanako-arai-umizuri-koen": {
    rules: { nightFishing: undefined },
  },
  // 東山湖フィッシングエリア
  "shizuoka-higashiyamako-fa": {
    label: "釣りはルアー・フライのみ",
    detail: "東山湖フィッシングエリアの公式案内です。ルアーとフライの専用釣り場で、針は返しのない1本針だけです。",
    sourceUrls: ["https://www.higashiyamako.com/info/"],
  },
  // 須川フィッシングパーク(金太郎おさかな本舗)
  "shizuoka-oyama-sukawa-fishing-park": {
    label: "池へのエサの投げ込みは禁止",
    detail: "須川フィッシングパークの公式ルールです。池にエサや石を投げ込むことを禁じています。ルアー釣り場ではエサ釣りと集魚材も使えません。",
    sourceUrls: ["https://www.sukawa.ne.jp/regulation/", "https://www.sukawa.ne.jp/"],
  },
  // 浜名湖フィッシングリゾート
  "shizuoka-hamamatsu-hamanako-fishing-resort": {
    label: "コマセなど集魚剤は禁止",
    detail: "浜名湖フィッシングリゾートのトラウトポンドの決まりです。コマセなどの集魚剤を禁じています。",
    sourceUrls: ["https://www.hamanako-fr.com/regulation/", "https://www.hamanako-fr.com/information/"],
  },
  // 中伊豆フィッシュファーム マス釣り場(ひふみ総合水産)
  "shizuoka-izu-nakaizu-fish-farm": {
    label: "ルアー・フライは禁止",
    detail: "ひふみ総合水産のマス釣り場の公式案内です。エサ釣り専用で、ルアーとフライは使えません。",
    sourceUrls: ["https://izu123.net/fishing"],
  },
  // 富士養鱒漁業協同組合 直営釣り場(猪之頭)
  "shizuoka-fujinomiya-fuji-yoson-inokashira": {
    label: "ルアー・フライは指定エリアのみ",
    detail: "富士養鱒漁協の直営釣り場の公式案内です。ルアーとフライは使える場所が限られています。",
    sourceUrls: ["https://fujiyoson.com/fishingarea"],
  },
  // 米沢池(天竜川漁協 ニジマス釣り池)
  "shizuoka-hamamatsu-tenryu-yonezawa-ike": {
    label: "リール竿・小魚エサは禁止",
    detail: "天竜川漁協の米沢池の案内です。6.3m以下の手竿1本で、リール竿は使えません。エサはイクラやブドウ虫などです。",
    sourceUrls: ["https://tenryu-r-shizuoka.blogspot.com/2026/10/open.html"],
  },
  // 天竜川 ルアー・フライ・テンカラ専用区(冬季)
  "shizuoka-hamamatsu-tenryugawa-winter-lure-fly-area": {
    label: "ルアー・フライ・テンカラ専用",
    detail: "天竜川漁協が決めた冬のニジマスの専用区です。釣り方はルアー・フライ・テンカラです。",
    sourceUrls: ["https://tenryu-r-shizuoka.blogspot.com/2026/10/blog-post.html"],
  },
  // 鮎沢川 冬季キャッチ&リリース区間(鮎沢川漁協)
  "shizuoka-oyama-ayuzawagawa-winter-catch-and-release": {
    label: "ルアー・フライ・テンカラ専用",
    detail: "鮎沢川漁協の冬季キャッチ＆リリース区間の決まりです。竿は1本まで、釣り方はルアー・フライ・テンカラだけです。",
    sourceUrls: ["https://ayuzawagawa.com/", "https://ayuzawagawa.com/images/2026冬季C&R.webp"],
  },
  // 愛知県
  // 北方マス釣り場
  "aichi-kitakata-masu-fishing": {
    label: "釣りはルアーのみ",
    detail: "木曽川漁協の北方の釣り場の公式案内です。ルアー専用の管理釣り場で、冬だけの営業です。",
    sourceUrls: ["https://sites.google.com/view/kitagatakawaturi/"],
  },
  // 日進市総合運動公園 プールフィッシング
  "aichi-nisshin-sogo-undokoen-pool-fishing": {
    label: "ルアー区でエサ・集魚剤は禁止",
    detail: "日進市総合運動公園の公式ルールです。ルアー・フライ区ではエサ釣り、引っかけ釣り、集魚剤など匂いの出るものを禁じています。",
    sourceUrls: ["https://www.nissin-assist.co.jp/sougou/facility/pool-fishing"],
  },
  // 爆釣美浜フィッシングパーク
  "aichi-mihama-bakucho-fishing-park": {
    label: "撒きエサ・疑似餌は禁止",
    detail: "爆釣美浜フィッシングパークの公式の注意事項です。撒きエサ、引っかけ釣り、ルアーなどの疑似餌を禁じています。",
    sourceUrls: ["https://bakuchoumihama.jimdofree.com/料金と注意事項/"],
  },
  // 神越渓谷ます釣り場
  "aichi-toyota-kamikoshi-keikoku-masu-tsuriba": {
    label: "ルアー・フライ場でエサは禁止",
    detail: "神越渓谷ます釣り場の公式案内です。ルアー・フライ場ではエサとワームが、エサ釣り場ではルアー・フライが使えません。",
    sourceUrls: ["https://kamikoshi.ina-ka.com/ryoukin/ryoukin.html"],
  },
  // F&L FISHING AREA 戸神の池
  "aichi-shitara-togami-no-ike": {
    label: "エサ・集魚材・ソフトルアーは禁止",
    detail: "管理者のルールです。生餌や人工の餌、集魚材は使えません。ルアーにも大きさと重さの上限があります。",
    sourceUrls: ["https://togami-ike.sakura.ne.jp/wp/?page_id=77", "https://togami-ike.sakura.ne.jp/wp/?page_id=73"],
  },
  // 段戸湖ルアー・フライ管理釣り場
  "aichi-shitara-dandoko-lure-fly": {
    label: "生エサ・集魚材は禁止",
    detail: "設楽町観光協会の案内で、ソフトルアー・生エサ・集魚材の使用が禁止されています。",
    sourceUrls: ["https://www.kankoshitara.jp/experience/detail/9/"],
  },
  // 岡崎トラウトポンド
  "aichi-okazaki-trout-pond": {
    label: "ルアー・フライ以外の釣りは禁止",
    detail: "ルアーとフライ専用で、釣った魚は全て放す釣り場です。ワーム素材のルアーは使えません。",
    sourceUrls: ["https://www.okazakitroutpond.com/", "https://www.okazakitroutpond.com/ルール-お願い-1"],
  },
  // 岐阜県
  // フィッシング母袋
  "gifu-gujo-fishing-motai": {
    label: "エサ・ワームの釣りは不可",
    detail: "ルアー・フライ・テンカラの釣り場で、エサ釣りの釣り堀ではありません。ジグヘッドとワームは禁止です。",
    sourceUrls: ["https://motai.info/"],
  },
  // 釣りランド つりり瑞浪
  "gifu-mizunami-tsuriland-tsuriri": {
    label: "持ち込みのエサ・ワームは禁止",
    detail: "管理者のルールで、竿とエサは施設が用意したものだけ使えます。ワームも禁止です。",
    sourceUrls: ["https://tsuriri-mizunami.com/fishing-rules/", "https://tsuriri-mizunami.com/usage-guide/"],
  },
  // リバーパークかみやはぎ
  "gifu-ena-river-park-kamiyahagi": {
    label: "エサ釣りは禁止（ルアー池）",
    detail: "管理者のルールです。ルアーの釣り場はルアーだけで、エサ釣りはできません。",
    sourceUrls: ["https://riverparkkamiyahagi.com/service/fishing_lure/"],
  },
  // 月見ヶ原フィッシングセンター
  "gifu-mino-tsukimigahara-fishing-center": {
    label: "ルアー・フライ以外の釣りは禁止",
    detail: "長良川中央漁協の遊漁規則です。横越の特定釣漁場はフライ釣りとルアー釣りだけで、7〜16時に限ります。",
    sourceUrls: ["https://www.pref.gifu.lg.jp/uploaded/attachment/503007.pdf"],
  },
  // 久野川キャッチ＆リリース釣り場
  "gifu-gero-kunogawa-catch-and-release": {
    label: "エサ釣りは禁止",
    detail: "益田川漁協の遊漁規則です。この区間はフライ・テンカラ・ルアーだけで、釣った魚は放します。",
    sourceUrls: ["https://www.pref.gifu.lg.jp/uploaded/attachment/503014.pdf"],
  },
  // クオーレふれあいの里 マス釣り場「アクア・パルコ」
  "gifu-shirakawa-quore-aqua-parco": {
    label: "ルアー・フライ釣りは禁止",
    detail: "施設の案内で、エサ釣りだけができるマス釣り場です。エサはイクラを売っています。",
    sourceUrls: ["https://e-900.com/fish/index.html"],
  },
  // さかなのさと すぎしま
  "gifu-seki-sakananosato-sugishima": {
    label: "エサ・ワームは禁止（ルアー池）",
    detail: "管理者の禁止事項です。ルアー池ではワーム、エサ、トレーラーが使えません。",
    sourceUrls: ["https://sakananosato.com/lure.html"],
  },
  // 三重県
  // 海上釣り堀 和光
  "mie-minamiise-hasamaura-wako": {
    label: "まき餌・ルアー・サビキは禁止",
    detail: "釣り堀のルールで、まき餌とルアー、サビキ釣りが禁止されています。針とエサは自分で用意します。",
    sourceUrls: ["https://fishing-wako.com/%E6%A1%88%E5%86%85%E3%83%BB%E6%96%99%E9%87%91/"],
  },
  // 海上釣り堀 貞丸
  "mie-kihoku-hikimoto-sadamaru": {
    label: "撒き餌・ルアー・サビキは禁止",
    detail: "釣り堀のルールで、撒き餌、サビキ、2本針、ルアーなどが禁止されています。",
    sourceUrls: ["https://sadamaru.net/price/price.html"],
  },
  // 釣り堀 正徳丸
  "mie-kihoku-higashinagashima-syoutokumaru": {
    label: "ルアー・ジグヘッド・集魚器は禁止",
    detail: "釣り堀のルールで、ルアーやジグヘッド、魚を寄せる集魚器が禁止です。貸し切りは撒き餌も控えます。",
    sourceUrls: ["https://syoutokumaru.com/rule/rule.html", "http://www.syoutokumaru.com/"],
  },
  // フィッシングパーク トリトン
  "mie-toba-senga-triton": {
    label: "撒き餌・ルアー・2本針は禁止",
    detail: "釣り放題の貸し切りのルールです。撒き餌とルアー、2本針が禁止されています。",
    sourceUrls: ["https://toba-triton.com/fishing.html"],
  },
  // 大安トラウトレイク
  "mie-inabe-daian-trout-lake": {
    label: "営業時間外（夜）は釣りができない",
    detail: "暗くなってから朝までと夏の休業中は立ち入り禁止です。撒き餌の決まりは書かれていません。",
    sourceUrls: ["https://daiantrout.com/business/"],
  },
  // 松名瀬フィッシングパーク
  "mie-matsusaka-matsunase-fishing-park": {
    label: "撒き餌・ルアー・サビキは禁止",
    detail: "釣り堀のルールで、撒き餌のほか、ルアー、サビキ、疑似餌が禁止されています。",
    sourceUrls: ["https://fishing-park.jp/"],
  },
  // 滋賀県
  // 滋賀県南郷水産センター
  "shiga-otsu-nango-suisan-center": {
    label: "まき餌は禁止（コイ・フナ）",
    detail: "水産センターの案内です。コイとフナの釣り場はまき餌が禁止です。ルアー・フライの釣り場はエサ釣りが禁止です。",
    sourceUrls: ["https://www.suisan-center.com/04parkguide_syousai.html"],
  },
  // ガリバーフィッシングガーデン
  "shiga-takashima-gulliver-fishing-garden": {
    label: "エサ・集魚材・ワームは禁止",
    detail: "管理者のルールで、集魚材とエサ、引っ掛け釣り、ソフトルアーが禁止されています。",
    sourceUrls: ["https://r.goope.jp/gulliverfishing/free/rule", "https://r.goope.jp/gulliverfishing/"],
  },
  // 釣堀りアクア.ヘヴン
  "shiga-otsu-aqua-heaven": {
    label: "集魚剤・ワームは禁止",
    detail: "管理者のルールです。ルアーとフライの釣り場で、集魚剤は禁止です。エサ釣りは小学生以下だけできます。",
    sourceUrls: ["https://www.aqua-heaven.net/"],
  },
  // リバーランズ角川
  "shiga-takashima-riverruns-tsunokawa": {
    label: "営業時間外は釣りができない",
    detail: "フライ・ルアー専用池は営業時間外の立ち入りが禁止です。撒き餌の決まりは書かれていません。",
    sourceUrls: ["https://www.riverruns-tunokawa.net/kinsi.html", "https://www.riverruns-tunokawa.net/charges.html"],
  },
  // 池田養魚場(須谷川イワナ釣場)
  "shiga-higashiomi-ikeda-yogyojo-sudanigawa": {
    label: "ルアー釣りは禁止",
    detail: "管理者の案内です。須谷川の渓流釣り場はルアーが禁止で、テンカラはできます。",
    sourceUrls: ["https://iwanaya.jp/fishing/"],
  },
  // 京都府
  // ハミングバード通天湖
  "kyoto-nantan-hummingbird-tsutenko": {
    label: "エサ釣り・撒き餌は禁止",
    detail: "管理者のルールです。水をきれいに保つため、エサ釣りと撒き餌が禁止です。ソフトルアーも使えません。",
    sourceUrls: ["https://tu-tenko.skr.jp/%e3%83%ab%e3%83%bc%e3%83%ab%e3%83%bb%e3%81%8a%e9%a1%98%e3%81%84/"],
  },
  // 佐々里Fly&Lure特別区
  "kyoto-nantan-miyama-sasari-fly-lure-tokubetsuku": {
    label: "ルアー・フライ以外の釣りは禁止",
    detail: "美山漁協の特別区の決まりです。フライとルアーだけで、釣りができる時間も決まっています。",
    sourceUrls: ["https://sasari.net/regulation.html", "https://sasari.net/"],
  },
  // 大阪府
  // 大阪南港魚つり園
  "osaka-nanko-fishing-park": {
    label: "投げ釣り・営業時間外（夜）は禁止",
    detail: "魚つり園のルールです。4m前後の竿で遠投するエサの投げ釣りが禁止です。ルアーは使えます。",
    sourceUrls: ["https://nankou-uotsuri-en.com/guide/"],
  },
  // とっとパーク小島
  "tottopark-kojima": {
    label: "ダンゴ釣り・営業時間外は禁止",
    detail: "施設の決まりです。紀州釣りやヌカ切りのダンゴ釣り、ヌカ・砂・赤土の使用はできません。",
    sourceUrls: ["https://minnaga.com/totopark/kisoku.html", "https://minnaga.com/totopark/time.html"],
  },
  // 海上釣り堀オーパ!!
  "osaka-misaki-kaijo-tsuribori-opa": {
    label: "まき餌・ルアー・複数針は禁止",
    detail: "釣り堀のルールで、まき餌、ルアー、疑似餌と、2本以上の針が禁止されています。",
    sourceUrls: ["https://tsuribori-opa.com/system.html"],
  },
  // 海上釣堀・田尻
  "osaka-tajiri-kaijo-tsuribori-tajiri": {
    label: "撒き餌・ルアー・複数針は禁止",
    detail: "釣り堀のルールで、撒き餌、紀州だんご、疑似餌、ルアー、2本以上の針が禁止されています。",
    sourceUrls: ["https://www.osaka-tajiri.com/guide/"],
  },
  // FISHING LAND 浜寺公園
  "osaka-sakai-fishing-land-hamadera": {
    label: "コマセ（撒き餌）・集魚剤は禁止",
    detail: "管理者のルールで、コマセ類と集魚剤が禁止です。ルアー・フライの釣り場ではエサも使えません。",
    sourceUrls: ["https://hamadera.fishing-land.net/"],
  },
  // 水藻フィッシングセンター
  "osaka-kaizuka-mizumo-fishing-center": {
    label: "生き餌・角麩・1発は禁止（へら）",
    detail: "ヘラブナ釣りで使えないエサが決まっています。撒き餌の決まりは書かれていません。",
    sourceUrls: ["https://www.mizumofc.com/"],
  },
  // 兵庫県
  // 平磯海づり公園
  "hiraiso-fishing-park": {
    label: "集魚剤・営業時間外（夜）は禁止",
    detail: "海づり公園の決まりです。集魚剤・赤土・ぬかは使えません。投げ釣りは周りを確かめてからならできます。",
    sourceUrls: ["https://kobeumiduri.jp/"],
  },
  // 尼崎市立魚つり公園
  "amagasaki-fishing-park": {
    label: "投げ釣り・ルアー・営業時間外は禁止",
    detail: "魚つり公園の決まりです。危険な投げ釣りとルアー釣りは禁止で、竿釣りと手釣りだけできます。",
    sourceUrls: ["https://amagasaki-uoturikouen.com/guide.html"],
  },
  // 鳴尾浜臨海公園
  "naruo-hama-rinkai": {
    label: "ルアー・危険な投げ釣りは禁止",
    detail: "海づり広場の決まりです。2021年4月からルアー類は使えず、竿釣りと手釣りのほかは禁止です。",
    sourceUrls: ["http://www.naruohama-park.com/umizuri/", "https://www.nishi.or.jp/access/sports/koen/naruohamakita.html"],
  },
  // 淡路じゃのひれアウトドアリゾート フィッシングパーク
  "hyogo-minamiawaji-janohire-fishing-park": {
    label: "撒き餌・ルアー・サビキは禁止",
    detail: "施設のルールで、撒き餌、2本針、サビキ、ルアー釣りが禁止されています。",
    sourceUrls: ["https://janohire.co.jp/play/fishing-park"],
  },
  // 家島 釣り堀 水宝
  "hyogo-himeji-ieshima-tsuribori-suiho": {
    label: "撒き餌・ルアーは禁止",
    detail: "釣り堀の注意点で、撒き餌とルアーが禁止です。竿1本、針1本のエサ釣りだけできます。",
    sourceUrls: ["https://www.suihoh.com/caution.html"],
  },
  // 北田原マス釣り場
  "hyogo-inagawa-kitatawara-masu": {
    label: "3本以上の針・ワームは禁止",
    detail: "管理者のルールで、3本以上の針やダブル・トリプルフック、ワームが禁止です。エサ釣りはできます。",
    sourceUrls: ["https://www.masu.jp/rules.html", "https://www.masu.jp/fees.html"],
  },
  // 小柿渓谷放流釣り場
  "hyogo-sanda-kogaki-keikoku": {
    label: "営業時間外の入川は禁止",
    detail: "釣り場の注意で、営業時間の外は川に入れません。撒き餌の決まりは書かれていません。",
    sourceUrls: ["http://www.eonet.ne.jp/~kogaki-fishing/", "https://www.eonet.ne.jp/~kogaki-fishing/ryokin.htm"],
  },
  // 繁盛ルアーフライエリア
  "hyogo-shiso-hanse-lure-fly-area": {
    label: "ルアー・フライ以外の釣りは禁止",
    detail: "ルアーとフライ専用の釣り場です。返しの無いシングルフックを使う決まりです。",
    sourceUrls: ["https://hanselurefly.wixsite.com/hanse-lurefly", "https://hanselurefly.wixsite.com/hanse-lurefly/釣り場案内-ルール"],
  },
  // 奈良県
  // 天川村ニジマス管理釣場(冬季)
  "nara-tenkawa-nijimasu-kanri-tsuriba": {
    label: "撒き餌・エサ釣りは禁止",
    detail: "天川村漁協のルールです。毛針とルアーだけで、撒き餌と餌釣りは禁止です。釣った魚は放します。",
    sourceUrls: ["https://tenkawagyokyou.jimdofree.com/"],
  },
  // 和歌山県
  // 和歌山マリーナシティ釣り公園
  "marina-city-fishing": {
    label: "営業時間外（夜）は釣りができない",
    detail: "施設の営業は7時から17時までです。投げ釣りを名指しで禁じる文はありません。",
    sourceUrls: ["https://www.marinacity.com/tsuri/"],
  },
  // 和歌山マリーナシティ
  "wakayama-marina-city": {
    label: "営業時間外（夜）は釣りができない",
    detail: "施設の営業は7時から17時までです。投げ釣りを名指しで禁じる文はありません。",
    sourceUrls: ["https://www.marinacity.com/tsuri/"],
  },
  // カタタの釣堀
  "wakayama-shirahama-katata-tsuribori": {
    label: "撒き餌・ルアーは禁止",
    detail: "釣り堀のルールで、撒き餌とルアー（エビングも）が禁止です。つけエサだけ使えます。",
    sourceUrls: ["https://toretore.com/tsuri/price.html"],
  },
  // 根来桜台つりセンター
  "wakayama-iwade-negoro-sakuradai": {
    label: "ルアー・毛針・生き餌は禁止",
    detail: "管理者のルールです。ルアー、毛針、ミミズなどの生き餌が禁止で、パンの浮かし釣りもできません。",
    sourceUrls: ["http://negoro-sakuradai.com/charge", "https://negoro-sakuradai.com/"],
  },
  // 佐賀県
  // フィッシングパークひらの
  "fishing-park-hirano": {
    label: "エサ釣り・ワームは禁止",
    detail: "管理者のルールです。釣り方はルアーとフライだけで、エサ釣り、引っ掛け釣り、ワームが禁止です。",
    sourceUrls: ["https://fishingparkhirano.com/reguration/", "https://fishingparkhirano.com/"],
  },
  // 北海道
  // 藍鱗(あいりん)
  "hokkaido-sapporo-airin": {
    label: "ルアー池のエサ・ワームは禁止",
    detail: "管理者の案内です。魚を放す池ではエサ、ワーム、テンカラができません。エサ釣りは別の池でできます。",
    sourceUrls: ["https://airin-1.jimdosite.com/%E6%96%99%E9%87%91%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0/"],
  },
  // ワンダーランドサッポロ 鯉釣り堀
  "hokkaido-sapporo-wonderland-koi-tsuribori": {
    label: "練り餌以外のエサは禁止",
    detail: "施設の決まりです。鯉の釣り堀で使えるエサは練り餌だけで、ミミズなどは使えません。",
    sourceUrls: ["https://wonderlandsapporo.com/activity"],
  },
  // 大雪つりぼり
  "hokkaido-kamikawa-taisetsu-tsuribori": {
    label: "ルアー・持ち込みエサは禁止",
    detail: "施設の案内です。エサ釣りだけで、竿とエサは持ち込めません。ルアー・フライの池は営業を終えました。",
    sourceUrls: ["https://taisetsu.jp/turi.html"],
  },
  // グレートフィッシング然別湖
  "hokkaido-shikaoi-great-fishing-shikaribetsuko": {
    label: "エサ釣りは禁止",
    detail: "グレートフィッシング然別湖の決まりです。ルアー・フライ・テンカラだけで、時間は15時までです。",
    sourceUrls: ["https://www.shikaribetsu.com/c/regulation/", "https://www.shikaribetsu.com/"],
  },
  // 大分県
  // 津久見・保戸島
  "hotojima-tsukumi-w6": {
    label: "アミ・オキアミのまき餌は禁止",
    detail: "大分海区漁業調整委員会の指示です。保戸島の岸から700m以内の磯釣りは、アミとオキアミのまき餌が使えません。",
    sourceUrls: ["https://www.pref.oita.jp/uploaded/attachment/2265596.pdf", "https://www.pref.oita.jp/soshiki/26000/04.html"],
  },
  // 宮城県
  // 秋保フィッシングエリア
  "miyagi-sendai-akiu-fishing-area": {
    label: "ワーム・ソフトルアーは禁止",
    detail: "管理者のルールで、使えるのは固いルアーだけです。撒き餌の決まりは書かれていません。",
    sourceUrls: ["https://akiu-fa.com/price.html"],
  },
  // 蔵王フォレストスプリングス
  "miyagi-zao-forest-springs": {
    label: "エサ釣り・集魚材・ワームは禁止",
    detail: "管理者の禁止事項です。エサ釣り、集魚材、ワームやラバージグなどが使えません。",
    sourceUrls: ["https://zao.forest-springs.com/rule.html", "https://zao.forest-springs.com/hour.html"],
  },
  // 釜房渓流つり
  "miyagi-kawasaki-kamafusa-keiryu-tsuri": {
    label: "撒き餌・2本針は禁止",
    detail: "管理者の注意書きです。エサ釣りで撒き餌と2本針が禁止です。ルアー・フライはワームなどが使えません。",
    sourceUrls: ["http://www.kamafusa-tsuri.com/main/2.html"],
  },
  // 釣り堀カフェ クローバー
  "miyagi-shiroishi-tsuribori-cafe-clover": {
    rules: { chumAllowed: true },
  },
  // フィッシングポンド神次郎
  "miyagi-kakuda-fishing-pond-jinjiro": {
    label: "エサ釣り・置き竿は禁止",
    detail: "ルアーとフライ専用の釣り場です。エサ釣りと置き竿は禁止です。基本は土日祝の営業です。",
    sourceUrls: ["https://jinjiro-bass-pond.jimdofree.com/営業案内/", "https://jinjiro-bass-pond.jimdofree.com/"],
  },
  // 宮崎県
  // 門川漁港
  "kadogawa-fishing-port": {
    label: "アミ餌を使う釣りは禁止",
    detail: "宮崎海区漁業調整委員会の指示です。門川町の海では、アミ餌を使う釣りが全部禁止されています。",
    sourceUrls: ["https://www.pref.miyazaki.lg.jp/documents/1558/1558_20260323152222-1.pdf"],
  },
  // 門川港
  "kadogawa-kou-s8": {
    label: "アミ餌を使う釣りは禁止",
    detail: "宮崎海区漁業調整委員会の指示です。門川町の海では、アミ餌を使う釣りが全部禁止されています。",
    sourceUrls: ["https://www.pref.miyazaki.lg.jp/documents/1558/1558_20260323152222-1.pdf"],
  },
  // 門川・乙島
  "otoshima-kadogawa-w6": {
    label: "アミ餌を使う釣りは禁止",
    detail: "宮崎海区漁業調整委員会の指示です。門川町の海では、アミ餌を使う釣りが全部禁止されています。",
    sourceUrls: ["https://www.pref.miyazaki.lg.jp/documents/1558/1558_20260323152222-1.pdf"],
  },
  // 門川・庵川港
  "miyazaki-kadogawa-iorigawa-port-bulk": {
    label: "アミ餌を使う釣りは禁止",
    detail: "宮崎海区漁業調整委員会の指示です。門川町の海では、アミ餌を使う釣りが全部禁止されています。",
    sourceUrls: ["https://www.pref.miyazaki.lg.jp/documents/1558/1558_20260323152222-1.pdf"],
  },
  // 三ヶ瀬漁港
  "sangase-gyokou-a12": {
    label: "アミ餌を使う釣りは禁止",
    detail: "宮崎海区漁業調整委員会の指示です。門川町の海では、アミ餌を使う釣りが全部禁止されています。",
    sourceUrls: ["https://www.pref.miyazaki.lg.jp/documents/1558/1558_20260323152222-1.pdf"],
  },
  // 山形県
  // 神室フィッシャーマンズロッジ
  "yamagata-kaneyama-kamuro-fishermans-lodge": {
    label: "まき餌・集魚剤・生き餌は禁止",
    detail: "管理者の規則で、まき餌、集魚剤、生き餌が禁止です。ルアーとフライだけで釣ります。",
    sourceUrls: ["https://kamuro-fishermans.com/guide/index.html"],
  },
  // 岩手県
  // フィッシングパーク江釣子
  "iwate-kitakami-fishing-park-ezuriko": {
    label: "ルアー・フライ・リール竿は禁止",
    detail: "施設の案内です。ルアー、フライ、リール竿が禁止で、エサは施設のものを使います。",
    sourceUrls: ["https://www.fp-ezuriko.jp/"],
  },
  // 広島県
  // しまなみ海道つり堀公園
  "hiroshima-onomichi-shimanami-kaido-tsuribori-koen": {
    label: "ルアー釣りは禁止",
    detail: "施設の案内です。ルアーの持ち込みが禁止で、竿とエサは持ち込めます。",
    sourceUrls: ["https://shimanami.main.jp/%e6%96%99%e9%87%91%e5%96%b6%e6%a5%ad%e6%a1%88%e5%86%85/"],
  },
  // フィッシングレイクたかみや
  "hiroshima-akitakata-fishing-lake-takamiya": {
    label: "まきえさ・エサ釣りは禁止",
    detail: "管理者のルールです。ルアー・フライ専用で、まきえさ、集魚板、エサ釣りが禁止です。",
    sourceUrls: ["https://www.artfishing.co.jp/takamiya/"],
  },
  // フィッシャーリゾート庄原
  "hiroshima-shobara-fisher-resort": {
    label: "エサ釣り・ワームは禁止",
    detail: "管理者のルールで、エサ釣り、引っ掛け釣り、ワームなどが禁止されています。",
    sourceUrls: ["https://fishing-shobara.com/charge/"],
  },
  // J-FLY
  "hiroshima-akitakata-j-fly": {
    label: "フライ以外の釣りは禁止",
    detail: "フライフィッシング専用の釣り場です。返しの無いシングルフックを使い、竿は1本だけです。",
    sourceUrls: ["https://j-fly.sakura.ne.jp/rule.htm", "https://j-fly.sakura.ne.jp/information.htm"],
  },
  // 新潟県
  // 佐渡・赤泊港
  "sado-akadomari-kou": {
    label: "オキアミ以外のまき餌は禁止",
    detail: "佐渡海区漁業調整委員会の指示です。赤泊などの地先では、オキアミ以外のまき餌が使えません。",
    sourceUrls: ["https://kenpo.pref.niigata.lg.jp/bn/R08_03/0331_t24/t24_20260331i33781.pdf"],
  },
  // 栃尾フィッシングパーク(刈谷田川漁協)
  "niigata-nagaoka-tochio-fishing-park": {
    label: "エサの持ち込みは禁止",
    detail: "刈谷田川漁協の釣り場です。餌釣りは用意されたブドウ虫を使い、持ち込みはできません。",
    sourceUrls: ["https://tochiokankou.jp/fishing"],
  },
  // 吉ヶ平フィッシングパーク(五十嵐川漁協)
  "niigata-sanjo-yoshigahira-fishing-park": {
    label: "ルアー・フライ・テンカラ以外禁止",
    detail: "五十嵐川漁協の釣り場です。フライ、テンカラ、シングルフックのルアーだけで、釣った魚は放します。",
    sourceUrls: ["https://www.ikarashigawa.com/fishing_park/"],
  },
  // Fishing Spot Pastime(フィッシングスポット パスタイム)
  "niigata-kashiwazaki-fishing-spot-pastime": {
    label: "エサ・集魚剤・ワームは禁止",
    detail: "管理者の禁止事項です。エサやそれに似たもの、集魚剤、ワームが使えません。7・8月の金土はナイターがあります。",
    sourceUrls: ["https://pastime-areatrout.jp/index.html"],
  },
  // 熊本県
  // 天草釣堀レジャーランド
  "kumamoto-kamiamakusa-amakusa-tsuribori-leisureland": {
    label: "マキ餌・ルアー釣りは禁止",
    detail: "釣り堀の禁止事項です。マキ餌、ワームやジグを含むルアー釣り、2本以上の針の仕掛けが使えません。",
    sourceUrls: ["https://turiland.jp/fishpond.shtml"],
  },
  // リバーランズ山都
  "kumamoto-yamato-river-runs-yamato": {
    label: "エサまき・エサ釣りは禁止",
    detail: "管理者のレギュレーションです。魚を集めるためのエサまきと、エサ釣りが禁止されています。",
    sourceUrls: ["https://www.river-runs-yamato.com/reguration/", "https://www.river-runs-yamato.com/information/"],
  },
  // 福井県
  // 若狭大島海釣り公園
  "wakasa-oshima-tsuri-koen": {
    label: "営業時間外（夜）は釣りができない",
    detail: "観光協会の案内では、投げ釣りもルアーも楽しめます。開園は4〜11月が6〜18時、12月と3月が7〜17時です。",
    sourceUrls: ["https://www.wakasa-ohi.jp/akaguri-umiduri-koen/"],
    rules: { castingAllowed: true },
  },
  // 三方五湖・水月湖
  "mikatagoko-suigetsu": {
    label: "ウナギの夜釣りは禁止",
    detail: "海山漁協の遊漁規則です。日没から日の出まで禁止なのはウナギだけで、ほかの魚の夜釣りの決まりはありません。",
    sourceUrls: ["https://info.pref.fukui.lg.jp/suisan/rlmn/umi/kenri/yugyokisoku/yugyokisoku_20_20230901.pdf", "https://info.pref.fukui.lg.jp/suisan/rlmn/umi/kenri/reinan.html"],
    rules: { nightFishing: undefined },
  },
  // 三方・水月湖
  "mikata-suigetsuko-a13": {
    label: "ウナギの夜釣りは禁止",
    detail: "海山漁協の遊漁規則です。日没から日の出まで禁止なのはウナギだけで、ほかの魚の夜釣りの決まりはありません。",
    sourceUrls: ["https://info.pref.fukui.lg.jp/suisan/rlmn/umi/kenri/yugyokisoku/yugyokisoku_20_20230901.pdf", "https://info.pref.fukui.lg.jp/suisan/rlmn/umi/kenri/reinan.html"],
    rules: { nightFishing: undefined },
  },
  // フィッシングランド日向
  "fukui-mihama-fishing-land-hiruga": {
    label: "ルアー・引っ掛け釣りは禁止",
    detail: "管理者のお知らせです。引っ掛け釣りとルアー釣りは禁止で、通路から外へのサビキ釣りもできません。",
    sourceUrls: ["https://fl-hiruga.com/", "https://fl-hiruga.com/user_guide/", "https://fl-hiruga.com/price_information/"],
  },
  // 新庄渓流の里
  "fukui-mihama-shinjo-keiryu-no-sato": {
    label: "ルアー釣りは禁止",
    detail: "管理者の利用案内です。エサ釣りと毛バリ釣りに限り、ルアーは禁止です。",
    sourceUrls: ["https://keiryunosato.jimdofree.com/ご利用案内/", "https://keiryunosato.jimdofree.com/料金/"],
  },
  // 福岡県
  // 脇田海釣り桟橋
  "wakita-fishing-pier": {
    label: "投げ釣り・ルアー・時間外は禁止",
    detail: "桟橋の利用案内です。投げ釣りとルアーは禁止です。投げ釣りはコーナーを設けた期間だけできます。",
    sourceUrls: ["https://waita-fishingpier.com/?page_id=3", "https://waita-fishingpier.com/", "https://kitaqport.jp/jap/umibe/enjoy/leisure.html"],
  },
  // 福岡市海づり公園
  "fukuoka-umizuri-koen": {
    label: "営業時間外（夜）は釣りができない",
    detail: "海づり公園は開いている時間だけ入れて、夜は閉まります。時間は季節で変わり、夏は20時までです。",
    sourceUrls: ["https://umizuri.com/pages/21/", "https://umizuri.com/pages/103/"],
  },
  // 小倉港日明海峡釣り公園
  "kokura-hiagari-tsuri-kouen": {
    label: "営業時間外（夜）は釣りができない",
    detail: "北九州市の案内です。防潮堤は開いている時間だけ入れて、夜は閉まります。遊歩道は一年中開いています。",
    sourceUrls: ["https://kitaqport.jp/jap/umibe/enjoy/leisure.html"],
  },
  // 福島県
  // 新地町海釣り公園
  "shinchi-umizuri-park-a11": {
    label: "危険な投げ釣り・営業時間外は禁止",
    detail: "海釣り公園の決まりです。危険な投げ釣りとメタルジグは禁止で、ふつうの投げ釣りやルアーはできます。",
    sourceUrls: ["https://www.shinchi-fishing.com/?page_id=12"],
  },
  // 那須白河フォレストスプリングス
  "fukushima-nishigo-nasu-shirakawa-forest-springs": {
    label: "エサ釣り・集魚材・ワームは禁止",
    detail: "管理者の禁止事項です。エサ釣り、集魚材、ワーム類が使えません。ルアーは全長10cm未満です。",
    sourceUrls: ["https://shirakawa.forest-springs.com/rule.html", "https://shirakawa.forest-springs.com/hour.html"],
  },
  // 裏磐梯フォレストスプリングス
  "fukushima-kitashiobara-urabandai-forest-springs": {
    label: "エサ釣り・集魚材・ワームは禁止",
    detail: "管理者の禁止事項です。エサ釣り、集魚材、ワーム類が使えません。ルアーは全長10cm未満です。",
    sourceUrls: ["https://urabandai.forest-springs.com/rule.html", "https://urabandai.forest-springs.com/hour.html"],
  },
  // フィッシングエリアほのぼの
  "fukushima-yamatsuri-fishing-area-honobono": {
    label: "エサ・ワームは禁止",
    detail: "管理者のレギュレーションです。エサ、ワーム、フェザージグなどを使うと退場になります。",
    sourceUrls: ["https://sites.google.com/view/fa-honobono"],
  },
  // あいづフィッシングエリア
  "fukushima-minamiaizu-aizu-fishing-area": {
    label: "エサ・集魚剤・フライは禁止",
    detail: "管理者のルールです。エサ釣り、集魚剤、ワームのほか、フライとテンカラも禁止でルアーだけです。",
    sourceUrls: ["https://aizufishing.jp/rule.html", "https://aizufishing.jp/annai.html"],
  },
  // ウェルカムオーパ
  "fukushima-koriyama-welcome-ohpa": {
    label: "エサ釣り・ワームは禁止",
    detail: "管理者のルールです。エサ釣り、ワーム、ラバー類などは使えません。返しの無いシングルフックだけです。",
    sourceUrls: ["https://welcomeohpa.com/?page_id=1839", "https://welcomeohpa.com/?page_id=1828"],
  },
  // Fishing Bums WaDoNa
  "fukushima-hanawa-fishing-bums-wadona": {
    label: "ルアー・フライ以外の釣りは禁止",
    detail: "管理者のルールです。ルアーとフライ専用の釣り場で、ソフトルアーやフェザージグは使えません。",
    sourceUrls: ["https://www.wadonanikko.com/rules", "https://www.wadonanikko.com/about"],
  },
  // ロストルアーズ
  "fukushima-minamiaizu-lost-lures": {
    label: "撒き餌・集魚剤・エサ釣りは禁止",
    detail: "管理者のルールです。撒き餌や集魚剤、エサ釣りは禁止で、ルアーとフライだけで釣ります。",
    sourceUrls: ["https://www.lost-lures.com/rule.html", "https://www.lost-lures.com/tickets.html"],
  },
  // アルピナフィッシングロッジ
  "fukushima-inawashiro-alpina-fishing-lodge": {
    label: "集魚剤・ワームは禁止",
    detail: "管理者の注意事項で、集魚剤とワームなどのソフトルアーが禁止されています。",
    sourceUrls: ["https://bandai-fishing.com/guide/", "https://bandai-fishing.com/plan/"],
  },
  // 鶴沼川フィッシングパーク
  "fukushima-shimogo-tsurunumagawa-fishing-park": {
    label: "ワーム・ラバージグは禁止",
    detail: "管理者のルールで、ワーム、ラバージグ、フェザージグ、オモリを使う釣りが禁止です。",
    sourceUrls: ["https://aizuiwanacenter.com/regulation.html", "https://aizuiwanacenter.com/menu.html"],
  },
  // エンゼルレイク・フィッシングエリア
  "fukushima-tenei-angel-lake-fishing-area": {
    label: "エサ・ワームは禁止",
    detail: "施設の決まりです。ルアーとフライだけで、エサ、ワーム、ゴム製品は使えません。",
    sourceUrls: ["https://www.ang-sk.com/activity/"],
  },
  // 会津大川C&R区間
  "fukushima-aizuwakamatsu-aizu-okawa-cr": {
    label: "夜釣りは禁止",
    detail: "会津の漁協の決まりです。夜の川は危ないため禁止で、釣りは日の出から日没までです。持ち帰りも禁止です。",
    sourceUrls: ["https://www.jf-aizu.com/", "https://www.jf-aizu.com/?page_id=28"],
  },
  // 芦ノ牧特設釣り場
  "fukushima-aizuwakamatsu-ashinomaki-tokusetsu": {
    label: "夜釣りは禁止",
    detail: "会津の漁協の決まりです。夜の川は危ないため、釣りが禁止されています。",
    sourceUrls: ["https://www.jf-aizu.com/", "https://www.jf-aizu.com/?page_id=28"],
  },
  // 青森県
  // 深浦漁港北防波堤
  "fukaura-kita-bohatei": {
    label: "まき餌釣り（コマセ）は禁止",
    detail: "青森県の海区漁業調整委員会の指示です。深浦町の深浦地先は全区域で遊漁のまき餌釣りが禁止です。",
    sourceUrls: ["http://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
  },
  // 鮫角灯台下の磯
  "samekado-todai-iso": {
    label: "まき餌釣り（コマセ）は禁止",
    detail: "青森県の海区漁業調整委員会の指示です。八戸市の鮫町地先は全区域で遊漁のまき餌釣りが禁止です。",
    sourceUrls: ["http://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
  },
  // 深浦漁港
  "fukaura-gyokou": {
    label: "まき餌釣り（コマセ）は禁止",
    detail: "青森県の海区漁業調整委員会の指示です。深浦町の深浦地先は全区域で遊漁のまき餌釣りが禁止です。",
    sourceUrls: ["http://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
  },
  // 鮫角灯台下磯
  "samekado-todaishita6": {
    label: "まき餌釣り（コマセ）は禁止",
    detail: "青森県の海区漁業調整委員会の指示です。八戸市の鮫町地先は全区域で遊漁のまき餌釣りが禁止です。",
    sourceUrls: ["http://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
  },
  // 八戸市蕪島堤防
  "hachinohe-kabushima-breakwater-a12": {
    label: "まき餌釣り（コマセ）は禁止",
    detail: "青森県の海区漁業調整委員会の指示です。八戸市の鮫町地先は全区域で遊漁のまき餌釣りが禁止です。",
    sourceUrls: ["http://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
  },
  // 深浦町深浦港外堤防
  "fukaura-outer-breakwater-a12": {
    label: "まき餌釣り（コマセ）は禁止",
    detail: "青森県の海区漁業調整委員会の指示です。深浦町の深浦地先は全区域で遊漁のまき餌釣りが禁止です。",
    sourceUrls: ["http://www.pref.aomori.lg.jp/kenhou/files/20260304b0012.pdf", "https://www.pref.aomori.lg.jp/soshiki/nourin/sshinko/suisan_yugyo_makie.html"],
  },
  // フィッシングエリア ウキウキランド
  "aomori-shingo-ukiukiland": {
    label: "撒き餌は禁止（エサ釣り堀）",
    detail: "施設のルールです。家族向けのエサ釣り堀では、撒き餌をしないよう決められています。",
    sourceUrls: ["http://ukiukiland.g2.xrea.com/"],
  },
  // フォレストパークひらかわ
  "aomori-hirakawa-forest-park-hirakawa": {
    label: "余ったエサを池にまくのは禁止",
    detail: "施設のルールです。エサ釣りで残ったエサは、池にまかずに返します。ワームなどのルアーも使えません。",
    sourceUrls: ["https://nijimasuya.jp/fishing"],
  },
  // 相馬川藍内地区特設釣り場(岩木川漁協)
  "aomori-hirosaki-somagawa-aiuchi-tokusetsu": {
    label: "エサ釣り・集魚剤・ワームは禁止",
    detail: "岩木川漁協の特設釣り場の決まりです。エサ釣りと集魚剤が禁止で、釣りは日の出から日没までです。",
    sourceUrls: ["https://iwakigawagk.com/cr/"],
  },
  // 高知県
  // 中野川指定管理釣場
  "kochi-ino-nakanokawa-shitei-kanri-tsuriba": {
    label: "エサ釣り・ソフトルアーは禁止",
    detail: "管理者の決まりです。ルアー・フライ・テンカラの専用区間で、ソフトルアーは使えません。8〜17時です。",
    sourceUrls: ["https://www.snowpeak.co.jp/fishing-area/nakanokawa/"],
  },
  // 鹿児島県
  // 鴨池海釣り公園
  "kamoike-fishing-park": {
    label: "投げ釣り・まきえ・時間外は禁止",
    detail: "鹿児島市の海づり公園の決まりです。投げ釣りと、アミカゴ以外のまきえは禁止です。夜は閉まります。",
    sourceUrls: ["https://www.city.kagoshima.lg.jp/seisanryutu/shisetsu/kanko/017.html"],
  },
  "nojiriko-nagano": { rules: { nightFishing: false } }, // 野尻湖。岸釣りは日の出から日没まで（禁止は spot-ban-rivers-nagano-yamanashi.ts）
  "suwako-nagano-add5": { rules: { castingAllowed: false, lureAllowed: false } }, // 諏訪湖。ルアーと、重りを付けた投げ釣りは禁止（禁止は spot-ban-rivers-nagano-yamanashi.ts）
};
