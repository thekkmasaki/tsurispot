import type { InlandFisheryCoop, InlandFisherySpotLink } from "./types";

/**
 * 岐阜県の内水面漁協（2026-12-31 確認）。
 * 出典: 岐阜県「岐阜県の漁業権」に並ぶ各漁協の遊漁規則（2026年5月29日施行分までの改正を含む）と、
 *       「岐阜県内水面漁場計画」（漁業権ごとの川の名前と、境になる橋・えん堤）。
 * 公式サイトを開いて確かめられた漁協がないため、案内先は県の漁業権の一覧（遊漁規則と漁場図のリンク集）にする。
 * アユなど「組合が定めて公表する」魚は、2026年の解禁日を一次資料で確かめられなかったので、規則の枠だけを書く。
 * 規則の PDF は表の列がくずれて読めるものがある。対応がはっきりしない数字・区域は書いていない。
 */

const VERIFIED = "2026-12-31";
const DOC = "https://www.pref.gifu.lg.jp/uploaded/attachment/";
const RIGHTS_LIST = "https://www.pref.gifu.lg.jp/page/11131.html";
const PLAN = `${DOC}367981.pdf`;
// 県の漁業調整規則の採捕禁止区域。漁協の遊漁規則とは別に、だれにでもかかる
const CLOSED_AREAS = "https://www.pref.gifu.lg.jp/page/421473.html";

const KAIZU_RULES = `${DOC}459111.pdf`;
const IBI_LOWER_RULES = `${DOC}459112.pdf`;
const SEINO_RULES = `${DOC}503000.pdf`;
const NEO_RULES = `${DOC}528993.pdf`;
const IBI_CHUBU_RULES = `${DOC}456115.pdf`;
const IBI_KUZE_RULES = `${DOC}490377.pdf`;
const IBI_JORYU_RULES = `${DOC}456242.pdf`;
const NAGARA_RULES = `${DOC}456255.pdf`;
const NAGARA_CHUO_RULES = `${DOC}503007.pdf`;
const GUJO_RULES = `${DOC}503009.pdf`;
const ITADORI_RULES = `${DOC}503028.pdf`;
const KANI_RULES = `${DOC}490379.pdf`;
const ENA_RULES = `${DOC}456259.pdf`;
const MASUDA_RULES = `${DOC}503014.pdf`;
const MASUDA_JORYU_RULES = `${DOC}456126.pdf`;
const MAZE_JORYU_RULES = `${DOC}503015.pdf`;
const WARA_RULES = `${DOC}503167.pdf`;
const MIYAGAWA_RULES = `${DOC}503237.pdf`;
const TAKAHARA_RULES = `${DOC}490381.pdf`;
const NYUKAWA_RULES = `${DOC}456133.pdf`;
const SHOGAWA_RULES = `${DOC}503022.pdf`;
const KISO_BORDER_RULES = `${DOC}456266.pdf`;

const ALL_YEAR = "1/1〜12/31";
const AYU = "漁協が公表する日（5/11以降）〜12/31";
const FROM_FEB = "漁協が公表する日（2/1以降）〜9/30";
const FROM_MAR = "漁協が公表する日（3/1以降）〜9/9";
const UGUI = "6/1〜翌3/31";
const onsite = (yen: string) => `現場で監視員に払うと${yen}円加算`;

