// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Donate Command Tests
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ButtonStyle, ComponentType, Locale, MessageFlags } from "discord.js";

import {
  data as donateData,
  execute,
  buildDonateEmbed,
  buildDonateRow,
} from "../../src/commands/donate.js";
import { ANAN_EMOJI, BOT_AUTHOR } from "../../src/config/about.js";
import { commands } from "../../src/commands/index.js";
import { DONATE_LINKS } from "../../src/config/donate.js";

const EXPECTED_URLS = [
  "https://yuna.tw/donate",
  "https://github.com/sponsors/yuna0x0",
  "https://www.patreon.com/c/yuna0x0",
  "https://www.roblox.com/games/96157647293005",
];

describe("donate command definition", () => {
  const json = donateData.toJSON();

  it("should be named donate and registered", () => {
    assert.equal(json.name, "donate");
    assert.equal(commands.donate.data, donateData);
  });

  it("should take no options", () => {
    assert.deepEqual(json.options ?? [], []);
  });

  it("should be usable as a guild and user install, everywhere", () => {
    assert.deepEqual(json.integration_types, [0, 1]);
    assert.deepEqual(json.contexts, [0, 1, 2]);
  });
});

describe("donate links", () => {
  it("should list the four donation links in order", () => {
    assert.deepEqual(
      DONATE_LINKS.map((link) => link.url),
      EXPECTED_URLS,
    );
  });

  for (const locale of [
    Locale.EnglishUS,
    Locale.EnglishGB,
    Locale.ChineseTW,
    Locale.ChineseCN,
    Locale.Japanese,
    Locale.Korean,
    Locale.French,
  ]) {
    it(`should build one link button per URL for ${locale}`, () => {
      const row = buildDonateRow(locale).toJSON();
      assert.equal(row.components.length, EXPECTED_URLS.length);
      row.components.forEach((button, i) => {
        assert.equal(button.type, ComponentType.Button);
        assert.ok(button.style === ButtonStyle.Link);
        assert.equal("url" in button ? button.url : undefined, EXPECTED_URLS[i]);
        assert.ok(
          "label" in button && button.label && button.label.length <= 80,
          "label should be set and within Discord's 80 character limit",
        );
        assert.equal(button.emoji, undefined);
      });
    });

    it(`should build an embed with one field per link for ${locale}`, () => {
      const embed = buildDonateEmbed(
        locale,
        "https://cdn.example.com/avatar.png",
      ).toJSON();
      assert.ok(embed.title);
      assert.ok(embed.description);
      assert.ok(embed.footer?.text);
      assert.equal(embed.author?.name, BOT_AUTHOR.name);
      assert.ok(embed.title?.startsWith(`${ANAN_EMOJI} `));
      assert.equal(embed.color, 0x9f91fb);
      assert.equal(embed.author?.url, BOT_AUTHOR.url);
      assert.equal(embed.thumbnail?.url, "https://cdn.example.com/avatar.png");
      assert.equal(embed.fields?.length, EXPECTED_URLS.length);
      embed.fields!.forEach((field, i) => {
        assert.ok(!/\p{Extended_Pictographic}/u.test(field.name));
        assert.ok(field.value.includes(`(${EXPECTED_URLS[i]})`));
      });
    });
  }
});

describe("donate command execute", () => {
  it("should reply ephemerally with the embed and link buttons", async () => {
    let reply:
      | {
          embeds?: { toJSON(): { description?: string } }[];
          components?: unknown[];
          flags?: number;
        }
      | undefined;
    const interaction = {
      locale: Locale.ChineseTW,
      client: { user: { displayAvatarURL: () => "https://cdn.example.com/a.png" } },
      reply: async (options: typeof reply) => {
        reply = options;
      },
    };

    await execute(interaction as never);

    assert.ok(reply);
    assert.equal(reply!.flags, MessageFlags.Ephemeral);
    assert.equal(reply!.embeds?.length, 1);
    assert.ok(reply!.embeds![0].toJSON().description?.includes("感謝"));
    assert.equal(reply!.components?.length, 1);
  });

  it("should omit the thumbnail when the bot avatar is unavailable", () => {
    const embed = buildDonateEmbed(Locale.EnglishUS, null).toJSON();
    assert.equal(embed.thumbnail, undefined);
  });
});
