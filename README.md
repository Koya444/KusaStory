<img src="docs/icon.png" width="96" alt="「草」の字のアイコン">

# 草物語（KusaStory）

**いつもの左クリック10回で、デスクトップの片隅にあるスロットが1回転。**

もこ・カッパ・くるりといっしょに、枯れた草原へ緑を取りもどすWindows用の常駐ゲームです。
作業をしているうちにリールが回り、「くさ」がたまっていきます。でも、たねを貸してくれたカラスの取り立ては、もうすぐそこ。

[Windows 64bit版をダウンロード](https://github.com/Koya444/KusaStory/releases/latest)

<img src="docs/granga.png" width="450" alt="くるりと黄金獣グランガの対決"> <img src="docs/celestial.png" width="450" alt="虹色の流星の下を3匹が走る天穹草原">

## どんなゲーム？

- 🎰 **ながら遊びのスロット** ── 操作はいりません。空の色が変わったら、何かが起きる前ぶれです。
- 👑 **ヌシとの勝負** ── 勝てば黄金草原へ。灯ろうを3つともすと、雲の上の景色が待っています。
- 🗡️ **42種の装備** ── ぽんの店で集めて着せかえ。★5まで鍛えると目ざめ、相性のいい2つをそろえると、もうひとつの力が出ます。
- 🌱 **緑がもどる町** ── 返済するほど草原が育ち、住人が帰ってきて、次の町へ旅立てます。払えなければ夜逃げです。
- 🌸 **花畑とシール帳** ── 見つけた花やシール、3匹の思い出がたまっていきます。

「くさ」は架空の通貨です。お金を賭けたり、換金したりすることはできません。

## はじめ方

1. [Releases](https://github.com/Koya444/KusaStory/releases) から `-win-x64.zip` で終わるファイルをダウンロードします。
2. ZIPをすべて展開して、`KusaStory.exe` を起動します。
3. **「はじめる」**を押したら、あとはいつもどおりパソコンを使うだけです。

集中したいときは、メニューの「演出控えめ（消音）」をどうぞ。

> 電子署名がないため、Windowsの警告が出ることがあります。配布元とファイル名を確認してから実行してください。

## クリックの計測とセーブ

数えるのは左クリックの回数だけです。押した場所、使っているアプリ、キー入力は記録せず、外部への送信もしません（[計測処理のソース](app/ClickCount.cs)）。

セーブは `%APPDATA%\KusaMate\progress.json` にあり、新しい版にもそのまま引き継がれます。

## ソースから動かす

[Node.js](https://nodejs.org/) を入れて、このフォルダで実行します。配布版とセーブを共有するため、起動中の草物語は先に終了してください。

```powershell
npx electron@45.8.2 app
```

ソース版と配布版では、流れるBGMが異なることがあります。

## クレジット

- 声：VOICEVOX:ずんだもん ／ VOICEVOX:四国めたん ／ VOICEVOX:白上虎太郎
- 音楽（ソース）
  - [Farm Music](https://opengameart.org/content/farm-music) by migfus20（OGA-BY 4.0）
  - 'Born Of The Sky' by Scott Buckley - released under [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/). www.scottbuckley.com.au
  - [JRPG Epic Rock Battle Theme #1](https://opengameart.org/content/jrpg-epic-rock-battle-theme-1) by HydroGene（CC0）
- 音楽（OpenTracks収録の配布版）：[OpenTracks](https://opentracks.com/)
  - 「Garden Farm」まんぼう二等兵
  - 「Endless Story」Yosame Yu
  - 「ノルカソルカ」Losstime Life
- 効果音：[効果音ラボ](https://soundeffect-lab.info/)、みんなの創作支援サイトTスタ（たつろー・Tスタ）、自作
- フォント：Zen Maru Gothic（[SIL Open Font License 1.1](app/OFL.txt)）
- キャラクター原画と、一部の装備・演出の絵：AIで作成

素材ごとのくわしい出典は [CREDITS.txt](app/sound/CREDITS.txt)、利用条件は [LICENSE](LICENSE) にあります。
