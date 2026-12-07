// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * About Command Localizations
 */

import { Locale, LocalizationMap } from "discord.js";
import { LocaleRecord, getLocalizedRequired, formatLocalized } from "./types.js";

export const ABOUT_COMMAND_DESCRIPTION_LOCALIZATIONS: LocalizationMap = {
  [Locale.EnglishUS]:
    "Show the bot's version, license, author, and source code link",
  [Locale.EnglishGB]:
    "Show the bot's version, license, author, and source code link",
  [Locale.ChineseTW]: "顯示機器人的版本、授權條款、作者與原始碼連結",
  [Locale.ChineseCN]: "显示机器人的版本、许可证、作者和源代码链接",
  [Locale.Japanese]:
    "ボットのバージョン、ライセンス、作者、ソースコードのリンクを表示",
  [Locale.Korean]: "봇의 버전, 라이선스, 제작자, 소스 코드 링크 표시",
};

export const ABOUT_LABELS = {
  title: {
    [Locale.EnglishUS]: "Natsume Anan Sketchbook",
    [Locale.EnglishGB]: "Natsume Anan Sketchbook",
    [Locale.ChineseTW]: "Natsume Anan Sketchbook",
    [Locale.ChineseCN]: "Natsume Anan Sketchbook",
    [Locale.Japanese]: "Natsume Anan Sketchbook",
    [Locale.Korean]: "Natsume Anan Sketchbook",
  },
  description: {
    [Locale.EnglishUS]:
      "A Discord bot for Magical Girl Witch Trials (Manosaba) that generates sketchbook images and in-game style dialogue images.",
    [Locale.EnglishGB]:
      "A Discord bot for Magical Girl Witch Trials (Manosaba) that generates sketchbook images and in-game style dialogue images.",
    [Locale.ChineseTW]:
      "為《魔法少女的魔女審判》（Manosaba）製作的 Discord 機器人，可生成素描本圖片與遊戲風格的對話圖片。",
    [Locale.ChineseCN]:
      "为《魔法少女的魔女审判》（Manosaba）制作的 Discord 机器人，可生成素描本图片与游戏风格的对话图片。",
    [Locale.Japanese]:
      "『魔法少女ノ魔女裁判』（Manosaba）のスケッチブック画像とゲーム風の会話画像を生成する Discord ボットです。",
    [Locale.Korean]:
      "『마법소녀의 마녀재판』(Manosaba)의 스케치북 이미지와 게임 스타일의 대화 이미지를 생성하는 Discord 봇이에요.",
  },
  version: {
    [Locale.EnglishUS]: "📦 Version",
    [Locale.EnglishGB]: "📦 Version",
    [Locale.ChineseTW]: "📦 版本",
    [Locale.ChineseCN]: "📦 版本",
    [Locale.Japanese]: "📦 バージョン",
    [Locale.Korean]: "📦 버전",
  },
  author: {
    [Locale.EnglishUS]: "👤 Author",
    [Locale.EnglishGB]: "👤 Author",
    [Locale.ChineseTW]: "👤 作者",
    [Locale.ChineseCN]: "👤 作者",
    [Locale.Japanese]: "👤 作者",
    [Locale.Korean]: "👤 제작자",
  },
  license: {
    [Locale.EnglishUS]: "📜 License",
    [Locale.EnglishGB]: "📜 License",
    [Locale.ChineseTW]: "📜 授權條款",
    [Locale.ChineseCN]: "📜 许可证",
    [Locale.Japanese]: "📜 ライセンス",
    [Locale.Korean]: "📜 라이선스",
  },
  licenseValue: {
    [Locale.EnglishUS]:
      "Free software under the [GNU AGPL v3.0 or later]({url}) (`{spdx}`)",
    [Locale.EnglishGB]:
      "Free software under the [GNU AGPL v3.0 or later]({url}) (`{spdx}`)",
    [Locale.ChineseTW]:
      "以 [GNU AGPL 第 3 版或更新版本]({url})（`{spdx}`）授權的自由軟體",
    [Locale.ChineseCN]:
      "以 [GNU AGPL 第 3 版或更高版本]({url})（`{spdx}`）授权的自由软件",
    [Locale.Japanese]:
      "[GNU AGPL 第 3 版以降]({url})（`{spdx}`）で提供されるフリーソフトウェア",
    [Locale.Korean]:
      "[GNU AGPL v3.0 또는 이후 버전]({url}) (`{spdx}`) 하에 배포되는 자유 소프트웨어",
  },
  source: {
    [Locale.EnglishUS]: "💻 Source Code",
    [Locale.EnglishGB]: "💻 Source Code",
    [Locale.ChineseTW]: "💻 原始碼",
    [Locale.ChineseCN]: "💻 源代码",
    [Locale.Japanese]: "💻 ソースコード",
    [Locale.Korean]: "💻 소스 코드",
  },
  sourceUnavailable: {
    [Locale.EnglishUS]:
      "No URL is configured for this deployment. Ask its operator for the source code.",
    [Locale.EnglishGB]:
      "No URL is configured for this deployment. Ask its operator for the source code.",
    [Locale.ChineseTW]: "此部署未設定網址，請向其營運者索取原始碼。",
    [Locale.ChineseCN]: "此部署未配置网址，请向其运营者索取源代码。",
    [Locale.Japanese]:
      "このデプロイには URL が設定されていません。運営者にソースコードを請求してください。",
    [Locale.Korean]:
      "이 배포에는 URL이 설정되어 있지 않아요. 소스 코드는 운영자에게 요청해 주세요.",
  },
  support: {
    [Locale.EnglishUS]: "💜 Support",
    [Locale.EnglishGB]: "💜 Support",
    [Locale.ChineseTW]: "💜 支持開發",
    [Locale.ChineseCN]: "💜 支持开发",
    [Locale.Japanese]: "💜 開発を支援",
    [Locale.Korean]: "💜 후원",
  },
  supportValue: {
    [Locale.EnglishUS]: "Use `/donate` to see the donation links.",
    [Locale.EnglishGB]: "Use `/donate` to see the donation links.",
    [Locale.ChineseTW]: "使用 `/donate` 查看贊助連結。",
    [Locale.ChineseCN]: "使用 `/donate` 查看赞助链接。",
    [Locale.Japanese]: "`/donate` で寄付リンクを表示できます。",
    [Locale.Korean]: "`/donate`로 후원 링크를 확인할 수 있어요.",
  },
  footer: {
    [Locale.EnglishUS]:
      "Fan-made project, not affiliated with or endorsed by Re,AER LLC./Acacia.",
    [Locale.EnglishGB]:
      "Fan-made project, not affiliated with or endorsed by Re,AER LLC./Acacia.",
    [Locale.ChineseTW]:
      "非官方粉絲作品，與 Re,AER LLC./Acacia 無關，亦未獲其認可。",
    [Locale.ChineseCN]:
      "非官方粉丝作品，与 Re,AER LLC./Acacia 无关，亦未获其认可。",
    [Locale.Japanese]:
      "非公式のファンメイド作品です。Re,AER LLC./Acacia とは関係がなく、承認も受けていません。",
    [Locale.Korean]:
      "팬이 만든 비공식 프로젝트로, Re,AER LLC./Acacia와 관련이 없으며 승인을 받지 않았어요.",
  },
  sourceButton: {
    [Locale.EnglishUS]: "Source Code",
    [Locale.EnglishGB]: "Source Code",
    [Locale.ChineseTW]: "原始碼",
    [Locale.ChineseCN]: "源代码",
    [Locale.Japanese]: "ソースコード",
    [Locale.Korean]: "소스 코드",
  },
  licenseButton: {
    [Locale.EnglishUS]: "License",
    [Locale.EnglishGB]: "License",
    [Locale.ChineseTW]: "授權條款",
    [Locale.ChineseCN]: "许可证",
    [Locale.Japanese]: "ライセンス",
    [Locale.Korean]: "라이선스",
  },
} satisfies Record<string, LocaleRecord>;

export type AboutLabelKey = keyof typeof ABOUT_LABELS;

export function getAboutLabel(
  key: AboutLabelKey,
  locale: Locale | string,
  replacements?: Record<string, string>,
): string {
  return formatLocalized(
    getLocalizedRequired<string>(ABOUT_LABELS[key], locale, ""),
    replacements,
  );
}
