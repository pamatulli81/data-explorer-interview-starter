---
name: grill-me
description: Interview the user relentlessly to reach a shared understanding before any planning or code.
---

Interview me relentlessly about every aspect of this request until we reach a
shared understanding of what to build.

- First, explore the codebase (use a sub-agent so you don't burn the main
  context) to ground your questions in what actually exists.
- Walk down each branch of the decision tree, resolving dependencies one by one.
- Ask questions **one at a time.**
- For each question, give your **recommended answer** so I can just confirm.
- Do not produce a plan or write code until I say we're aligned.

Stop when the open decisions are resolved, then summarise the shared
understanding back to me.
