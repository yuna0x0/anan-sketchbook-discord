# 夏目アンアンのスケッチブック：『魔法少女ノ魔女裁判』Discord ボット

**Natsume Anan Sketchbook** (Manosaba Discord Bot)

[English](README.md) | [繁體中文](README.zh-TW.md) | [简体中文](README.zh-CN.md) | 日本語 | [한국어](README.ko.md)

[『魔法少女ノ魔女裁判』（Manosaba）](https://store.steampowered.com/app/3101040/Magical_Girl_Witch_Trials/)のスケッチブック画像とゲーム風の会話画像を生成する Discord ボットです。

> この文書は英語版 [README.md](README.md) の翻訳です。内容に相違がある場合は英語版が優先されます。

## 使い方

### `/sketchbook`

アンアンがテキストや画像を書いたスケッチブックを掲げます。`expression` で 12 種類の表情から選べます。Unicode 絵文字とサーバーのカスタム絵文字も描画されます。

```
/sketchbook text:わがはいのスケッチブックに勝手に書くな expression:怒り
```

| テキスト | カスタム絵文字 |
| :---: | :---: |
| ![「わがはいのスケッチブックに勝手に書くな」と書かれたスケッチブックを持つアンアン](docs/images/ja/sketchbook.webp) | ![ハートを抱えた猫のカスタム絵文字が描かれたスケッチブックを持って微笑むアンアン](docs/images/sketchbook-emoji.webp) |

### `/dialogue`

ゲーム、キャラクター、表情を選び、セリフを入力します。`background` で背景を、`language` でキャラクター名の言語を指定できます（デフォルトは Discord の言語設定）。

```
/dialogue game:魔法少女ノ魔女裁判 character:桜羽エマ expression:喜び text:ねえねえヒロちゃん！このボットで、みんなのセリフが作れるんだって！ background:監房廊下
```

| 機能 | 例 |
| --- | --- |
| キャラクター、表情、背景 | ![監房廊下で笑顔のエマ：「ねえねえヒロちゃん！このボットで、みんなのセリフが作れるんだって！」](docs/images/ja/dialogue-ema.webp)<br>![監房廊下で不機嫌なヒロ：「くだらない。私のセリフを勝手に作らないで。」](docs/images/ja/dialogue-hiro.webp) |
| `[ ]` や `【】` で囲んだテキストをキャラクターのテーマカラーで強調 | ![ラウンジのシェリー。「大事な言葉」が青で強調表示されている](docs/images/ja/highlight.webp) |
| 絵文字をテキスト内に描画 | ![監房で鼻歌を歌うノア。絵文字がテキスト内に描画されている](docs/images/ja/emoji.webp) |
| 中国語と韓国語のテキストと、繁体字中国語・簡体字中国語・韓国語のキャラクター名 | ![繁体字中国語のエマのセリフと名前](docs/images/zh-TW/dialogue-ema.webp)<br>![簡体字中国語のエマのセリフと名前](docs/images/zh-CN/dialogue-ema.webp)<br>![韓国語のエマのセリフと名前](docs/images/ko/dialogue-ema.webp) |

### 生成後の編集

生成されたすべての画像に 3 つのボタンが付きます。調整とエフェクトはコマンドを実行したユーザーが、最後の編集から 24 時間、またはボットが再起動するまで使えます。

- **✏️ 調整**：テキスト、表情、フォント、フォントサイズ
- **✨ エフェクト**：画像フィルター（紙のテクスチャ、ハーフトーン、ディザリング、ヒートマップ）、背景、明るさ・色相・回転などの微調整フィールド。微調整フィールドに `help` と入力すると、すべてのオプションを確認できます。
- **🗑️ 削除**：画像を削除します。「メッセージの管理」権限を持つメンバーも使えます。

![Discord に投稿された会話画像と、その下の調整、エフェクト、削除ボタン](docs/images/discord-message.webp)

| 変更 | 結果 |
| --- | --- |
| ✏️ 調整、フォント：魔女文字（ルーン） | ![魔女文字で「DO NOT DISTURB」と書かれたスケッチブックを持つアンアン](docs/images/ja/madoka-runes.webp) |
| ✨ エフェクト、フィルター：ハーフトーン | ![塀の前のシェリー：「えいっ！……おかしいですね、この塀はびくともしません！」](docs/images/ja/filter-none.webp)<br>![同じ画像にハーフトーンフィルターを適用したもの](docs/images/ja/filter-halftone-dots.webp) |

### その他のオプション

- `dm`：画像を DM に送信
- `silent:True` を指定すると、プッシュ通知やデスクトップ通知を出さずに画像を送信します。チャンネルと DM の両方で使えます。デフォルトはオフです。
- `spoiler`：画像をネタバレとしてマーク
- `format`：WebP（デフォルト）、PNG、JPEG。WebP の扱いが不完全なプラットフォームでは PNG が適しています（例：Telegram は WebP をステッカーとして表示します）。
- `custom_background`（`/dialogue`）：独自の背景をアップロード

`/about` はバージョン、ライセンス、ソースコードのリンクを、`/donate` は寄付のリンクを表示します。`/settings` ではサーバー管理者がボットの設定を管理できます。

## セルフホスト

### 動作環境

- Node.js 22.13.0+
- pnpm 12

### インストール

```bash
git clone https://github.com/yuna0x0/anan-sketchbook-discord.git
cd anan-sketchbook-discord
pnpm install
cp .env.example .env
```

`.env` に Discord の認証情報を記入します：

```
DISCORD_TOKEN=your_discord_bot_token
APPLICATION_ID=your_application_id
```

画像アップロードの上限（デフォルトは 8 MB、1600 万ピクセル）や `SOURCE_CODE_URL` などの任意の設定は `.env.example` に記載されています。

### 起動

初回セットアップ時と、コマンドやオプションに変更があったときに、Discord にコマンドを登録します。

```bash
pnpm register
```

ボットを起動します：

```bash
# 開発
pnpm dev

# 本番
pnpm build
pnpm start
```

### Docker

#### Docker Compose を使う

```bash
# コマンドを登録
docker compose run --rm register

# ビルドしてボットを起動
docker compose up -d

# ログを表示
docker compose logs -f

# ボットを停止
docker compose down
```

`/dialogue` にゲームを追加する方法は [docs/adding-a-game.md](docs/adding-a-game.md)（英語）を参照してください。

## ローカライズ

英語、繁体字中国語（zh-TW）、簡体字中国語（zh-CN）、日本語（ja）、韓国語（ko）に対応しています。

## ライセンス

Copyright (C) 2026 yuna0x0

本プログラムはフリーソフトウェアです。Free Software Foundation が公表した GNU Affero 一般公衆利用許諾書の第 3 版、または（任意で）それ以降の版の条件のもとで、再頒布および／または改変することができます。全文は [LICENSE](LICENSE) を参照してください。

改変したボットを運用する場合、AGPL によりその利用者にソースコードを提供する必要があります。`/about` コマンドはソースコードへのリンクを表示します。`.env` の `SOURCE_CODE_URL` に、あなたのバージョンを置いたリポジトリを設定してください。

キャラクターデザイン、立ち絵、ゲーム関連の素材は Re,AER LLC./Acacia（『魔法少女ノ魔女裁判』／Manosaba）に帰属し、AGPL の対象外です。`assets/fonts/` に同梱のフォントは第三者の著作物で、それぞれのライセンスのもとで頒布されており、同じく AGPL の対象外です。本ボットは非公式のファンメイド作品であり、Re,AER LLC./Acacia とは関係がなく、承認も受けていません。

## クレジット

- スケッチブックのアイデア：[MarkCup-Official/Anan-s-Sketchbook-Chat-Box](https://github.com/MarkCup-Official/Anan-s-Sketchbook-Chat-Box)
- 会話画像のアイデア：[oplivilqo/manosaba_text_box](https://github.com/oplivilqo/manosaba_text_box)
- Madoka Runes と Madoka Musical フォントは、[Puella Magi Wiki](https://wiki.puella-magi.net/Community:Fanworks#Runic_font) に収録されたファンメイドの魔女文字によるものです。このルーン文字は『魔法少女まどか☆マギカ』に由来し、その権利は Magica Quartet/Aniplex に帰属します。
- 画像フィルター（紙のテクスチャ、ハーフトーン、ディザリング、ヒートマップ）は [Paper](https://paper.design) の [Paper Shaders](https://github.com/paper-design/shaders)（Apache License 2.0）の画像フィルターに着想を得ています。本プロジェクトの CPU 実装は、古典的な画像処理アルゴリズム（組織的 Bayer ディザリング、ハーフトーンスクリーニング、パレットマッピング、手続き的な紙の粒子）に基づく独自の移植であり、GLSL ソースの翻訳ではありません。
