// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Sketchbook Configuration
 * Configuration specific to the sketchbook command including emotions,
 * expressions, layout settings, and asset paths
 */

import { join } from "path";
import { ASSETS_DIR } from "../assets.js";
import { FontId, getFontPath } from "../fonts.js";
import { RGBColor } from "../types.js";

// =============================================================================
// Emotion Types
// =============================================================================

// Emotion types available for the sketchbook
export const EmotionType = {
  NORMAL: "normal",
  HAPPY: "happy",
  ANGRY: "angry",
  SPEECHLESS: "speechless",
  BLUSH: "blush",
  YANDERE: "yandere",
  CLOSED_EYES: "closed_eyes",
  SAD: "sad",
  SCARED: "scared",
  EXCITED: "excited",
  SURPRISED: "surprised",
  CRYING: "crying",
} as const;

export type EmotionTypeValue = (typeof EmotionType)[keyof typeof EmotionType];

// Expression option for command input (includes "random")
export const ExpressionOption = {
  ...EmotionType,
  RANDOM: "random",
} as const;

export type ExpressionOptionValue =
  (typeof ExpressionOption)[keyof typeof ExpressionOption];

// Mapping from emotion type to image file name
export const EMOTION_IMAGE_MAP: Record<EmotionTypeValue, string> = {
  [EmotionType.NORMAL]: "base.webp",
  [EmotionType.HAPPY]: "happy.webp",
  [EmotionType.ANGRY]: "angry.webp",
  [EmotionType.SPEECHLESS]: "speechless.webp",
  [EmotionType.BLUSH]: "blush.webp",
  [EmotionType.YANDERE]: "yandere.webp",
  [EmotionType.CLOSED_EYES]: "closed_eyes.webp",
  [EmotionType.SAD]: "sad.webp",
  [EmotionType.SCARED]: "scared.webp",
  [EmotionType.EXCITED]: "excited.webp",
  [EmotionType.SURPRISED]: "surprised.webp",
  [EmotionType.CRYING]: "crying.webp",
};

// Get a random emotion
export function getRandomEmotion(): EmotionTypeValue {
  const emotions = Object.values(EmotionType);
  const randomIndex = Math.floor(Math.random() * emotions.length);
  return emotions[randomIndex];
}

// =============================================================================
// Font Configuration
// =============================================================================

// Default font for sketchbook text
export const SKETCHBOOK_DEFAULT_FONT: FontId = "miSans";

// Fallback fonts for sketchbook (used for characters not supported by the primary font)
export const SKETCHBOOK_FALLBACK_FONTS: FontId[] = [
  "miSans",
  "notoSansTCBlack",
  "notoSansSCBlack",
  "notoSansKRBlack",
  "notoSansThaiBlack",
];

// =============================================================================
// Layout Configuration
// =============================================================================

// Sketchbook text area configuration
// These coordinates define the drawable area on the sketchbook image
export const SKETCHBOOK_CONFIG = {
  // Top-left corner of the text/image area (x, y)
  textBoxTopLeft: { x: 119, y: 450 } as const,
  // Bottom-right corner of the text/image area (x, y)
  textBoxBottomRight: { x: 398, y: 625 } as const,
  // Maximum font height in pixels
  maxFontHeight: 64,
  // Line spacing multiplier
  lineSpacing: 0.15,
  // Default text color (RGB)
  defaultTextColor: { r: 0, g: 0, b: 0 } as RGBColor,
  // Bracket text color (RGB) - for text inside [] or brackets
  bracketTextColor: { r: 128, g: 0, b: 128 } as RGBColor,
  // Overlay image file name
  overlayImage: "base_overlay.webp",
  // Padding for image paste
  imagePadding: 12,
} as const;

// =============================================================================
// Asset Path Utilities
// =============================================================================

// Get the full path to a sketchbook asset file
export function getSketchbookAssetPath(filename: string): string {
  return join(ASSETS_DIR, "sketchbook", filename);
}

// Get the full path to an emotion base image
export function getEmotionImagePath(emotion: EmotionTypeValue): string {
  return getSketchbookAssetPath(EMOTION_IMAGE_MAP[emotion]);
}

// Get the full path to the sketchbook default font
export function getSketchbookFontPath(): string {
  return getFontPath(SKETCHBOOK_DEFAULT_FONT);
}

// Get all fallback font paths for sketchbook
export function getSketchbookFallbackFontPaths(): string[] {
  return SKETCHBOOK_FALLBACK_FONTS.map((fontId) => getFontPath(fontId));
}
