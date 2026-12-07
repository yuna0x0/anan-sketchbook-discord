// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Render the README feature images with the bot's own renderer.
 *
 * Usage:
 *   pnpm tsx scripts/generate-readme-images.ts
 *   README_CUSTOM_EMOJI="<:name:id>" pnpm tsx scripts/generate-readme-images.ts
 *
 * Writes docs/images/<lang>/<shot>.webp for every README language, and
 * language-independent shots to docs/images/<shot>.webp.
 * README_CUSTOM_EMOJI is the text of the sketchbook-emoji shot, which shows
 * custom Discord emoji rendering (fetched from the Discord CDN). The shot is
 * skipped when it is not set.
 */

import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import { Locale } from "discord.js";
import sharp from "sharp";
import {
  renderGeneration,
  type DialogueParams,
  type SketchbookParams,
} from "../src/services/generationService.js";
import { ImageFilter, type ImageFilterId } from "../src/utils/imageFilters.js";
import type { FontId } from "../src/config/fonts.js";
import { getGame, type GameId } from "../src/config/games/index.js";
import {
  SKETCHBOOK_DEFAULT_FONT,
  type EmotionTypeValue,
} from "../src/config/sketchbook/index.js";
import type { NameConfigLocale } from "../src/config/games/types.js";

const OUTPUT_ROOT = join(import.meta.dirname, "..", "docs", "images");
const DIALOGUE_WIDTH = 960;
const SKETCHBOOK_WIDTH = 480;
const WEBP_QUALITY = 80;

const GAME_ID: GameId = "manosaba";
const game = getGame(GAME_ID);
const customEmoji = process.env.README_CUSTOM_EMOJI?.trim() ?? "";

type Lang = "en" | "ja" | "zh-TW" | "zh-CN" | "ko";

interface LangConfig {
  nameLocale: NameConfigLocale;
  dialogueFont: FontId;
}

const LANGS: Record<Lang, LangConfig> = {
  en: {
    nameLocale: Locale.Japanese,
    dialogueFont: game.fonts.textDefaultFont,
  },
  ja: {
    nameLocale: Locale.Japanese,
    dialogueFont: game.fonts.textDefaultFont,
  },
  "zh-TW": {
    nameLocale: Locale.ChineseTW,
    dialogueFont: "notoSerifTCSemiBold",
  },
  "zh-CN": {
    nameLocale: Locale.ChineseCN,
    dialogueFont: "notoSerifSCSemiBold",
  },
  ko: {
    nameLocale: Locale.Korean,
    dialogueFont: "notoSerifKRSemiBold",
  },
};

type Lines = Record<Lang, string>;

interface DialogueShot {
  kind: "dialogue";
  name: string;
  characterId: string;
  expressionId: string;
  backgroundId: string;
  filter?: ImageFilterId;
  lines: Lines;
}

interface SketchbookShot {
  kind: "sketchbook";
  name: string;
  expression: EmotionTypeValue;
  /** Use README_CUSTOM_EMOJI as the text instead of `lines` */
  customEmojiOnly?: boolean;
  /** Defaults to the sketchbook default font */
  fontId?: FontId;
  lines: Lines;
}

