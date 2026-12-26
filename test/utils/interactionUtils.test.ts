// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Interaction Utils Tests
 * Tests for image delivery and private error replies
 */

import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";

import { Locale, MessageFlags } from "discord.js";
import { DiscordAPIError } from "@discordjs/rest";
import { RESTJSONErrorCodes } from "discord-api-types/v10";
import {
  prepareImageReply,
  replyWithEphemeralError,
  sendImageReply,
} from "../../src/utils/interactionUtils.js";
import { getResponseMessage } from "../../src/locales/index.js";
import type { AttachmentBuilder, ChatInputCommandInteraction } from "discord.js";

/**
 * Creates a DiscordAPIError instance with the given error code.
 */
function createDiscordAPIError(code: number): DiscordAPIError {
  return new DiscordAPIError(
    { code, message: "Missing Permissions", errors: undefined },
    code,
    403,
    "PATCH",
    "https://discord.com/api/v10/webhooks/test/messages/@original",
    { body: undefined, files: undefined },
  );
}

/**
 * Creates a mock ChatInputCommandInteraction with spy-able methods.
 */
function createMockInteraction(
  options: Record<string, boolean> = {},
  locale = Locale.EnglishUS,
) {
  const reply = mock.fn<(options: unknown) => Promise<unknown>>();
  const deferReply = mock.fn<(options: unknown) => Promise<unknown>>();
  const editReply = mock.fn<(options: unknown) => Promise<unknown>>();
  const deleteReply = mock.fn<() => Promise<void>>();
  const followUp = mock.fn<(options: unknown) => Promise<unknown>>();
  const sendDM = mock.fn<(options: unknown) => Promise<unknown>>();

  const interaction = {
    locale,
    options: { getBoolean: (key: string) => options[key] ?? null },
    user: { createDM: async () => ({ send: sendDM }) },
    reply,
    deferReply,
    editReply,
    deleteReply,
    followUp,
  } as unknown as ChatInputCommandInteraction;

  return {
    interaction,
    reply,
    deferReply,
    editReply,
    deleteReply,
    followUp,
    sendDM,
  };
}

