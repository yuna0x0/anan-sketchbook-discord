# 夏目安安素描本：《魔法少女的魔女审判》Discord 机器人

**Natsume Anan Sketchbook** (Manosaba Discord Bot)

[English](README.md) | [繁體中文](README.zh-TW.md) | 简体中文 | [日本語](README.ja.md) | [한국어](README.ko.md)

为[《魔法少女的魔女审判》（Manosaba）](https://store.steampowered.com/app/3101040/Magical_Girl_Witch_Trials/)制作的 Discord 机器人，可生成素描本图片与游戏风格的对话图片。

> 本文档译自英文版 [README.md](README.md)，内容如有出入，以英文版为准。

## 使用方法

### `/sketchbook`

安安会举起写上你的文字或贴上图片的素描本。`expression` 可从 12 种表情中选择。Unicode 表情与服务器的自定义表情也会一并绘制。

```
/sketchbook text:吾辈的素描本不准乱写 expression:生气
```

| 文字 | 自定义表情 |
| :---: | :---: |
| ![安安拿着写有“吾辈的素描本不准乱写”的素描本](docs/images/zh-CN/sketchbook.webp) | ![安安微笑着拿着画有抱着爱心的猫咪自定义表情的素描本](docs/images/sketchbook-emoji.webp) |

### `/dialogue`

选择游戏、角色与表情，再输入台词。`background` 可指定背景，`language` 可指定角色名字的语言（默认根据 Discord 语言设置）。

```
/dialogue game:魔法少女的魔女审判 character:樱羽艾玛 expression:喜悦 text:呐呐，希罗！听说用这个机器人，可以给大家做台词哦！ background:牢房走廊
```

| 功能 | 示例 |
| --- | --- |
| 角色、表情与背景 | ![艾玛在牢房走廊露出笑容：“呐呐，希罗！听说用这个机器人，可以给大家做台词哦！”](docs/images/zh-CN/dialogue-ema.webp)<br>![希罗在牢房走廊面露不悦：“无聊。别擅自替我编台词。”](docs/images/zh-CN/dialogue-hiro.webp) |
| 用 `[ ]` 或 `【】` 括起的文字会以角色代表色突出显示 | ![雪莉在会客厅，“重要的字词”以蓝色突出显示](docs/images/zh-CN/highlight.webp) |
| 表情直接绘制在文字中 | ![诺亚在牢房里哼着歌，表情直接绘制在文字中](docs/images/zh-CN/emoji.webp) |
| 日文与韩文文字，以及日文、繁体中文与韩文的角色名字 | ![日文的艾玛台词与名字](docs/images/ja/dialogue-ema.webp)<br>![繁体中文的艾玛台词与名字](docs/images/zh-TW/dialogue-ema.webp)<br>![韩文的艾玛台词与名字](docs/images/ko/dialogue-ema.webp) |

### 生成后编辑

每张生成的图片都附有三个按钮。调整与效果仅限执行命令的用户操作，可在最后一次编辑后 24 小时内、或机器人重启前使用。

- **✏️ 调整**：文字、表情、字体与字体大小
- **✨ 效果**：图片滤镜（纸张纹理、半色调网点、抖动、热力图）、背景，以及可调整亮度、色相、旋转等的微调字段。在微调字段中输入 `help` 即可查看所有选项。
- **🗑️ 删除**：删除图片。拥有“管理消息”权限的成员也可使用。

![Discord 中的对话图片，下方为调整、效果与删除按钮](docs/images/discord-message.webp)

| 更改 | 结果 |
| --- | --- |
| ✏️ 调整，字体：魔女文字（符文） | ![安安拿着用魔女文字写有“DO NOT DISTURB”的素描本](docs/images/zh-CN/madoka-runes.webp) |
| ✨ 效果，滤镜：半色调网点 | ![雪莉在围墙前：“嘿呀！……奇怪，这道墙纹丝不动耶！”](docs/images/zh-CN/filter-none.webp)<br>![同一张图片应用半色调网点滤镜](docs/images/zh-CN/filter-halftone-dots.webp) |

### 其他选项

- `dm`：将图片发送到你的私信
- `silent:True` 会让机器人静音发送图片，不会触发推送或桌面通知。频道和私信均适用，默认不启用。
- `spoiler`：将图片标记为剧透
- `format`：WebP（默认）、PNG 或 JPEG。在对 WebP 支持不完整的平台上建议使用 PNG（例如 Telegram 会将 WebP 显示为贴纸）。
- `custom_background`（`/dialogue`）：上传自定义背景

`/about` 显示版本、许可证与源代码链接，`/donate` 显示赞助链接，`/settings` 供服务器管理员管理机器人设置。

## 自行部署

### 环境要求

- Node.js 22.13.0+
- pnpm 12

### 安装

```bash
git clone https://github.com/yuna0x0/anan-sketchbook-discord.git
cd anan-sketchbook-discord
pnpm install
cp .env.example .env
```

在 `.env` 中填写 Discord 凭据：

```
DISCORD_TOKEN=your_discord_bot_token
APPLICATION_ID=your_application_id
```

图片上传限制（默认为 8 MB 与 1600 万像素）、`SOURCE_CODE_URL` 等可选设置列于 `.env.example`。

### 运行

首次设置或更改命令、选项后，请向 Discord 注册命令。

```bash
pnpm register
```

启动机器人：

```bash
# 开发
pnpm dev

# 生产环境
pnpm build
pnpm start
```

### Docker

#### 使用 Docker Compose

```bash
# 注册命令
docker compose run --rm register

# 构建并启动机器人
docker compose up -d

# 查看日志
docker compose logs -f

# 停止机器人
docker compose down
```

如何为 `/dialogue` 添加游戏，请参阅 [docs/adding-a-game.md](docs/adding-a-game.md)（英文）。

## 本地化

支持英语、繁体中文（zh-TW）、简体中文（zh-CN）、日语（ja）与韩语（ko）。

## 许可证

Copyright (C) 2026 yuna0x0

本程序是自由软件：你可以依据自由软件基金会发布的 GNU Affero 通用公共许可证第 3 版，或（由你选择）任何更高版本，重新分发和／或修改本程序。完整条文请见 [LICENSE](LICENSE)。

如果你运行修改过的机器人，AGPL 要求你向其用户提供源代码。`/about` 命令会链接到源代码；请在 `.env` 中将 `SOURCE_CODE_URL` 设为存放你的版本的仓库。

角色设计、立绘与游戏相关素材归 Re,AER LLC./Acacia（《魔法少女的魔女审判》／Manosaba）所有，不受 AGPL 约束。`assets/fonts/` 中附带的字体为第三方作品，依其各自的许可证分发，同样不受 AGPL 约束。本机器人为粉丝自制项目，与 Re,AER LLC./Acacia 无关，亦未获其认可。

## 致谢

- 素描本构想来自 [MarkCup-Official/Anan-s-Sketchbook-Chat-Box](https://github.com/MarkCup-Official/Anan-s-Sketchbook-Chat-Box)
- 对话构想来自 [oplivilqo/manosaba_text_box](https://github.com/oplivilqo/manosaba_text_box)
- Madoka Runes 与 Madoka Musical 字体来自 [Puella Magi Wiki](https://wiki.puella-magi.net/Community:Fanworks#Runic_font) 收录的粉丝自制魔女文字。这些符文源自《魔法少女小圆》，其权利归 Magica Quartet/Aniplex 所有。
- 图片滤镜（纸张纹理、半色调网点、抖动、热力图）的灵感来自 [Paper](https://paper.design) 的 [Paper Shaders](https://github.com/paper-design/shaders)（Apache License 2.0）图片滤镜。本项目的 CPU 实现是基于经典图像处理算法（有序 Bayer 抖动、半色调网屏、调色板映射、程序化纸张颗粒）编写的原创移植，而非 GLSL 源代码的翻译。
