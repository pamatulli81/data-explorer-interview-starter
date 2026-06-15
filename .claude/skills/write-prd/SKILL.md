---
name: write-prd
description: Summarise the shared understanding into a destination PRD with user stories and implementation/testing notes.
---

Write a Product Requirements Document — the **destination** for this work — to
`docs/prd-<feature>.md`. Base it on our discussion so far (and the codebase).

Structure:

1. **Problem** — the user's problem, in their terms.
2. **Solution** — the approach, briefly.
3. **User stories** — concrete, testable statements of behaviour.
4. **Implementation notes** — which modules you expect to touch; key decisions
   (e.g. where the maths lives, how the chart is rendered, what each axis means,
   how teams are aggregated and where the quadrant boundaries are drawn).
5. **Testing notes** — what proves it works (incl. a known-reference check for any maths).

Before writing, propose the set of modules you expect to modify and let me
confirm. Keep the code in mind — this is not "specs-to-code"; the code stays the
battleground.
