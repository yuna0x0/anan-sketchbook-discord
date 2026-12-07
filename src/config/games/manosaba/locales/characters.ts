// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * Manosaba Character Name Localizations
 */

import { Locale, LocalizationMap } from "discord.js";
import type { ManosabaCharacterId } from "../characters.js";

export const MANOSABA_CHARACTER_NAMES = {
  ema: {
    [Locale.EnglishUS]: "Sakuraba Ema",
    [Locale.EnglishGB]: "Sakuraba Ema",
    [Locale.ChineseTW]: "櫻羽艾瑪",
    [Locale.ChineseCN]: "樱羽艾玛",
    [Locale.Japanese]: "桜羽エマ",
    [Locale.Korean]: "사쿠라바 에마",
  },
  hiro: {
    [Locale.EnglishUS]: "Nikaido Hiro",
    [Locale.EnglishGB]: "Nikaido Hiro",
    [Locale.ChineseTW]: "二階堂希羅",
    [Locale.ChineseCN]: "二阶堂希罗",
    [Locale.Japanese]: "二階堂ヒロ",
    [Locale.Korean]: "니카이도 히로",
  },
  sherry: {
    [Locale.EnglishUS]: "Tachibana Sherry",
    [Locale.EnglishGB]: "Tachibana Sherry",
    [Locale.ChineseTW]: "橘雪莉",
    [Locale.ChineseCN]: "橘雪莉",
    [Locale.Japanese]: "橘シェリー",
    [Locale.Korean]: "타치바나 셰리",
  },
  hanna: {
    [Locale.EnglishUS]: "Toono Hanna",
    [Locale.EnglishGB]: "Toono Hanna",
    [Locale.ChineseTW]: "遠野漢娜",
    [Locale.ChineseCN]: "远野汉娜",
    [Locale.Japanese]: "遠野ハンナ",
    [Locale.Korean]: "토노 한나",
  },
  anan: {
    [Locale.EnglishUS]: "Natsume Anan",
    [Locale.EnglishGB]: "Natsume Anan",
    [Locale.ChineseTW]: "夏目安安",
    [Locale.ChineseCN]: "夏目安安",
    [Locale.Japanese]: "夏目アンアン",
    [Locale.Korean]: "나츠메 안안",
  },
  yuki: {
    [Locale.EnglishUS]: "Tsukishiro Yuki",
    [Locale.EnglishGB]: "Tsukishiro Yuki",
    [Locale.ChineseTW]: "月代雪",
    [Locale.ChineseCN]: "月代雪",
    [Locale.Japanese]: "月代ユキ",
    [Locale.Korean]: "츠키시로 유키",
  },
  meruru: {
    [Locale.EnglishUS]: "Hikami Meruru",
    [Locale.EnglishGB]: "Hikami Meruru",
    [Locale.ChineseTW]: "冰上梅露露",
    [Locale.ChineseCN]: "冰上梅露露",
    [Locale.Japanese]: "氷上メルル",
    [Locale.Korean]: "히카미 메루루",
  },
  noa: {
    [Locale.EnglishUS]: "Jougasaki Noa",
    [Locale.EnglishGB]: "Jougasaki Noa",
    [Locale.ChineseTW]: "城崎諾亞",
    [Locale.ChineseCN]: "城崎诺亚",
    [Locale.Japanese]: "城ケ崎ノア",
    [Locale.Korean]: "죠가사키 노아",
  },
  reia: {
    [Locale.EnglishUS]: "Hasumi Reia",
    [Locale.EnglishGB]: "Hasumi Reia",
    [Locale.ChineseTW]: "蓮見蕾雅",
    [Locale.ChineseCN]: "莲见蕾雅",
    [Locale.Japanese]: "蓮見レイア",
    [Locale.Korean]: "하스미 레이아",
  },
  miria: {
    [Locale.EnglishUS]: "Saeki Miria",
    [Locale.EnglishGB]: "Saeki Miria",
    [Locale.ChineseTW]: "佐伯米莉亞",
    [Locale.ChineseCN]: "佐伯米莉亚",
    [Locale.Japanese]: "佐伯ミリア",
    [Locale.Korean]: "사에키 미리아",
  },
  nanoka: {
    [Locale.EnglishUS]: "Kurobe Nanoka",
    [Locale.EnglishGB]: "Kurobe Nanoka",
    [Locale.ChineseTW]: "黑部奈葉香",
    [Locale.ChineseCN]: "黑部奈叶香",
    [Locale.Japanese]: "黒部ナノカ",
    [Locale.Korean]: "쿠로베 나노카",
  },
  margo: {
    [Locale.EnglishUS]: "Houshou Margo",
    [Locale.EnglishGB]: "Houshou Margo",
    [Locale.ChineseTW]: "寶生瑪格",
    [Locale.ChineseCN]: "宝生玛格",
    [Locale.Japanese]: "宝生マーゴ",
    [Locale.Korean]: "호쇼 마고",
  },
  alisa: {
    [Locale.EnglishUS]: "Shidou Alisa",
    [Locale.EnglishGB]: "Shidou Alisa",
    [Locale.ChineseTW]: "紫藤亞里沙",
    [Locale.ChineseCN]: "紫藤亚里沙",
    [Locale.Japanese]: "紫藤アリサ",
    [Locale.Korean]: "시토 아리사",
  },
  coco: {
    [Locale.EnglishUS]: "Sawatari Coco",
    [Locale.EnglishGB]: "Sawatari Coco",
    [Locale.ChineseTW]: "澤渡可可",
    [Locale.ChineseCN]: "泽渡可可",
    [Locale.Japanese]: "沢渡ココ",
    [Locale.Korean]: "사와타리 코코",
  },
} satisfies Record<ManosabaCharacterId, LocalizationMap>;
