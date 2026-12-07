// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Dialogue Command Localizations
 * Contains command descriptions and option localizations
 */

import { Locale, LocalizationMap } from "discord.js";

// =============================================================================
// Command Description
// =============================================================================

export const DIALOGUE_COMMAND_DESCRIPTION_LOCALIZATIONS: LocalizationMap = {
  [Locale.EnglishUS]: "Generate an in-game style dialogue image",
  [Locale.EnglishGB]: "Generate an in-game style dialogue image",
  [Locale.ChineseTW]: "生成遊戲風格的對話圖片",
  [Locale.ChineseCN]: "生成游戏风格的对话图片",
  [Locale.Japanese]: "ゲーム風の台詞画像を生成する",
  [Locale.Korean]: "게임 스타일의 대화 이미지 생성",
};

// =============================================================================
// Option Descriptions
// =============================================================================

export const DIALOGUE_OPTION_LOCALIZATIONS: Record<string, LocalizationMap> = {
  game: {
    [Locale.EnglishUS]: "The game to use characters and backgrounds from",
    [Locale.EnglishGB]: "The game to use characters and backgrounds from",
    [Locale.ChineseTW]: "使用哪款遊戲的角色和背景",
    [Locale.ChineseCN]: "使用哪款游戏的角色和背景",
    [Locale.Japanese]: "キャラクターと背景に使用するゲーム",
    [Locale.Korean]: "캐릭터와 배경을 가져올 게임",
  },
  character: {
    [Locale.EnglishUS]: "The character to display",
    [Locale.EnglishGB]: "The character to display",
    [Locale.ChineseTW]: "要顯示的角色",
    [Locale.ChineseCN]: "要显示的角色",
    [Locale.Japanese]: "表示するキャラクター",
    [Locale.Korean]: "표시할 캐릭터",
  },
  expression: {
    [Locale.EnglishUS]: "Character expression",
    [Locale.EnglishGB]: "Character expression",
    [Locale.ChineseTW]: "角色表情",
    [Locale.ChineseCN]: "角色表情",
    [Locale.Japanese]: "キャラクターの表情",
    [Locale.Korean]: "캐릭터 표정",
  },
  text: {
    [Locale.EnglishUS]:
      "The dialogue text (supports emoji and [bracket] highlighting)",
    [Locale.EnglishGB]:
      "The dialogue text (supports emoji and [bracket] highlighting)",
    [Locale.ChineseTW]: "對話文字 (支援表情符號和【括號】高亮)",
    [Locale.ChineseCN]: "对话文字 (支持表情符号和【括号】高亮)",
    [Locale.Japanese]: "台詞テキスト (絵文字と【括弧】ハイライト対応)",
    [Locale.Korean]: "대화 텍스트 (이모지와 [괄호] 강조 지원)",
  },
  background: {
    [Locale.EnglishUS]: "Background image ID (use autocomplete)",
    [Locale.EnglishGB]: "Background image ID (use autocomplete)",
    [Locale.ChineseTW]: "背景圖片 ID (使用自動完成)",
    [Locale.ChineseCN]: "背景图片 ID (使用自动完成)",
    [Locale.Japanese]: "背景画像 ID (オートコンプリートを使用)",
    [Locale.Korean]: "배경 이미지 ID (자동 완성 사용)",
  },
  custom_background: {
    [Locale.EnglishUS]: "Upload a custom background image",
    [Locale.EnglishGB]: "Upload a custom background image",
    [Locale.ChineseTW]: "上傳自定義背景圖片",
    [Locale.ChineseCN]: "上传自定义背景图片",
    [Locale.Japanese]: "カスタム背景画像をアップロード",
    [Locale.Korean]: "사용자 지정 배경 이미지 업로드",
  },
  dm: {
    [Locale.EnglishUS]: "Send the result to your DMs instead of the channel",
    [Locale.EnglishGB]: "Send the result to your DMs instead of the channel",
    [Locale.ChineseTW]: "將結果發送到私訊而不是頻道",
    [Locale.ChineseCN]: "将结果发送到私信而不是频道",
    [Locale.Japanese]: "結果をチャンネルではなくDMに送信する",
    [Locale.Korean]: "결과를 채널 대신 DM으로 보내기",
  },
  spoiler: {
    [Locale.EnglishUS]: "Mark the generated image as a spoiler (default: False)",
    [Locale.EnglishGB]: "Mark the generated image as a spoiler (default: False)",
    [Locale.ChineseTW]: "將生成的圖片標記為劇透 (預設: False)",
    [Locale.ChineseCN]: "将生成的图片标记为剧透 (默认: False)",
    [Locale.Japanese]: "生成画像をネタバレとしてマークする (デフォルト: False)",
    [Locale.Korean]: "생성된 이미지를 스포일러로 표시 (기본값: False)",
  },
  language: {
    [Locale.EnglishUS]: "Language for the character name display",
    [Locale.EnglishGB]: "Language for the character name display",
    [Locale.ChineseTW]: "角色名稱顯示語言",
    [Locale.ChineseCN]: "角色名称显示语言",
    [Locale.Japanese]: "キャラクター名の表示言語",
    [Locale.Korean]: "캐릭터 이름 표시 언어",
  },
};
