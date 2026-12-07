# Natsume Anan Sketchbook (Manosaba Discord Bot)

English | [繁體中文](README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md)

A Discord bot for [Magical Girl Witch Trials (Manosaba)](https://store.steampowered.com/app/3101040/Magical_Girl_Witch_Trials/) that generates sketchbook images and in-game style dialogue images.

![Example image of the bot](assets/example.png)

## Features

- **Sketchbook Command** (`/sketchbook`) - Generate sketchbook images with custom text, images, and 12 facial expressions
- **Dialogue Command** (`/dialogue`) - Generate in-game style dialogue images with a choice of characters, expressions, and backgrounds
- **Post-generation editing** - ✏️ Adjust, ✨ Effects, and 🗑️ Delete buttons on every generated image (see [Adjust & Effects](#adjust--effects-after-generation))

## Prerequisites

- Node.js 22.13.0+
- pnpm 12

## Installation

```bash
git clone https://github.com/yuna0x0/anan-sketchbook-discord.git
cd anan-sketchbook-discord
pnpm install
cp .env.example .env
```

Edit `.env` with your Discord credentials:

```
DISCORD_TOKEN=your_discord_bot_token
APPLICATION_ID=your_application_id
```

## Usage

Register commands with Discord:

```bash
pnpm register
```

Start the bot:

```bash
# Development
pnpm dev

# Production
pnpm build
pnpm start
```

## Docker

### Using Docker Compose

```bash
# Register commands
docker compose run --rm register

# Build and start the bot
docker compose up -d

# View logs
docker compose logs -f

# Stop the bot
docker compose down
```

## Commands

### `/sketchbook`

| Option | Required | Description |
|--------|----------|-------------|
| `text` | No* | Text to display |
| `image` | No* | Image to paste |
| `expression` | No | Facial expression (default: Normal, supports Random) |
| `dm` | No | Send to DMs |
| `spoiler` | No | Mark the image as a spoiler (default: false) |
| `format` | No | Output image format: WebP (default), PNG, or JPEG |

*At least one of `text` or `image` is required. Uploaded images are limited to 8 MB and 16 megapixels (configurable via `MAX_IMAGE_UPLOAD_MB` / `MAX_IMAGE_PIXELS_MP`).

### `/dialogue`

| Option | Required | Description |
|--------|----------|-------------|
| `game` | Yes | Game to use characters and backgrounds from |
| `character` | Yes | Character to display (autocomplete, scoped to the selected game) |
| `expression` | Yes | Expression ID (autocomplete, supports Random) |
| `text` | Yes | Dialogue text |
| `background` | No | Background image ID (autocomplete, scoped to the selected game) |
| `custom_background` | No | Upload custom background |
| `dm` | No | Send to DMs |
| `language` | No | Character name language (auto-detects from Discord locale, fallback per game) |
| `spoiler` | No | Mark the image as a spoiler (default: false) |
| `format` | No | Output image format: WebP (default), PNG, or JPEG |

The dialogue system supports multiple games: each game contributes its own characters, backgrounds, dialogue box layout, and localizations. See [docs/adding-a-game.md](docs/adding-a-game.md) for how to add a new game.

### Adjust & Effects (after generation)

Adjust and Effects are usable by the command invoker; Delete also works for members with the Manage Messages permission.

- **✏️ Adjust** - text, expression, font, font size, plus text layout (sketchbook) or name language (dialogue)
- **✨ Effects** - image filter (paper texture / halftone / dithering / heatmap, inspired by [Paper Shaders](https://github.com/paper-design/shaders)), overlay & wrapping toggles (sketchbook) or background fit, background ID & bracket highlighting (dialogue), and a fine-tune field
- **🗑️** - delete the message

The fine-tune field takes space-separated `key=value` pairs covering both image adjustments and per-filter settings, e.g. `brightness=1.2 hue=90 dot_size=12`. Type `help` in the field to get this reference inside Discord (the rest of the modal still applies). Default options are marked in the modals, and clearing a field resets it to the defaults:

| Key | Range | Effect |
|-----|-------|--------|
| `brightness`, `contrast` | 0.1 to 3 | multiplier, 1 = unchanged |
| `saturation` | 0 to 5 | 0 = grayscale, 1 = unchanged |
| `hue` | -360 to 360 | hue rotation in degrees |
| `alpha` | 0 to 1 | transparency |
| `scale`, `scale_x`, `scale_y` | 0.1 to 2 | resize; per-axis keys stretch for meme effects |
| `rotate` | -360 to 360 | rotation in degrees |
| `blur` | 0.3 to 50 | gaussian blur |
| `sharpen` | 0.5 to 10 | sharpen |
| `tint` | RRGGBB or RRGGBBAA hex | color overlay, e.g. `tint=ff000066` for a red rage effect |
| `dot_size`, `dot_angle` | 4 to 24, 0 to 90 | halftone dot grid and screen angle |
| `px_size`, `color_steps` | 1 to 8, 2 to 8 | dithering pixel size and color levels |
| `grain` | 0.1 to 3 | paper texture intensity |
| `format` | `webp`, `png`, `jpg` | attachment file format (default `webp`; `jpg` has no transparency) |

Numeric fine-tune options map to [sharp](https://sharp.pixelplumbing.com/) image operations. Submitting a modal re-renders the image in place. Editing sessions are kept in memory and expire after 24 hours of inactivity or on restart; the delete button works forever.

Generated images are uploaded as WebP by default (much smaller than PNG at visually identical quality). If you plan to save and re-share an image on platforms with patchy WebP handling (Telegram renders WebP as stickers, for example), pick PNG via the `format` slash option or `format=png` in the fine-tune field.

## Localization

Supports English, Traditional Chinese (zh-TW), Simplified Chinese (zh-CN), and Japanese (ja).

## License

Copyright (C) 2026 yuna0x0

This program is free software: you can redistribute it and/or modify it under the terms of the GNU Affero General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version. See [LICENSE](LICENSE) for the full text.

If you run a modified version of the bot, the AGPL requires you to offer its source code to the people who use it. The `/about` command links to the source; set `SOURCE_CODE_URL` in `.env` to the repository holding your version.

Versions up to and including v1.3.1 were released under the MIT License. Copies of those versions remain available under the MIT License.

Character designs, sprites, and game-related assets are the property of Re,AER LLC./Acacia (Magical Girl Witch Trials / Manosaba) and are not covered by the AGPL. The bundled fonts in `assets/fonts/` are third-party works distributed under their own licenses and are not covered by the AGPL either. This Bot is a fan-made project and is not affiliated with or endorsed by Re,AER LLC./Acacia.

## Credits

- Sketchbook concept from [MarkCup-Official/Anan-s-Sketchbook-Chat-Box](https://github.com/MarkCup-Official/Anan-s-Sketchbook-Chat-Box)
- Dialogue concept from [oplivilqo/manosaba_text_box](https://github.com/oplivilqo/manosaba_text_box)
- Madoka Runes and Madoka Musical fonts from the fan-made witch script collected on the [Puella Magi Wiki](https://wiki.puella-magi.net/Community:Fanworks#Runic_font). The runes originate from Puella Magi Madoka Magica, which is the property of Magica Quartet/Aniplex.
- Image filters (paper texture, halftone, dithering, heatmap) inspired by the image filters of [Paper Shaders](https://github.com/paper-design/shaders) by [Paper](https://paper.design) (Apache License 2.0). The CPU implementations in this project are original ports built on classic image-processing algorithms (ordered Bayer dithering, halftone screening, palette mapping, procedural paper grain) rather than translations of the GLSL sources.

