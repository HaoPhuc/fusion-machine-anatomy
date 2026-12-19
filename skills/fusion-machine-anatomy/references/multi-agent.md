# Several agents on one question

Read this only when the user asks for several agents ("use 4 agents ... compare and criticize each other's design"),
or when a design or plan question has no clear answer and the harness can run agents in parallel. These are the
protocols the SPM1 actually used. Without sub-agents, run the roles one after another, each writing its file before
the next reads it, and say the critique was sequential: it is weaker, because later roles see earlier ones.

Every protocol below needs the same three things: one brief for all roles, one shared scenario file for
`scripts/check.mjs` so every screenshot shows the same states, and each role writing to its own folder.

### A. Design variants with cross-critique (3 or 4 designers)

Used for the hologram ("using multiple agents (3 i suggest) and criticize each other comparing the designs with this
photo") and the mock-up layout ("use 4 agents ... Compare and criticize each other's design").

1. **Set-up, by the coordinator:** a copy of the site per designer (no `.git`, no docs), the reference picture, the
   starting `index.html`, a shared screenshot scenario file (the same states for everyone), and one brief: what the
   picture shows, carefully analysed point by point (the user's own list: "1. lines between the base and the
   hologram 2. the color is not too bright ... 3. the colors are different"), the owner's decisions so far, what must
   keep working (element ids, checks), a code map, the screenshot command.
2. **Round 1:** each designer edits only its copy and returns `design.diff`, `notes.md`, final screenshots and a report
   under 250 words. Give each a different emphasis (exposure and palette; light on the edges; hierarchy).
3. **Round 2:** each reads the others' screenshots and notes and writes `critique.md` (under 350 words) comparing every
   design with the picture, with a ranking. Then revises its own design and re-shoots.
4. **Judge:** tally the rankings (a Borda count: the SPM1 layout round scored A 13, B 12, C 11, D 4), merge the winner
   and borrow named ideas from the others, and show the user one sheet: the picture, today, each revised design.
5. The user decides. On the SPM1 they took the critique's winner both times, then corrected details.

### B. A review panel with personas (for a plan)

PLAN-2 came from eight critics with personas tied to the owner's goals: a first-year student, a vacuum technician, a
CAD engineer, an interaction designer, an accessibility auditor, a lecturer with a projector, a film-HUD designer (the
owner's own priority), a lab assistant with gloves on a tablet.

1. A brief stating the owner's goals ("judge everything against these"), the product, shared screenshots, how to drive
   the page (the `__app` functions), and a budget: at most 3 runs and about 15 screenshots each, as eight agents share
   one machine.
2. Round 1, `critique.md` under 900 words: who I am, what I tried (3 to 5 tasks), findings tagged P1 to P3 with
   evidence, five ranked proposals with effort and a check, a view on the owner's inspiration.
3. Round 2, `rebuttal.md`: three proposals opposed, three supported, a position on the contested questions, one
   challenge to a named critic.
4. Round 3, `objections.md`: a verdict on the coordinator's draft plan and at most two blocking objections.
5. The plan resolves every blocking objection and records the panel in the repo (`review-panel/`), with screenshots
   git-ignored. "Do not invent features the app does not have; check before you claim."

### C. A second opinion from another model

"Use Codex to get a second opinion" (read-only review) and "you and codex at the same time criticize the ui/ux and
suggest better design(s)". Give both the same brief, merge the findings into one list, mark which agent found what,
and say where they disagree. A different model finds different things.

### D. An adversarial review of another agent's work

The user's brief for reviewing another AI's PR: it "ran ten self-check passes", and the previous one "still needed
modifications after your check, so I want real bugs, not reassurance. Do not fix anything yet: report findings with
reproduction steps, sorted by severity, and say exactly what you ran". Then "Fix all of them", in a new branch. The
review of the hand-control PR found real races (a camera left live after Exit) that ten self-checks had missed.
