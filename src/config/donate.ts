// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Donation Links
 * Shown by the /donate command, in this order, as embed fields and
 * link buttons. .github/FUNDING.yml lists the same links.
 */

export type DonateLinkId = "kofi" | "githubSponsors" | "roblox";

export interface DonateLink {
  id: DonateLinkId;
  url: string;
}

export const DONATE_LINKS: readonly DonateLink[] = [
  { id: "kofi", url: "https://ko-fi.com/yuna0x0" },
  {
    id: "githubSponsors",
    url: "https://github.com/sponsors/yuna0x0",
  },
  {
    id: "roblox",
    url: "https://www.roblox.com/games/96157647293005",
  },
];