describe("sendImageReply", () => {
  const fakeFiles = [{ name: "test.png" }] as unknown as AttachmentBuilder[];
  const fakeComponents = [{ type: 1 }] as unknown as Parameters<
    typeof sendImageReply
  >[3];
  const channel = { locale: Locale.EnglishUS, sendToDM: false, silent: false };

  it("should defer channel replies normally by default", async () => {
    const { interaction, deferReply, reply } = createMockInteraction();
    assert.deepEqual(await prepareImageReply(interaction), channel);
    assert.deepEqual(deferReply.mock.calls[0].arguments[0], { flags: undefined });
    assert.equal(reply.mock.callCount(), 0);
  });

  it("should keep the original silent command reply and replace its progress text with the image", async () => {
    const { interaction, reply, deferReply, editReply, followUp, deleteReply } =
      createMockInteraction({ silent: true }, Locale.ChineseTW);
    const message = { id: "original" };
    editReply.mock.mockImplementation(async () => message);

    const options = await prepareImageReply(interaction);
    assert.equal(deferReply.mock.callCount(), 0);
    assert.equal(reply.mock.callCount(), 1);
    assert.deepEqual(reply.mock.calls[0].arguments[0], {
      content: getResponseMessage("generating", Locale.ChineseTW),
      flags: MessageFlags.SuppressNotifications,
    });
    const result = await sendImageReply(
      interaction,
      options,
      fakeFiles,
      fakeComponents,
    );
    assert.equal(result, message);
    assert.equal(editReply.mock.callCount(), 1);
    assert.deepEqual(editReply.mock.calls[0].arguments[0], {
      content: null,
      files: fakeFiles,
      components: fakeComponents,
    });
    assert.equal(followUp.mock.callCount(), 0);
    assert.equal(deleteReply.mock.callCount(), 0);
  });

  it("should keep the permission fallback silent and private without buttons", async () => {
    const { interaction, editReply, followUp, deleteReply } =
      createMockInteraction({ silent: true });
    editReply.mock.mockImplementationOnce(async () => {
      throw createDiscordAPIError(RESTJSONErrorCodes.MissingPermissions);
    });

    const options = await prepareImageReply(interaction);
    const result = await sendImageReply(
      interaction,
      options,
      fakeFiles,
      fakeComponents,
    );
    assert.equal(result, null);
    assert.equal(deleteReply.mock.callCount(), 1);
    assert.equal(followUp.mock.callCount(), 1);
    assert.deepEqual(followUp.mock.calls[0].arguments[0], {
      content: getResponseMessage("missingPermissions", Locale.EnglishUS),
      files: fakeFiles,
      flags: [MessageFlags.Ephemeral, MessageFlags.SuppressNotifications],
    });
  });

  for (const silent of [false, true]) {
    it(`should send the image by DM with silent=${silent} and confirm privately`, async () => {
      const { interaction, deferReply, sendDM, editReply, followUp } =
        createMockInteraction({ dm: true, silent });
      const message = { id: "dm" };
      sendDM.mock.mockImplementation(async () => message);

      const options = await prepareImageReply(interaction);
      const result = await sendImageReply(
        interaction,
        options,
        fakeFiles,
        fakeComponents,
      );
      assert.equal(result, message);
      assert.deepEqual(deferReply.mock.calls[0].arguments[0], {
        flags: MessageFlags.Ephemeral,
      });
      assert.deepEqual(sendDM.mock.calls[0].arguments[0], {
        files: fakeFiles,
        components: fakeComponents,
        flags: silent ? MessageFlags.SuppressNotifications : undefined,
      });
      assert.deepEqual(editReply.mock.calls[0].arguments[0], {
        content: getResponseMessage("dmSent", Locale.EnglishUS),
      });
      assert.equal(followUp.mock.callCount(), 0);
    });
  }

  it("should never post a failed silent DM in the channel", async () => {
    const { interaction, sendDM, editReply, followUp } =
      createMockInteraction({ dm: true, silent: true });
    sendDM.mock.mockImplementation(async () => {
      throw new Error("DM failed");
    });

    const options = await prepareImageReply(interaction);
    assert.equal(await sendImageReply(interaction, options, fakeFiles), null);
    assert.deepEqual(editReply.mock.calls[0].arguments[0], {
      content: getResponseMessage("dmFailed", Locale.EnglishUS),
    });
    assert.equal(followUp.mock.callCount(), 0);
  });

  it("should call editReply with files on success", async () => {
    const { interaction, editReply, deleteReply, followUp } =
      createMockInteraction();
    editReply.mock.mockImplementation(async () => ({}));

    await sendImageReply(interaction, channel, fakeFiles);

    assert.equal(editReply.mock.callCount(), 1);
    assert.deepEqual(editReply.mock.calls[0].arguments[0], {
      files: fakeFiles,
    });
    assert.equal(deleteReply.mock.callCount(), 0);
    assert.equal(followUp.mock.callCount(), 0);
  });

  it("should pass components through to editReply when provided", async () => {
    const { interaction, editReply } = createMockInteraction();
    editReply.mock.mockImplementation(async () => ({}));

    await sendImageReply(interaction, channel, fakeFiles, fakeComponents);

    assert.equal(editReply.mock.callCount(), 1);
    assert.deepEqual(editReply.mock.calls[0].arguments[0], {
      files: fakeFiles,
      components: fakeComponents,
    });
  });

  it("should not attach components to the ephemeral fallback", async () => {
    const { interaction, editReply, deleteReply, followUp } =
      createMockInteraction();
    editReply.mock.mockImplementation(async () => {
      throw createDiscordAPIError(RESTJSONErrorCodes.MissingPermissions);
    });
    deleteReply.mock.mockImplementation(async () => {});
    followUp.mock.mockImplementation(async () => ({}));

    await sendImageReply(interaction, channel, fakeFiles, fakeComponents);

    assert.equal(followUp.mock.callCount(), 1);
    const followUpArgs = followUp.mock.calls[0].arguments[0] as {
      components?: unknown;
    };
    assert.equal(followUpArgs.components, undefined);
  });

  it("should fall back to ephemeral followUp on MissingPermissions error", async () => {
    const { interaction, editReply, deleteReply, followUp } =
      createMockInteraction();

    editReply.mock.mockImplementation(async () => {
      throw createDiscordAPIError(RESTJSONErrorCodes.MissingPermissions);
    });
    deleteReply.mock.mockImplementation(async () => {});
    followUp.mock.mockImplementation(async () => ({}));

    await sendImageReply(interaction, channel, fakeFiles);

    assert.equal(editReply.mock.callCount(), 1);
    assert.equal(deleteReply.mock.callCount(), 1);
    assert.equal(followUp.mock.callCount(), 1);

    const followUpArgs = followUp.mock.calls[0].arguments[0] as {
      content: string;
      files: AttachmentBuilder[];
      flags: number;
    };
    assert.equal(followUpArgs.files, fakeFiles);
    assert.equal(followUpArgs.flags, MessageFlags.Ephemeral);
    assert.ok(followUpArgs.content.length > 0);
  });

  it("should still followUp even if deleteReply fails", async () => {
    const { interaction, editReply, deleteReply, followUp } =
      createMockInteraction();

    editReply.mock.mockImplementation(async () => {
      throw createDiscordAPIError(RESTJSONErrorCodes.MissingPermissions);
    });
    deleteReply.mock.mockImplementation(async () => {
      throw new Error("Cannot delete");
    });
    followUp.mock.mockImplementation(async () => ({}));

    await sendImageReply(interaction, channel, fakeFiles);

    assert.equal(deleteReply.mock.callCount(), 1);
    assert.equal(followUp.mock.callCount(), 1);
  });

  it("should re-throw non-MissingPermissions DiscordAPIError", async () => {
    const { interaction, editReply, deleteReply, followUp } =
      createMockInteraction();

    editReply.mock.mockImplementation(async () => {
      throw createDiscordAPIError(RESTJSONErrorCodes.UnknownChannel);
    });

    await assert.rejects(
      () => sendImageReply(interaction, channel, fakeFiles),
      (error: unknown) =>
        error instanceof DiscordAPIError &&
        error.code === RESTJSONErrorCodes.UnknownChannel,
    );

    assert.equal(deleteReply.mock.callCount(), 0);
    assert.equal(followUp.mock.callCount(), 0);
  });

  it("should re-throw non-DiscordAPIError errors", async () => {
    const { interaction, editReply, deleteReply, followUp } =
      createMockInteraction();

    editReply.mock.mockImplementation(async () => {
      throw new TypeError("Something unexpected");
    });

    await assert.rejects(
      () => sendImageReply(interaction, channel, fakeFiles),
      (error: unknown) =>
        error instanceof TypeError &&
        error.message === "Something unexpected",
    );

    assert.equal(deleteReply.mock.callCount(), 0);
    assert.equal(followUp.mock.callCount(), 0);
  });
});

