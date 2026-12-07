// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Donate Command Localizations
 */

import { Locale, LocalizationMap } from "discord.js";
import { LocaleRecord, getLocalizedRequired } from "./types.js";
import type { DonateLinkId } from "../config/donate.js";

export const DONATE_COMMAND_DESCRIPTION_LOCALIZATIONS: LocalizationMap = {
  [Locale.EnglishUS]: "Support the bot's development",
  [Locale.EnglishGB]: "Support the bot's development",
  [Locale.ChineseTW]: "贊助機器人的開發",
  [Locale.ChineseCN]: "赞助机器人的开发",
  [Locale.Japanese]: "ボットの開発を支援する",
  [Locale.Korean]: "봇 개발 후원",
};

export const DONATE_LABELS = {
  title: {
    [Locale.EnglishUS]: "Support Natsume Anan Sketchbook",
    [Locale.EnglishGB]: "Support Natsume Anan Sketchbook",
    [Locale.ChineseTW]: "支持 Natsume Anan Sketchbook",
    [Locale.ChineseCN]: "支持 Natsume Anan Sketchbook",
    [Locale.Japanese]: "Natsume Anan Sketchbook を支援",
    [Locale.Korean]: "Natsume Anan Sketchbook 후원하기",
  },
  description: {
    [Locale.EnglishUS]:
      "Thank you for using Natsume Anan Sketchbook! If you'd like to support its development, you can donate through any of the links below.",
    [Locale.EnglishGB]:
      "Thank you for using Natsume Anan Sketchbook! If you'd like to support its development, you can donate through any of the links below.",
    [Locale.ChineseTW]:
      "感謝你使用 Natsume Anan Sketchbook！如果你想支持它的開發，可以透過下方任一連結贊助。",
    [Locale.ChineseCN]:
      "感谢你使用 Natsume Anan Sketchbook！如果你想支持它的开发，可以通过下方任一链接赞助。",
    [Locale.Japanese]:
      "Natsume Anan Sketchbook をご利用いただきありがとうございます！開発を支援していただける場合は、下のいずれかのリンクから寄付できます。",
    [Locale.Korean]:
      "Natsume Anan Sketchbook을 이용해 주셔서 감사해요! 개발을 후원하고 싶다면 아래 링크 중 하나를 통해 후원할 수 있어요.",
  },
  footer: {
    [Locale.EnglishUS]:
      "Donations are voluntary and do not unlock any features of the bot.",
    [Locale.EnglishGB]:
      "Donations are voluntary and do not unlock any features of the bot.",
    [Locale.ChineseTW]: "贊助完全自願，不會解鎖機器人的任何功能。",
    [Locale.ChineseCN]: "赞助完全自愿，不会解锁机器人的任何功能。",
    [Locale.Japanese]:
      "寄付は任意であり、ボットの機能が追加で解放されることはありません。",
    [Locale.Korean]:
      "후원은 자율적이며, 후원해도 봇의 기능이 추가로 열리지 않아요.",
  },
} satisfies Record<string, LocaleRecord>;

export type DonateLabelKey = keyof typeof DONATE_LABELS;

export const DONATE_LINK_LABELS: Record<DonateLinkId, LocaleRecord> = {
  website: {
    [Locale.EnglishUS]: "Donate (Stripe)",
    [Locale.EnglishGB]: "Donate (Stripe)",
    [Locale.ChineseTW]: "贊助（Stripe）",
    [Locale.ChineseCN]: "赞助（Stripe）",
    [Locale.Japanese]: "寄付（Stripe）",
    [Locale.Korean]: "후원 (Stripe)",
  },
  githubSponsors: {
    [Locale.EnglishUS]: "GitHub Sponsors",
    [Locale.EnglishGB]: "GitHub Sponsors",
    [Locale.ChineseTW]: "GitHub Sponsors",
    [Locale.ChineseCN]: "GitHub Sponsors",
    [Locale.Japanese]: "GitHub Sponsors",
    [Locale.Korean]: "GitHub Sponsors",
  },
  patreon: {
    [Locale.EnglishUS]: "Patreon",
    [Locale.EnglishGB]: "Patreon",
    [Locale.ChineseTW]: "Patreon",
    [Locale.ChineseCN]: "Patreon",
    [Locale.Japanese]: "Patreon",
    [Locale.Korean]: "Patreon",
  },
  roblox: {
    [Locale.EnglishUS]: "Roblox (Tip Jar)",
    [Locale.EnglishGB]: "Roblox (Tip Jar)",
    [Locale.ChineseTW]: "Roblox（打賞箱）",
    [Locale.ChineseCN]: "Roblox（打赏箱）",
    [Locale.Japanese]: "Roblox（投げ銭）",
    [Locale.Korean]: "Roblox (팁 상자)",
  },
};

export function getDonateLabel(
  key: DonateLabelKey,
  locale: Locale | string,
): string {
  return getLocalizedRequired<string>(DONATE_LABELS[key], locale, "");
}

export function getDonateLinkLabel(
  id: DonateLinkId,
  locale: Locale | string,
): string {
  return getLocalizedRequired(DONATE_LINK_LABELS[id], locale, id);
}
