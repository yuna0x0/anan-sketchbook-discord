// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Sketchbook Choice Localizations
 * Contains alignment and wrap choice localizations for the sketchbook command
 */

import { Locale, LocalizationMap } from "discord.js";

// =============================================================================
// Alignment Choice Localizations
// =============================================================================

export const ALIGN_CHOICE_LOCALIZATIONS: Record<string, LocalizationMap> = {
  left: {
    [Locale.EnglishUS]: "Left",
    [Locale.EnglishGB]: "Left",
    [Locale.ChineseTW]: "左",
    [Locale.ChineseCN]: "左",
    [Locale.Japanese]: "左",
    [Locale.Korean]: "왼쪽",
  },
  center: {
    [Locale.EnglishUS]: "Center",
    [Locale.EnglishGB]: "Centre",
    [Locale.ChineseTW]: "中",
    [Locale.ChineseCN]: "中",
    [Locale.Japanese]: "中央",
    [Locale.Korean]: "가운데",
  },
  right: {
    [Locale.EnglishUS]: "Right",
    [Locale.EnglishGB]: "Right",
    [Locale.ChineseTW]: "右",
    [Locale.ChineseCN]: "右",
    [Locale.Japanese]: "右",
    [Locale.Korean]: "오른쪽",
  },
};

// =============================================================================
// Vertical Alignment Choice Localizations
// =============================================================================

export const VALIGN_CHOICE_LOCALIZATIONS: Record<string, LocalizationMap> = {
  top: {
    [Locale.EnglishUS]: "Top",
    [Locale.EnglishGB]: "Top",
    [Locale.ChineseTW]: "上",
    [Locale.ChineseCN]: "上",
    [Locale.Japanese]: "上",
    [Locale.Korean]: "위",
  },
  middle: {
    [Locale.EnglishUS]: "Middle",
    [Locale.EnglishGB]: "Middle",
    [Locale.ChineseTW]: "中",
    [Locale.ChineseCN]: "中",
    [Locale.Japanese]: "中央",
    [Locale.Korean]: "가운데",
  },
  bottom: {
    [Locale.EnglishUS]: "Bottom",
    [Locale.EnglishGB]: "Bottom",
    [Locale.ChineseTW]: "下",
    [Locale.ChineseCN]: "下",
    [Locale.Japanese]: "下",
    [Locale.Korean]: "아래",
  },
};
