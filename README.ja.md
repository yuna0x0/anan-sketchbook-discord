# Natsume Anan Sketchbook (Manosaba Discord Bot)

[English](README.md) | [繁體中文](README.zh-TW.md) | [简体中文](README.zh-CN.md) | 日本語

[『魔法少女ノ魔女裁判』（Manosaba）](https://store.steampowered.com/app/3101040/Magical_Girl_Witch_Trials/)のスケッチブック画像とゲーム風の会話画像を生成する Discord ボットです。

> この文書は英語版 [README.md](README.md) の翻訳です。内容に相違がある場合は英語版が優先されます。

![ボットの使用例](assets/example.png)

## 機能

- **スケッチブックコマンド**（`/sketchbook`）：任意のテキスト、画像、12 種類の表情でスケッチブック画像を生成
- **会話コマンド**（`/dialogue`）：キャラクター、表情、背景を選んでゲーム風の会話画像を生成
- **生成後の編集**：生成されたすべての画像に ✏️ 調整、✨ エフェクト、🗑️ 削除ボタンが付きます（[生成後の調整とエフェクト](#生成後の調整とエフェクト)を参照）

## 動作環境

- Node.js 22.13.0+
- pnpm 12

## インストール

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

## 使い方

Discord にコマンドを登録します：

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

## Docker

### Docker Compose を使う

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

## コマンド

### `/sketchbook`

| オプション | 必須 | 説明 |
|------------|------|------|
| `text` | いいえ* | 表示するテキスト |
| `image` | いいえ* | 貼り付ける画像 |
| `expression` | いいえ | 表情（デフォルト：Normal、Random 対応） |
| `dm` | いいえ | DM に送信 |
| `spoiler` | いいえ | 画像をネタバレとしてマーク（デフォルト：false） |
| `format` | いいえ | 出力画像形式：WebP（デフォルト）、PNG、JPEG |

\*`text` と `image` の少なくとも一方が必要です。アップロード画像の上限は 8 MB、1600 万ピクセルです（`MAX_IMAGE_UPLOAD_MB` / `MAX_IMAGE_PIXELS_MP` で変更可能）。

### `/dialogue`

| オプション | 必須 | 説明 |
|------------|------|------|
| `game` | はい | キャラクターと背景の元になるゲーム |
| `character` | はい | 表示するキャラクター（オートコンプリート、選択したゲームに限定） |
| `expression` | はい | 表情 ID（オートコンプリート、Random 対応） |
| `text` | はい | 会話テキスト |
| `background` | いいえ | 背景画像 ID（オートコンプリート、選択したゲームに限定） |
| `custom_background` | いいえ | カスタム背景をアップロード |
| `dm` | いいえ | DM に送信 |
| `language` | いいえ | キャラクター名の言語（Discord の言語設定から自動判定、フォールバックはゲームごと） |
| `spoiler` | いいえ | 画像をネタバレとしてマーク（デフォルト：false） |
| `format` | いいえ | 出力画像形式：WebP（デフォルト）、PNG、JPEG |

会話システムは複数のゲームに対応しています。各ゲームがそれぞれのキャラクター、背景、会話ボックスのレイアウト、ローカライズを提供します。新しいゲームの追加方法は [docs/adding-a-game.md](docs/adding-a-game.md)（英語）を参照してください。

### 生成後の調整とエフェクト

調整とエフェクトはコマンドを実行したユーザーのみが操作できます。削除は「メッセージの管理」権限を持つメンバーも操作できます。

- **✏️ 調整**：テキスト、表情、フォント、フォントサイズ、およびテキストレイアウト（スケッチブック）または名前の言語（会話）
- **✨ エフェクト**：画像フィルター（紙のテクスチャ／ハーフトーン／ディザリング／ヒートマップ、[Paper Shaders](https://github.com/paper-design/shaders) に着想）、オーバーレイ効果と折り返しの切り替え（スケッチブック）または背景フィットモード、背景 ID、括弧内のテキストの強調（会話）、および微調整フィールド
- **🗑️**：メッセージを削除

微調整フィールドには、画像の調整とフィルターごとの設定をスペース区切りの `key=value` 形式で入力します（例：`brightness=1.2 hue=90 dot_size=12`）。フィールドに `help` と入力すると、Discord 内でこの一覧を確認できます（モーダルのほかの項目はそのまま適用されます）。モーダルにはデフォルトの選択肢が表示され、フィールドを空にするとデフォルトに戻ります：

| キー | 範囲 | 効果 |
|------|------|------|
| `brightness`、`contrast` | 0.1〜3 | 倍率、1 で変化なし |
| `saturation` | 0〜5 | 0 でグレースケール、1 で変化なし |
| `hue` | -360〜360 | 色相の回転角度 |
| `alpha` | 0〜1 | 透明度 |
| `scale`、`scale_x`、`scale_y` | 0.1〜2 | 拡大縮小。軸ごとのキーで引き伸ばしてミーム風にできます |
| `rotate` | -360〜360 | 回転角度 |
| `blur` | 0.3〜50 | ガウスぼかし |
| `sharpen` | 0.5〜10 | シャープ化 |
| `tint` | RRGGBB または RRGGBBAA の 16 進数 | 色のオーバーレイ。例：`tint=ff000066` で赤い激怒エフェクト |
| `dot_size`、`dot_angle` | 4〜24、0〜90 | ハーフトーンのドットサイズとスクリーン角度 |
| `px_size`、`color_steps` | 1〜8、2〜8 | ディザリングのピクセルサイズと色の階調数 |
| `grain` | 0.1〜3 | 紙のテクスチャの強さ |
| `format` | `webp`、`png`、`jpg` | 添付ファイルの形式（デフォルト `webp`。`jpg` は透過非対応） |

数値の微調整オプションは [sharp](https://sharp.pixelplumbing.com/) の画像処理に対応しています。モーダルを送信すると、画像は元のメッセージ上で再描画されます。編集セッションはメモリ上に保持され、24 時間操作がないか再起動すると失効します。削除ボタンは無期限に使えます。

生成画像はデフォルトで WebP としてアップロードされます（PNG と見た目の品質は同じで、ファイルサイズは大幅に小さくなります）。WebP の扱いが不完全なプラットフォーム（例：Telegram は WebP をステッカーとして表示します）に保存して再共有する場合は、`format` コマンドオプションまたは微調整フィールドの `format=png` で PNG を選んでください。

## ローカライズ

英語、繁体字中国語（zh-TW）、簡体字中国語（zh-CN）、日本語（ja）に対応しています。

## ライセンス

Copyright (C) 2026 yuna0x0

本プログラムはフリーソフトウェアです。Free Software Foundation が公表した GNU Affero 一般公衆利用許諾書の第 3 版、または（任意で）それ以降の版の条件のもとで、再頒布および／または改変することができます。全文は [LICENSE](LICENSE) を参照してください。

改変したボットを運用する場合、AGPL によりその利用者にソースコードを提供する必要があります。`/about` コマンドはソースコードへのリンクを表示します。`.env` の `SOURCE_CODE_URL` に、あなたのバージョンを置いたリポジトリを設定してください。

v1.3.1 以前のバージョンは MIT ライセンスで公開されました。それらのバージョンのコピーは引き続き MIT ライセンスのもとで利用できます。

キャラクターデザイン、立ち絵、ゲーム関連の素材は Re,AER LLC./Acacia（『魔法少女ノ魔女裁判』／Manosaba）に帰属し、AGPL の対象外です。`assets/fonts/` に同梱のフォントは第三者の著作物で、それぞれのライセンスのもとで頒布されており、同じく AGPL の対象外です。本ボットは非公式のファンメイド作品であり、Re,AER LLC./Acacia とは関係がなく、承認も受けていません。

## クレジット

- スケッチブックのアイデア：[MarkCup-Official/Anan-s-Sketchbook-Chat-Box](https://github.com/MarkCup-Official/Anan-s-Sketchbook-Chat-Box)
- 会話画像のアイデア：[oplivilqo/manosaba_text_box](https://github.com/oplivilqo/manosaba_text_box)
- Madoka Runes と Madoka Musical フォントは、[Puella Magi Wiki](https://wiki.puella-magi.net/Community:Fanworks#Runic_font) に収録されたファンメイドの魔女文字によるものです。このルーン文字は『魔法少女まどか☆マギカ』に由来し、その権利は Magica Quartet/Aniplex に帰属します。
- 画像フィルター（紙のテクスチャ、ハーフトーン、ディザリング、ヒートマップ）は [Paper](https://paper.design) の [Paper Shaders](https://github.com/paper-design/shaders)（Apache License 2.0）の画像フィルターに着想を得ています。本プロジェクトの CPU 実装は、古典的な画像処理アルゴリズム（組織的 Bayer ディザリング、ハーフトーンスクリーニング、パレットマッピング、手続き的な紙の粒子）に基づく独自の移植であり、GLSL ソースの翻訳ではありません。
