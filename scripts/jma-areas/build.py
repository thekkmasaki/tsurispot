#!/usr/bin/env python3
"""気象庁の予報の地域と市区町村の対応表（src/lib/weather/jma-areas.json）を作る。

使い方（3つのファイルを気象庁ホームページから保存してから）:
  python3 build.py area.json week_area05.json week_area.json ../../src/lib/weather/jma-areas.json
  - https://www.jma.go.jp/bosai/common/const/area.json
  - https://www.jma.go.jp/bosai/forecast/const/week_area05.json
  - https://www.jma.go.jp/bosai/forecast/const/week_area.json

市町村の合併や、気象庁の予報の地域が変わったときに作り直す。
"""
import json
import re
import sys

PREFECTURES = """北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県
新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県
鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県""".split()
# 十勝と奄美の予報は、となりの予報区のファイルに入っている
MERGED = {"014030": "014100", "460040": "460100"}


def split_city(name):
    """「佐世保市（宇久地域を除く）」「仙台市東部」を、市の名前と区分に分ける"""
    m = re.match(r"^(.+?)（(.+)）$", name)
    if m:
        part = m[2]
        return m[1], ("-" if part.endswith("除く") else "") + re.sub(r"(地域)?(を除く)?$", "", part)
    m = re.match(r"^(.+?[市町村])(東部|西部|南部|北部|中西部|平地|山間部.*|[^市町村]{2,})$", name)
    return (m[1], m[2]) if m and name[:-1] != m[1] else (name, "")


def main():
    area, week05, week = (json.load(open(p)) for p in sys.argv[1:4])
    points = {w["week"]: w["amedas"] for rows in week.values() for w in rows}
    areas, cities = {}, {p: {} for p in PREFECTURES}
    for code, node in sorted(area["class10s"].items()):
        prefecture = PREFECTURES[int(code[:2]) - 1]
        name = node["name"]
        if prefecture != "北海道" and not name.startswith(prefecture):
            name = prefecture + name
        office = node["parent"]
        areas[code] = {
            "name": name,
            "office": MERGED.get(office, office),
            "weeks": [[w, points.get(w, "")] for w in week05.get(code, [])],
        }
    for code, node in sorted(area["class20s"].items()):
        area10 = area["class15s"][node["parent"]]["parent"]
        city, part = split_city(node["name"])
        cities[PREFECTURES[int(code[:2]) - 1]].setdefault(city, {})[part] = area10
    # 市の中がすべて同じ地域なら区分はいらない
    for rows in cities.values():
        for city, parts in rows.items():
            codes = set(parts.values())
            rows[city] = codes.pop() if len(codes) == 1 else parts
    with open(sys.argv[4], "w") as f:
        f.write('{"source":"気象庁ホームページ（天気予報の地域の一覧）を加工して作成",\n"areas":{\n')
        f.write(",\n".join(f"{json.dumps(k)}:{json.dumps(v, ensure_ascii=False, separators=(',', ':'))}" for k, v in areas.items()))
        f.write('\n},\n"cities":{\n')
        f.write(",\n".join(f"{json.dumps(k, ensure_ascii=False)}:{json.dumps(v, ensure_ascii=False, separators=(',', ':'))}" for k, v in cities.items()))
        f.write("\n}}\n")
    print(len(areas), sum(map(len, cities.values())))
    print({p: {c: v for c, v in r.items() if isinstance(v, dict)} for p, r in cities.items() if any(isinstance(v, dict) for v in r.values())})


if __name__ == "__main__":
    main()
