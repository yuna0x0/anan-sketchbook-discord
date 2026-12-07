// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * About Command Tests
 * Covers the /about definition, source URL resolution, embed, and buttons.
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ButtonStyle, Locale, MessageFlags } from "discord.js";

import {
  data as aboutData,
  execute,
  buildAboutEmbed,
  buildAboutRow,
} from "../../src/commands/about.js";
import { commands } from "../../src/commands/index.js";
import {
  ANAN_EMOJI,
  BOT_AUTHOR,
  BOT_VERSION,
  LICENSE_SPDX_ID,
  LICENSE_URL,
  SOURCE_CODE_URL,
  normalizeRepositoryUrl,
  resolveSourceCodeUrl,
} from "../../src/config/about.js";

describe("about command definition", () => {
  const json = aboutData.toJSON();

  it("should be named about and registered", () => {
    assert.equal(json.name, "about");
    assert.equal(commands.about.data, aboutData);
  });

  it("should take no options", () => {
    assert.deepEqual(json.options ?? [], []);
  });

  it("should be usable as a guild and user install, everywhere", () => {
    assert.deepEqual(json.integration_types, [0, 1]);
    assert.deepEqual(json.contexts, [0, 1, 2]);
  });
});

describe("normalizeRepositoryUrl", () => {
  it("should strip git+ and .git from a repository object", () => {
    assert.equal(
      normalizeRepositoryUrl({
        url: "git+https://example.com/owner/repo.git",
      }),
      "https://example.com/owner/repo",
    );
  });

  it("should expand the github: shorthand", () => {
    assert.equal(
      normalizeRepositoryUrl("github:owner/repo"),
      "https://github.com/owner/repo",
    );
  });

  it("should reject values that are not http(s) URLs", () => {
    assert.equal(normalizeRepositoryUrl("git@example.com:owner/repo.git"), null);
    assert.equal(normalizeRepositoryUrl(undefined), null);
  });
});

describe("resolveSourceCodeUrl", () => {
  const pkg = { repository: { url: "https://example.com/upstream.git" } };

  it("should prefer SOURCE_CODE_URL", () => {
    assert.equal(
      resolveSourceCodeUrl(" https://example.com/fork ", pkg),
      "https://example.com/fork",
    );
  });

  it("should fall back to package.json when the env value is empty", () => {
    assert.equal(resolveSourceCodeUrl("", pkg), "https://example.com/upstream");
    assert.equal(
      resolveSourceCodeUrl(undefined, pkg),
      "https://example.com/upstream",
    );
  });
});

describe("module values", () => {
  it("should read the version from package.json", () => {
    assert.match(BOT_VERSION, /^\d+\.\d+\.\d+/);
  });

  it("should use the AGPL-3.0-or-later identifier", () => {
    assert.equal(LICENSE_SPDX_ID, "AGPL-3.0-or-later");
  });

  it("should resolve a source code URL from this repository", () => {
    assert.ok(SOURCE_CODE_URL, "SOURCE_CODE_URL should not be null");
    assert.match(SOURCE_CODE_URL!, /^https:\/\//);
  });
});

describe("about embed", () => {
  const info = {
    version: "9.9.9",
    sourceUrl: "https://example.com/repo",
    botAvatarUrl: "https://cdn.example.com/avatar.png",
  };

  for (const locale of [
    Locale.EnglishUS,
    Locale.EnglishGB,
    Locale.ChineseTW,
    Locale.ChineseCN,
    Locale.Japanese,
    Locale.Korean,
  ]) {
    it(`should show version, author, license and source for ${locale}`, () => {
      const embed = buildAboutEmbed(locale, info).toJSON();
      const values = (embed.fields ?? []).map((field) => field.value);
      const text = JSON.stringify(embed);

      assert.equal(embed.author?.name, BOT_AUTHOR.name);
      assert.ok(embed.title?.startsWith(`${ANAN_EMOJI} `));
      assert.equal(embed.color, 0x9f91fb);
      assert.equal(embed.author?.url, BOT_AUTHOR.url);
      assert.equal(embed.author?.icon_url, BOT_AUTHOR.iconUrl);
      assert.equal(embed.thumbnail?.url, info.botAvatarUrl);
      assert.equal(embed.url, info.sourceUrl);
      assert.ok(values.includes("`v9.9.9`"));
      assert.ok(values.includes(`[${BOT_AUTHOR.name}](${BOT_AUTHOR.url})`));
      assert.ok(values.some((v) => v.includes(LICENSE_SPDX_ID)));
      assert.ok(values.some((v) => v.includes(LICENSE_URL)));
      assert.ok(values.includes("<https://example.com/repo>"));
      assert.ok(embed.footer?.text);
      assert.ok(!/\{\w+\}/.test(text), "no unfilled placeholders");
    });
  }

  it("should fall back to English for unsupported locales", () => {
    assert.deepEqual(
      buildAboutEmbed(Locale.French, info).toJSON(),
      buildAboutEmbed(Locale.EnglishUS, info).toJSON(),
    );
  });

  it("should say so when no source URL is configured", () => {
    const embed = buildAboutEmbed(Locale.EnglishUS, {
      ...info,
      sourceUrl: null,
    }).toJSON();
    assert.equal(embed.url, undefined);
    assert.ok(
      embed.fields?.some((f) => f.value.includes("No URL is configured")),
    );
  });

  it("should omit the thumbnail without a bot avatar", () => {
    const embed = buildAboutEmbed(Locale.EnglishUS, {
      ...info,
      botAvatarUrl: null,
    }).toJSON();
    assert.equal(embed.thumbnail, undefined);
  });
});

describe("about buttons", () => {
  it("should link the source code and the license", () => {
    const row = buildAboutRow(Locale.EnglishUS, "https://example.com/repo").toJSON();
    assert.deepEqual(
      row.components.map((b) => ("url" in b ? b.url : undefined)),
      ["https://example.com/repo", LICENSE_URL],
    );
    for (const button of row.components) {
      assert.equal(button.style, ButtonStyle.Link);
    }
  });

  it("should keep only the license button without a source URL", () => {
    const row = buildAboutRow(Locale.EnglishUS, null).toJSON();
    assert.equal(row.components.length, 1);
  });
});

describe("about command execute", () => {
  it("should reply ephemerally with the embed and buttons", async () => {
    let reply:
      | { embeds?: { toJSON(): { author?: { name?: string } } }[]; components?: unknown[]; flags?: number }
      | undefined;
    const interaction = {
      locale: Locale.Japanese,
      client: { user: { displayAvatarURL: () => "https://cdn.example.com/a.png" } },
      reply: async (options: typeof reply) => {
        reply = options;
      },
    };

    await execute(interaction as never);

    assert.ok(reply);
    assert.equal(reply!.flags, MessageFlags.Ephemeral);
    assert.equal(reply!.embeds?.length, 1);
    assert.equal(reply!.embeds![0].toJSON().author?.name, BOT_AUTHOR.name);
    assert.equal(reply!.components?.length, 1);
  });
});
