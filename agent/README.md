# agent/

Working notes for people and coding agents maintaining this repository. This folder is part of a public repository: see the rules below before adding anything.

| Folder | Contents | File naming |
|--------|----------|-------------|
| `decisions/` | One file per decision: context, the decision, alternatives considered, consequences | `YYYY-MM-DD-short-slug.md` |
| `worklog/` | Dated entries of what was done, one file per month | `YYYY-MM.md` |
| `research/` | Findings from outside sources, each claim with its source URL and access date | `topic-slug.md` |
| `knowledge/` | Durable facts about the codebase, the game data, and the deployment that are not obvious from the code | `topic-slug.md` |

## Rules

- Nothing that identifies another person: no reporter names, handles, e-mail addresses, server or channel names, avatar or file names taken from a report, screenshots of reports, or links to them. Describe the shape of a report ("a user reported that ...").
- No secrets: no tokens, IDs from `.env`, or real Discord snowflake IDs. Use placeholders.
- Cite sources for anything taken from outside the repository. Quote game text only as far as a note needs it.
- Mark game spoilers. Content beyond the demo range (Episode 1 up to the start of the first trial) is not added to public-facing files.
- State what is known and where it comes from. Record decisions with their reasons.
