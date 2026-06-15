# Foundry Data Explorer — interview starter (League Quadrant)

A tiny React + TypeScript + Vite + ECharts app that renders a scatter plot of a
~50k-row, Foundry-style dataset (`public/sample.csv`) — every team's per-match
result as points (3 win / 1 draw / 0 loss), home and away. It already runs.

## Setup

```bash
npm install
npm run generate-data   # writes public/sample.csv (only needed if it's missing)
npm run dev             # http://localhost:5180
```

`npm run tsc` type-checks. `npm run build` does a production build.

## Your task

Read **`docs/CLIENT-BRIEF.md`** — a vague request from a data scientist — and
**`docs/WORKFLOW.md`** for how we'd like you to approach it. In short:

1. **Part 1 — Feature design:** align on what's actually being asked, write a
   short **PRD**, and break it into a small **Kanban** of vertically-sliced tickets.
2. **Part 2 — Implementation & QA:** build at least the first slice with Claude
   Code (reviewing the code as you go), then sketch a QA plan.

`CLAUDE.md` holds the conventions we expect any generated code to follow. The
chart to change is `src/Explorer.tsx`; statistics belong in `src/lib/`.

> No special Claude Code knowledge required — plain prompting/plan mode is fine.
> The optional skills in `.claude/skills/` are a convenience, not a requirement.
> We're interested in your thinking, not the tooling.
