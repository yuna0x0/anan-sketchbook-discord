# README screenshots use original lines written in each character's voice

Date: 2026-12-08
Status: accepted

## Context

The README is getting a set of feature screenshots (sketchbook, dialogue, bracket highlighting, emoji, Madoka Runes, image filters), one set per README language. Each screenshot needs text for a character to say.

A first draft used lines quoted from the game script, looked up in a script dataset. That approach was dropped because:

- The game has official text only in Japanese and Simplified Chinese. English, Korean, and Traditional Chinese are announced but not released (see `research/manosaba-localization.md`).
- Fan translations are distributed as replacement game data, and the official guideline, as reproduced by Game8, prohibits extracting game text for reuse.

## Decision

- Screenshot text is written for the README, in each character's established voice, and translated for each README language. The script is in `knowledge/readme-screenshot-script.md`.
- The lines do not quote the game and do not reference events or characters beyond the demo range.
- Featured characters: Sakuraba Ema, Nikaido Hiro, Natsume Anan, Jougasaki Noa, Tachibana Sherry.
- Backgrounds are chosen to fit each line's setting.
- The feature images are rendered directly with the bot's renderer (`scripts/generate-readme-images.ts`) instead of captured from Discord. Capturing through the desktop client was slow (autocomplete requests failed when options were entered quickly) and needed cropping to hide names. One real Discord screenshot is kept to show the buttons under a reply; it is cropped to the bot's reply and excludes the invoking user's name and the server and channel names.

## Consequences

- The lines can be revised freely and translated into any README language, including Korean.
- Expressions are chosen by looking at the sprites, since there is no in-game scene to match.
