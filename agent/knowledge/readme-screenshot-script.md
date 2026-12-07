# README feature images

The README images are rendered by `scripts/generate-readme-images.ts`, which calls `renderGeneration` from `src/services/generationService.ts` with fixed parameters and writes `docs/images/<lang>/<shot>.webp`. The lines in that script are the source of truth. One real Discord screenshot, `docs/images/discord-message.webp`, shows a bot reply with the Adjust, Effects, and Delete buttons; it is cropped below the "used /dialogue" line so no user, server, or channel name is visible.

Regenerate with:

```bash
README_CUSTOM_EMOJI="<:name:id>" pnpm tsx scripts/generate-readme-images.ts
```

The custom emoji is shown alone in the `sketchbook-emoji` shot (Anan, happy), rendered once to `docs/images/sketchbook-emoji.webp` for all languages; the `emoji` shot uses Unicode emoji only. Pass the emoji through the environment variable; its real ID is not written into the repository. Without the variable that shot is skipped.

## Voice notes

Ema uses ボク and adds ちゃん; Hiro is cold and formal (私, 君); Anan only writes in her sketchbook, calls herself わがはい, and speaks tersely; Noa calls herself のあ, hums, and paints; Sherry is a cheerful self-styled great detective who speaks politely and is very strong.

## Shots

| Shot | Feature | Character, expression | Background |
|------|---------|-----------------------|------------|
| `sketchbook` | Sketchbook text | Anan, angry | (sketchbook) |
| `sketchbook-emoji` | Custom emoji only | Anan, happy | (sketchbook) |
| `madoka-runes` | Madoka Runes font | Anan, speechless | (sketchbook) |
| `dialogue-ema` | Dialogue | Ema, Joy (`ema_expression_6`) | Cell Corridor (`bg_002_001`) |
| `dialogue-hiro` | Dialogue | Hiro, Angry (`hiro_expression_6`) | Cell Corridor (`bg_002_001`) |
| `highlight` | Bracket highlighting | Sherry, Joy (`sherry_expression_3`) | Parlor (`bg_005_002`) |
| `emoji` | Unicode emoji (Twemoji) | Noa, Joy (`noa_expression_5`) | Cell Interior (`bg_001_001`) |
| `filter-none`, `filter-halftone-dots` | Image filter before and after | Sherry, Surprised (`sherry_expression_7`) | Wall (`bg_018_001`) |

The README Usage section shows `/sketchbook` first, then `/dialogue`, then editing (the Discord screenshot, Madoka Runes, and the halftone filter). The images replace the former option tables and fine-tune key table; the fine-tune reference is available in Discord by typing `help` in the field.

## Layout notes

- Japanese lines wrap at about 22 full-width characters in the dialogue box. Hiro's line was shortened to 「くだらない。私のセリフを勝手に作らないで。」 to fit on one line.
- The Chinese sketchbook line uses 10 characters (「吾輩的素描本不准亂寫」) so it wraps into two even rows above Anan's hand; longer lines were covered by the hand.
- Sketchbook text has no trailing period. The English line is "Don't write in my sketchbook"; longer English lines wrapped into four lines and were clipped.
- English uses `[ ]` for highlighting; `【】` is used in the CJK lines.
- Chinese images use the Noto Serif TC or SC fonts for dialogue text; sketchbook images use the default sketchbook font in every language.

## Korean

Korean lines are in the script (`ko`), with Korean name layouts and Noto Serif KR dialogue text. Korean character names are the fan names listed in `research/manosaba-localization.md`.
