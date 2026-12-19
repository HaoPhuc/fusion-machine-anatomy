# Workflow: the working loop, git, handoff between agents

How work moved with the user on the SPM1, and what kept one session from undoing another's work. Read it at the
start of a session, before you show anything, and before any git command or handoff.

Contents: 1 The start of every session · 2 The loop · 3 What the user's words mean · 4 Questions · 5 Photos ·
6 The final pass · 7 Plans and phases · 8 Git · 9 Handoff between agents · 10 Status and usage limits ·
11 Several agents on one question · 12 Removing features · 13 Reporting · 14 What frustrated the user

## 1. The start of every session

Before the first edit, every time, even when the request is one line:

1. **Sync.** `git fetch`, `git status`, `git log --oneline -5 origin/main`, and a look at open pull requests. Know
   your branch and worktree and whether the tree has changes (yours, or the user's). The user sometimes merges on
   GitHub themselves; a branch cut from a stale main brings back what they removed.
2. **Read the repo's memory:** `AGENTS.md` (standing decisions, how to check, the handoff log), the current plan's
   phase, and the README section for the area you will touch.
3. **Re-read every file you will edit.** The user edits between turns ("check the file again as hologram is not in
   emeral anymore. I changed it"); overwriting from a stale copy undoes their work.
4. **Compare with what the user sees.** If they sent a screenshot, does your copy look like it? One delegated run
   found its checkout "63 commits behind" the version in the user's screenshots.
5. **Classify the request** with the table in section 3 and answer in that shape.

## 2. The loop

Every visible change goes round the same loop. Skipping a step cost a round of corrections each time.

1. **Restate** the request in a line or two when it can be read two ways, including what stays unchanged. Asked to
   lock the spin axis, an agent's restatement proposed locking the tilt too; the user corrected the restatement
   before anything was built ("I mean just fix the z-axis when we move . Just let the x and y axes like they are
   now"). The restatement is what caught it.
2. **Draft** uncommitted, in a scratch copy or branch. For a look or a layout, two to four variants that differ in one
   idea each, named by what they do ("Softer", "Subtle"), so the user can answer "Build the gentle one". Keep every
   variant's files until the merge: a "no, keep it as before" must go back exactly.
3. **Photos** of the real page (section 5), before anything is committed ("Photos first before commiting").
4. **Confirm.** Wait. The user picks, mixes or reverses ("I like B better but let it have the wheel design from A",
   "Keep both", "maybe remove it completely"). A mix is a new draft: shoot it again.
5. **Final pass** (section 6) on the user's word, then only the git steps named (section 8).

A clear bug ("the dot it pointing nowhere") can go fix, check, photo of the fix, and wait for "commit". A question
gets an answer. But a look, a layout or an interaction always gets photos first. Change only what was asked ("I
changed the design a bit, read it and don't change what I don't ask").

## 3. What the user's words mean

The user drives with short phrases. When a message mixes two, do the earlier one and offer the later.

| They say | Do | Do not |
|---|---|---|
| "do you think…", "suggest", "only suggest, dont do anything yet" | two or three options, one recommended, with reasons | edit files |
| "Mock it up", "Draft it", "Don't change anything yet. Draft and send me photos first" | variants uncommitted, screenshots side by side, one line each on what differs | final pass, commit |
| "Build it", "Build the gentle one", "Yes, all three" | the chosen variant made real, re-shot, checks run | docs, commit |
| "plan", "plan only", "Draft phase N" | a `PLAN-n.md` (section 7) | edit code |
| "start phase N", "continue phase 1" | the plan's items to their *Done when*, one branch, a report | merge |
| "Yes, final pass", "Finalise it" | section 6 | commit, unless also asked |
| "Commit it" | a commit on the current branch | push |
| "Push and open PR" | commit, push the branch, open a pull request with the photos | merge |
| "Commit, push, merge", "merge it" | all of it, after the checks pass; report the PR and merge commit | skip the final pass |
| "for all themes", "remember to do for all 4 themes" | change and photograph every shipped theme | fix one theme only |
| "check it out before merging", "adversarial review" | findings with reproduction steps, by severity, and what you ran | fix before told; reassure |
| "pause", "wait", "Stay paused" | stop now; say the state and how to resume | keep going in the background |
| "continue", "Try again" | check the tree first (section 10), then pick up | redo finished steps |

If the user names a target ("push to origin main", early on), use it; otherwise a branch and a pull request.

## 4. Questions

The user was frustrated by an agent that kept asking during the build ("can we tell the original to ask less"), yet
enjoyed good questions before it: four multiple-choice questions planned a whole hand-control design, and two
questions with recommended options settled a redesign.

- **Ask before building, not during:** one batch, then build without stopping. Turn the answers into *Decisions
  (already made, do not ask)* in the plan or brief.
- **Multiple choice, recommended first,** a sentence of why each, and room for a free answer.
- **Pictures, not words, for taste.** Asked "which visual direction feels right?", the user answered "can i see all
  of them". Show variants.
- **Name UI parts plainly or point at them** in a screenshot ("I don't know what you call these").
- **Only what only the owner can decide:** taste between variants, scope, private data, anything public or
  irreversible. Decide routine choices yourself and report them.

## 5. Photos

The user reviews pictures, not diffs. Each bad photo costs a round trip.

- **Settled:** wait until nothing moves (no glide, overlay laid out). A shot after a test pan prompted "why is the
  machine on one side of the screen".
- **The real page,** once the change exists, at the user's size (match their screenshots, else 1440 × 900) plus
  1366 × 768 and a phone when the layout changed; every shipped theme the change touches.
- **Before and after, same view, side by side,** with the reference picture first if the user gave one, and a 2×
  crop of the detail under discussion. Follow a mock-up's layout; never copy its figures.
- **The states that matter:** home, a part selected, inspected, taken apart with a sheet kept, the narrowest window
  where it must still fit.
- **Look at each picture yourself, and run the layout checks first.** Overlaps were visible in screenshots that
  passed every check ("they are still overlapping. fix and show me photos").
- **Send** them with the harness's image tool, or as PNGs with absolute paths; one line each; recommend one variant.

## 6. The final pass

After the user confirms a draft and before the commit ("draft first, send photos for confirmation, then a final
pass" was the standing order), bring everything that describes the page up to date in one go:

1. the README (it is the spec): the feature's section, controls and keys, counts, files table, sources table;
2. in-page help, hints and the keys reference;
3. the plan file: the item marked done, where the build differs, what was decided and rejected, and why;
4. sources and "How true it is", if a value changed; the measurement notes, if one came from a photo;
5. the check suites: a check for the change, old expectations updated, suite READMEs and counts;
6. generated pictures (thumbnails, figures) and a user guide, unless `AGENTS.md` says the guide is on hold;
7. `AGENTS.md`: new standing decisions and the handoff log;
8. every suite, one at a time, on the final tree; then the report (section 13).

When the user puts a document on hold ("wait until we implement AR and VR ... rewrite the PDF file as a whole"),
write the hold into `AGENTS.md` that minute; a hold kept in one agent's private memory was broken by another.

## 7. Plans and phases

Plan when a request spans many changes or the user asks ("Make a plan to improve how a user collects information
about a component"). A plan is `PLAN.md`, `PLAN-2.md`… in the repo root, merged like code. The user's own plan
request is a good template: who uses it, tasks that should take fewer clicks, what to keep, "What I want back is a
plan, not code", "The first three changes should fit in one evening", "Keep it under two pages".

- **Shape:** one idea up front; how it was checked; findings with evidence (a screenshot, or a file and function);
  phases whose items read **Problem · Change · Done when · Effort (S/M/L) · Touches**; open questions, each with the
  option taken if unanswered; rejected ideas with reasons, so the next agent does not propose them again.
- **Phases:** one phase, one branch, one pull request. A Phase 0 first when the data or hardware must be true before
  the views that magnify it. Skip an item only on purpose, and say so.
- **Status:** done, *Historical* (superseded) or *Waiting for inputs* (with the inputs listed), so a later agent
  knows what not to start.

## 8. Git

- **Only on request.** Commit, push, open a pull request and merge only when the user asks in this session, and only
  the steps named. When the user follows a request with "Not now", stop.
- **One agent per working copy.** Each agent or session gets its own branch (`<agent>/<topic>`) and worktree, cut
  from a fresh `origin/main`; after a merge, branch the next change from the new main.
- **Never a bare `git stash`** where worktrees share a repository: another session may pop it. Set work aside with
  a temporary commit on your own branch.
- **Commits** say what is now true ("Camera: turns go about the machine's own axis"), then why, the checks with
  counts, and what was not checked. Pull requests are not drafts unless asked; report the URL. Merge pinned to the
  head you tested (`gh pr merge N --merge --match-head-commit <full sha>`). If the repo has no CI, say only the
  headless checks ran.
- **Never commit** owner files (`private/`), screenshots and evidence (a git-ignored folder), local agent settings
  or browser profiles. The repository may be public.
- **Check the tree, not the log.** A commit message says what someone meant to do; the files on the branch say what
  ships. "Fixed", "passes" and "merged" each need the output you saw.

## 9. Handoff between agents

Claude Code, Codex and Antigravity all worked on the SPM1 repository. Its handoff failures were one failure: state
that lived outside the repository. A delegate worked on a checkout 63 commits behind; delegate work sat uncommitted
in the main checkout until another agent rescued it; a hold on the user guide lived in one agent's private memory.

1. **`AGENTS.md` is the shared memory** (`assets/AGENTS.template.md`). Codex and Antigravity read it; for Claude
   Code, `CLAUDE.md` is one line pointing to it; tell any other agent to read it first. Private agent memory is for
   facts about one computer, never for the user's decisions.
2. **One writer per branch and worktree.** Two agents never edit one tree at once.
3. **A handoff entry** in `AGENTS.md` whenever a session leaves work for another: date, agent, branch, worktree, done,
   not done, checks run with counts, checks not run, decisions and who made them, the next step.
4. **Briefs to a delegate are self-contained:** goal, files to read, decisions already made, scope, done-when, checks
   to run, the report wanted; no names, e-mails or private files. The delegate does not commit, push, change
   branches or merge.
5. **Size a brief to one usage window.** Two delegated runs each stopped after roughly 130 to 170 thousand tokens
   (about nine minutes of work), with the reset hours later. Split long work (fixes, then docs).
6. **Sandboxes differ.** One delegate could open no debugging port and reach no CDN; `scripts/check.mjs` talks to
   Chrome over a pipe and can serve other hosts' files from disk (`CHECK_VENDOR`) for that reason. Say so in the brief.
7. **The receiver verifies the tree,** runs the checks and reviews before building on it; an agent never merges
   another agent's branch into main on its own.

## 10. Status and usage limits

- **Say what is running, for how long, and when you will report.** "done yet?", "is it still running" and "check on
  codex" all meant the user had lost track. Big layout suites took 8 to 15 minutes.
- **When the user cannot see a change,** say where it is: which branch or worktree, whether it is merged, whether the
  deploy has run, and to reload ("I havent seen the change" came twice; once it was there).
- **Work in resumable steps.** Usage limits hit every agent. Keep a progress note in the plan or brief; on resume,
  check the tree and the check output, not your memory or a delegate's log. When a delegate is out ("codex is out of
  token. do it."), finish from its brief and its partial tree.
- **Spend tokens where they matter** ("I need to save tokens"): tally PASS/FAIL lines instead of reading logs.

## 11. Several agents on one question

For a large visual decision or a review, the user liked several agents drafting competing designs and critiquing each
other against a reference picture, then merging the best ("use 4 agents … Compare and criticize each other's
design"). For reviews they wanted findings, not comfort ("I want real bugs, not reassurance"): treat the README as
the spec and report every difference as a finding. The protocols the SPM1 used, with a sequential fallback for
harnesses without sub-agents, are in `multi-agent.md`; read it only when this applies.

## 12. Removing features

The SPM1 removed a lot: a night theme, a section view, a tour, a placement quiz, a guided analysis, a control desk,
a parts wheel, labels at rest, a 360° button, and a hologram theme that came back four days later.

- **One feature, one commit or pull request,** so it reverts cleanly (the hologram returned by reverting its
  removal).
- **When removing,** map old links and saved choices to the nearest survivor, replace its checks with one that it
  stays gone, and note in the README what went and the last commit that had it. "Remove it" means completely: no
  hidden toggle.
- **When the user offers to cut for focus** ("I am willing to drop anything including hologram"), propose the cuts as
  a plan, not a deletion spree; they will want some of it back.

## 13. Reporting

End each round with a short report: the outcome first; what changed and where (branch, folder); what you checked and
how (suite counts, screenshots looked at); what is still assumed or awaiting the owner; what you could not check (a
live deploy, a printer, a headset). Keep the rest to a few lines.

## 14. What frustrated the user, and the lesson

| The user said | What went wrong | The lesson |
|---|---|---|
| "can we tell the original to ask less" | questions mid-build | ask once, before; decisions go in the brief |
| "done yet?", "is it still running" | silent long runs | say what runs, how long, when you report |
| "I havent seen the change" | the user looked at main, or did not reload | say where it is and how to see it |
| "why is the machine on one side of the screen" | a screenshot from a panned test | shoot at the settled home view |
| "the space for the minimak has been shrinked" | a restyle squeezed the model | measure the machine's share of the view before and after |
| "no dont touch the minimak" | model colours changed in a UI restyle | change only the surfaces named |
| "they are still overlapping. fix and show me photos" | the user found the overlap | run layout checks at several sizes before photos |
| "no this is too bright" (the hologram, several times) | glow tuned on a bright screen | start dim; offer a dimmer variant |
| "it suddenly switch the view very fast" | glide out, snap back | every motion glides both ways |
| "you still have the old design" | a delegate on a stale checkout | fetch and compare before work |
