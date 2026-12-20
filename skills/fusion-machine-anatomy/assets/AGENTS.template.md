# AGENTS.md

Shared memory for every agent that works on this repo (Claude Code, Codex, Antigravity or another). Read it before
the first edit of every session. Claude Code: `CLAUDE.md` holds one line, `@AGENTS.md`, so this file is loaded too.
Private agent memory is for facts about one computer (where a tool is installed), never for the user's decisions:
those go here, the minute they are made.

## What this is

<!-- One paragraph: the machine and the configuration drawn (design stage or campaign, and the date of the sources),
who the page is for, that it is a study reference and not a simulation, that every number is sourced and tagged, and
that everything is reference only. Link the README, which is the spec. -->

## Standing decisions

Newest first, each with the date and who decided (the user, the machine owner). An agent never removes one; the user
does, or says to.

| Date | Decision | Decided by |
| --- | --- | --- |
| YYYY-MM-DD | Keep Colour, Greyscale, Blueprint and Hologram in the appearance menu | the user |
| YYYY-MM-DD | Example: the user guide is on hold until a named feature lands; final passes skip it | the user |

## Rules

- Keep the Outer vessel toggle (H) beside Cutaway when the machine has a drawn enclosure. Map its part IDs in `MACHINE_DOCS.VESSEL_VIEW`. Check shared links, ghosted inspection and phone layouts.

- Commit, push, open a pull request or merge only when the user asks in this session, and only the steps named.
- Start every session with `git fetch`, `git status` and a look at open pull requests. Branch from a fresh
  `origin/main` as `<agent>/<topic>`, in your own worktree. One agent per branch; never edit another agent's tree.
- Re-read a file before editing it: the user edits files between sessions.
- No invented machine data. Every value row in `data.js` carries a tag: a source id, `measured`, `photo`, `std`,
  `derived`, `assumed`, `awaiting` (no value; the page shows "Awaiting owner data") or `verify` (drafted, not yet
  read on its source). A row with no tag fails the data check; `--release` fails while any `verify` remains.
- `private/` is git-ignored and holds the owner's files. Never commit it, paste it into a brief, or upload it.
- No names, e-mail addresses or local paths in commits, code, briefs or docs.
- Before claiming anything works, run the checks below and give the counts; say what was not checked.
- Never a bare `git stash` (the stack is shared across worktrees). Keep each file's line endings.

## How to run and check

The check scripts are copied in from the skill, so an agent without the skill can run them: `scripts/check.mjs` and
`scripts/check-data.mjs` into `checks/`, `scripts/matrix.mjs` and `scripts/checks/*.js` into `checks/gate/`. Node 18+ and an installed
Chrome, Chromium or Edge; no packages. The page's test API is `window.__app`, its data `window.MACHINE_DOCS`.

```bash
# serve the site and open it
<command>
# one at a time, never while editing; times on a laptop
node checks/check-data.mjs data.js --cite-file index.html   # no browser; add --release before sharing
node checks/check.mjs . checks/smoke.json out/smoke          # about N s
node checks/gate/matrix.mjs --themes lab,greyscale,blueprint,dark --quick > out/gate.json          # the gate scenarios; drop --quick before photos
node checks/check.mjs . out/gate.json out/gate               # about N min for the full matrix
```

Current counts: data N rules, smoke N, acceptance N. Update them in the same commit as the checks.

## What a final pass updates

1. README: the feature's section, controls and keys, counts, files table, sources table, "How true it is".
2. In-page help, hints and the keys reference.
3. The plan's entry, marked done, with where the build differs and what was rejected.
4. Sources and tags, if a value changed; the measurement notes, if it came from a photo.
5. Check suites, their READMEs and counts.
6. Generated pictures, and the user guide unless a standing decision holds it.
7. This file: new decisions, the handoff log.
8. Every suite run, one at a time; the report lists counts and checks not run.

## Handoff log

Newest first. Write an entry whenever a session ends with work another agent may pick up.

```
YYYY-MM-DD · <agent> · branch <name> · worktree <folder name, not a full path>
Done:      ...
Not done:  ...
Checks:    data 7/7, smoke 76/76; not run: acceptance (why)
Decisions: ... (by the user / by me, open to change)
Next:      ...
```
