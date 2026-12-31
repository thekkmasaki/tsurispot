# 声と字幕つきのリール（見本の段階。自動投稿にはつないでいない）

県×魚の一覧の前に、その魚の意外な事実を声と字幕で入れる型です。

1. `facts.mjs` に台本を書く。事実は論文か大学・公的機関の発表まで確かめ、`sources` に残す
2. 台本を JSON にして `voice.py` で声（voice.wav）と字幕の時刻（timing.json）を作る。1文ずつ声にし、読みがなを表示する
3. 魚と港の名前、数字の読みを1本ずつ確かめる
4. `node scripts/sns/fact-reel/render.mjs <slug> <声のフォルダ> <出力.mp4>`

声は Kokoro-82M（Apache-2.0）。`jm_kumo` は CC BY 3.0 の朗読データ（Koniwa）で学習しているので、使うときは投稿文に出典を入れる。
