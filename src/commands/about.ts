// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * About Slash Command
 * Shows the bot's version, author, license, and a link to its source code.
 *
 * This command is the AGPL-3.0 section 13 source offer for users who
 * interact with the bot over Discord, so it is exempt from the per-guild
 * permission checks and rate limits (see handleChatInputCommand).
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
  EMBED_ACCENT_COLOR,
  BOT_AUTHOR,
  BOT_VERSION,
  LICENSE_SPDX_ID,
  LICENSE_URL,
  SOURCE_CODE_URL,
} from "../config/about.js";
import {
  ABOUT_COMMAND_DESCRIPTION_LOCALIZATIONS,
  getAboutLabel,
} from "../locales/index.js";

export const data = new SlashCommandBuilder()
  .setName("about")
  .setDescription(ABOUT_COMMAND_DESCRIPTION_LOCALIZATIONS[Locale.EnglishUS]!)
  .setDescriptionLocalizations(ABOUT_COMMAND_DESCRIPTION_LOCALIZATIONS)
  .setIntegrationTypes([
    ApplicationIntegrationType.GuildInstall,
    ApplicationIntegrationType.UserInstall,
  ])
  .setContexts([
    InteractionContextType.Guild,
    InteractionContextType.BotDM,
    InteractionContextType.PrivateChannel,
  ]);

export interface AboutInfo {
  version: string;
  sourceUrl: string | null;
  /** The bot's own avatar, shown as the embed thumbnail */
  botAvatarUrl?: string | null;
}

export function buildAboutEmbed(
  locale: Locale | string,
  info: AboutInfo,
): EmbedBuilder {
  const embed = new EmbedBuilder()
    .setColor(EMBED_ACCENT_COLOR)
    .setTitle(`${ANAN_EMOJI} ${getAboutLabel("title", locale)}`)
    .setDescription(getAboutLabel("description", locale))
    .setAuthor({
      name: BOT_AUTHOR.name,
      url: BOT_AUTHOR.url,
      iconURL: BOT_AUTHOR.iconUrl,
    })
    .addFields(
      {
        name: getAboutLabel("version", locale),
        value: `\`v${info.version}\``,
        inline: true,
      },
      {
        name: getAboutLabel("author", locale),
        value: `[${BOT_AUTHOR.name}](${BOT_AUTHOR.url})`,
        inline: true,
      },
      {
        name: getAboutLabel("license", locale),
        value: getAboutLabel("licenseValue", locale, {
          url: LICENSE_URL,
          spdx: LICENSE_SPDX_ID,
        }),
        inline: false,
      },
      {
        name: getAboutLabel("source", locale),
        value: info.sourceUrl
          ? `<${info.sourceUrl}>`
          : getAboutLabel("sourceUnavailable", locale),
        inline: false,
      },
      {
        name: getAboutLabel("support", locale),
        value: getAboutLabel("supportValue", locale),
        inline: false,
      },
    )
    .setFooter({ text: getAboutLabel("footer", locale) });

  if (info.sourceUrl) embed.setURL(info.sourceUrl);
  if (info.botAvatarUrl) embed.setThumbnail(info.botAvatarUrl);

  return embed;
}

export function buildAboutRow(
  locale: Locale | string,
  sourceUrl: string | null,
): ActionRowBuilder<ButtonBuilder> {
  const row = new ActionRowBuilder<ButtonBuilder>();
  if (sourceUrl) {
    row.addComponents(
      new ButtonBuilder()
        .setStyle(ButtonStyle.Link)
        .setEmoji("💻")
        .setLabel(getAboutLabel("sourceButton", locale))
        .setURL(sourceUrl),
    );
  }
  row.addComponents(
    new ButtonBuilder()
      .setStyle(ButtonStyle.Link)
      .setEmoji("📜")
      .setLabel(getAboutLabel("licenseButton", locale))
      .setURL(LICENSE_URL),
  );
  return row;
}

export async function execute(
  interaction: ChatInputCommandInteraction,
): Promise<void> {
  const locale = interaction.locale || Locale.EnglishUS;
  const botAvatarUrl = interaction.client?.user?.displayAvatarURL() ?? null;

  await interaction.reply({
    embeds: [
      buildAboutEmbed(locale, {
        version: BOT_VERSION,
        sourceUrl: SOURCE_CODE_URL,
        botAvatarUrl,
      }),
    ],
    components: [buildAboutRow(locale, SOURCE_CODE_URL)],
    flags: MessageFlags.Ephemeral,
  });
}
