# Natsume Anan Sketchbook (Manosaba Discord Bot)

English | [繁體中文](README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md)

A Discord bot for [Magical Girl Witch Trials (Manosaba)](https://store.steampowered.com/app/3101040/Magical_Girl_Witch_Trials/) that generates sketchbook images and in-game style dialogue images.

## Usage

### `/sketchbook`

Anan holds up a sketchbook with your text, an image, or both. `expression` picks one of 12 expressions. Unicode emoji and your server's custom emoji are drawn too.

```
/sketchbook text:Don't write in my sketchbook expression:Angry
```

| Text | Custom emoji |
| :---: | :---: |
| ![Anan holding a sketchbook that reads "Don't write in my sketchbook"](docs/images/en/sketchbook.webp) | ![Anan smiling and holding a sketchbook with a custom emoji of a cat hugging a heart](docs/images/sketchbook-emoji.webp) |

### `/dialogue`

Pick a game, a character, and an expression, then type the line. `background` sets the scene, and `language` sets the language of the character's name (your Discord language by default).

```
/dialogue game:Magical Girl Witch Trials character:Sakuraba Ema expression:Joy text:Hey, hey, Hiro-chan! This bot can make lines for everyone! background:Cell Corridor
```

| Feature | Example |
| --- | --- |
| Characters, expressions, and backgrounds | ![Ema, smiling in the cell corridor: "Hey, hey, Hiro-chan! This bot can make lines for everyone!"](docs/images/en/dialogue-ema.webp)<br>![Hiro, annoyed in the cell corridor: "Ridiculous. Do not put words in my mouth."](docs/images/en/dialogue-hiro.webp) |
| Text in `[ ]` or `【】` is highlighted in the character's color | ![Sherry in the parlor, with "the important words" highlighted in blue](docs/images/en/highlight.webp) |
| Emoji are drawn inline | ![Noa in her cell, humming, with emoji drawn inline](docs/images/en/emoji.webp) |
| Chinese, Japanese, and Korean text, with character names in Japanese, Traditional Chinese, Simplified Chinese, or Korean | ![Ema's line in Traditional Chinese, with her name in Traditional Chinese](docs/images/zh-TW/dialogue-ema.webp)<br>![Ema's line in Simplified Chinese, with her name in Simplified Chinese](docs/images/zh-CN/dialogue-ema.webp)<br>![Ema's line in Korean, with her name in Korean](docs/images/ko/dialogue-ema.webp) |

### Editing a generated image

Every image comes with three buttons. Adjust and Effects can be used by the person who ran the command, for 24 hours after their last edit or until the bot restarts.

- **✏️ Adjust**: text, expression, font, and font size
- **✨ Effects**: image filter (paper texture, halftone, dithering, heatmap), background, and a fine-tune field for brightness, hue, rotation, and more. Type `help` in the fine-tune field to see all options.
- **🗑️ Delete**: deletes the image. Members with the Manage Messages permission can also use it.

![A generated dialogue image in Discord, with the Adjust, Effects, and Delete buttons below it](docs/images/discord-message.webp)

| Change | Result |
| --- | --- |
| ✏️ Adjust, font: Madoka Runes | ![Anan holding a sketchbook with "DO NOT DISTURB" written in Madoka Runes](docs/images/en/madoka-runes.webp) |
| ✨ Effects, filter: Halftone | ![Sherry in front of a wall: "Hi-yah! ...Strange, this wall won't budge at all!"](docs/images/en/filter-none.webp)<br>![The same image with the halftone filter](docs/images/en/filter-halftone-dots.webp) |

### Other options

- `dm`: send the image to your DMs
- `silent:True` sends the image to a channel or DM without push or desktop notifications. Silent delivery is off by default.
- `spoiler`: mark the image as a spoiler
- `format`: WebP (default), PNG, or JPEG. PNG suits platforms with partial WebP support; Telegram, for example, shows WebP images as stickers.
- `custom_background` (`/dialogue`): upload your own background

`/about` shows the version, license, and source code link, `/donate` shows donation links, and `/settings` lets server admins manage the bot's settings.

## Self-hosting

### Prerequisites

- Node.js 22.13.0+
- pnpm 12

### Installation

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

Optional settings, such as the image upload limits (8 MB and 16 megapixels by default) and `SOURCE_CODE_URL`, are listed in `.env.example`.

### Running

Register commands with Discord on first setup and whenever commands or their options change.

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

### Docker

#### Using Docker Compose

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

To add another game to `/dialogue`, see [docs/adding-a-game.md](docs/adding-a-game.md).

## Localization

Supports English, Traditional Chinese (zh-TW), Simplified Chinese (zh-CN), Japanese (ja), and Korean (ko).

## License

Copyright (C) 2026 yuna0x0

This program is free software: you can redistribute it and/or modify it under the terms of the GNU Affero General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version. See [LICENSE](LICENSE) for the full text.

If you run a modified version of the bot, the AGPL requires you to offer its source code to the people who use it. The `/about` command links to the source; set `SOURCE_CODE_URL` in `.env` to the repository holding your version.

Character designs, sprites, and game-related assets are the property of Re,AER LLC./Acacia (Magical Girl Witch Trials / Manosaba) and are not covered by the AGPL. The bundled fonts in `assets/fonts/` are third-party works distributed under their own licenses and are not covered by the AGPL either. This Bot is a fan-made project and is not affiliated with or endorsed by Re,AER LLC./Acacia.

## Credits

- Sketchbook concept from [MarkCup-Official/Anan-s-Sketchbook-Chat-Box](https://github.com/MarkCup-Official/Anan-s-Sketchbook-Chat-Box)
- Dialogue concept from [oplivilqo/manosaba_text_box](https://github.com/oplivilqo/manosaba_text_box)
- Madoka Runes and Madoka Musical fonts from the fan-made witch script collected on the [Puella Magi Wiki](https://wiki.puella-magi.net/Community:Fanworks#Runic_font). The runes originate from Puella Magi Madoka Magica, which is the property of Magica Quartet/Aniplex.
- Image filters (paper texture, halftone, dithering, heatmap) inspired by the image filters of [Paper Shaders](https://github.com/paper-design/shaders) by [Paper](https://paper.design) (Apache License 2.0). The CPU implementations in this project are original ports built on classic image-processing algorithms (ordered Bayer dithering, halftone screening, palette mapping, procedural paper grain) rather than translations of the GLSL sources.

