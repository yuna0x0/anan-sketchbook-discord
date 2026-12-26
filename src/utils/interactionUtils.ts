// SPDX-License-Identifier: AGPL-3.0-or-later

import { Locale, MessageFlags } from "discord.js";
import type {
  ActionRowBuilder,
  AttachmentBuilder,
  ChatInputCommandInteraction,
  Message,
  MessageActionRowComponentBuilder,
} from "discord.js";
import { DiscordAPIError } from "@discordjs/rest";
import { RESTJSONErrorCodes } from "discord-api-types/v10";
import { getGuildDefaultLanguage } from "../database/repositories/guildSettings.js";
import { getResponseMessage, resolveLocale } from "../locales/index.js";

interface ImageReplyOptions {
  locale: Locale;
  sendToDM: boolean;
  silent: boolean;
}

export async function prepareImageReply(
  interaction: ChatInputCommandInteraction,
): Promise<ImageReplyOptions> {
  const sendToDM = interaction.options.getBoolean("dm") ?? false;
  const silent = interaction.options.getBoolean("silent") ?? false;
  const userLocale = interaction.locale || Locale.EnglishUS;
  const guildLanguage = interaction.guildId
    ? getGuildDefaultLanguage(interaction.guildId)
    : null;
  const locale = resolveLocale(userLocale, guildLanguage, !sendToDM);

  // Discord only accepts SuppressNotifications on message creation. A first
  // follow-up after a defer can edit the deferred message, so acknowledge
  // silent channel posts with a private reply before sending the image.
  if (silent && !sendToDM) {
    await interaction.reply({
      content: getResponseMessage("generating", userLocale),
      flags: MessageFlags.Ephemeral,
    });
  } else {
    await interaction.deferReply({
      flags: sendToDM ? MessageFlags.Ephemeral : undefined,
    });
  }
  return { locale, sendToDM, silent };
}

async function deleteProgressReply(
  interaction: ChatInputCommandInteraction,
): Promise<void> {
  try {
    await interaction.deleteReply();
  } catch {
    // The progress message may already be gone or we may lack permission.
  }
}

/** Keep error messages private even when the original reply was public. */
export async function replyWithEphemeralError(
  interaction: ChatInputCommandInteraction,
  content: string,
): Promise<void> {
  await deleteProgressReply(interaction);
  await interaction.followUp({
    content,
    flags: MessageFlags.Ephemeral,
  });
}

/**
 * Return the image message for the editing session. Failed DMs and private
 * permission fallbacks have no action buttons and need no session.
 */
export async function sendImageReply(
  interaction: ChatInputCommandInteraction,
  { locale, sendToDM, silent }: ImageReplyOptions,
  files: AttachmentBuilder[],
  components?: ActionRowBuilder<MessageActionRowComponentBuilder>[],
): Promise<Message | null> {
  const payload = components ? { files, components } : { files };
  if (sendToDM) {
    let message: Message;
    try {
      const dmChannel = await interaction.user.createDM();
      message = await dmChannel.send({
        ...payload,
        flags: silent ? MessageFlags.SuppressNotifications : undefined,
      });
    } catch {
      await interaction.editReply({
        content: getResponseMessage("dmFailed", locale),
      });
      return null;
    }
    try {
      await interaction.editReply({
        content: getResponseMessage("dmSent", locale),
      });
    } catch {
      // The DM was delivered. Keep its editing session even if the notice fails.
      await deleteProgressReply(interaction);
    }
    return message;
  }

  try {
    if (!silent) return await interaction.editReply(payload);

    const message = await interaction.followUp({
      ...payload,
      flags: MessageFlags.SuppressNotifications,
    });
    await deleteProgressReply(interaction);
    return message;
  } catch (error) {
    if (
      !(error instanceof DiscordAPIError) ||
      error.code !== RESTJSONErrorCodes.MissingPermissions
    ) {
      throw error;
    }

    await deleteProgressReply(interaction);
    await interaction.followUp({
      content: getResponseMessage("missingPermissions", locale),
      files,
      flags: silent
        ? [MessageFlags.Ephemeral, MessageFlags.SuppressNotifications]
        : MessageFlags.Ephemeral,
    });
    return null;
  }
}
