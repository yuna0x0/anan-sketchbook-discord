// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Shared option descriptions and response messages
 */

import { Locale } from "discord.js";
import { LocaleRecord, getLocalized } from "./types.js";
import type { ImageFetchError } from "../utils/imageUtils.js";

export const SILENT_OPTION_DESCRIPTION_LOCALIZATIONS = {
  [Locale.EnglishUS]: "Send the image without push or desktop notifications",
  [Locale.EnglishGB]: "Send the image without push or desktop notifications",
  [Locale.ChineseTW]: "傳送圖片時不觸發推播或桌面通知",
  [Locale.ChineseCN]: "发送图片时不触发推送或桌面通知",
  [Locale.Japanese]: "プッシュ通知やデスクトップ通知なしで画像を送信する",
  [Locale.Korean]: "푸시 알림과 데스크톱 알림 없이 이미지 보내기",
} satisfies Required<LocaleRecord>;

// =============================================================================
// Common Response Messages
// =============================================================================

export const RESPONSE_MESSAGES = {
  // Success messages
  dmSent: {
    [Locale.EnglishUS]: "The image has been sent to your DMs!",
    [Locale.EnglishGB]: "The image has been sent to your DMs!",
    [Locale.ChineseTW]: "圖片已發送到你的私訊！",
    [Locale.ChineseCN]: "图片已发送到你的私信！",
    [Locale.Japanese]: "画像をDMに送信しました！",
    [Locale.Korean]: "이미지를 DM으로 보냈어요!",
  } as LocaleRecord,
  // Error messages
  dmFailed: {
    [Locale.EnglishUS]:
      "Failed to send DM. Please make sure your DMs are open, or try without the DM option.",
    [Locale.EnglishGB]:
      "Failed to send DM. Please make sure your DMs are open, or try without the DM option.",
    [Locale.ChineseTW]:
      "無法發送私訊。請確保你的私訊已開啟，或嘗試不使用私訊選項。",
    [Locale.ChineseCN]:
      "无法发送私信。请确保你的私信已开启，或尝试不使用私信选项。",
    [Locale.Japanese]:
      "DMの送信に失敗しました。DMが開放されているか確認するか、DMオプションなしでお試しください。",
    [Locale.Korean]:
      "DM을 보내지 못했어요. DM이 열려 있는지 확인하거나 DM 옵션 없이 다시 시도해 주세요.",
  } as LocaleRecord,
  imageNotSupported: {
    [Locale.EnglishUS]:
      "The attached file must be an image (PNG, JPEG, GIF, BMP, WebP, TIFF, or AVIF).",
    [Locale.EnglishGB]:
      "The attached file must be an image (PNG, JPEG, GIF, BMP, WebP, TIFF, or AVIF).",
    [Locale.ChineseTW]:
      "附加的檔案必須是圖片（PNG、JPEG、GIF、BMP、WebP、TIFF 或 AVIF）。",
    [Locale.ChineseCN]:
      "附加的文件必须是图片（PNG、JPEG、GIF、BMP、WebP、TIFF 或 AVIF）。",
    [Locale.Japanese]:
      "添付ファイルは画像である必要があります（PNG、JPEG、GIF、BMP、WebP、TIFF、またはAVIF）。",
    [Locale.Korean]:
      "첨부 파일은 이미지(PNG, JPEG, GIF, BMP, WebP, TIFF, AVIF)여야 해요.",
  } as LocaleRecord,
  imageFetchFailed: {
    [Locale.EnglishUS]: "Failed to fetch the attached image. Please try again.",
    [Locale.EnglishGB]: "Failed to fetch the attached image. Please try again.",
    [Locale.ChineseTW]: "無法取得附加的圖片。請重試。",
    [Locale.ChineseCN]: "无法获取附加的图片。请重试。",
    [Locale.Japanese]: "添付画像の取得に失敗しました。もう一度お試しください。",
    [Locale.Korean]: "첨부한 이미지를 가져오지 못했어요. 다시 시도해 주세요.",
  } as LocaleRecord,
  imageTooLarge: {
    [Locale.EnglishUS]:
      "The image is too large. Please use an image under 8 MB.",
    [Locale.EnglishGB]:
      "The image is too large. Please use an image under 8 MB.",
    [Locale.ChineseTW]: "圖片太大。請使用小於 8 MB 的圖片。",
    [Locale.ChineseCN]: "图片太大。请使用小于 8 MB 的图片。",
    [Locale.Japanese]: "画像が大きすぎます。8 MB 未満の画像をご使用ください。",
    [Locale.Korean]: "이미지가 너무 커요. 8 MB 미만의 이미지를 사용해 주세요.",
  } as LocaleRecord,
  imageTooManyPixels: {
    [Locale.EnglishUS]:
      "The image resolution is too high. Please use an image under 16 megapixels.",
    [Locale.EnglishGB]:
      "The image resolution is too high. Please use an image under 16 megapixels.",
    [Locale.ChineseTW]: "圖片解析度過高。請使用低於 1600 萬像素的圖片。",
    [Locale.ChineseCN]: "图片分辨率过高。请使用低于 1600 万像素的图片。",
    [Locale.Japanese]:
      "画像の解像度が高すぎます。1600万画素未満の画像をご使用ください。",
    [Locale.Korean]:
      "이미지 해상도가 너무 높아요. 16메가픽셀 미만의 이미지를 사용해 주세요.",
  } as LocaleRecord,
  genericError: {
    [Locale.EnglishUS]:
      "An error occurred while generating the image. Please try again later.",
    [Locale.EnglishGB]:
      "An error occurred while generating the image. Please try again later.",
    [Locale.ChineseTW]: "生成圖片時發生錯誤。請稍後再試。",
    [Locale.ChineseCN]: "生成图片时发生错误。请稍后再试。",
    [Locale.Japanese]:
      "画像の生成中にエラーが発生しました。後でもう一度お試しください。",
    [Locale.Korean]:
      "이미지를 생성하는 중 오류가 발생했어요. 잠시 후 다시 시도해 주세요.",
  } as LocaleRecord,
  renderTimeout: {
    [Locale.EnglishUS]:
      "Image generation took too long. Please try again.",
    [Locale.EnglishGB]:
      "Image generation took too long. Please try again.",
    [Locale.ChineseTW]: "圖片生成逾時，請再試一次。",
    [Locale.ChineseCN]: "图片生成超时，请再试一次。",
    [Locale.Japanese]:
      "画像の生成に時間がかかりすぎました。もう一度お試しください。",
    [Locale.Korean]:
      "이미지 생성에 시간이 너무 오래 걸렸어요. 다시 시도해 주세요.",
  } as LocaleRecord,
  generating: {
    [Locale.EnglishUS]: "⏳ Generating image…",
    [Locale.EnglishGB]: "⏳ Generating image…",
    [Locale.ChineseTW]: "⏳ 圖片生成中…",
    [Locale.ChineseCN]: "⏳ 图片生成中…",
    [Locale.Japanese]: "⏳ 画像を生成中…",
    [Locale.Korean]: "⏳ 이미지를 생성하고 있어요…",
  } as LocaleRecord,
  actionDenied: {
    [Locale.EnglishUS]:
      "Only the person who used the command can use this button.",
    [Locale.EnglishGB]:
      "Only the person who used the command can use this button.",
    [Locale.ChineseTW]: "只有使用指令的人才能使用此按鈕。",
    [Locale.ChineseCN]: "只有使用指令的人才能使用此按钮。",
    [Locale.Japanese]:
      "コマンドを使用した本人のみがこのボタンを使用できます。",
    [Locale.Korean]: "명령어를 사용한 사람만 이 버튼을 사용할 수 있어요.",
  } as LocaleRecord,
  sessionExpired: {
    [Locale.EnglishUS]:
      "This editing session has expired. Please run the command again.",
    [Locale.EnglishGB]:
      "This editing session has expired. Please run the command again.",
    [Locale.ChineseTW]: "此編輯工作階段已過期，請重新執行指令。",
    [Locale.ChineseCN]: "此编辑会话已过期，请重新运行指令。",
    [Locale.Japanese]:
      "この編集セッションは期限切れです。もう一度コマンドを実行してください。",
    [Locale.Korean]: "이 편집 세션이 만료됐어요. 명령어를 다시 실행해 주세요.",
  } as LocaleRecord,
  deleteDenied: {
    [Locale.EnglishUS]:
      "Only the person who used the command, or a member with the Manage Messages permission, can delete this message.",
    [Locale.EnglishGB]:
      "Only the person who used the command, or a member with the Manage Messages permission, can delete this message.",
    [Locale.ChineseTW]:
      "只有使用指令的人或擁有「管理訊息」權限的成員才能刪除此訊息。",
    [Locale.ChineseCN]:
      "只有使用指令的人或拥有「管理消息」权限的成员才能删除此消息。",
    [Locale.Japanese]:
      "コマンドを使用した本人、または「メッセージの管理」権限を持つメンバーのみがこのメッセージを削除できます。",
    [Locale.Korean]:
      "명령어를 사용한 사람이나 메시지 관리 권한이 있는 멤버만 이 메시지를 삭제할 수 있어요.",
  } as LocaleRecord,
  deleteFailed: {
    [Locale.EnglishUS]: "Failed to delete the message. Please try again later.",
    [Locale.EnglishGB]: "Failed to delete the message. Please try again later.",
    [Locale.ChineseTW]: "無法刪除訊息。請稍後再試。",
    [Locale.ChineseCN]: "无法删除消息。请稍后再试。",
    [Locale.Japanese]:
      "メッセージの削除に失敗しました。後でもう一度お試しください。",
    [Locale.Korean]: "메시지를 삭제하지 못했어요. 잠시 후 다시 시도해 주세요.",
  } as LocaleRecord,
  missingPermissions: {
    [Locale.EnglishUS]:
      "The bot doesn't have permission to send files in this channel. Here's your image as an ephemeral message instead (only visible to you).",
    [Locale.EnglishGB]:
      "The bot doesn't have permission to send files in this channel. Here's your image as an ephemeral message instead (only visible to you).",
    [Locale.ChineseTW]:
      "機器人沒有在此頻道傳送檔案的權限。以下是以僅限你可見的訊息傳送的圖片。",
    [Locale.ChineseCN]:
      "机器人没有在此频道发送文件的权限。以下是以仅限你可见的消息发送的图片。",
    [Locale.Japanese]:
      "このチャンネルでファイルを送信する権限がありません。あなただけに見えるメッセージとして画像を送信します。",
    [Locale.Korean]:
      "봇에게 이 채널에서 파일을 보낼 권한이 없어요. 대신 나에게만 보이는 메시지로 이미지를 보내 드려요.",
  } as LocaleRecord,
} as const;

