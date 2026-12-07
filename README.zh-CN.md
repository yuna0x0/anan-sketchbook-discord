# Natsume Anan Sketchbook (Manosaba Discord Bot)

[English](README.md) | [繁體中文](README.zh-TW.md) | 简体中文 | [日本語](README.ja.md)

为[《魔法少女的魔女审判》（Manosaba）](https://store.steampowered.com/app/3101040/Magical_Girl_Witch_Trials/)制作的 Discord 机器人，可生成素描本图片与游戏风格的对话图片。

> 本文档译自英文版 [README.md](README.md)，内容如有出入，以英文版为准。

![机器人示例图片](assets/example.png)

## 功能

- **素描本命令**（`/sketchbook`）：以自定义文字、图片与 12 种表情生成素描本图片
- **对话命令**（`/dialogue`）：生成游戏风格的对话图片，可选择角色、表情与背景
- **生成后编辑**：每张生成的图片都附有 ✏️ 调整、✨ 效果与 🗑️ 删除按钮（见[生成后的调整与效果](#生成后的调整与效果)）

## 环境要求

- Node.js 22.13.0+
- pnpm 12

## 安装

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

## 使用方法

向 Discord 注册命令：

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

## Docker

### 使用 Docker Compose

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

## 命令

### `/sketchbook`

| 选项 | 必填 | 说明 |
|------|------|------|
| `text` | 否* | 要显示的文字 |
| `image` | 否* | 要贴上的图片 |
| `expression` | 否 | 表情（默认：Normal，支持 Random） |
| `dm` | 否 | 发送到私信 |
| `spoiler` | 否 | 将图片标记为剧透（默认：false） |
| `format` | 否 | 输出图片格式：WebP（默认）、PNG 或 JPEG |

\*`text` 与 `image` 至少需提供一项。上传的图片上限为 8 MB 与 1600 万像素（可通过 `MAX_IMAGE_UPLOAD_MB` / `MAX_IMAGE_PIXELS_MP` 配置）。

### `/dialogue`

| 选项 | 必填 | 说明 |
|------|------|------|
| `game` | 是 | 角色与背景所属的游戏 |
| `character` | 是 | 要显示的角色（自动补全，范围限于所选游戏） |
| `expression` | 是 | 表情 ID（自动补全，支持 Random） |
| `text` | 是 | 对话文字 |
| `background` | 否 | 背景图片 ID（自动补全，范围限于所选游戏） |
| `custom_background` | 否 | 上传自定义背景 |
| `dm` | 否 | 发送到私信 |
| `language` | 否 | 角色名称语言（根据 Discord 语言设置自动检测，各游戏有各自的后备语言） |
| `spoiler` | 否 | 将图片标记为剧透（默认：false） |
| `format` | 否 | 输出图片格式：WebP（默认）、PNG 或 JPEG |

对话系统支持多款游戏：每款游戏提供各自的角色、背景、对话框布局与本地化内容。添加新游戏的方法请见 [docs/adding-a-game.md](docs/adding-a-game.md)（英文）。

### 生成后的调整与效果

调整与效果仅限执行命令的用户操作；删除也可由拥有“管理消息”权限的成员操作。

- **✏️ 调整**：文字、表情、字体、字体大小，以及文字排版（素描本）或名字语言（对话）
- **✨ 效果**：图片滤镜（纸张纹理／半色调网点／抖动／热力图，灵感来自 [Paper Shaders](https://github.com/paper-design/shaders)）、叠加效果与换行开关（素描本）或背景适应模式、背景 ID 与强调括号内文字（对话），以及微调字段
- **🗑️**：删除消息

微调字段接受以空格分隔的 `key=value` 组合，涵盖图片调整与各滤镜的设置，例如 `brightness=1.2 hue=90 dot_size=12`。在字段中输入 `help` 即可在 Discord 内查看此说明（表单的其他字段仍会生效）。表单中会标示默认选项，清空字段即可恢复默认值：

| 键 | 范围 | 效果 |
|----|------|------|
| `brightness`、`contrast` | 0.1 至 3 | 倍率，1 为不变 |
| `saturation` | 0 至 5 | 0 为灰度，1 为不变 |
| `hue` | -360 至 360 | 色相旋转角度 |
| `alpha` | 0 至 1 | 透明度 |
| `scale`、`scale_x`、`scale_y` | 0.1 至 2 | 缩放；分轴的键可拉伸图片做出梗图效果 |
| `rotate` | -360 至 360 | 旋转角度 |
| `blur` | 0.3 至 50 | 高斯模糊 |
| `sharpen` | 0.5 至 10 | 锐化 |
| `tint` | RRGGBB 或 RRGGBBAA 十六进制 | 颜色叠加，例如 `tint=ff000066` 可做出红色暴怒效果 |
| `dot_size`、`dot_angle` | 4 至 24、0 至 90 | 半色调网点大小与网屏角度 |
| `px_size`、`color_steps` | 1 至 8、2 至 8 | 抖动的像素大小与色阶数 |
| `grain` | 0.1 至 3 | 纸张纹理强度 |
| `format` | `webp`、`png`、`jpg` | 附件文件格式（默认 `webp`；`jpg` 不支持透明） |

数值型的微调选项对应 [sharp](https://sharp.pixelplumbing.com/) 的图片操作。提交表单后，图片会在原消息中重新渲染。编辑会话保存在内存中，闲置 24 小时或机器人重启后即失效；删除按钮则永久有效。

生成的图片默认以 WebP 上传（文件比 PNG 小得多，视觉质量相同）。若打算保存图片并转发到对 WebP 支持不完整的平台（例如 Telegram 会将 WebP 显示为贴纸），请通过 `format` 命令选项或微调字段中的 `format=png` 选择 PNG。

## 本地化

支持英语、繁体中文（zh-TW）、简体中文（zh-CN）与日语（ja）。

## 许可证

Copyright (C) 2026 yuna0x0

本程序是自由软件：你可以依据自由软件基金会发布的 GNU Affero 通用公共许可证第 3 版，或（由你选择）任何更高版本，重新分发和／或修改本程序。完整条文请见 [LICENSE](LICENSE)。

如果你运行修改过的机器人，AGPL 要求你向其用户提供源代码。`/about` 命令会链接到源代码；请在 `.env` 中将 `SOURCE_CODE_URL` 设为存放你的版本的仓库。

v1.3.1 及更早的版本以 MIT 许可证发布，这些版本的副本仍可依 MIT 许可证使用。

角色设计、立绘与游戏相关素材归 Re,AER LLC./Acacia（《魔法少女的魔女审判》／Manosaba）所有，不受 AGPL 约束。`assets/fonts/` 中附带的字体为第三方作品，依其各自的许可证分发，同样不受 AGPL 约束。本机器人为粉丝自制项目，与 Re,AER LLC./Acacia 无关，亦未获其认可。

## 致谢

- 素描本构想来自 [MarkCup-Official/Anan-s-Sketchbook-Chat-Box](https://github.com/MarkCup-Official/Anan-s-Sketchbook-Chat-Box)
- 对话构想来自 [oplivilqo/manosaba_text_box](https://github.com/oplivilqo/manosaba_text_box)
- Madoka Runes 与 Madoka Musical 字体来自 [Puella Magi Wiki](https://wiki.puella-magi.net/Community:Fanworks#Runic_font) 收录的粉丝自制魔女文字。这些符文源自《魔法少女小圆》，其权利归 Magica Quartet/Aniplex 所有。
- 图片滤镜（纸张纹理、半色调网点、抖动、热力图）的灵感来自 [Paper](https://paper.design) 的 [Paper Shaders](https://github.com/paper-design/shaders)（Apache License 2.0）图片滤镜。本项目的 CPU 实现是基于经典图像处理算法（有序 Bayer 抖动、半色调网屏、调色板映射、程序化纸张颗粒）编写的原创移植，而非 GLSL 源代码的翻译。
