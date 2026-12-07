// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Commands Index
 * Exports all available slash commands for the Discord bot.
 */

import * as sketchbook from "./sketchbook.js";
import * as dialogue from "./dialogue.js";
import * as settings from "./settings/index.js";
import * as about from "./about.js";
import * as donate from "./donate.js";

// Export all commands as a collection
export const commands = {
  sketchbook,
  dialogue,
  settings,
  about,
  donate,
};
