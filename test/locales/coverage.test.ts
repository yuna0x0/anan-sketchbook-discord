// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Localization Coverage Tests
 * Every user-facing string table and every slash command, option, and
 * choice must have an entry for each supported locale.
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { SUPPORTED_LOCALES } from "../../src/locales/index.js";
import { commands } from "../../src/commands/index.js";

const LOCALES: readonly string[] = SUPPORTED_LOCALES;
const LOCALES_DIR = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
  "src",
  "locales",
);

function listModules(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return listModules(path);
    return name.endsWith(".ts") ? [path] : [];
  });
}

/**
 * Collect problems in locale string tables: an object with at least one
 * locale key and only string values is a table. Anything else is walked,
 * which also covers tables keyed by something other than UI locale.
 */
function findGaps(value: unknown, path: string, out: string[]): void {
  if (!value || typeof value !== "object") return;
  const entries = Object.entries(value);
  const isTable =
    entries.length > 0 &&
    entries.some(([key]) => LOCALES.includes(key)) &&
    entries.every(([, v]) => typeof v === "string");

  if (!isTable) {
    for (const [key, v] of entries) findGaps(v, `${path}.${key}`, out);
    return;
  }

  for (const locale of LOCALES) {
    const text = (value as Record<string, string>)[locale];
    if (text === undefined) out.push(`${path}: missing ${locale}`);
    else if (!text.trim()) out.push(`${path}: empty ${locale}`);
  }
}

describe("locale string tables", () => {
  it("should cover every supported locale", async () => {
    const gaps: string[] = [];
    for (const file of listModules(LOCALES_DIR)) {
      const mod = await import(pathToFileURL(file).href);
      const name = relative(LOCALES_DIR, file);
      for (const [exported, value] of Object.entries(mod)) {
        findGaps(value, `${name}:${exported}`, gaps);
      }
    }
    assert.deepEqual(gaps, []);
  });
});

describe("slash command localizations", () => {
  type Node = {
    name: string;
    description_localizations?: Record<string, string> | null;
    options?: Node[];
    choices?: {
      value: unknown;
      name_localizations?: Record<string, string> | null;
    }[];
  };

  function missing(map: Record<string, string> | null | undefined): string[] {
    return LOCALES.filter((locale) => !map?.[locale]?.trim());
  }

  function check(node: Node, path: string, out: string[]): void {
    const desc = missing(node.description_localizations);
    if (desc.length) out.push(`${path}: description missing ${desc}`);
    for (const choice of node.choices ?? []) {
      const names = missing(choice.name_localizations);
      if (names.length) {
        out.push(`${path} choice ${String(choice.value)}: missing ${names}`);
      }
    }
    for (const option of node.options ?? []) {
      check(option, `${path} ${option.name}`, out);
    }
  }

  for (const command of Object.values(commands)) {
    const json = command.data.toJSON() as unknown as Node;
    it(`/${json.name} should be localized for every supported locale`, () => {
      const gaps: string[] = [];
      check(json, `/${json.name}`, gaps);
      assert.deepEqual(gaps, []);
    });
  }
});
