/**
 * 住所文字列から市区町村（基礎自治体）名を抽出する。
 *
 * エリアページ（/area/[slug]）が region.id 完全一致でスポットを拾い、
 * 同じ市区町村が「伊根 / 伊根・宮津 / 伊根・経ヶ岬」等に分割されて
 * 各ページ数件ずつしか載らない（=「おすすめ3選」）問題を解くため、
 * スポットを市区町村単位でまとめ直す土台に使う。
 *
 * 政令指定都市は市単位に統合（「横浜市中区」→「横浜市」）、
 * 東京23区は区が基礎自治体なので区単位（「江東区」）、
 * 郡は基礎自治体でないため除去（「与謝郡伊根町」→「伊根町」）する。
 */

/**
 * 名前の途中に「市・町・村・郡」があり、最初の「市/区/町/村」や「〇〇郡」で切ると壊れる市町村。
 * 例: 蒲郡市 →「市竹島町」、四日市市 →「四日市」、大町市 →「大町」。
 * 全国1,741市区町村のうち、下の抽出規則で正しく取れない19件すべて（2026-12-31 に全件を照合）。
 * 市川市・市原市・町田市・村上市・郡山市・郡上市などは規則どおりで取れるため入れていない。
 */
export const IRREGULAR_MUNICIPALITIES = [
  "余市町", "田村市", "玉村町", "羽村市", "東村山市", "武蔵村山市", "十日町市", "上市町", "野々市市",
  "大町市", "蒲郡市", "四日市市", "上郡町", "大和郡山市", "下市町", "廿日市市", "小郡市", "大町町", "大村市",
] as const;

const IRREGULAR_PATTERN = new RegExp(`^(?:.{1,4}?郡)?(${IRREGULAR_MUNICIPALITIES.join("|")})`);

/** 都道府県より後ろの住所が上の19市町村のものなら、その名前。違えば null */
export function matchIrregularMunicipality(rest: string): string | null {
  return rest.match(IRREGULAR_PATTERN)?.[1] ?? null;
}

/**
 * @param address 例「〒626-0424 京都府伊根町亀島450」「京都府与謝郡伊根町本庄浜」
 * @param prefecture region.prefecture（例「京都府」）
 * @returns 市区町村名（例「伊根町」）。抽出できなければ null
 */
export function extractMunicipality(address: string, prefecture: string): string | null {
  if (!address) return null;
  // 郵便番号を除去
  let s = address.replace(/〒?\s*\d{3}-?\d{4}/, "").trim();
  // 桁の欠けた郵便番号（「〒322-02 栃木県鹿沼市」「〒Ha 鳥取県湯梨浜町」）も除去
  s = s.replace(/^〒[^\s〒]*\s+/, "");
  // 先頭の都道府県を除去
  if (prefecture && s.startsWith(prefecture)) s = s.slice(prefecture.length);
  else s = s.replace(/^.{2,3}[都道府県]/, ""); // prefが一致しない場合の保険
  const irregular = matchIrregularMunicipality(s);
  if (irregular) return irregular;
  // 島の名前を除去（「八丈島八丈町」→「八丈町」）
  s = s.replace(/^(?:八丈島(?=八丈町)|三宅島(?=三宅村))/, "");
  // 郡を除去（後ろに町村が続くもののみ。「郡上市」を誤除去しない）
  s = s.replace(/^.{1,4}?郡(?=.+?[町村])/, "");
  // 先頭から最初の「市/区/町/村」までを基礎自治体名とする（非貪欲＝政令市は市で止まる）
  const m = s.match(/^(.+?[市区町村])/);
  if (!m) return null;
  // 語順が崩れた住所（「愛媛県〒796-0801, 1700-2 三崎 伊方町」）は、末尾に置かれた市町村名を使う
  if (/[\s\d,、〒A-Za-z]/.test(m[1])) return s.match(/\s([^\s\d,A-Za-z]+[市区町村])$/)?.[1] ?? null;
  return m[1];
}
