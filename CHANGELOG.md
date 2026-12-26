# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.6.1] - 2026-12-26

### Fixed
- Silent channel posts from `/sketchbook` and `/dialogue` now keep the original command reply so moderators can see who ran the command. The image replaces a brief progress message in the channel.

### Upgrading
Deploy the updated bot. If you already registered the v1.6.0 commands, no re-registration is needed. This fix applies to new posts only.

## [1.6.0] - 2026-12-26

### Added
- `silent:True` on `/sketchbook` and `/dialogue` sends images in channels and DMs without push or desktop notifications. Silent delivery is off by default.
- Localized the option in all six Discord locales and documented it in all five READMEs.

### Changed
- The Sponsor button now uses the account's default funding links.

### Upgrading
After updating the bot, re-register the commands with `pnpm register` or `docker compose run --rm --build register` to make the new option available.

## [1.5.1] - 2026-12-12

### Added
- `.github/FUNDING.yml` with the donation links, shown as the Sponsor button on GitHub.

### Changed
- `/donate` now lists Ko-fi, GitHub Sponsors, and Roblox. The Stripe donation page link was replaced by Ko-fi, and the Patreon link was removed.

### Removed
- The Codeberg mirror of the repository and its GitHub Actions workflow. GitHub is the only remote.

## [1.5.0] - 2026-12-08

### Added
- Korean (ko) localization for all commands, messages, settings, and game data (character names, expressions, backgrounds). Korean character names follow the names used by fans, since the game has no official Korean release.
- Korean character name layouts for `/dialogue`, rendered with Noto Serif KR, and Korean as a `language` option and guild default language.
- Korean README (`README.ko.md`).
- `scripts/generate-readme-images.ts`, which renders the README images with the bot's renderer.

### Changed
- READMEs are organized around rendered example images, with one example per command; setup moved under a self-hosting section. The option tables and fine-tune key table were removed (type `help` in the fine-tune field for the reference).

## [1.4.1] - 2026-12-08

### Added
- README translations in Traditional Chinese (`README.zh-TW.md`), Simplified Chinese (`README.zh-CN.md`), and Japanese (`README.ja.md`), linked from a language switcher at the top of each README.

### Fixed
- The startup log's list of available commands now includes `/about` and `/donate`.

## [1.4.0] - 2026-12-08

### Added
- `/about` command to show the bot's version, author, license, and source code link.
- `/donate` command to show donation links.
- `SOURCE_CODE_URL` environment variable to set the source code link shown by `/about`.

### Changed
- License changed from MIT to AGPL-3.0-or-later. Versions up to and including 1.3.1 remain under the MIT License.
- Terms of Service updated for the new license and commands.
- Updated dependencies: discord.js 14.28.1, discord-api-types 0.38.62, sharp 0.35.6, @discordanalytics/discordjs 2.9.3, and dotenv 18.0.10.
- Build toolchain moved to pnpm 12.26.0, and the Docker image moved to Node.js 24.

### Fixed
- Docker builds failing because `.dockerignore` excluded `tsconfig.json`.

## [1.3.1] - 2026-08-06

