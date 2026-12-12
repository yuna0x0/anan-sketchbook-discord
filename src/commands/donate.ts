// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Donate Slash Command
 * Shows donation links as an embed with link buttons. The reply is
 * ephemeral, so it is exempt from the per-guild permission checks and
 * rate limits (see handleChatInputCommand).
 */

import {
  SlashCommandBuilder,
  MessageFlags,
  ApplicationIntegrationType,
  InteractionContextType,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  Locale,
} from "discord.js";
import type { ChatInputCommandInteraction } from "discord.js";
import {
  ANAN_EMOJI,
  BOT_AUTHOR,
  EMBED_ACCENT_COLOR,
} from "../config/about.js";
import { DONATE_LINKS } from "../config/donate.js";
import {
  DONATE_COMMAND_DESCRIPTION_LOCALIZATIONS,
  getDonateLabel,
  getDonateLinkLabel,
} from "../locales/index.js";

export const data = new SlashCommandBuilder()
  .setName("donate")
  .setDescription(DONATE_COMMAND_DESCRIPTION_LOCALIZATIONS[Locale.EnglishUS]!)
  .setDescriptionLocalizations(DONATE_COMMAND_DESCRIPTION_LOCALIZATIONS)
  .setIntegrationTypes([
    ApplicationIntegrationType.GuildInstall,
    ApplicationIntegrationType.UserInstall,
  ])
  .setContexts([
    InteractionContextType.Guild,
    InteractionContextType.BotDM,
    InteractionContextType.PrivateChannel,
  ]);

/** Link text without the scheme, e.g. "ko-fi.com/yuna0x0" */
function displayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "");
}

/**
 * Build the donation embed for a locale.
 */
export function buildDonateEmbed(
  locale: Locale | string,
  botAvatarUrl?: string | null,
): EmbedBuilder {
  const embed = new EmbedBuilder()
    .setColor(EMBED_ACCENT_COLOR)
    .setTitle(`${ANAN_EMOJI} ${getDonateLabel("title", locale)}`)
    .setDescription(getDonateLabel("description", locale))
    .setAuthor({
      name: BOT_AUTHOR.name,
      url: BOT_AUTHOR.url,
      iconURL: BOT_AUTHOR.iconUrl,
    })
    .addFields(
      DONATE_LINKS.map((link) => ({
        name: getDonateLinkLabel(link.id, locale),
        value: `[${displayUrl(link.url)}](${link.url})`,
        inline: false,
      })),
    )
    .setFooter({ text: getDonateLabel("footer", locale) });

  if (botAvatarUrl) embed.setThumbnail(botAvatarUrl);

  return embed;
}

/**
 * Build the row of donation link buttons for a locale.
 */
export function buildDonateRow(
  locale: Locale | string,
): ActionRowBuilder<ButtonBuilder> {
  return new ActionRowBuilder<ButtonBuilder>().addComponents(
    DONATE_LINKS.map((link) =>
      new ButtonBuilder()
        .setStyle(ButtonStyle.Link)
        .setLabel(getDonateLinkLabel(link.id, locale))
        .setURL(link.url),
    ),
  );
}

export async function execute(
  interaction: ChatInputCommandInteraction,
): Promise<void> {
  const locale = interaction.locale || Locale.EnglishUS;
  const botAvatarUrl = interaction.client?.user?.displayAvatarURL() ?? null;

  await interaction.reply({
    embeds: [buildDonateEmbed(locale, botAvatarUrl)],
    components: [buildDonateRow(locale)],
    flags: MessageFlags.Ephemeral,
  });
}