export const GIFU_COOPS: InlandFisheryCoop[] = [
  {
    id: "kaizushi",
    name: "海津市漁業協同組合",
    shortName: "海津市漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "海津市の大江川・東大江川（大江排水機の閘門から上流）、中江川（中江排水機の閘門から上流）と、その支派川。",
      source: PLAN,
    },
    fees: [
      { label: "全魚種 年券", price: "6,000円", note: "中学生は3,000円。小学生以下は無料", source: KAIZU_RULES },
      { label: "全魚種 日券", price: "400円", note: "中学生は200円。小学生以下は無料", source: KAIZU_RULES },
    ],
    seasons: [
      { fish: "こい・ふな・うなぎ・なまず・もろこ", period: "1/1〜12/31のうち、漁協が公表する期間", source: KAIZU_RULES },
    ],
    rules: [
      { text: "禁止区域: 大江川の3区間（万寿橋から上流の福江・江東のあたり、森下排水機の樋門から上流、七本戸橋〜二軒家橋）と、中江川の沼新田のシシ池。期間は規則の表から2/1〜12/24と読めるが、大江川の分は漁協か現地の標識で確認", source: KAIZU_RULES },
      { text: "使えるのは手釣り・竿釣りと、口径40cm以下のたも網だけ", source: KAIZU_RULES },
      { text: "全長制限: こい20cm・ふな6cm・うなぎ30cm・なまず20cm（これより小さいものは採捕禁止）", source: KAIZU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ibigawa-kaizu-yoro",
    name: "海津市漁業協同組合・養老郡漁業協同組合（揖斐川下流・内共第5号）",
    shortName: "海津市漁協・養老郡漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "海津市南濃町田鶴から今尾橋の上流300mまでの揖斐川と、津屋川・五三川・田鶴川・長除川、その支派川。2つの漁協に共通の遊漁規則がある。",
      source: PLAN,
    },
    fees: [
      { label: "全魚種 年券", price: "6,000円", note: "中学生は3,000円。小学生以下は無料", source: IBI_LOWER_RULES },
      { label: "全魚種 日券", price: "400円", note: "中学生は200円。小学生以下は無料", source: IBI_LOWER_RULES },
    ],
    seasons: [
      { fish: "こい・ふな・うなぎ・なまず・おいかわ・うぐい", period: "1/1〜12/31のうち、漁協が公表する期間", source: IBI_LOWER_RULES },
      { fish: "あまご", period: "2/1〜9/30のうち、漁協が公表する期間", source: IBI_LOWER_RULES },
    ],
    rules: [
      { text: "2/1〜8/31の禁止区域: 津屋川の駒野橋の上流150m〜下流250mと、灯明橋の下流400m〜小倉中の橋、養老町高田の新川。竿釣りも止められるかは、漁協か現地の標識で確認", source: IBI_LOWER_RULES },
      { text: "全長制限: あまご15cm・こい20cm・ふな6cm・うなぎ30cm・うぐい10cm・なまず20cm（これより小さいものは採捕禁止）", source: IBI_LOWER_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "seino-suisan",
    name: "西濃水産漁業協同組合",
    shortName: "西濃水産漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "今尾橋の上流300mから神戸町落合までの揖斐川（大垣市の揖斐川を含む）、高田橋（養老町）から下流の牧田川、杭瀬川・相川・大谷川・水門川などと、その支派川。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "4,400円", source: SEINO_RULES },
      { label: "アユ 日券", price: "1,100円", note: onsite("550"), source: SEINO_RULES },
      { label: "雑魚 年券", price: "3,300円", source: SEINO_RULES },
      { label: "雑魚 日券", price: "550円", note: onsite("550"), source: SEINO_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公表する日（6/1以降）〜12/31", source: SEINO_RULES },
      { fish: "あまご", period: "2/1〜9/30", source: SEINO_RULES },
      { fish: "こい・ふな・うなぎ・なまず・うぐい・おいかわ", period: ALL_YEAR, source: SEINO_RULES },
    ],
    rules: [
      { text: "水門川は、大垣市笠縫町から国道258号の八兵衛橋の下流端まで、支派川も含めて1年中、釣り禁止", source: SEINO_RULES },
      { text: "揖斐川の一部が期間を決めて禁止: 旧国道21号の揖斐川大橋の上流（約80〜540m）は9/15〜10/31、神戸町落合・瑞穂市大月のあたりは9/1〜10/31、大垣市東町と安八町西結を結ぶ堰堤から下流40mは4/1〜5/31", source: SEINO_RULES },
      { text: "全長制限: こい20cm・ふな6cm・うなぎ30cm・うぐい10cm・あまご15cm（これより小さいものは採捕禁止）", source: SEINO_RULES },
      { text: "中学生以下は無料", source: SEINO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "neogawasuji",
    name: "根尾川筋漁業協同組合",
    shortName: "根尾川筋漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "根尾川の第五床固えん堤（瑞穂市・大野町）から上流の根尾川と、花田川・三水川・管瀬川・根尾東谷川など。新糸貫橋から上流の糸貫川なども含む。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "11,000円", source: NEO_RULES },
      { label: "アユ 日券", price: "3,000円", note: onsite("3,000"), source: NEO_RULES },
      { label: "雑魚 年券", price: "6,600円", source: NEO_RULES },
      { label: "雑魚 日券", price: "1,500円", note: onsite("1,500"), source: NEO_RULES },
      { label: "アユ・雑魚共通 年券", price: "17,600円", source: NEO_RULES },
    ],
    seasons: [
      { fish: "アユ", period: AYU, source: NEO_RULES },
      { fish: "あまご・いわな", period: FROM_FEB, source: NEO_RULES },
      { fish: "うぐい", period: "6/1〜翌3/31（山口用水堰堤より下流は1年中）", source: NEO_RULES },
      { fish: "にじます・こい・うなぎ・ふな・おいかわ", period: ALL_YEAR, source: NEO_RULES },
    ],
    rules: [
      { text: "4/1〜6月の第3土曜日は、各堰堤（更地・薮川橋・赤石・神海など）の上下50mと、山口用水堰堤の上流90m〜下流270mが禁止", source: NEO_RULES },
      { text: "金原発電所堰堤の上流110m〜下流600mは4/1〜9/30禁止。黒津橋から越波谷・大河原谷の合流点までは4/1〜5/31禁止", source: NEO_RULES },
      { text: "1年中の禁止区域: 明谷川の湯ノ子公園から新井水湖まで、谷汲岐礼〜神海の中部電力の高圧線の上流100m〜下流50mなど", source: NEO_RULES },
      { text: "全長制限: あまご・いわな15cm、こい20cm、うなぎ30cm、ふな6cm、うぐい10cm（これより小さいものは採捕禁止）", source: NEO_RULES },
      { text: "高校生以下は無料", source: NEO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ibigawa-chubu",
    name: "揖斐川中部漁業協同組合",
    shortName: "揖斐川中部漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "神戸町落合のあたりから西平えん堤（揖斐川町）までの揖斐川と、粕川・白石川・桂川・高橋谷川など。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "10,000円", source: IBI_CHUBU_RULES },
      { label: "アユ 日券", price: "2,500円", note: onsite("2,000"), source: IBI_CHUBU_RULES },
      { label: "雑魚 年券", price: "4,000円", source: IBI_CHUBU_RULES },
      { label: "雑魚 日券", price: "800円", note: onsite("800"), source: IBI_CHUBU_RULES },
    ],
    seasons: [
      { fish: "アユ", period: AYU, source: IBI_CHUBU_RULES },
      { fish: "あまご", period: "3/1〜9/30", source: IBI_CHUBU_RULES },
      { fish: "こい・うなぎ・おいかわ・うぐい", period: ALL_YEAR, source: IBI_CHUBU_RULES },
    ],
    rules: [
      { text: "1年中の禁止区域: 西平発電所の堰堤から下流150m、西濃用水頭首工の上流150m〜下流50m、神戸大橋の下流の第7号床固の上下20mなど", source: IBI_CHUBU_RULES },
      { text: "平野庄橋の下流の第6号床固の上下70mは4/15〜8/15、揖斐川町脛永の第8号床固の上下20mは1/1〜8/15が禁止", source: IBI_CHUBU_RULES },
      { text: "粕川の上流の美束川では、東谷の全域が2026/12/31まで、西谷の全域が2027/1/1〜2029/12/31に禁止", source: IBI_CHUBU_RULES },
      { text: "全長制限: あまご15cm・こい20cm・うなぎ30cm・うぐい10cm（以下は採捕禁止）", source: IBI_CHUBU_RULES },
      { text: "中学生以下は無料", source: IBI_CHUBU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ibigawa-kuze",
    name: "揖斐川久瀬漁業協同組合",
    shortName: "揖斐川久瀬漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "西平えん堤（揖斐川町）から西津汲・樫原のあたりまでの揖斐川と、飛鳥川・高知川・日坂川など。",
      source: PLAN,
    },
    fees: [
      { label: "アユ・雑魚 年券", price: "4,500円", source: IBI_KUZE_RULES },
      { label: "アユ・雑魚 日券", price: "1,500円", note: onsite("500"), source: IBI_KUZE_RULES },
    ],
    seasons: [
      { fish: "アユ", period: AYU, source: IBI_KUZE_RULES },
      { fish: "あまご・いわな", period: "3/1〜9/30", source: IBI_KUZE_RULES },
      { fish: "うぐい", period: UGUI, source: IBI_KUZE_RULES },
      { fish: "こい・うなぎ・おいかわ", period: ALL_YEAR, source: IBI_KUZE_RULES },
    ],
    rules: [
      { text: "西平発電所のえん堤の上流90m〜下流150mは、1年中すべての魚が禁止", source: CLOSED_AREAS },
      { text: "久瀬発電所の放水口の上下50m、高知川の中部電力の堰堤から上流600m、内谷・坂本谷の全域などにも禁止区域がある", source: IBI_KUZE_RULES },
      { text: "飛鳥川の倉下橋から下流の決まった区間は、3/1〜9/30に、釣った魚をその場で放流。返しのない1本針のルアー・フライ・テンカラだけ", source: IBI_KUZE_RULES },
      { text: "全長制限: あまご・いわな15cm、こい20cm、うなぎ30cm、うぐい10cm（以下は採捕禁止）", source: IBI_KUZE_RULES },
      { text: "中学生以下は無料", source: IBI_KUZE_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ibigawa-joryu",
    name: "揖斐川上流漁業協同組合",
    shortName: "揖斐川上流漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "揖斐川町西津汲のあたりから東杉原・鶴見のあたりまでの揖斐川と、坂内川・白川・大谷川・広瀬浅又川・八草川など。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "9,000円", source: IBI_JORYU_RULES },
      { label: "アユ 日券", price: "2,000円", note: onsite("1,000"), source: IBI_JORYU_RULES },
      { label: "雑魚 年券", price: "4,000円", source: IBI_JORYU_RULES },
      { label: "雑魚 日券", price: "1,000円", note: onsite("1,000"), source: IBI_JORYU_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公表する日（6/1以降）〜12/31", source: IBI_JORYU_RULES },
      { fish: "あまご・いわな", period: "3/1〜9/30", source: IBI_JORYU_RULES },
      { fish: "うぐい", period: UGUI, source: IBI_JORYU_RULES },
      { fish: "こい・うなぎ・おいかわ", period: ALL_YEAR, source: IBI_JORYU_RULES },
    ],
    rules: [
      { text: "1年中の禁止区域: 坂内諸家の池ノ谷（簡易水道の施設から上流）と新穂谷（皆曲橋の上流〜用水の取水堰堤）", source: IBI_JORYU_RULES },
      { text: "東横山発電所の鶴見えん堤の上流50m〜下流150mは、1年中すべての魚が禁止", source: CLOSED_AREAS },
      { text: "奥いび湖橋の上流からワラビ農道橋までは、8/15〜9/30はアユの友釣りだけができる", source: IBI_JORYU_RULES },
      { text: "全長制限: あまご・いわな15cm、うぐい10cm、こい20cm、うなぎ30cm（以下は採捕禁止）", source: IBI_JORYU_RULES },
      { text: "小学生以下は無料、中学生は半額", source: IBI_JORYU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "nagaragawa",
    name: "長良川漁業協同組合",
    shortName: "長良川漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "長良大橋（岐阜市・大垣市墨俣町）から岐阜市上芥見（津保川との合流点の少し下流）までの長良川と、伊自良川（伊自良えん堤から下流）・鳥羽川・板屋川・根尾川などの支派川。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "8,000円", source: NAGARA_RULES },
      { label: "アユ 日券", price: "2,000円", note: onsite("500"), source: NAGARA_RULES },
      { label: "雑魚 年券", price: "5,000円", source: NAGARA_RULES },
      { label: "雑魚 日券", price: "800円", note: onsite("200"), source: NAGARA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "5/11〜12/31", source: NAGARA_RULES },
      { fish: "あまご", period: "2/1〜9/30", source: NAGARA_RULES },
      { fish: "こい・ふな・うなぎ・なまず・おいかわ・もろこ・うぐいなど", period: ALL_YEAR, source: NAGARA_RULES },
    ],
    rules: [
      { text: "岐阜市の古津〜日野の決まった区間は、1年中すべての魚が禁止", source: NAGARA_RULES },
      { text: "岐阜市鏡島の決まった区間は、9/15〜10/16のアユ釣りが禁止。岐阜市日置江・瑞穂市のあたりは、9/25〜11/1の朝6時がすべての魚で禁止", source: NAGARA_RULES },
      { text: "全長制限: こい20cm・うなぎ30cm・あまご15cm・ふな6cm・うぐい10cm（以下は採捕禁止）", source: NAGARA_RULES },
      { text: "18歳以下は無料", source: NAGARA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "nagaragawa-chuo",
    name: "長良川中央漁業協同組合",
    shortName: "長良川中央漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "岐阜市上芥見から美濃市洲原（長良川発電所）までの長良川、若鮎橋の下流160mから下流の武儀川、美濃市乙狩・関市下洞戸から下流の板取川と、片知川などの支派川。関市肥田瀬・富加町高畑から下流の津保川も含む。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "11,000円", source: NAGARA_CHUO_RULES },
      { label: "アユ 日券", price: "3,000円", note: onsite("2,000"), source: NAGARA_CHUO_RULES },
      { label: "雑魚 年券", price: "3,000円", source: NAGARA_CHUO_RULES },
      { label: "雑魚 日券", price: "1,000円", note: onsite("1,000"), source: NAGARA_CHUO_RULES },
    ],
    seasons: [
      { fish: "アユの友釣り", period: "長良川・武儀川・津保川は、漁協が公表する日〜12/31", source: NAGARA_CHUO_RULES },
    ],
    rules: [
      { text: "美濃市立花・保木脇のあたりの長良川の決まった区間は、1年中すべての魚が禁止。板取川の長瀬えん堤の上流20m〜下流200mは4/1〜6/30が禁止", source: CLOSED_AREAS },
      { text: "武儀川の堰のまわり（関市の数か所）は、4/1〜5月末がすべての魚で禁止", source: NAGARA_CHUO_RULES },
      { text: "片知川の決まった区域は、あまご・いわな（2/1〜9/30）とにじますの釣り場（別料金）", source: NAGARA_CHUO_RULES },
      { text: "全長制限: あまご・いわな15cm、こい20cm、ふな6cm、うぐい10cm、うなぎ30cm（以下は採捕禁止）", source: NAGARA_CHUO_RULES },
      { text: "18歳以下は無料", source: NAGARA_CHUO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "gujo",
    name: "郡上漁業協同組合",
    shortName: "郡上漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "長良川発電所（美濃市洲原）から上流の長良川と、吉田川・小駄良川・亀尾島川・粥川・栗巣川・大間見川・牛道川・阿多岐川などの支派川。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "14,000円", source: GUJO_RULES },
      { label: "アユ 日券", price: "3,000円", note: onsite("3,000"), source: GUJO_RULES },
      { label: "雑魚 年券", price: "6,000円", source: GUJO_RULES },
      { label: "雑魚 日券", price: "1,500円", note: onsite("1,500"), source: GUJO_RULES },
      { label: "アユ・雑魚共通 年券", price: "19,000円", source: GUJO_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公表する日（6/1以降）〜12/31", source: GUJO_RULES },
      { fish: "あまご・いわな", period: FROM_FEB, source: GUJO_RULES },
      { fish: "うなぎ", period: "4/1〜9/30", source: GUJO_RULES },
      { fish: "こい", period: ALL_YEAR, source: GUJO_RULES },
    ],
    rules: [
      { text: "アユの友釣りに、リールとルアーは使えない。毛針釣りは7/14まで禁止", source: GUJO_RULES },
      { text: "支流の谷や上流部に、1年中すべての魚が禁止の川が20か所以上ある（前谷川の阿弥陀ヶ滝までの滝川、白谷川の一部など）。支流に入る前に漁協の案内で確認", source: GUJO_RULES },
      { text: "気良川・東谷川・牛道川・長良川の一部は、あまごなどの特定釣場（別料金）", source: GUJO_RULES },
      { text: "全長制限: あまご・いわな15cm、うなぎ30cm、こい20cm、うぐい10cm（以下は採捕禁止）", source: GUJO_RULES },
      { text: "25歳未満は無料", source: GUJO_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "itadorigawa-joryu",
    name: "板取川上流漁業協同組合",
    shortName: "板取川上流漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "美濃市乙狩と関市洞戸下洞戸を結ぶ線から上流の板取川と、その支派川（高賀川など）。関市洞戸・板取が主な流域。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "15,000円", source: ITADORI_RULES },
      { label: "アユ 日券", price: "3,000円", note: onsite("1,500"), source: ITADORI_RULES },
      { label: "雑魚 年券", price: "4,500円", source: ITADORI_RULES },
      { label: "雑魚 日券", price: "1,500円", note: onsite("1,500"), source: ITADORI_RULES },
    ],
    seasons: [
      { fish: "アユ", period: AYU, source: ITADORI_RULES },
      { fish: "あまご", period: FROM_FEB, source: ITADORI_RULES },
      { fish: "にじます・おいかわ", period: "3/1〜9/30（にじますの特定釣漁場は1年中）", source: ITADORI_RULES },
      { fish: "うぐい", period: "6/1〜9/30", source: ITADORI_RULES },
      { fish: "うなぎ", period: "4/1〜9/30", source: ITADORI_RULES },
    ],
    rules: [
      { text: "洞戸堰堤（白谷堰堤）の上流20m〜下流90mは、4/1〜6/30がすべての魚で禁止", source: ITADORI_RULES },
      { text: "松根橋・縄文橋・下洞戸橋など、橋や堰堤の近く15か所に1年中の禁止区域がある。対象の魚は区域で違うので、現地の標識で確認", source: ITADORI_RULES },
      { text: "アユのルアー釣りとエサ釣りは禁止", source: ITADORI_RULES },
      { text: "全長制限: あまご・にじます15cm、うぐい10cm、うなぎ30cm（これより小さいものは採捕禁止）", source: ITADORI_RULES },
      { text: "中学生以下は無料", source: ITADORI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kani",
    name: "可児漁業協同組合",
    shortName: "可児漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "可児市大脇から上流の可児川と、久々利川・矢戸川・姫川・瀬田川などの支派川。",
      source: PLAN,
    },
    fees: [
      { label: "全魚種 年券", price: "3,000円", source: KANI_RULES },
      { label: "全魚種 日券", price: "500円", note: "中学生以下は無料", source: KANI_RULES },
    ],
    seasons: [
      { fish: "にじます・こい・ふな・うなぎ・もろこ・おいかわ", period: ALL_YEAR, source: KANI_RULES },
      { fish: "うぐい", period: UGUI, source: KANI_RULES },
      { fish: "わかさぎ", period: "10/1〜翌3/31", source: KANI_RULES },
    ],
    rules: [
      { text: "可児市土田のはね橋から上流50mは、1年中禁止。小渕溜池・谷山溜池・松野池は、えん堤の下200mに禁止区域がある", source: KANI_RULES },
      { text: "竿は2本まで", source: KANI_RULES },
      { text: "全長制限: こい20cm・ふな6cm・うなぎ30cm・うぐい10cm（これより小さいものは採捕禁止）", source: KANI_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "kisogawa-gifu-aichi",
    name: "木曽川長良川下流・日本ライン・愛北・木曽川漁業協同組合（木曽川・内共第48号）",
    shortName: "木曽川の4漁協",
    prefecture: "岐阜県",
    alsoPrefectures: ["愛知県"],
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "今渡えん堤（美濃加茂市・可児市）から東海大橋（海津市）までの木曽川と、北派川・南派川・新境川・加茂川などの支派川。4つの漁協に共通の遊漁規則がある。",
      source: PLAN,
    },
    fees: [
      { label: "アユ（雑魚を含む） 年券", price: "6,000円", note: "11月〜3月末だけの券は3,000円", source: KISO_BORDER_RULES },
      { label: "アユ（雑魚を含む） 日券", price: "1,500円", note: "現場で監視員に払うと加算あり", source: KISO_BORDER_RULES },
      { label: "雑魚 日券", price: "500円", note: onsite("500"), source: KISO_BORDER_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公表する日（6/1以降）〜12/31", source: KISO_BORDER_RULES },
      { fish: "あまご", period: "2/1〜9/9", source: KISO_BORDER_RULES },
      { fish: "うぐい", period: UGUI, source: KISO_BORDER_RULES },
      { fish: "こい・ふな・うなぎ・おいかわ", period: ALL_YEAR, source: KISO_BORDER_RULES },
    ],
    rules: [
      { text: "犬山頭首工の上流100m〜下流120mと、馬飼頭首工の上下200mは、1年中すべての魚が禁止", source: KISO_BORDER_RULES },
      { text: "今渡発電所えん堤の上流90m〜下流280mは、4/1〜8/31が禁止", source: CLOSED_AREAS },
      { text: "東海道線の下り線の鉄橋から上流1,000mと、南派川の分かれ目〜小網橋は、9/1〜11/30が禁止", source: KISO_BORDER_RULES },
      { text: "全長制限: こい20cm・ふな6cm・うぐい10cm・あまご15cm・うなぎ30cm", source: KISO_BORDER_RULES },
      { text: "中学生以下と70歳以上は、雑魚の竿釣りが無料", source: KISO_BORDER_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "ena",
    name: "恵那漁業協同組合",
    shortName: "恵那漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "笠置えん堤（恵那市・瑞浪市）から長野県境までの木曽川と、付知川・中津川・阿木川・落合川・川上川などの支派川。阿木川ダム湖も含む。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "15,000円", source: ENA_RULES },
      { label: "アユ 日券", price: "3,500円", note: onsite("3,500"), source: ENA_RULES },
      { label: "雑魚 年券", price: "7,000円", source: ENA_RULES },
      { label: "雑魚 日券", price: "1,500円", note: onsite("1,500"), source: ENA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: AYU, source: ENA_RULES },
      { fish: "あまご・いわな", period: FROM_FEB, source: ENA_RULES },
      { fish: "うぐい", period: UGUI, source: ENA_RULES },
      { fish: "にじます・こい・もろこ・うなぎ・おいかわ", period: ALL_YEAR, source: ENA_RULES },
    ],
    rules: [
      { text: "1年中の禁止区域: 阿木川ダム湖の網場〜ダムの下流400m、付知川の支流の白谷・がまん沢、下小路谷・長根川・寺洞川の上流など", source: ENA_RULES },
      { text: "木曽川の落合発電所えん堤から下流360mは、1年中すべての魚が禁止", source: CLOSED_AREAS },
      { text: "阿木川ダム湖（網場から上流）のにじますは、ルアー・フライ・テンカラだけ。釣った魚はその場で放流", source: ENA_RULES },
      { text: "付知川・中津川・落合川・川上川・阿木川に、釣り専用区がある", source: ENA_RULES },
      { text: "竿は、アユ・あまご・いわな・にじますは1本、ほかの魚は3本以内。四ツ目川の睦橋〜恵比寿橋は中学生以下だけが釣りをできる", source: ENA_RULES },
      { text: "高校生以下は無料", source: ENA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "masudagawa",
    name: "益田川漁業協同組合",
    shortName: "益田川漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "金山橋（下呂市金山町）からJR高山本線の益田川橋梁（下呂市・高山市久々野町）までの飛騨川（益田川）と、小坂川・山之口川・竹原川・門和佐川などの支派川。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "13,000円", source: MASUDA_RULES },
      { label: "アユ 日券", price: "3,000円", note: onsite("3,000"), source: MASUDA_RULES },
      { label: "雑魚 年券", price: "9,500円", source: MASUDA_RULES },
      { label: "雑魚 日券", price: "2,200円", note: onsite("2,200"), source: MASUDA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: AYU, source: MASUDA_RULES },
      { fish: "あまご・いわな", period: FROM_FEB, source: MASUDA_RULES },
      { fish: "うなぎ", period: "4/1〜9/30", source: MASUDA_RULES },
      { fish: "うぐい", period: UGUI, source: MASUDA_RULES },
      { fish: "にじます・こい・おいかわなど", period: ALL_YEAR, source: MASUDA_RULES },
    ],
    rules: [
      { text: "4/1〜8/31の禁止区域: 瀬戸第一発電所えん堤の上流50m〜下流60m、下原発電所えん堤の上流180m〜下流150m、大船渡発電所えん堤の上流60m〜下流100m", source: CLOSED_AREAS },
      { text: "久野川（飛騨川の合流点から上流1,000m）は、釣った魚をその場で放流する区間。ルアー・フライ・テンカラだけ", source: MASUDA_RULES },
      { text: "全長制限: あまご・いわな15cm、こい20cm、うぐい10cm、うなぎ30cm（以下は採捕禁止）", source: MASUDA_RULES },
      { text: "高校生以下は無料", source: MASUDA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "masudagawa-joryu",
    name: "益田川上流漁業協同組合",
    shortName: "益田川上流漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "JR高山本線の益田川橋梁（下呂市・高山市久々野町）から上流の飛騨川と、秋神川・無数河川・青屋川・九蔵川などの支派川。高山市の久々野町・朝日町・高根町が主な流域。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "16,000円", source: MASUDA_JORYU_RULES },
      { label: "アユ 日券", price: "3,000円", note: onsite("3,000"), source: MASUDA_JORYU_RULES },
      { label: "雑魚 年券", price: "8,000円", source: MASUDA_JORYU_RULES },
      { label: "雑魚 日券", price: "1,500円", note: onsite("1,500"), source: MASUDA_JORYU_RULES },
    ],
    seasons: [
      { fish: "アユ", period: AYU, source: MASUDA_JORYU_RULES },
      { fish: "あまご・いわな", period: "3/1〜9/30", source: MASUDA_JORYU_RULES },
      { fish: "うぐい", period: UGUI, source: MASUDA_JORYU_RULES },
      { fish: "にじます・こい・ふな・うなぎ・おいかわなど", period: ALL_YEAR, source: MASUDA_JORYU_RULES },
    ],
    rules: [
      { text: "秋神川のこおろぎ橋〜秋神ダムの合流点と、あららぎ湖は、釣った魚をその場で放流する区間。ルアー・毛針だけ", source: MASUDA_JORYU_RULES },
      { text: "1年中の禁止区域: 秋神川の支流の白谷川、西洞川のハッチャ堰堤から上流、栃洞川、野麦の本谷（本谷橋から上流）など", source: MASUDA_JORYU_RULES },
      { text: "舟を使った釣りは禁止（あららぎ湖を除く）。アユの友釣りにリールは使えない", source: MASUDA_JORYU_RULES },
      { text: "中学生以下は無料", source: MASUDA_JORYU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "mazegawa-joryu",
    name: "馬瀬川上流漁業協同組合",
    shortName: "馬瀬川上流漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "下呂市馬瀬下山と金山町弓掛を結ぶ線から上流の馬瀬川と、小原川などの支派川。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "16,000円", source: MAZE_JORYU_RULES },
      { label: "アユ 日券", price: "3,000円", note: onsite("3,000"), source: MAZE_JORYU_RULES },
      { label: "雑魚 年券", price: "7,000円", source: MAZE_JORYU_RULES },
      { label: "雑魚 日券", price: "1,500円", note: onsite("1,500"), source: MAZE_JORYU_RULES },
    ],
    seasons: [
      { fish: "アユ", period: AYU, source: MAZE_JORYU_RULES },
      { fish: "あまご・いわな", period: FROM_FEB, source: MAZE_JORYU_RULES },
      { fish: "うぐい", period: UGUI, source: MAZE_JORYU_RULES },
      { fish: "にじます・こい・うなぎ・おいかわ", period: ALL_YEAR, source: MAZE_JORYU_RULES },
    ],
    rules: [
      { text: "1年中の禁止区域: 葛谷・小川林谷・里谷・黒石谷・西無笹谷・一之谷（下呂市馬瀬）、松谷・小原川（高山市清見町大原）の全域", source: MAZE_JORYU_RULES },
      { text: "アユは友釣りだけ。リールとアユルアーは使えない", source: MAZE_JORYU_RULES },
      { text: "全長制限: あまご・いわな15cm、うぐい10cm、こい20cm、うなぎ30cm（以下は採捕禁止）", source: MAZE_JORYU_RULES },
      { text: "竿は、アユとあまご・いわなは1本、ほかの魚は3本以内。高校生以下は無料", source: MAZE_JORYU_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "waragawa",
    name: "和良川漁業協同組合",
    shortName: "和良川漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "中原用水えん堤（下呂市・郡上市和良町）から上流の和良川と、土京川・鬼谷川・入間川などの支派川。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "13,000円", source: WARA_RULES },
      { label: "アユ 日券", price: "3,000円", note: onsite("3,000"), source: WARA_RULES },
      { label: "雑魚 年券", price: "6,000円", source: WARA_RULES },
      { label: "雑魚 日券", price: "2,000円", note: onsite("2,000"), source: WARA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: AYU, source: WARA_RULES },
      { fish: "あまご・いわな", period: FROM_FEB, source: WARA_RULES },
    ],
    rules: [
      { text: "和良川の支流の谷（神淵洞谷・井谷洞谷・真那ヶ洞谷・笹洞谷・大洞谷など15か所）の合流点から上流は、1年中禁止", source: WARA_RULES },
      { text: "鬼谷湖（八幡町美山）と流れ込む川は、釣った魚をその場で放流する特定釣漁場（別料金。毛針・ルアーだけ）", source: WARA_RULES },
      { text: "全長制限: あまご・いわな15cm、こい20cm、うなぎ30cm、おいかわ・うぐい10cm（以下は採捕禁止）", source: WARA_RULES },
      { text: "高校生以下は無料", source: WARA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "miyagawa-gifu",
    name: "宮川漁業協同組合",
    shortName: "宮川漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "飛騨市古川町野口から上流の宮川と、川上川・苔川・大八賀川・江名子川などの支派川。スサコ頭首工から下流の荒城川、下切発電所えん堤から下流の小八賀川も含む。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "12,000円", source: MIYAGAWA_RULES },
      { label: "アユ 日券", price: "2,500円", note: onsite("2,500"), source: MIYAGAWA_RULES },
      { label: "雑魚 年券", price: "8,000円", source: MIYAGAWA_RULES },
      { label: "雑魚 日券", price: "1,500円", note: onsite("1,500"), source: MIYAGAWA_RULES },
      { label: "アユ・雑魚共通 年券", price: "20,000円", source: MIYAGAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: AYU, source: MIYAGAWA_RULES },
      { fish: "やまめ・いわな・にじます", period: FROM_MAR, source: MIYAGAWA_RULES },
    ],
    rules: [
      { text: "高山市街の宮川は、枡形橋の上流端から連合橋の下流端まで、1年中すべての魚が禁止", source: MIYAGAWA_RULES },
      { text: "荒城川の瀬戸川頭首工〜宮川の合流点（800m）と、一之宮町の餅谷川の全域も、1年中禁止", source: MIYAGAWA_RULES },
      { text: "アユの友釣りは、解禁日から9/15までリールを使えない", source: MIYAGAWA_RULES },
      { text: "全長制限: やまめ・にじます・いわな15cm、こい20cm、うなぎ30cm、うぐい10cm（これより小さいものは採捕禁止）", source: MIYAGAWA_RULES },
      { text: "高校生以下は無料", source: MIYAGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "takaharagawa",
    name: "高原川漁業協同組合",
    shortName: "高原川漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "新猪谷橋（飛騨市神岡町中山・富山県境）のあたりから上流の高原川と、蒲田川・双六川・跡津川・山田川・吉田川・蔵柱川などの支派川。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "25,000円", source: TAKAHARA_RULES },
      { label: "アユ 日券", price: "3,500円", note: onsite("3,500"), source: TAKAHARA_RULES },
      { label: "雑魚 年券", price: "8,000円", source: TAKAHARA_RULES },
      { label: "雑魚 日券", price: "2,000円", note: onsite("2,000"), source: TAKAHARA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公表する日（5/11以降）〜10/25", source: TAKAHARA_RULES },
      { fish: "やまめ・いわな・にじます", period: "3/1 午前5時〜9/9", source: TAKAHARA_RULES },
      { fish: "うぐい", period: "3/1〜3/31、6/1〜10/25", source: TAKAHARA_RULES },
    ],
    rules: [
      { text: "1年中の禁止区域: 浅井田ダム（東町発電所堰堤）の上流100m〜下流50m、蒲田川の旧中尾橋の上下100m、双六川ダムから上流、深洞谷の全域など", source: TAKAHARA_RULES },
      { text: "蒲田川の右俣谷は2026/12/31まで、左俣谷は2027/1/1〜2028/12/31が禁漁（年で入れ替わる）", source: TAKAHARA_RULES },
      { text: "蒲田川の一部（道観松砂防堰堤から下流、たから流路工の第5床固まで）は、釣った魚をその場で放流する区間。返しのない1本針のルアー・フライ・テンカラだけ", source: TAKAHARA_RULES },
      { text: "いわな・やまめは1人1日20尾まで。全長制限: やまめ・いわな15cm、うぐい10cm（以下は採捕禁止）", source: TAKAHARA_RULES },
      { text: "18歳以下は無料", source: TAKAHARA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "nyukawa",
    name: "丹生川漁業協同組合",
    shortName: "丹生川漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "下切発電所えん堤（高山市丹生川町新張）から上流の小八賀川と、スサコ頭首工（丹生川町柏原）から上流の荒城川、その支派川。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "10,000円", source: NYUKAWA_RULES },
      { label: "アユ 日券", price: "2,000円", note: onsite("2,000"), source: NYUKAWA_RULES },
      { label: "やまめ・いわな・にじますなど 年券", price: "5,000円", source: NYUKAWA_RULES },
      { label: "やまめ・いわな・にじますなど 日券", price: "1,000円", note: onsite("1,000"), source: NYUKAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公表する日（5/11以降）〜10/31", source: NYUKAWA_RULES },
      { fish: "やまめ・いわな・にじます・おいかわ", period: FROM_MAR, source: NYUKAWA_RULES },
      { fish: "うぐい", period: "6/1〜9/9", source: NYUKAWA_RULES },
    ],
    rules: [
      { text: "小八賀川の1年中の禁止区域: 久手のみこし橋から上流、池之俣の旗鉾発電所の取水口から上流、岩井谷の平金橋から上流、神馬橋と小舟橋の上下50m、根方の琴ヶ淵から下流400m", source: NYUKAWA_RULES },
      { text: "荒城川の1年中の禁止区域: 丹生川ダムの上流1,364m〜下流200m、折敷地の島田橋から下流200mなど", source: NYUKAWA_RULES },
      { text: "全長制限: やまめ・いわな・にじます15cm、うぐい10cm（これより小さいものは採捕禁止）", source: NYUKAWA_RULES },
      { text: "高校生以下は無料", source: NYUKAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
  {
    id: "shogawa-gifu",
    name: "庄川漁業協同組合",
    shortName: "庄川漁協",
    prefecture: "岐阜県",
    officialUrl: RIGHTS_LIST,
    jurisdiction: {
      text: "白川村小白川（富山県境のあたり）から上流の庄川と、大白川・荒谷川・牛首谷川・尾上郷川・六厩川・一色川などの支派川。白川村と高山市荘川町が主な流域。",
      source: PLAN,
    },
    fees: [
      { label: "アユ 年券", price: "7,000円", source: SHOGAWA_RULES },
      { label: "アユ 日券", price: "2,000円", note: onsite("1,000"), source: SHOGAWA_RULES },
      { label: "雑魚 年券", price: "6,000円", source: SHOGAWA_RULES },
      { label: "雑魚 日券", price: "1,000円", note: onsite("1,000"), source: SHOGAWA_RULES },
    ],
    seasons: [
      { fish: "アユ", period: "漁協が公表する日〜10/31", source: SHOGAWA_RULES },
      { fish: "やまめ・いわな・にじます・こい・ふな・うなぎなど", period: "3/1〜9/9", source: SHOGAWA_RULES },
      { fish: "うぐい", period: "3/1〜3/31、6/1〜9/9", source: SHOGAWA_RULES },
    ],
    rules: [
      { text: "鳩谷ダム・椿原ダムの上流200m〜下流500m、御母衣ダムの上流1,300m〜下流800mと、各発電所の放水口の近くは、1年中の禁止区域", source: SHOGAWA_RULES },
      { text: "大白川・大黒川・荒谷・町屋川・御手洗川などの支流にも、1年中の禁止区域がある", source: SHOGAWA_RULES },
      { text: "アユのルアー釣りは禁止。毛針釣りは8/15まで禁止", source: SHOGAWA_RULES },
      { text: "全長制限: やまめ・いわな・にじます・ふな15cm、こい20cm、うぐい10cm、うなぎ30cm（以下は採捕禁止）", source: SHOGAWA_RULES },
      { text: "中学生以下は無料", source: SHOGAWA_RULES },
    ],
    seasonYear: "2026",
    verifiedAt: VERIFIED,
  },
];

const GUJO_NAGARA = {
  coopId: "gujo",
  evidence: { text: "郡上市の長良川は、長良川発電所（美濃市洲原）から上流を管轄する郡上漁協の区域（内共第17号）", source: PLAN },
};
const GUJO_YOSHIDA = {
  coopId: "gujo",
  evidence: { text: "吉田川は郡上漁協の区域（内共第17号）", source: PLAN },
};
const CHUO_NAGARA = {
  coopId: "nagaragawa-chuo",
  evidence: { text: "関市・美濃市の長良川は、岐阜市上芥見〜美濃市洲原を管轄する長良川中央漁協の区域（内共第16号）", source: PLAN },
};
const ITADORI = {
  coopId: "itadorigawa-joryu",
  evidence: { text: "関市洞戸・板取の板取川は、下洞戸から上流を管轄する板取川上流漁協の区域（内共第21号）", source: PLAN },
};
const NEO = {
  coopId: "neogawasuji",
  evidence: { text: "本巣市の根尾川は、瑞穂市・大野町の第五床固えん堤から上流を管轄する根尾川筋漁協の区域（内共第8号）", source: PLAN },
};
const IBI_MIWA = {
  coopId: "ibigawa-chubu",
  evidence: { text: "揖斐川町三輪の揖斐川は、西平えん堤から下流を管轄する揖斐川中部漁協の区域（内共第9号）", source: PLAN },
  note: "西平えん堤から上流は、揖斐川久瀬漁協の区域です。えん堤の上流90mから下流150mまでは、1年中、釣り禁止です。",
};
const IBIKYO = {
  coopId: "ibigawa-kuze",
  evidence: { text: "揖斐峡は西平ダムでできた湖（岐阜県観光連盟）。西平えん堤から上流は揖斐川久瀬漁協の区域（内共第10号）", source: PLAN },
  note: "西平えん堤の上流90mから下流150mまでは、1年中、釣り禁止です。えん堤から下流は、揖斐川中部漁協の区域です。",
};
const SEINO_IBI = {
  coopId: "seino-suisan",
  evidence: { text: "大垣市の揖斐川は、今尾橋の上流300m〜神戸町落合を管轄する西濃水産漁協の区域（内共第6号）", source: PLAN },
  note: "旧国道21号の揖斐川大橋の上流など、秋（9月・10月）に釣り禁止になる区間があります。現地の標識を確認してください。",
};
const OEGAWA = {
  coopId: "kaizushi",
  evidence: { text: "海津市の大江川は、大江排水機の閘門から上流を管轄する海津市漁協の区域（内共第3号）", source: PLAN },
  note: "大江川には、漁協が決めた禁止の区間が3か所あります（万寿橋から上流の福江・江東のあたり、森下排水機の樋門から上流、七本戸橋〜二軒家橋）。期間は規則の表から2/1〜12/24と読めます。釣りの前に、漁協か現地の標識で必ず確かめてください。",
};
const GOMIGAWA = {
  coopId: "ibigawa-kaizu-yoro",
  evidence: { text: "五三川は、海津市漁協と養老郡漁協が受け持つ区域（内共第5号）", source: PLAN },
};
const KISO_UNUMA = {
  coopId: "kisogawa-gifu-aichi",
  evidence: { text: "各務原市の木曽川は、今渡えん堤〜東海大橋を管轄する4漁協の区域（内共第48号）", source: PLAN },
  note: "犬山頭首工の上流100mから下流120mまでは、1年中、釣り禁止です。",
};
const ENA_TSUKECHI = {
  coopId: "ena",
  evidence: { text: "付知川は恵那漁協の区域（内共第26号）", source: PLAN },
  note: "付知川に流れ込む白谷・がまん沢などの支流は、1年中、釣り禁止です。",
};
const ENA_AGIGAWA = {
  coopId: "ena",
  evidence: { text: "阿木川は恵那漁協の区域（内共第26号）。遊漁規則に阿木川ダム湖のきまりがある", source: ENA_RULES },
  note: "阿木川ダム湖の網場からダムまでと、ダムの下流400mまでは、1年中、釣り禁止です。",
};
const MASUDA = {
  coopId: "masudagawa",
  evidence: { text: "下呂市森・幸田の飛騨川は、金山橋〜JR益田川橋梁を管轄する益田川漁協の区域（内共第29号）", source: PLAN },
};
const AKIGAMI = {
  coopId: "masudagawa-joryu",
  evidence: { text: "秋神川は益田川上流漁協の区域（内共第30号）", source: PLAN },
  note: "こおろぎ橋から秋神ダムの合流点までは、いわな・あまご・にじますなどをその場で放流する区間です（ルアー・毛針だけ）。支流の白谷川は1年中、釣り禁止です。",
};
const MAZE = {
  coopId: "mazegawa-joryu",
  evidence: { text: "下呂市馬瀬の馬瀬川は、馬瀬下山から上流を管轄する馬瀬川上流漁協の区域（内共第32号）", source: PLAN },
};
const WARA = {
  coopId: "waragawa",
  evidence: { text: "郡上市和良町の和良川は、中原用水えん堤から上流を管轄する和良川漁協の区域（内共第33号）", source: PLAN },
};
const MIYAGAWA = {
  coopId: "miyagawa-gifu",
  evidence: { text: "高山市の宮川は、飛騨市古川町野口から上流を管轄する宮川漁協の区域（内共第38号）", source: PLAN },
  note: "枡形橋の上流端から連合橋の下流端までの宮川は、1年中、釣り禁止です。朝市のある本町のあたりはこの区間に入るとみられるので、遊漁券があっても釣りはできません。",
};
const TAKAHARA = {
  coopId: "takaharagawa",
  evidence: { text: "高原川は、新猪谷橋（富山県境）から上流を管轄する高原川漁協の区域（内共第39号）", source: PLAN },
};
const SHOGAWA = {
  coopId: "shogawa-gifu",
  evidence: { text: "白川村の庄川は、小白川から上流を管轄する庄川漁協の区域（内共第46号）", source: PLAN },
  note: "荻町の下流にある鳩谷ダムは、上流200mから下流500mまでが1年中の禁止区域です。",
};

/** 川・湖のスポット → 漁協。区間で分かれる川は、掲載の住所・座標で決めた */
export const GIFU_SPOT_LINKS: Record<string, InlandFisherySpotLink> = {
  "nagara-river-gujo": GUJO_NAGARA,
  "nagaragawa-gujo": GUJO_NAGARA,
  "nagaragawa-gujo-gifu": GUJO_NAGARA,
  "nagaragawa-shirotori-gifu": GUJO_NAGARA,
  "nagarakawa-gujo-hachiman-a10": GUJO_NAGARA,
  "gujo-nagarakawa-minami-a13": GUJO_NAGARA,
  "yoshidagawa-gujo-gifu": GUJO_YOSHIDA,
  "yoshidagawa-gujo-hachiman-a12": GUJO_YOSHIDA,
  "waragawa-gifu": WARA,
  "waragawa-gujo-wara-a12": WARA,
  "nagaragawa-seki-mino": CHUO_NAGARA,
  "nagaragawa-mino-gifu": CHUO_NAGARA,
  "nagarakawa-seki-mino-a10": CHUO_NAGARA,
  "nagarakawa-mino-katachi-a12": CHUO_NAGARA,
  "seki-mugigawa-miyama-a13": {
    coopId: "nagaragawa-chuo",
    evidence: { text: "関市武芸川町の武儀川は、若鮎橋の下流160mから下流を管轄する長良川中央漁協の区域（内共第16号）", source: PLAN },
    note: "若鮎橋（山県市中洞・関市武芸川町谷口）の下流160mから上流は、美山漁協の区域です。",
  },
  "nagaragawa-gifu-city": {
    coopId: "nagaragawa",
    evidence: { text: "岐阜市湊町の長良川は、長良大橋〜岐阜市上芥見を管轄する長良川漁協の区域（内共第14号）", source: PLAN },
  },
  "itadorigawa-gifu": ITADORI,
  "itadorigawa-horado-gifu": ITADORI,
  "itadorigawa-horado-a9": ITADORI,
  "itadorigawa-itadori-a10": ITADORI,
  "neogawa-motosu": NEO,
  "neogawa-gifu": NEO,
  "neogawa-motosu-gifu": NEO,
  "neogawa-motosu-a9": NEO,
  "neogawa-motosu-a10": NEO,
  "ibigawa-river": IBI_MIWA,
  "ibigawa-ibigawa": IBI_MIWA,
  "ibigawa-ibigawacho": IBI_MIWA,
  "ibigawa-upper-ibikyo": IBIKYO,
  "ibigawa-ibikyo-gifu": IBIKYO,
  "ibigawa-sakauchi": {
    coopId: "ibigawa-joryu",
    evidence: { text: "揖斐川町坂内の坂内川は、揖斐川上流漁協の区域（内共第11号）", source: PLAN },
  },
  "ogaki-kuisegawa": {
    coopId: "seino-suisan",
    evidence: { text: "杭瀬川は西濃水産漁協の区域（内共第6号）", source: PLAN },
  },
  "ibigawa-ogaki-gifu": SEINO_IBI,
  "ibigawa-ogaki-sunomata-a12": SEINO_IBI,
  "ogaki-ibigawa-ibibashi-a13": SEINO_IBI,
  "ogaki-suimongawa-e8": {
    coopId: "seino-suisan",
    evidence: { text: "水門川は西濃水産漁協の区域（内共第6号）", source: PLAN },
    note: "大垣市笠縫町から国道258号の八兵衛橋の下流端までの水門川は、支流も含めて1年中、釣り禁止です。大垣駅のまわりはこの区間に入るとみられるので、遊漁券があっても釣りはできません。",
  },
  "oegawa-gifu": OEGAWA,
  "oegawa-kaizu-yoro-suiro-a12": OEGAWA,
  "gomigawa-gifu": GOMIGAWA,
  "gomigawa-yoro-ogaki-a11": GOMIGAWA,
  "kanigawa-gifu": {
    coopId: "kani",
    evidence: { text: "可児市広見の可児川は、可児市大脇から上流を管轄する可児漁協の区域（内共第23号）", source: PLAN },
  },
  "kisogawa-kakamigahara": KISO_UNUMA,
  "kisogawa-kakamigahara-inuyama-a12": KISO_UNUMA,
  "kakamigahara-kisogawa-mitsuyama-a13": KISO_UNUMA,
  "kisogawa-minokamo-a10": {
    coopId: "kisogawa-gifu-aichi",
    evidence: { text: "美濃加茂市の木曽川のうち、今渡えん堤から下流は4漁協の区域（内共第48号）", source: PLAN },
    note: "今渡えん堤から上流の木曽川は、日本ライン漁協と木曽川中流漁協の区域です。えん堤の上流90mから下流280mまでは、4月1日から8月31日まで釣り禁止です。",
  },
  "tsukechigawa-gifu": ENA_TSUKECHI,
  "tsukechigawa-nakatsugawa-a11": ENA_TSUKECHI,
  "kisogawa-nakatsugawa": {
    coopId: "ena",
    evidence: { text: "中津川市の木曽川は、笠置えん堤〜長野県境を管轄する恵那漁協の区域（内共第26号）", source: PLAN },
    note: "落合発電所のえん堤から下流360mまでは、1年中、釣り禁止です。",
  },
  "nakatsugawa-naegi-gifu": {
    coopId: "ena",
    evidence: { text: "中津川市の中津川と木曽川は、恵那漁協の区域（内共第26号）", source: PLAN },
  },
  "enakyo-gifu": {
    coopId: "ena",
    evidence: { text: "恵那市の木曽川（恵那峡）は、笠置えん堤〜長野県境を管轄する恵那漁協の区域（内共第26号）", source: PLAN },
    note: "大井ダムのえん堤から下流の東雲橋までには、漁協が決めた禁止の区域があります。対象の魚と期間は、漁協か現地の標識で確かめてください。",
  },
  "agigawa-dam-gifu": ENA_AGIGAWA,
  "ena-agigawa-damuko-a13": ENA_AGIGAWA,
  "hidagawa-gero": MASUDA,
  "hidagawa-gero-gifu": MASUDA,
  "hidagawa-gero-onsen-a10": MASUDA,
  "gero-masudagawa-onsen-a13": MASUDA,
  "akigamigawa-asahi-gifu": AKIGAMI,
  "akigamigawa-asahi-a11": AKIGAMI,
  "mazegawa-gifu": MAZE,
  "mazegawa-gero-a9": MAZE,
  "mazegawa-gero-maze-a11": MAZE,
  "miyagawa-hida-gifu": MIYAGAWA,
  "miyagawa-takayama-a11": MIYAGAWA,
  "takaharagawa-okuhida": TAKAHARA,
  "takaharagawa-hida-tochio-a12": TAKAHARA,
  "takayama-kobachigawa-a13": {
    coopId: "nyukawa",
    evidence: { text: "高山市丹生川町の小八賀川は、下切発電所えん堤（丹生川町新張）から上流を管轄する丹生川漁協の区域（内共第43号）", source: PLAN },
    note: "下切発電所えん堤から下流の小八賀川は、宮川漁協の区域です。",
  },
  "shirakawa-shogawa": SHOGAWA,
  "shogawa-shirakawago-gifu": SHOGAWA,
  "shogawa-shirakawago-a11": SHOGAWA,
  "shirakawa-shogawa-jouryu-a13": SHOGAWA,
};
