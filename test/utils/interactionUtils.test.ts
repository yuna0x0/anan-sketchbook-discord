// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Interaction Utils Tests
 * Tests for editReplyWithFiles fallback behavior on Missing Permissions
 */

import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";

import { MessageFlags } from "discord.js";
import { DiscordAPIError } from "@discordjs/rest";
import { RESTJSONErrorCodes } from "discord-api-types/v10";
import {
  editReplyWithFiles,
  replyWithEphemeralError,
} from "../../src/utils/interactionUtils.js";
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
function createMockInteraction() {
  const editReply = mock.fn<(options: unknown) => Promise<unknown>>();
  const deleteReply = mock.fn<() => Promise<void>>();
  const followUp = mock.fn<(options: unknown) => Promise<unknown>>();

  const interaction = {
    editReply,
    deleteReply,
    followUp,
  } as unknown as ChatInputCommandInteraction;

  return { interaction, editReply, deleteReply, followUp };
}

describe("editReplyWithFiles", () => {
  const fakeFiles = [{ name: "test.png" }] as unknown as AttachmentBuilder[];
  const locale = "en-US";

  it("should call editReply with files on success", async () => {
    const { interaction, editReply, deleteReply, followUp } =
      createMockInteraction();
    editReply.mock.mockImplementation(async () => ({}));

    await editReplyWithFiles(interaction, fakeFiles, locale);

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
    const fakeComponents = [{ type: 1 }] as unknown as Parameters<
      typeof editReplyWithFiles
    >[3];

    await editReplyWithFiles(interaction, fakeFiles, locale, fakeComponents);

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
    const fakeComponents = [{ type: 1 }] as unknown as Parameters<
      typeof editReplyWithFiles
    >[3];

    await editReplyWithFiles(interaction, fakeFiles, locale, fakeComponents);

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

    await editReplyWithFiles(interaction, fakeFiles, locale);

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

    await editReplyWithFiles(interaction, fakeFiles, locale);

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
      () => editReplyWithFiles(interaction, fakeFiles, locale),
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
      () => editReplyWithFiles(interaction, fakeFiles, locale),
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
