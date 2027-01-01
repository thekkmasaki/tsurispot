/**
 * 一部だけ禁止の釣り場を、リールに載せるための短い説明（2027-01-01 ユーザー判断）。
 *
 * それまでは一部でも禁止があれば載せていなかったが、アジュール舞子のような有名な所がすべて抜け、リールを出す意味が薄れていた。
 * 載せるのは「どこなら釣りができるか」が公式の案内で分かっている所だけ。画像と投稿文に、釣れる場所と禁止の場所を必ず書く。
 * - fishingBan.open がある所（src/lib/data/ban-headlines-open.ts の openLabel など）… そのラベルを使う
 * - 釣りができる場所が限られる所（同じファイルの openLabel が無いもの）のうち、一年中使えて場所がはっきりしている所 … 下の LIMITED
 * 載せない: 全面禁止、公式で確かめていない情報、禁止の場所しか分からない所、季節や開放日だけの所
 */
import type { FishingSpot } from "@/types";
import { banReasonKey } from "@/lib/data/ban-headlines";

export interface ReelBan {
  /** 画像に出す短い説明（22文字まで） */
  label: string;
  /** キャプションに出す文 */
  text: string;
}

/** reasonKey は禁止の本文の目印（ban-headlines-open.ts と同じ）。本文が書き換わったら、読み直すまで載せない */
const LIMITED: { reasonKey: string; label: string; slugs: string[] }[] = [
  { reasonKey: "3c9934b0", label: "「海の広場」だけ釣り可・ほかは禁止", slugs: ["sendai-chuo-park", "sendai-ko-chuo-koen"] },
  { reasonKey: "00106365", label: "海釣り施設と人工磯などだけ釣り可", slugs: ["wakasu-seaside-park"] },
  { reasonKey: "3d6f250d", label: "海釣り施設と人工磯だけ釣り可", slugs: ["wakasu-kaihin-add2"] },
  { reasonKey: "91c8bf60", label: "入船公園など指定の施設だけ釣り可", slugs: ["tomakomai-nishi-port"] },
  { reasonKey: "f5ae26f4", label: "「みなと広場」だけ釣り可・ほかは禁止", slugs: ["jonanjima-seaside-park"] },
  { reasonKey: "094a7abf", label: "餅ヶ浜地区の桟橋だけ釣り可", slugs: ["beppu-port"] },
  { reasonKey: "12b9ec28", label: "餅ヶ浜地区の桟橋だけ釣り可", slugs: ["beppu-kokusai-port"] },
  { reasonKey: "c9f1abba", label: "表示のある釣り開放区域だけ釣り可", slugs: ["seaside-cosmo"] },
  { reasonKey: "34165228", label: "南護岸と北東護岸の一部だけ釣り可", slugs: ["maishima-gogan", "maishima-tsuri", "maishima-seaside-promenade", "maishima-gogan-a11"] },
  { reasonKey: "1aa8d85d", label: "柵のある決められた場所だけ釣り可", slugs: ["soma-port"] },
  { reasonKey: "b381836f", label: "柵のある区域だけ釣り可・防波堤は禁止", slugs: ["soma-ko-matsukawa"] },
  { reasonKey: "c42bf4da", label: "柵のある海釣り公園だけ釣り可", slugs: ["soma-kou-5gou-futou"] },
  { reasonKey: "206ce2b1", label: "柵のある決まった釣り場だけ釣り可", slugs: ["soma-rokugou-wharf-a12"] },
  { reasonKey: "9256e7af", label: "2号ふ頭先端の開放エリアだけ釣り可", slugs: ["onahama-aquamarine-park6"] },
  { reasonKey: "284f85fc", label: "2号ふ頭先端の指定区域だけ釣り可", slugs: ["onahama-nigo-wharf-a12"] },
  { reasonKey: "eb0daafd", label: "2号ふ頭先端の指定区域だけ釣り可", slugs: ["iwaki-onahama-aquamarine-back-a13"] },
  { reasonKey: "210f0d2c", label: "富田の親水防波堤と魚釣護岸だけ釣り可", slugs: ["imabari-port"] },
  { reasonKey: "00ac63a4", label: "有料の海釣りGOの中だけ釣り可", slugs: ["rokko-island-marine-park"] },
  { reasonKey: "ca7fa760", label: "東端の観音東防波堤だけ釣り可", slugs: ["hiroshima-kannon-marina"] },
  { reasonKey: "65d1cd37", label: "釣り桟橋だけ釣り可", slugs: ["iwaki-sunmarina"] },
  { reasonKey: "ca22c052", label: "釣り桟橋だけ釣り可・ほかは禁止", slugs: ["ishida-fisherina-toyama"] },
  { reasonKey: "c9e5fef0", label: "脇田海釣り桟橋だけ釣り可", slugs: ["wakita-gyokou"] },
  { reasonKey: "a6f6ab60", label: "鞠山北魚釣り護岸は釣り可・ほかは禁止", slugs: ["tsuruga-shinko-fukui", "tsuruga-shinkou-mariyama-e8", "tsuruga-mariyama-park-a10"] },
  { reasonKey: "7cd5375b", label: "南護岸の東側約550mだけ釣り可", slugs: ["ashiyahama-k8"] },
  { reasonKey: "cd5dc9d7", label: "決められた5か所の桟橋だけ釣り可", slugs: ["hijiriko-nagano", "hijirilake-omi-a11"] },
  { reasonKey: "e8312043", label: "ボートと桟橋だけ釣り可・岸は禁止", slugs: ["naguriko-arima-dam", "naguri-ko"] },
  { reasonKey: "081640fa", label: "予約して料金を払った人だけ釣り可", slugs: ["arari-port"] },
  { reasonKey: "c418ed14", label: "予約して料金を払った人だけ釣り可", slugs: ["nishina-gyokou", "izu-nishina-gyokou-a13"] },
  { reasonKey: "ff1f32a2", label: "アプリで予約・支払いの人だけ釣り可", slugs: ["tago-gyokou"] },
];
const limitedBySlug = new Map(LIMITED.flatMap((x) => x.slugs.map((slug) => [slug, x] as const)));
export const LIMITED_SLUGS = [...limitedBySlug.keys()];

/** 一部だけ禁止で、釣りができる場所が公式で分かっている所の説明。載せられない所（全面禁止・未確認・場所が不明）は null */
export function reelBan(spot: Pick<FishingSpot, "slug" | "fishingBan">): ReelBan | null {
  const ban = spot.fishingBan;
  if (!ban || ban.scope !== "partial" || ban.basis === "unofficial") return null;
  if (ban.open) return { label: ban.open.label, text: ban.open.headline };
  const limited = limitedBySlug.get(spot.slug);
  if (!limited || !ban.headline || banReasonKey(ban.reason) !== limited.reasonKey) return null;
  return { label: limited.label, text: ban.headline };
}
