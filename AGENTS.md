# AGENTS.md

Conventions for coding agents working in this repository.

- Working notes live in [`agent/`](agent/README.md): decisions, a monthly worklog, research with sources, and knowledge about the codebase and game data. Read `agent/README.md` before adding to it, and add a worklog entry for each session that changes the repository.
- This is a public repository. Nothing that identifies another person goes into it (see `agent/README.md`). Real Discord IDs are replaced with placeholders.
- Text written for readers (code comments, docs, commit messages) uses no em-dashes and states facts without editorializing.
- User-facing strings are localized in `src/locales/` and per game in `src/config/games/<game>/locales/`. Every supported locale gets a value when a string is added.
- Game content shown in public-facing files (README, docs, screenshots) stays within the demo range of the game.
