# fusion-machine-anatomy

An agent skill for building an **interactive, sourced, browser-based 3D anatomy of a fusion machine** in one go: a tokamak such as ITER, a stellarator such as Wendelstein 7-X, a spherical tokamak, a mirror or a tabletop lab torus.

It distils what the [MinimaK SPM1 anatomy](https://github.com/HaoPhuc/minimak-spm1-anatomy) learned over two months, 230 commits and many rounds of corrections. An agent that loads the skill starts where that project ended:
- the sourcing discipline: every value tagged with its source and certainty, and "Awaiting owner data" instead of guesses;
- the interaction model: select, explode, inspect, take apart step by step down to bolts and gaskets;
- the checks, the taste rules and the way of working with the machine's owner.

The skill uses the open `SKILL.md` format, so it works in Claude Code, OpenAI Codex, Google Antigravity and other agents that read skills.

## What's inside

```
skills/fusion-machine-anatomy/
  SKILL.md              start here: the rules, the build order, what waits, and when to read each reference
  references/           sources and evidence, the data model, owner data, tokamak / stellarator / other machine
                        families, scale (ITER, W7-X), architecture, rendering, interaction, testing, add-ons,
                        the acceptance gate, the taste catalogue, anti-patterns, workflow, multi-agent work
  assets/frame/         starting point for a new machine: all shared code, themes and checks, with marked slots for
                        the machine's own data, geometry, icon and tests
  assets/workbench/     WEST Phase 2 as a worked example
  assets/starter/       a working three.js starter page (placeholder torus) with its own check suite
  assets/AGENTS.template.md   shared rules for a new project, so every agent starts from the same page
  scripts/              check.mjs (headless-Chrome driver, no packages), check-data.mjs (data and evidence tags),
                        matrix.mjs and checks/ (layout, contrast and provenance gate)
```

The scripts need Node 18+ and an installed Chrome, Chromium or Edge; nothing else.

## Install

Copy the `skills/fusion-machine-anatomy` folder into your agent's skills folder:

| Agent | For one project | For all your projects |
|---|---|---|
| Claude Code | `<project>/.claude/skills/` | `~/.claude/skills/` |
| OpenAI Codex | `<project>/.agents/skills/` | `~/.agents/skills/` (older versions: `~/.codex/skills/`) |
| Google Antigravity | `<project>/.agents/skills/` | `~/.gemini/config/skills/` (older versions: `~/.gemini/antigravity/skills/`) |

The Codex and Antigravity paths have moved between versions; check your agent's current skills documentation if the skill doesn't appear. For any other agent, point it at `skills/fusion-machine-anatomy/SKILL.md`.

```bash
git clone https://github.com/HaoPhuc/fusion-machine-anatomy.git
cp -r fusion-machine-anatomy/skills/fusion-machine-anatomy ~/.claude/skills/
```

## Use

Ask for a machine, for example:

> Build an interactive anatomy of Wendelstein 7-X like the SPM1 one.

The agent should:
1. ask at most three questions, each with a default;
2. build the source ledger before any geometry;
3. reuse the MinimaK workspace and replace the example device, evidence and tests.
4. run the checks, then show you screenshots before committing anything.

## Status

- **Worked example.** WEST Phase 2 shows how to reuse the MinimaK interface and retain a detailed divertor inspection. The physics, geometry and example values belong to WEST.
- **Machine numbers are leads, not facts.** Every ITER and W7-X number in the family files carries a status: read on a named page with a date, reported, or conflicting. Re-read the page before citing one.
- **Reference only.** A viewer built with this skill is a study reference, never a fabrication drawing or an approved procedure.

## How it was made

Four agents each drafted a complete skill from the SPM1 project's git history, chat history and saved notes. Each draft had its own focus: workflow; sources and data; architecture; the user's corrections and the acceptance bar. The agents then:
1. critiqued each other's drafts;
2. revised their own from the critiques;
3. critiqued the revisions again.

The final skill merges the best of each, following that second round's advice.

## License

MIT: see [LICENSE](LICENSE). The license covers the skill itself. Machine data you put into a viewer built with it keeps its own terms, and owner drawings stay private unless the owner allows otherwise.
