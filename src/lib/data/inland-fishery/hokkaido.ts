import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 北海道の内水面（2026-12-31 確認）。
 * 出典: 北海道内水面漁場計画（第8次共同漁業権、2023年9月〜2033年8月。水産庁が公開）、北海道漁業調整規則、
 *       朱鞠内湖淡水漁協の公式サイト、道の漁協紹介ページ、千歳市。
 *
 * 北海道は、漁協の遊漁券がいる川が少ない。漁業権があっても、やつめうなぎやししゃもだけの川がある。
 * そういう川は outside にして、代わりに守る道の規則（サケ・マスの採捕禁止、ヤマメの禁漁期間）を書く。
 * 支笏湖・洞爺湖・阿寒湖は、2026年の料金と期間を公式の文字の資料で確かめられなかったので、書いていない。
 * 道の「フィッシングルール2026」はPDFが画像で読めなかった。天塩川の下流（天塩町・幌延町）は対象の魚が読み取れず、登録していない。
 */

const VERIFIED = "2026-12-31";
const PLAN = "https://www.jfa.maff.go.jp/j/enoki/attach/pdf/gyogyouken_jouhou3-388.pdf";
const RULES = "https://www.pref.hokkaido.lg.jp/fs/6/0/9/2/1/7/9/_/20220408_tyouseikisoku_1.pdf";
const SHUMARINAI = "https://www.shumarinai.jp/lakeshumarinai/fisherycooperative/";
const CHITOSE = "https://www.city.chitose.lg.jp/docs/97-91265-175-1080.html";
const TOYA = "https://www.pref.hokkaido.lg.jp/sr/gid/gok076.html";
const AKAN = "https://www.pref.hokkaido.lg.jp/sr/gid/gok077.html";

const SALMON = "サケ・サクラマス・カラフトマスは、川と湖では1年中とってはいけない（道の規則）";
const salmon = { text: SALMON, source: RULES };