### Changed
- Credited the source of the Madoka Runes and Madoka Musical fonts, the fan-made witch script collected on the [Puella Magi Wiki](https://wiki.puella-magi.net/Community:Fanworks#Runic_font), in the README.

## [1.3.0] - 2026-08-06

### Added
- Two Madoka Magica witch-script fonts, Madoka Runes and Madoka Musical, selectable from the font picker in the Adjust panel on both `/sketchbook` and `/dialogue`. Madoka Runes covers Latin letters, digits, and common punctuation; Madoka Musical is letters only and has no glyphs for J, Q, W, or X. Characters either font lacks (including CJK and Thai) fall back to the existing fonts automatically, so mixed text still renders.

### Changed
- Updated dependencies: discord.js 14.27.0, @discordjs/rest 2.6.3, discord-api-types 0.38.52, @discordanalytics/discordjs 2.9.2, and sharp 0.35.3.
- Build toolchain moved to TypeScript 7 and pnpm 11.20.0.

## [1.2.1] - 2026-07-20

### Changed
- Dialogue text that overflows the dialogue box now shrinks to fit instead of being cut off at the bottom, the same way sketchbook text does. Text that already fits renders at the default font size, and a manually chosen font size is only reduced when it would overflow.

## [1.2.0] - 2026-07-13

### Added
- Multi-game dialogue system: `/dialogue` now has a `game` option, and each game brings its own characters, expressions, backgrounds, dialogue box layout, and localizations. See [docs/adding-a-game.md](https://github.com/yuna0x0/anan-sketchbook-discord/blob/main/docs/adding-a-game.md) for adding a game.
- Real expression names: all 97 Manosaba expressions now have proper display names in every supported language, replacing the "Expression N" placeholders in autocomplete and the Adjust panel. (#3)
- `format` option on `/sketchbook` and `/dialogue` to choose the output image format: WebP (default, smallest file), PNG (lossless, best for re-sharing), or JPEG. Also available after generation as `format=` in the Effects fine-tune field.
- In-memory cache for decoded render assets, making repeat generations faster (configurable via `IMAGE_CACHE_MB`, default 128 MB).

### Changed
- **Breaking:** the `game` option on `/dialogue` is now required and listed first, so character, expression, and background autocomplete always match the selected game. Run `pnpm register` after updating.
- Generated images are uploaded as WebP by default, cutting attachment sizes by roughly 80% at visually identical quality. Pick PNG via the `format` option if you plan to re-share on platforms with poor WebP support.
- All bundled render assets were converted to lossless WebP (identical pixels, smaller repository and Docker image).
- Wrong-game and invalid-expression errors now name the selected game and character (and suggest the right game when the ID exists elsewhere) instead of showing a numeric range.

### Fixed
- Manosaba's Japanese game name display.

## [1.1.0] - 2026-07-02

### Added
- Post-generation editing: every generated image now has Adjust, Effects, and Delete buttons. Adjust changes text, expression, font, font size, and layout (sketchbook) or name language (dialogue); Effects applies filters, fine-tune adjustments, and rendering options; Delete is usable by the command runner or moderators with Manage Messages.
- Image filters inspired by [Paper Shaders](https://github.com/paper-design/shaders): paper texture, halftone, dithering, and heatmap, each with tunable settings.
- Fine-tune field for `key=value` edits (`brightness`, `contrast`, `saturation`, `hue`, `alpha`, `scale`/`scale_x`/`scale_y`, `rotate`, `blur`, `sharpen`, `tint`), with an in-Discord `help` reference.
- `font_size` option for `/sketchbook`.
- `spoiler` option on `/sketchbook` and `/dialogue`.

### Changed
- **Breaking:** advanced slash options (alignment, overlay, wrapping, font, stretch, highlight, and similar) were moved from `/sketchbook` and `/dialogue` into the Adjust and Effects panels. Core options are unchanged. Run `pnpm register` after updating.
- The `/dialogue` character option now uses autocomplete instead of a fixed dropdown.
- Requirements raised to Node.js 22.13.0+ and pnpm 11; dependencies updated (discord.js 14.26.4, sharp 0.35.2, and others).
- Privacy policy updated to disclose temporary in-memory retention (up to 24 hours) powering the Adjust/Effects buttons.

### Removed
- **Breaking:** advanced slash options listed above are no longer available directly on the commands.

### Security
- Uploaded images are validated and capped by size and resolution to prevent memory-exhaustion and decompression-bomb attacks. Limits are configurable via `MAX_IMAGE_UPLOAD_MB` and `MAX_IMAGE_PIXELS_MP`.

[1.6.1]: https://github.com/yuna0x0/anan-sketchbook-discord/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/yuna0x0/anan-sketchbook-discord/compare/v1.5.1...v1.6.0
[1.5.1]: https://github.com/yuna0x0/anan-sketchbook-discord/compare/v1.5.0...v1.5.1
[1.5.0]: https://github.com/yuna0x0/anan-sketchbook-discord/compare/v1.4.1...v1.5.0
[1.4.1]: https://github.com/yuna0x0/anan-sketchbook-discord/compare/v1.4.0...v1.4.1
[1.4.0]: https://github.com/yuna0x0/anan-sketchbook-discord/compare/v1.3.1...v1.4.0
[1.3.1]: https://github.com/yuna0x0/anan-sketchbook-discord/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/yuna0x0/anan-sketchbook-discord/compare/v1.2.1...v1.3.0
[1.2.1]: https://github.com/yuna0x0/anan-sketchbook-discord/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/yuna0x0/anan-sketchbook-discord/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/yuna0x0/anan-sketchbook-discord/releases/tag/v1.1.0
