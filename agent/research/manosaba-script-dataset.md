# Script dataset: KomeijiForce/Manosaba_Scripts

Source: <https://huggingface.co/datasets/KomeijiForce/Manosaba_Scripts>, read through the Hugging Face datasets-server API on 2026-12-08. The dataset card lists no license.

- Configs: `jp` (Japanese) and `cn` (Simplified Chinese), 33,616 rows each, split `train`.
- Columns: `event_id` (episode), `chapter_id`, `character` (speaker name in that language, `env` for narration), `action` (the line, with `\n` line breaks), `is_main_story`.
- Rows are aligned: the same row index in `jp` and `cn` is the same line.
- Text conventions seen in the script:
  - Natsume Anan's sketchbook writing is wrapped in `『』`. Lines without them are spoken aloud.
  - Terms such as `【魔女】`, `【魔女裁判】`, `【魔法】` are wrapped in `【】`. The bot's bracket highlighting renders `【】` and `[]` spans in the highlight color.
  - Inner monologue is wrapped in full-width parentheses `（）`.
- Useful API calls:
  - `https://datasets-server.huggingface.co/rows?dataset=KomeijiForce/Manosaba_Scripts&config=jp&split=train&offset=0&length=100`
  - `https://datasets-server.huggingface.co/filter?...&where="character"='夏目アンアン'` (SQL-like `where`, supports `LIKE`)
