# 夏目安安素描本：《魔法少女的魔女審判》Discord 機器人

**Natsume Anan Sketchbook** (Manosaba Discord Bot)

[English](README.md) | 繁體中文 | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md)

為[《魔法少女的魔女審判》（Manosaba）](https://store.steampowered.com/app/3101040/Magical_Girl_Witch_Trials/)製作的 Discord 機器人，可生成素描本圖片與遊戲風格的對話圖片。

> 本文件譯自英文版 [README.md](README.md)，內容如有出入，以英文版為準。

## 使用方式

### `/sketchbook`

安安會舉起寫上你的文字或貼上圖片的素描本。`expression` 可從 12 種表情中選擇。Unicode 表情符號與伺服器的自訂表情符號也會一併繪製。

```
/sketchbook text:吾輩的素描本不准亂寫 expression:生氣
```

| 文字 | 自訂表情符號 |
| :---: | :---: |
| ![安安拿著寫有「吾輩的素描本不准亂寫」的素描本](docs/images/zh-TW/sketchbook.webp) | ![安安微笑著拿著畫有抱著愛心的貓咪自訂表情符號的素描本](docs/images/sketchbook-emoji.webp) |

### `/dialogue`

選擇遊戲、角色與表情，再輸入台詞。`background` 可指定背景，`language` 可指定角色名字的語言（預設依 Discord 語言設定）。

```
/dialogue game:魔法少女的魔女審判 character:櫻羽艾瑪 expression:喜悅 text:吶吶，希羅！聽說用這個機器人，可以幫大家做台詞喔！ background:牢房走廊
```

| 功能 | 範例 |
| --- | --- |
| 角色、表情與背景 | ![艾瑪在牢房走廊露出笑容：「吶吶，希羅！聽說用這個機器人，可以幫大家做台詞喔！」](docs/images/zh-TW/dialogue-ema.webp)<br>![希羅在牢房走廊面露不悅：「無聊。別擅自替我編台詞。」](docs/images/zh-TW/dialogue-hiro.webp) |
| 以 `[ ]` 或 `【】` 括起的文字會以角色代表色強調 | ![雪莉在會客廳，「重要的字詞」以藍色強調](docs/images/zh-TW/highlight.webp) |
| 表情符號直接繪製在文字中 | ![諾亞在牢房裡哼著歌，表情符號直接繪製在文字中](docs/images/zh-TW/emoji.webp) |
| 日文與韓文文字，以及日文、簡體中文與韓文的角色名字 | ![日文的艾瑪台詞與名字](docs/images/ja/dialogue-ema.webp)<br>![簡體中文的艾瑪台詞與名字](docs/images/zh-CN/dialogue-ema.webp)<br>![韓文的艾瑪台詞與名字](docs/images/ko/dialogue-ema.webp) |

### 生成後編輯

每張生成的圖片都附有三個按鈕。調整與效果僅限執行指令的使用者操作，可在最後一次編輯後 24 小時內、或機器人重新啟動前使用。

- **✏️ 調整**：文字、表情、字體與字體大小
- **✨ 效果**：圖片濾鏡（紙張紋理、半色調網點、抖動、熱力圖）、背景，以及可調整亮度、色相、旋轉等的微調欄位。在微調欄位中輸入 `help` 即可查看所有選項。
- **🗑️ 刪除**：刪除圖片。具有「管理訊息」權限的成員也可使用。

![Discord 中的對話圖片，下方為調整、效果與刪除按鈕](docs/images/discord-message.webp)

| 變更 | 結果 |
| --- | --- |
| ✏️ 調整，字體：魔女文字（符文） | ![安安拿著以魔女文字寫有「DO NOT DISTURB」的素描本](docs/images/zh-TW/madoka-runes.webp) |
| ✨ 效果，濾鏡：半色調網點 | ![雪莉在圍牆前：「嘿呀！……奇怪，這道牆紋風不動耶！」](docs/images/zh-TW/filter-none.webp)<br>![同一張圖片套用半色調網點濾鏡](docs/images/zh-TW/filter-halftone-dots.webp) |

### 其他選項

- `dm`：將圖片傳送到你的私訊
- `silent:True` 會讓機器人靜音傳送圖片，不會觸發推播或桌面通知。頻道和私訊都適用，預設不啟用。
- `spoiler`：將圖片標記為劇透
- `format`：WebP（預設）、PNG 或 JPEG。在對 WebP 支援不完整的平台上建議使用 PNG（例如 Telegram 會將 WebP 顯示為貼圖）。
- `custom_background`（`/dialogue`）：上傳自訂背景

`/about` 顯示版本、授權條款與原始碼連結，`/donate` 顯示贊助連結，`/settings` 供伺服器管理員管理機器人設定。

## 自行架設

### 環境需求

- Node.js 22.13.0+
- pnpm 12

### 安裝

```bash
git clone https://github.com/yuna0x0/anan-sketchbook-discord.git
cd anan-sketchbook-discord
pnpm install
cp .env.example .env
```

在 `.env` 中填入 Discord 憑證：

```
DISCORD_TOKEN=your_discord_bot_token
APPLICATION_ID=your_application_id
```

圖片上傳限制（預設為 8 MB 與 1600 萬像素）、`SOURCE_CODE_URL` 等選用設定列於 `.env.example`。

### 執行

首次設定或變更指令、選項後，請向 Discord 註冊指令。

```bash
pnpm register
```

啟動機器人：

```bash
# 開發
pnpm dev

# 正式環境
pnpm build
pnpm start
```

### Docker

#### 使用 Docker Compose

```bash
# 註冊指令
docker compose run --rm register

# 建置並啟動機器人
docker compose up -d

# 查看日誌
docker compose logs -f

# 停止機器人
docker compose down
```

如何為 `/dialogue` 新增遊戲，請見 [docs/adding-a-game.md](docs/adding-a-game.md)（英文）。

## 在地化

支援英文、繁體中文（zh-TW）、簡體中文（zh-CN）、日文（ja）與韓文（ko）。

## 授權條款

Copyright (C) 2026 yuna0x0

本程式為自由軟體：您可以依據自由軟體基金會發布的 GNU Affero 通用公共授權條款第 3 版，或（依您的選擇）任何更新版本，重新散布及／或修改本程式。完整條文請見 [LICENSE](LICENSE)。

若您運行修改過的機器人，AGPL 要求您向使用者提供其原始碼。`/about` 指令會連結到原始碼；請在 `.env` 中將 `SOURCE_CODE_URL` 設為存放您版本的儲存庫。

角色設計、立繪與遊戲相關素材為 Re,AER LLC./Acacia（《魔法少女的魔女審判》／Manosaba）所有，不受 AGPL 涵蓋。`assets/fonts/` 中附帶的字體為第三方作品，依其各自的授權條款散布，亦不受 AGPL 涵蓋。本機器人為粉絲自製專案，與 Re,AER LLC./Acacia 無關，亦未獲其認可。

## 致謝

- 素描本構想來自 [MarkCup-Official/Anan-s-Sketchbook-Chat-Box](https://github.com/MarkCup-Official/Anan-s-Sketchbook-Chat-Box)
- 對話構想來自 [oplivilqo/manosaba_text_box](https://github.com/oplivilqo/manosaba_text_box)
- Madoka Runes 與 Madoka Musical 字體來自 [Puella Magi Wiki](https://wiki.puella-magi.net/Community:Fanworks#Runic_font) 收錄的粉絲自製魔女文字。這些符文源自《魔法少女小圓》，其權利屬於 Magica Quartet/Aniplex。
- 圖片濾鏡（紙張紋理、半色調網點、抖動、熱力圖）的靈感來自 [Paper](https://paper.design) 的 [Paper Shaders](https://github.com/paper-design/shaders)（Apache License 2.0）圖片濾鏡。本專案的 CPU 實作為以經典影像處理演算法（有序 Bayer 抖動、半色調網屏、調色盤映射、程序化紙張顆粒）撰寫的原創移植，並非 GLSL 原始碼的翻譯。