export const HOKKAIDO_COOPS: InlandFisheryCoop[] = [
  {
    id: "shikotsuko",
    name: "支笏湖漁業協同組合",
    shortName: "支笏湖漁協",
    prefecture: "北海道",
    officialUrl: CHITOSE,
    jurisdiction: { text: "支笏湖と千歳川。対象はヒメマスだけ。", source: PLAN },
    fees: [],
    seasons: [],
    rules: [
      { text: "ヒメマス釣りは有料。料金と解禁の期間は毎年決まるので、漁協か千歳市の案内で確かめる", source: CHITOSE },
      { text: "ヒメマスを釣ったら、その日のうちに、決められた場所で釣った数を報告する", source: CHITOSE },
      { text: "遊漁承認証を持って釣り、漁場監視員の指示に従う", source: CHITOSE },
      salmon,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "toyako",
    name: "洞爺湖漁業協同組合",
    shortName: "洞爺湖漁協",
    prefecture: "北海道",
    officialUrl: TOYA,
    jurisdiction: { text: "洞爺湖と、流れ込む川。対象はヒメマス・ワカサギ・ニジマス・ヤマメ（ヤマベ）・エビ。", source: PLAN },
    fees: [],
    seasons: [],
    rules: [
      { text: "解禁の期間は遊漁料がいる。料金と期間は漁協（電話 0142-66-2312）で確かめる", source: TOYA },
      { text: "ヤマメ（ヤマベ）は、4/1〜5/31が禁漁（道の規則）", source: RULES },
      salmon,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "akanko",
    name: "阿寒湖漁業協同組合",
    shortName: "阿寒湖漁協",
    prefecture: "北海道",
    officialUrl: AKAN,
    jurisdiction: { text: "阿寒湖・パンケトウ・ペンケトウなどの湖と、流れ込む川、阿寒川。対象はワカサギ・ヒメマス・ニジマス・アメマス・イトウ・コイ・フナ・ヤマメ（ヤマベ）など。", source: PLAN },
    fees: [],
    seasons: [],
    rules: [
      { text: "料金と釣りができる期間・場所は、漁協（電話 0154-67-2750）で確かめる", source: AKAN },
      { text: "ヤマメ（ヤマベ）は、5/1〜6/30が禁漁（道の規則）", source: RULES },
      salmon,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shumarinaiko",
    name: "朱鞠内湖淡水漁業協同組合",
    shortName: "朱鞠内湖淡水漁協",
    prefecture: "北海道",
    officialUrl: SHUMARINAI,
    jurisdiction: { text: "朱鞠内湖・宇津内湖と、流れ込む川。", source: PLAN },
    fees: [
      { label: "イトウ・アメマス・ヤマメ（ルアー・フライ・テンカラ） 日券", price: "1,500円", note: "現場で払うと1,000円加算", source: SHUMARINAI },
      { label: "イトウ・アメマス・ヤマメ（生きエサ） 日券", price: "2,500円", source: SHUMARINAI },
      { label: "ワカサギ（夏） 日券", price: "500円", source: SHUMARINAI },
      { label: "冬の氷上釣り 日券", price: "1,300円", source: SHUMARINAI },
      { label: "イトウ・アメマス・ヤマメ（ルアー・フライ・テンカラ） シーズン券", price: "22,000円", note: "竿2本まで", source: SHUMARINAI },
    ],
    seasons: [
      { fish: "イトウ・アメマス", period: "5/1〜12/10。氷上は1/10〜4/10", source: SHUMARINAI },
      { fish: "ヤマメ（ヤマベ）", period: "6/1〜12/10。氷上は1/10〜3/31", source: SHUMARINAI },
      { fish: "ワカサギ", period: "6/1〜12/10。氷上は1/10〜4/10", source: SHUMARINAI },
    ],
    rules: [
      { text: "釣りは、夏は日の出の1時間前から日の入りの1時間後まで、氷上は6時〜16時", source: SHUMARINAI },
      { text: "針は、返しのない1本針だけ。ワームと合成素材の付けエサは使えない", source: SHUMARINAI },
      { text: "イトウとヤマメは、その場で放す（1/10〜4/10だけ、決められた数まで持ち帰れる）", source: SHUMARINAI },
      { text: "湖に流れ込む川では、ヤマメを1年中とってはいけない", source: RULES },
      { text: "未就学児は無料。小・中・高校生は半額", source: SHUMARINAI },
      salmon,
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const CLOSED_SALMON = "道の規則で、サケ・サクラマス・カラフトマスは、川と湖では1年中とれません。";
/** ヤマメ（ヤマベ）の禁漁は、振興局の地域で時期が違う */
const YAMAME_WEST = "ヤマメ（ヤマベ）は、4/1〜5/31が禁漁です。";
const YAMAME_EAST = "ヤマメ（ヤマベ）は、5/1〜6/30が禁漁です。";

function noTicket(why: string, yamame: string): InlandFisherySpotLink {
  return { outside: true, reason: { text: `${why}${CLOSED_SALMON}${yamame}`, source: PLAN } };
}
const notInPlan = (river: string, yamame: string) => noTicket(`${river}は、北海道の内水面漁場計画（漁協の漁業権がある川と湖の一覧）に入っていません。`, yamame);

const ISHIKARI_UPPER = noTicket("石狩川で漁業権があるのは、下流の石狩市・札幌市の区間だけです。上川町のあたりは、その区域に入りません。", YAMAME_WEST);
const SHIRIBETSU = "尻別川で漁業権があるのは、蘭越町の区間のヤツメウナギだけです。ニジマスやイワナを釣る遊漁券はありません。";
const KUSHIRO = "釧路川で漁業権があるのは、下流の釧路市・釧路町の区間のシシャモだけです。";

export const HOKKAIDO_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "shikotsuko-trout": {
    coopId: "shikotsuko",
    evidence: { text: "支笏湖と千歳川は、ヒメマスの漁業権の区域（石内共第2号）", source: PLAN },
    note: "遊漁券がいるのは、ヒメマスを釣るときです。ニジマスやブラウントラウトは対象に入っていません。",
  },
  "toyako-trout": { coopId: "toyako", evidence: { text: "洞爺湖と流れ込む川は、洞爺湖漁協の区域（胆内共第1号）", source: PLAN } },
  "akanko-trout": { coopId: "akanko", evidence: { text: "阿寒湖と流れ込む川は、阿寒湖漁協の区域（釧内共第10号）", source: PLAN } },
  "shumarinai-trout": { coopId: "shumarinaiko", evidence: { text: "朱鞠内湖と流れ込む川は、朱鞠内湖淡水漁協の区域（上内共第1号）", source: PLAN } },
  "kussharoko-trout": notInPlan("屈斜路湖", YAMAME_EAST),
  "shiribetsugawa-trout": noTicket(SHIRIBETSU, YAMAME_WEST),
  "hokkaido-shiribetsugawa-upper-stream": noTicket(SHIRIBETSU, YAMAME_WEST),
  "kushirogawa-trout": noTicket(KUSHIRO, YAMAME_EAST),
  "kushirogawa-kakou-e8": noTicket(KUSHIRO, YAMAME_EAST),
  "chubetsugawa-trout": notInPlan("忠別川", YAMAME_WEST),
  "daisetsuzan-keiryu": notInPlan("忠別川", YAMAME_WEST),
  "toyohiragawa-trout": notInPlan("豊平川", YAMAME_WEST),
  "ishikarigawa-upper-trout": ISHIKARI_UPPER,
  "ishikarigawa-kamikawa": ISHIKARI_UPPER,
  "tokachigawa-trout": noTicket("十勝川で漁業権があるのは、下流の豊頃町・浦幌町の区間だけです。上流は、その区域に入りません。", YAMAME_EAST),
  "teshiogawa-nayoro": noTicket("天塩川で漁業権があるのは、下流の天塩町・幌延町の区間だけです。名寄市や美深町のあたりは、その区域に入りません。", YAMAME_WEST),
  "taiki-rekifune-river-a12": notInPlan("歴舟川", YAMAME_EAST),
};