/**
 * Get localized response message
 */
export function getResponseMessage(
  key: keyof typeof RESPONSE_MESSAGES,
  locale: string,
): string {
  const messages = RESPONSE_MESSAGES[key];
  return getLocalized(messages, locale, "") ?? "";
}

// =============================================================================
// Image Format Error Messages
// =============================================================================

export const IMAGE_FORMAT_ERROR_MESSAGES = {
  [Locale.EnglishUS]:
    "Unsupported image format. Please use PNG, JPEG, GIF, BMP, WebP, TIFF, or AVIF.",
  [Locale.EnglishGB]:
    "Unsupported image format. Please use PNG, JPEG, GIF, BMP, WebP, TIFF, or AVIF.",
  [Locale.ChineseTW]:
    "不支援的圖片格式。請使用 PNG、JPEG、GIF、BMP、WebP、TIFF 或 AVIF。",
  [Locale.ChineseCN]:
    "不支持的图片格式。请使用 PNG、JPEG、GIF、BMP、WebP、TIFF 或 AVIF。",
  [Locale.Japanese]:
    "サポートされていない画像形式です。PNG、JPEG、GIF、BMP、WebP、TIFF、またはAVIFをご使用ください。",
  [Locale.Korean]:
    "지원하지 않는 이미지 형식이에요. PNG, JPEG, GIF, BMP, WebP, TIFF 또는 AVIF를 사용해 주세요.",
} as LocaleRecord;

/**
 * Get a localized error message for unsupported image types
 */
export function getImageFormatErrorMessage(locale?: Locale | string): string {
  if (locale && locale in IMAGE_FORMAT_ERROR_MESSAGES) {
    return (
      IMAGE_FORMAT_ERROR_MESSAGES[
        locale as keyof typeof IMAGE_FORMAT_ERROR_MESSAGES
      ] ?? IMAGE_FORMAT_ERROR_MESSAGES[Locale.EnglishUS]!
    );
  }
  return IMAGE_FORMAT_ERROR_MESSAGES[Locale.EnglishUS]!;
}

/**
 * Map a user-image fetch error to its localized message
 */
export function getImageFetchErrorMessage(
  error: ImageFetchError,
  locale: string,
): string {
  switch (error) {
    case "notImage":
      return getResponseMessage("imageNotSupported", locale);
    case "fetchFailed":
      return getResponseMessage("imageFetchFailed", locale);
    case "tooLarge":
      return getResponseMessage("imageTooLarge", locale);
    case "tooManyPixels":
      return getResponseMessage("imageTooManyPixels", locale);
    case "unsupported":
      return getImageFormatErrorMessage(locale);
  }
}
