// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Donation Links
 * Shown by the /donate command, in this order, as embed fields and
 * link buttons.
 */

export type DonateLinkId = "website" | "githubSponsors" | "patreon" | "roblox";

export interface DonateLink {
  id: DonateLinkId;
  url: string;
}

export const DONATE_LINKS: readonly DonateLink[] = [
  { id: "website", url: "https://yuna.tw/donate" },
  {
    id: "githubSponsors",
    url: "https://github.com/sponsors/yuna0x0",
  },
  { id: "patreon", url: "https://www.patreon.com/c/yuna0x0" },
  {
    id: "roblox",
    url: "https://www.roblox.com/games/96157647293005",
  },
];
