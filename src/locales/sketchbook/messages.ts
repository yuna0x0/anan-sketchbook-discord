// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Sketchbook Messages Localizations
 * Contains sketchbook-specific response messages
 */

import { Locale } from "discord.js";
import { LocaleRecord, getLocalized } from "../types.js";

// =============================================================================
// Sketchbook Messages
// =============================================================================

export const SKETCHBOOK_MESSAGES = {
  noInput: {
    [Locale.EnglishUS]:
      "Please provide either text or an image (or both) to generate the sketchbook image.",
    [Locale.EnglishGB]:
      "Please provide either text or an image (or both) to generate the sketchbook image.",
    [Locale.ChineseTW]: "請提供文字或圖片（或兩者皆可）來生成素描本圖片。",
    [Locale.ChineseCN]: "请提供文字或图片（或两者皆可）来生成素描本图片。",
    [Locale.Japanese]:
      "スケッチブック画像を生成するには、テキストまたは画像（または両方）を提供してください。",
    [Locale.Korean]:
      "스케치북 이미지를 생성하려면 텍스트나 이미지(또는 둘 다)를 입력해 주세요.",
  } as LocaleRecord,
} as const;

export function getSketchbookMessage(
  key: keyof typeof SKETCHBOOK_MESSAGES,
  locale: string,
): string {
  const messages = SKETCHBOOK_MESSAGES[key];
  return getLocalized(messages, locale, "") ?? "";
}

// =============================================================================
// Attachment Description
// =============================================================================

export const SKETCHBOOK_ATTACHMENT_DESCRIPTION = {
  withText: {
    [Locale.EnglishUS]: "Sketchbook with text: ",
    [Locale.EnglishGB]: "Sketchbook with text: ",
    [Locale.ChineseTW]: "素描本上的文字：",
    [Locale.ChineseCN]: "素描本上的文字：",
    [Locale.Japanese]: "スケッチブックのテキスト：",
    [Locale.Korean]: "텍스트가 적힌 스케치북: ",
  } as LocaleRecord,
  withImage: {
    [Locale.EnglishUS]: "Sketchbook with image",
    [Locale.EnglishGB]: "Sketchbook with image",
    [Locale.ChineseTW]: "素描本上的圖片",
    [Locale.ChineseCN]: "素描本上的图片",
    [Locale.Japanese]: "スケッチブックの画像",
    [Locale.Korean]: "이미지가 붙은 스케치북",
  } as LocaleRecord,
} as const;

export function getSketchbookAttachmentDescription(
  text: string | null,
  locale: string,
): string {
  if (text) {
    const prefix = getLocalized(
      SKETCHBOOK_ATTACHMENT_DESCRIPTION.withText,
      locale,
      SKETCHBOOK_ATTACHMENT_DESCRIPTION.withText[Locale.EnglishUS]!,
    )!;
    return `${prefix}${text.substring(0, 100)}`;
  }
  return getLocalized(
    SKETCHBOOK_ATTACHMENT_DESCRIPTION.withImage,
    locale,
    SKETCHBOOK_ATTACHMENT_DESCRIPTION.withImage[Locale.EnglishUS]!,
  )!;
}
