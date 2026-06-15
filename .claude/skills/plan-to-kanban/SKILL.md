---
name: plan-to-kanban
description: Split a PRD into individual tickets with blocking relationships, sliced vertically.
---

Turn the PRD into a small Kanban of individual tickets under `docs/tickets/`.

Rules:

- Each ticket is a **thin vertical slice** that crosses every layer it needs
  (data → maths → chart → UI) and ends in something visible/testable.
  **Do not** slice horizontally (all data, then all UI) — that delays feedback
  until the end.
- State each ticket's **blocking relationships** (what must land first).
- Mark each ticket **human-in-the-loop** or **AFK** (can an agent run it
  unattended once specced?).
- Keep each ticket small enough to implement in one focused agent session
  (the "smart zone") — don't let a single ticket balloon.

Present the board for review before implementation starts.
