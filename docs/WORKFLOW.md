# How we'd like you to work

We build features with a deliberate, spec-first AI-coding flow. You don't have to
follow it dogmatically, but we'll be looking for these stages. Phases marked
*optional* can be skipped if the task doesn't need them.

| Stage | What it is |
|-------|------------|
| **Idea** | You have a feature/refactor in mind (here: the client brief). |
| **Research** *(optional)* | If execution needs a tricky "explore" phase, cache findings in a `research.md`. |
| **Prototype** *(optional)* | Hash an idea out in code for early feedback; keep assets you can reuse later. |
| **PRD** | A markdown file describing the **destination** — problem, solution, user stories, implementation & testing notes. |
| **Kanban** | Turn the PRD into individual **tickets with blocking relationships** (vertical slices, not horizontal layers). |
| **Implementation** | Run a coding agent in a loop to execute the tickets. |
| **QA / Code Review** | A QA plan for a human to verify the completed work. |

This session is run in two parts:

- **Part 1 — Feature design:** Idea → (Research / Prototype) → **PRD** → **Kanban**.
  We'll align with you and review your spec & tickets *before* you write feature code.
- **Part 2 — Implementation & QA:** build at least the first slice with the agent,
  reviewing the code as you go, then sketch a QA plan.

**You do not need to know any particular Claude Code features for this.** Plain
chat or plan mode is totally fine. There are optional helper skills in
`.claude/skills/` (`grill-me`, `write-prd`, `plan-to-kanban`) you *may* use,
extend, or completely ignore — they're a convenience, not a requirement. Use
whatever workflow you actually use day to day. We care about the thinking
(clarify → decide the goal → build a slice → review the code), not the tooling.
