# Natsume Anan Sketchbook (Manosaba Discord Bot)

[English](README.md) | 繁體中文 | [简体中文](README.zh-CN.md) | [日本語](README.ja.md)

為[《魔法少女的魔女審判》（Manosaba）](https://store.steampowered.com/app/3101040/Magical_Girl_Witch_Trials/)製作的 Discord 機器人，可生成素描本圖片與遊戲風格的對話圖片。

> 本文件譯自英文版 [README.md](README.md)，內容如有出入，以英文版為準。

![機器人範例圖片](assets/example.png)

## 功能

- **素描本指令**（`/sketchbook`）：以自訂文字、圖片與 12 種表情生成素描本圖片
- **對話指令**（`/dialogue`）：生成遊戲風格的對話圖片，可選擇角色、表情與背景
- **生成後編輯**：每張生成的圖片都附有 ✏️ 調整、✨ 效果與 🗑️ 刪除按鈕（見[生成後的調整與效果](#生成後的調整與效果)）

## 環境需求

- Node.js 22.13.0+
- pnpm 12

## 安裝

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

## 使用方式

向 Discord 註冊指令：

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

## Docker

### 使用 Docker Compose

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

## 指令

### `/sketchbook`

| 選項 | 必填 | 說明 |
|------|------|------|
| `text` | 否* | 要顯示的文字 |
| `image` | 否* | 要貼上的圖片 |
| `expression` | 否 | 表情（預設：Normal，支援 Random） |
| `dm` | 否 | 發送到私訊 |
| `spoiler` | 否 | 將圖片標記為劇透（預設：false） |
| `format` | 否 | 輸出圖片格式：WebP（預設）、PNG 或 JPEG |

\*`text` 與 `image` 至少需提供一項。上傳的圖片上限為 8 MB 與 1600 萬像素（可透過 `MAX_IMAGE_UPLOAD_MB` / `MAX_IMAGE_PIXELS_MP` 設定）。

### `/dialogue`

| 選項 | 必填 | 說明 |
|------|------|------|
| `game` | 是 | 角色與背景所屬的遊戲 |
| `character` | 是 | 要顯示的角色（自動完成，範圍限於所選遊戲） |
| `expression` | 是 | 表情 ID（自動完成，支援 Random） |
| `text` | 是 | 對話文字 |
| `background` | 否 | 背景圖片 ID（自動完成，範圍限於所選遊戲） |
| `custom_background` | 否 | 上傳自訂背景 |
| `dm` | 否 | 發送到私訊 |
| `language` | 否 | 角色名稱語言（依 Discord 語言設定自動偵測，各遊戲有各自的備用語言） |
| `spoiler` | 否 | 將圖片標記為劇透（預設：false） |
| `format` | 否 | 輸出圖片格式：WebP（預設）、PNG 或 JPEG |

對話系統支援多款遊戲：每款遊戲提供各自的角色、背景、對話框版面與在地化內容。新增遊戲的方式請見 [docs/adding-a-game.md](docs/adding-a-game.md)（英文）。

### 生成後的調整與效果

調整與效果僅限執行指令的使用者操作；刪除也可由具有「管理訊息」權限的成員操作。

- **✏️ 調整**：文字、表情、字體、字體大小，以及文字排版（素描本）或名字語言（對話）
- **✨ 效果**：圖片濾鏡（紙張紋理／半色調網點／抖動／熱力圖，靈感來自 [Paper Shaders](https://github.com/paper-design/shaders)）、疊加效果與換行開關（素描本）或背景符合模式、背景 ID 與強調括號內文字（對話），以及微調欄位
- **🗑️**：刪除訊息

微調欄位接受以空格分隔的 `key=value` 組合，涵蓋圖片調整與各濾鏡的設定，例如 `brightness=1.2 hue=90 dot_size=12`。在欄位中輸入 `help` 即可在 Discord 內查看此說明（表單的其他欄位仍會套用）。表單中會標示預設選項，清空欄位即可恢復預設值：

| 鍵 | 範圍 | 效果 |
|----|------|------|
| `brightness`、`contrast` | 0.1 至 3 | 倍率，1 為不變 |
| `saturation` | 0 至 5 | 0 為灰階，1 為不變 |
| `hue` | -360 至 360 | 色相旋轉角度 |
| `alpha` | 0 至 1 | 透明度 |
| `scale`、`scale_x`、`scale_y` | 0.1 至 2 | 縮放；分軸的鍵可拉伸圖片做出迷因效果 |
| `rotate` | -360 至 360 | 旋轉角度 |
| `blur` | 0.3 至 50 | 高斯模糊 |
| `sharpen` | 0.5 至 10 | 銳利化 |
| `tint` | RRGGBB 或 RRGGBBAA 十六進位 | 色彩疊加，例如 `tint=ff000066` 可做出紅色暴怒效果 |
| `dot_size`、`dot_angle` | 4 至 24、0 至 90 | 半色調網點大小與網屏角度 |
| `px_size`、`color_steps` | 1 至 8、2 至 8 | 抖動的像素大小與色階數 |
| `grain` | 0.1 至 3 | 紙張紋理強度 |
| `format` | `webp`、`png`、`jpg` | 附件檔案格式（預設 `webp`；`jpg` 不支援透明） |

數值型的微調選項對應 [sharp](https://sharp.pixelplumbing.com/) 的圖片操作。送出表單後，圖片會在原訊息中重新繪製。編輯工作階段保存在記憶體中，閒置 24 小時或機器人重新啟動後即失效；刪除按鈕則永久有效。

生成的圖片預設以 WebP 上傳（檔案比 PNG 小得多，視覺品質相同）。若打算儲存圖片並轉貼到對 WebP 支援不完整的平台（例如 Telegram 會將 WebP 顯示為貼圖），請透過 `format` 指令選項或微調欄位中的 `format=png` 選擇 PNG。

## 在地化

支援英文、繁體中文（zh-TW）、簡體中文（zh-CN）與日文（ja）。

## 授權條款

Copyright (C) 2026 yuna0x0

本程式為自由軟體：您可以依據自由軟體基金會發布的 GNU Affero 通用公共授權條款第 3 版，或（依您的選擇）任何更新版本，重新散布及／或修改本程式。完整條文請見 [LICENSE](LICENSE)。

若您運行修改過的機器人，AGPL 要求您向使用者提供其原始碼。`/about` 指令會連結到原始碼；請在 `.env` 中將 `SOURCE_CODE_URL` 設為存放您版本的儲存庫。

v1.3.1 及更早的版本以 MIT 授權條款發布，這些版本的副本仍可依 MIT 授權條款使用。

角色設計、立繪與遊戲相關素材為 Re,AER LLC./Acacia（《魔法少女的魔女審判》／Manosaba）所有，不受 AGPL 涵蓋。`assets/fonts/` 中附帶的字體為第三方作品，依其各自的授權條款散布，亦不受 AGPL 涵蓋。本機器人為粉絲自製專案，與 Re,AER LLC./Acacia 無關，亦未獲其認可。

## 致謝

- 素描本構想來自 [MarkCup-Official/Anan-s-Sketchbook-Chat-Box](https://github.com/MarkCup-Official/Anan-s-Sketchbook-Chat-Box)
- 對話構想來自 [oplivilqo/manosaba_text_box](https://github.com/oplivilqo/manosaba_text_box)
- Madoka Runes 與 Madoka Musical 字體來自 [Puella Magi Wiki](https://wiki.puella-magi.net/Community:Fanworks#Runic_font) 收錄的粉絲自製魔女文字。這些符文源自《魔法少女小圓》，其權利屬於 Magica Quartet/Aniplex。
- 圖片濾鏡（紙張紋理、半色調網點、抖動、熱力圖）的靈感來自 [Paper](https://paper.design) 的 [Paper Shaders](https://github.com/paper-design/shaders)（Apache License 2.0）圖片濾鏡。本專案的 CPU 實作為以經典影像處理演算法（有序 Bayer 抖動、半色調網屏、調色盤映射、程序化紙張顆粒）撰寫的原創移植，並非 GLSL 原始碼的翻譯。
