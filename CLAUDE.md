# CLAUDE.md — Foundry Data Explorer

Conventions for this repo. Follow them in everything you generate.

## Stack
- React 18 + TypeScript **strict**. No `any`, no `as` casts.
- Vite. Charts via ECharts (`echarts-for-react`).

## Architecture rules
- **Statistics / maths live in `src/lib/` as pure, testable functions** — never
  inside a React component. A component may import and call them, not contain them.
  (Any summarising, reshaping or maths over the data counts — keep it out of the component.)
- **Derive state, don't store it.** Compute values with `useMemo`; reach for
  `useState`/`useEffect` only for genuinely external or user-driven state.
- Type your data shapes. The dataset type is `MatchRow` in `src/data/loadData.ts`.

## Visualization rules
- The dataset is ~50k per-match rows and can grow to millions. Any scatter series
  over ~2k points must use ECharts' large-mode (`large: true`).
- There's no magic toggle for the view you want — you compose charts from plain
  ECharts options, and if the data needs reshaping or summarising first, that's
  your code to write.
- Any expensive derived data (reshaping or summarising the 50k rows) is real work
  — compute it in `useMemo`, not on every render.

## Definition of done
- `npm run tsc` passes (zero errors).
- The feature is visible and works in `npm run dev`.

## Source of truth
- The product spec is whatever PRD you create under `docs/` for this task. If
  code and the PRD disagree, fix one deliberately — don't let them silently drift.