describe("replyWithEphemeralError", () => {
  const errorMessage = "Something went wrong";

  it("should delete the original reply and send an ephemeral followUp", async () => {
    const { interaction, deleteReply, followUp } = createMockInteraction();
    deleteReply.mock.mockImplementation(async () => {});
    followUp.mock.mockImplementation(async () => ({}));

    await replyWithEphemeralError(interaction, errorMessage);

    assert.equal(deleteReply.mock.callCount(), 1);
    assert.equal(followUp.mock.callCount(), 1);

    const followUpArgs = followUp.mock.calls[0].arguments[0] as {
      content: string;
      flags: number;
    };
    assert.equal(followUpArgs.content, errorMessage);
    assert.equal(followUpArgs.flags, MessageFlags.Ephemeral);
  });

  it("should still send ephemeral followUp even if deleteReply fails", async () => {
    const { interaction, deleteReply, followUp } = createMockInteraction();
    deleteReply.mock.mockImplementation(async () => {
      throw new Error("Cannot delete");
    });
    followUp.mock.mockImplementation(async () => ({}));

    await replyWithEphemeralError(interaction, errorMessage);

    assert.equal(deleteReply.mock.callCount(), 1);
    assert.equal(followUp.mock.callCount(), 1);

    const followUpArgs = followUp.mock.calls[0].arguments[0] as {
      content: string;
      flags: number;
    };
    assert.equal(followUpArgs.content, errorMessage);
    assert.equal(followUpArgs.flags, MessageFlags.Ephemeral);
  });
});