const SHOTS: (DialogueShot | SketchbookShot)[] = [
  {
    kind: "sketchbook",
    name: "sketchbook",
    expression: "angry",
    lines: {
      ja: "わがはいのスケッチブックに勝手に書くな",
      en: "Don't write in my sketchbook",
      "zh-TW": "吾輩的素描本不准亂寫",
      "zh-CN": "吾辈的素描本不准乱写",
      ko: "이 몸의 스케치북에 멋대로 쓰지 마라",
    },
  },
  {
    kind: "sketchbook",
    name: "sketchbook-emoji",
    expression: "happy",
    customEmojiOnly: true,
    lines: { ja: "", en: "", "zh-TW": "", "zh-CN": "", ko: "" },
  },
  {
    kind: "dialogue",
    name: "dialogue-ema",
    characterId: "ema",
    expressionId: "ema_expression_6",
    backgroundId: "bg_002_001",
    lines: {
      ja: "ねえねえヒロちゃん！このボットで、みんなのセリフが作れるんだって！",
      en: "Hey, hey, Hiro-chan! This bot can make lines for everyone!",
      "zh-TW": "吶吶，希羅！聽說用這個機器人，可以幫大家做台詞喔！",
      "zh-CN": "呐呐，希罗！听说用这个机器人，可以给大家做台词哦！",
      ko: "있잖아, 히로! 이 봇으로 모두의 대사를 만들 수 있대!",
    },
  },
  {
    kind: "dialogue",
    name: "dialogue-hiro",
    characterId: "hiro",
    expressionId: "hiro_expression_6",
    backgroundId: "bg_002_001",
    lines: {
      ja: "くだらない。私のセリフを勝手に作らないで。",
      en: "Ridiculous. Do not put words in my mouth.",
      "zh-TW": "無聊。別擅自替我編台詞。",
      "zh-CN": "无聊。别擅自替我编台词。",
      ko: "시시하군. 멋대로 내 대사를 만들지 마.",
    },
  },
  {
    kind: "dialogue",
    name: "highlight",
    characterId: "sherry",
    expressionId: "sherry_expression_3",
    backgroundId: "bg_005_002",
    lines: {
      ja: "名探偵の私にかかれば、【大事な言葉】も見逃しませんよ！",
      en: "Nothing gets past a great detective like me, especially [the important words]!",
      "zh-TW": "只要交給名偵探我，【重要的字詞】一個也不會漏掉！",
      "zh-CN": "只要交给名侦探我，【重要的字词】一个也不会漏掉！",
      ko: "명탐정인 저에게 맡기면 【중요한 단어】도 놓치지 않는다고요!",
    },
  },
  {
    kind: "dialogue",
    name: "emoji",
    characterId: "noa",
    expressionId: "noa_expression_5",
    backgroundId: "bg_001_001",
    lines: {
      ja: "ふんふふ～ん♪ 今日はみんなの絵を描くね 🎨✨",
      en: "Hmm hm hmm~♪ Noa will draw everyone today 🎨✨",
      "zh-TW": "哼哼哼～♪ 今天諾亞要幫大家畫畫喔 🎨✨",
      "zh-CN": "哼哼哼～♪ 今天诺亚要给大家画画哦 🎨✨",
      ko: "흐흥흥~♪ 오늘은 노아가 모두를 그려 줄게 🎨✨",
    },
  },
  ...(["none", ImageFilter.HALFTONE_DOTS] as const).map(
    (filter): DialogueShot => ({
      kind: "dialogue",
      name: `filter-${filter.replace("_", "-")}`,
      characterId: "sherry",
      expressionId: "sherry_expression_7",
      backgroundId: "bg_018_001",
      filter,
      lines: {
        ja: "えいっ！……おかしいですね、この塀はびくともしません！",
        en: "Hi-yah! ...Strange, this wall won't budge at all!",
        "zh-TW": "嘿呀！……奇怪，這道牆紋風不動耶！",
        "zh-CN": "嘿呀！……奇怪，这道墙纹丝不动耶！",
        ko: "이얍! ……이상하네요, 이 담장은 꿈쩍도 안 해요!",
      },
    }),
  ),
  {
    kind: "sketchbook",
    name: "madoka-runes",
    expression: "speechless",
    fontId: "madokaRunes",
    lines: {
      ja: "DO NOT DISTURB",
      en: "DO NOT DISTURB",
      "zh-TW": "DO NOT DISTURB",
      "zh-CN": "DO NOT DISTURB",
      ko: "DO NOT DISTURB",
    },
  },
];

function buildParams(
  shot: DialogueShot | SketchbookShot,
  lang: Lang,
): DialogueParams | SketchbookParams {
  const config = LANGS[lang];
  if (shot.kind === "sketchbook") {
    return {
      command: "sketchbook",
      text: shot.customEmojiOnly ? customEmoji : shot.lines[lang],
      expression: shot.expression,
      align: "center",
      valign: "middle",
      useOverlay: true,
      wrapAlgorithm: "greedy",
      fontId: shot.fontId ?? SKETCHBOOK_DEFAULT_FONT,
      filter: ImageFilter.NONE,
      outputFormat: "png",
    };
  }
  return {
    command: "dialogue",
    gameId: GAME_ID,
    characterId: shot.characterId,
    expressionId: shot.expressionId,
    text: shot.lines[lang],
    backgroundId: shot.backgroundId,
    stretchMode: "zoom_x",
    fontId: config.dialogueFont,
    fontSize: game.layout.defaultFontSize,
    highlightBrackets: true,
    nameLocale: config.nameLocale,
    filter: shot.filter ?? ImageFilter.NONE,
    outputFormat: "png",
  };
}

async function writeShot(
  shot: DialogueShot | SketchbookShot,
  lang: Lang,
  dir: string,
): Promise<void> {
  const png = await renderGeneration(buildParams(shot, lang));
  const width = shot.kind === "sketchbook" ? SKETCHBOOK_WIDTH : DIALOGUE_WIDTH;
  const webp = await sharp(png)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY })
    .toBuffer();
  const out = join(dir, `${shot.name}.webp`);
  await writeFile(out, webp);
  console.log(`${out} (${Math.round(webp.length / 1024)} KiB)`);
}

const isCustomEmojiShot = (shot: DialogueShot | SketchbookShot): boolean =>
  shot.kind === "sketchbook" && shot.customEmojiOnly === true;

async function main(): Promise<void> {
  for (const lang of Object.keys(LANGS) as Lang[]) {
    const dir = join(OUTPUT_ROOT, lang);
    await mkdir(dir, { recursive: true });
    for (const shot of SHOTS.filter((s) => !isCustomEmojiShot(s))) {
      await writeShot(shot, lang, dir);
    }
  }

  if (!customEmoji) {
    console.warn(
      "README_CUSTOM_EMOJI is not set; skipping the sketchbook-emoji shot.",
    );
    return;
  }
  for (const shot of SHOTS.filter(isCustomEmojiShot)) {
    await writeShot(shot, "en", OUTPUT_ROOT);
  }
}

await main();
