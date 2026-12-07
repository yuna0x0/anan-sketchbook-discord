// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * About Configuration
 * Version and source code location shown by the /about command.
 *
 * The source code URL is offered to every user of the bot, as AGPL-3.0
 * section 13 requires for modified versions that users interact with over
 * a network. A deployment running modified code sets SOURCE_CODE_URL to the
 * repository holding its own source.
 */

import { readFileSync } from "fs";

interface PackageInfo {
  version?: string;
  repository?: string | { url?: string };
}

export const LICENSE_SPDX_ID = "AGPL-3.0-or-later";

export const LICENSE_URL = "https://www.gnu.org/licenses/agpl-3.0.html";

/**
 * Author and copyright holder of the original code. Kept as-is in modified
 * versions: the AGPL requires keeping the copyright notices intact.
 */
export const BOT_AUTHOR = {
  name: "yuna0x0",
  url: "https://github.com/yuna0x0",
  iconUrl: "https://github.com/yuna0x0.png",
} as const;

/**
 * Accent color of the /about and /donate embeds: Anan's name color,
 * rgb(159, 145, 251), from her dialogue name config.
 */
export const EMBED_ACCENT_COLOR = 0x9f91fb;

/** Anan's emoji, used in the /about and /donate titles */
export const ANAN_EMOJI = "🐑📓";

/**
 * Turn an npm "repository" value into a browsable URL:
 * strips the "git+" prefix and the ".git" suffix, and expands the
 * "github:owner/repo" shorthand.
 */
export function normalizeRepositoryUrl(
  repository: PackageInfo["repository"],
): string | null {
  const raw = typeof repository === "string" ? repository : repository?.url;
  if (!raw) return null;

  let url = raw.trim();
  if (url.startsWith("github:")) {
    url = `https://github.com/${url.slice("github:".length)}`;
  }
  url = url.replace(/^git\+/, "").replace(/\.git$/, "");

  return /^https?:\/\//.test(url) ? url : null;
}

/**
 * Resolve the source code URL: SOURCE_CODE_URL wins, then package.json.
 */
export function resolveSourceCodeUrl(
  envValue: string | undefined,
  pkg: PackageInfo,
): string | null {
  const fromEnv = envValue?.trim();
  if (fromEnv) return fromEnv;
  return normalizeRepositoryUrl(pkg.repository);
}

function readPackageInfo(): PackageInfo {
  try {
    // src/config/ and dist/config/ are both two levels below package.json
    const url = new URL("../../package.json", import.meta.url);
    return JSON.parse(readFileSync(url, "utf8")) as PackageInfo;
  } catch (error) {
    console.warn("Could not read package.json for /about:", error);
    return {};
  }
}

const packageInfo = readPackageInfo();

export const BOT_VERSION = packageInfo.version ?? "unknown";

export const SOURCE_CODE_URL = resolveSourceCodeUrl(
  process.env.SOURCE_CODE_URL,
  packageInfo,
);
