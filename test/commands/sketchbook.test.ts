// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Command Definition Tests
 * Tests that the slash command surfaces match the intended design:
 * core options only, with advanced options living in the Adjust/Effects
 * modals instead.
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ApplicationCommandOptionType } from "discord.js";

import { data as sketchbookData } from "../../src/commands/sketchbook.js";
import { data as dialogueData } from "../../src/commands/dialogue.js";

for (const command of [sketchbookData, dialogueData]) {
  const json = command.toJSON();
  it(`/${json.name} should offer silent as an optional boolean`, () => {
    const silent = json.options?.find((option) => option.name === "silent");
    assert.equal(silent?.type, ApplicationCommandOptionType.Boolean);
    assert.equal(silent?.required, false);
  });
}

describe("sketchbook command definition", () => {
  const json = sketchbookData.toJSON();
  const optionNames = (json.options ?? []).map((option) => option.name);

  it("should be named sketchbook", () => {
    assert.equal(json.name, "sketchbook");
  });

  it("should keep only the core options", () => {
    assert.deepEqual(optionNames, [
      "text",
      "image",
      "expression",
      "dm",
      "silent",
      "spoiler",
      "format",
    ]);
  });

  it("should offer webp, png, and jpg format choices", () => {
    const format = json.options?.find((o) => o.name === "format");
    assert.ok(format && "choices" in format && Array.isArray(format.choices));
    assert.deepEqual(
      format.choices!.map((choice) => choice.value),
      ["webp", "png", "jpg"],
    );
    assert.ok(!format.required, "format should be optional");
  });

  it("should not expose advanced options in slash (moved to modals)", () => {
    for (const removed of [
      "align",
      "valign",
      "overlay",
      "wrap",
      "font",
      "font_size",
    ]) {
      assert.ok(
        !optionNames.includes(removed),
        `${removed} should not be a slash option`,
      );
    }
  });

  it("should offer all 13 expression choices", () => {
    const expression = json.options?.find((o) => o.name === "expression");
    assert.ok(expression && "choices" in expression);
    assert.equal(expression.choices?.length, 13);
  });
});

describe("dialogue command definition", () => {
  const json = dialogueData.toJSON();
  const optionNames = (json.options ?? []).map((option) => option.name);

  it("should be named dialogue", () => {
    assert.equal(json.name, "dialogue");
  });

  it("should keep only the core options", () => {
    assert.deepEqual(optionNames, [
      "game",
      "character",
      "expression",
      "text",
      "background",
      "custom_background",
      "dm",
      "silent",
      "language",
      "spoiler",
      "format",
    ]);
  });

  it("should use static choices for game (few games, localized natively)", () => {
    const game = json.options?.find((o) => o.name === "game");
    assert.ok(game, "game option should exist");
    assert.ok("choices" in game && Array.isArray(game.choices));
    assert.ok(game.choices!.length >= 1);
    assert.ok(
      game.choices!.some((choice) => choice.value === "manosaba"),
      "manosaba should be a game choice",
    );
    assert.ok(!("autocomplete" in game) || !game.autocomplete);
    assert.ok(
      game.required,
      "game should be required and first so autocomplete scopes to the pick",
    );
  });

  it("should not expose advanced options in slash (moved to modals)", () => {
    for (const removed of ["stretch", "font", "font_size", "highlight"]) {
      assert.ok(
        !optionNames.includes(removed),
        `${removed} should not be a slash option`,
      );
    }
  });

  it("should keep language since it affects the rendered character name", () => {
    const language = json.options?.find((o) => o.name === "language");
    assert.ok(language, "language option should exist");
  });

  it("should use autocomplete for character (hidden characters stay out of static choices)", () => {
    const character = json.options?.find((o) => o.name === "character");
    assert.ok(character && "autocomplete" in character);
    assert.equal(character.autocomplete, true);
    assert.ok(
      !("choices" in character) || !character.choices,
      "character should not have static choices",
    );
  });
});
