---
name: mtt-class-copilotskillingkit
description: |
  Generates a complete, industry-specific Microsoft Copilot Skilling Kit for trainers: ONE connected
  business storyline across the Microsoft 365 apps you pick (Copilot Chat, Word, Excel, Outlook,
  PowerPoint, Cowork, Agent Builder). Each chosen app gets a trainer script, ROI narrative, demo
  prompts, and facilitation notes. Collects industry, focus area,
  skill level, customer, and which apps to include, then delivers a single HTML kit.
  Use when the user asks to "create a Copilot skilling kit", "build a skilling kit", "generate a trainer
  demo kit", "make an industry Copilot demo", "build a Copilot class/training kit", "skilling kit for
  <industry>/<customer>", or types "/mtt-class-copilotskillingkit".
  Do NOT use for: a single presentation deck (use pptx), a course syllabus mapped to MOC/MS Learn modules
  (use content-syllabus-generator), a curated/ILT content deck (use mtt-custom-content or
  mtt-curated-content), or a Copilot rollout & adoption plan (use skilling-plan).
cowork:
  category: writing
  icon: HatGraduation
  pluginTitleId: T_e3d1011e-1c30-6ce6-425c-cce8e6047de8
  publishedAt: "2026-08-03T08:40:26Z"
---

# MTT Class — Copilot Skilling Kit

## Overview

Builds a trainer-ready **Copilot Skilling Kit**: a cohesive, industry-specific enablement package a technical
trainer can walk a class through end to end. The whole kit follows **one business story** for **one customer**,
so every app section advances the same scenario — the Excel prompt cleans the file the Copilot Chat prompt
referenced, the Outlook prompt sends the summary the Word prompt drafted, and so on. Output is a single
self-contained **HTML** file in `output/` (open in any browser, print, or share), covering only the M365 apps
the trainer selects, plus a short inline summary.

## When to Use

- "Create a Copilot skilling kit for healthcare / financial services / manufacturing…"
- "Build a trainer demo kit for <customer>."
- "Make an industry Copilot demo for my class — intermediate level."
- "Generate a skilling kit: retail, store operations focus, for Contoso — just Word, Excel and Outlook."
- User types `/mtt-class-copilotskillingkit`.

## When NOT to Use

- A single slide deck / presentation → use **pptx**.
- A course syllabus mapping objectives to MOC / MS Learn modules → use **content-syllabus-generator**.
- A curated or from-Learn ILT content deck → use **mtt-curated-content** / **mtt-custom-content**.
- A Copilot rollout, adoption, or Skilling Engagement Plan (SEP) deck → use **skilling-plan**.
- Managing/creating skills themselves → use **skills**.

## Quick Start

```
User: "Build a Copilot skilling kit — healthcare, intermediate, for Contoso Health, Chat + Word + Excel."
1. Inputs present (industry, level, customer, apps) → skip the card, go straight to build.
2. Decide real vs. fictional customer (Step 2). "Contoso" is fictional → invent freely, label it.
3. Write ONE storyline: a Contoso Health nurse, a busy shift, the file Contoso_Visit_Notes_July.xlsx.
4. Build sections ONLY for the chosen apps (Chat, Word, Excel): trainer script + ROI + 3-5 prompt cards each.
5. Compute ROI with a code tool; deliver a self-contained .html kit to output/; show a short inline summary.

User: "Make a skilling kit."   (nothing specified)
→ Present ONE core-AskUserQuestion card: Industry + Skill level + Customer + which M365 apps, then build.
```

## Inputs (collect these first)

| Input | Required | Notes |
|-------|----------|-------|
| **Industry** | Yes | One of the 8 in `references/kit-blueprint.md` (or "Other" + a name). Unlocks default focus areas. |
| **Skill level** | Yes | Beginner (copy-paste wins) · Intermediate (across apps + files) · Advanced (chain prompts, build narratives). |
| **Customer / organization** | Yes | Drives the storyline. Determine real vs. fictional (see Step 2). |
| **M365 apps to include** | Yes (defaultable) | Which apps to build prompts for — any of Copilot Chat, Word, Excel, Outlook, PowerPoint, Cowork, Agent Builder. **Default: all 7.** Only the selected apps get a section — never generate the unselected ones. |
| **Focus areas** | Yes (defaultable) | 1-3 areas. If omitted, default to the industry's top 3 from the blueprint. |
| **Role / audience** | Optional | e.g. "Claims adjuster", "Store manager", "Nurse". Sharpens prompt voice. |
| **Tone** | Optional | Default / Formal / Conversational. |
| **Top challenges** | Optional | One per line — the pains the prompts should visibly relieve. |

## Workflow

### Step 0 — Decide: reuse an existing demo or create new
Before anything else, load [references/reuse-decision.md](references/reuse-decision.md) and follow it: check
the live CSD Skilling Asia Learning Hub repo in the browser, summarize up to 2 matching demos and ask the user
to confirm reuse.
- **Reuse** → follow [references/convert-existing-demo.md](references/convert-existing-demo.md)
  (**Convert existing demo kit**), then end. Skip Steps 1-5.
- **Create new** → confirm scoping (Step 1), auto-pick a customer name from `assets/companies.csv` if asked,
  let the user choose between 2 generated use cases, then run **Create new demo kit** (Steps 2-5).

### Step 1 — Collect inputs (don't ask what you can infer)
1. Read the user's request first. If they already named the **industry**, **customer**, **skill level**,
   **apps**, or **focus areas**, treat those as answered.
2. For anything essential still missing, present **one** input card via `core-AskUserQuestion` (Cowork renders
   it as a selectable card). Batch the missing fields into a single card — typically **Industry**, **Skill
   level**, **Customer/organization**, and **which M365 apps to include**. For the apps question use a
   `multiSelect`; because the card allows at most 4 options, offer sensible **bundles** — e.g. "All 7 apps",
   "Core 4 (Chat · Word · Excel · Outlook)", "Docs & comms (Chat · Word · Outlook · PowerPoint)" — and let
   "Other" take an exact custom list. Offer the 8 industries + 3 skill levels as options; use "Other" for a
   free-text customer name. Never ask a field the request already answered; never block on optional fields —
   default focus areas from the blueprint and proceed.
3. If the industry is known but focus areas aren't, either default to the blueprint's top 3 or offer them as a
   `multiSelect` question on the same card. If apps aren't specified and you don't ask, **default to all 7**.

<!-- Steps 2-5 below are the "Create new demo kit" path referenced in references/reuse-decision.md. -->

### Step 2 — Real vs. fictional customer (decide before writing anything)
- **Real, identifiable organization** (e.g. a well-known company or one the user clearly means as real):
  frame **all** facilitation notes and demo prompts around **that** customer by name, and tailor the scenario
  to their industry context. **Never fabricate confidential or specific facts** about them (financials,
  named employees, internal systems, private metrics). Keep the scenario plausible and generic-but-branded —
  use `[bracketed placeholders]` for any figure you can't ground, and label ROI as an illustrative estimate.
  If real, current context would strengthen the kit, you may `m365_search-SearchM365` / `web_search` first —
  but only assert what a source returns.
- **Fictional / placeholder / no name given**: invent a clearly fictional company + persona for the story and
  say so once in the kit ("*Fictional scenario for training.*"). You may use realistic invented data freely.

### Step 3 — Build the connected storyline (the spine)
Before any prompts, write the **business storyline**: a short scenario (customer, the persona, a busy real-world
moment, the friction) that every later prompt plugs into. Name the **sample artifacts** the story revolves around
(e.g. `<Customer>_<Thing>_<Month>.xlsx`, a policy PDF, an inbox thread) — these names must be reused verbatim by
the prompts that reference them, so the demo flows as one continuous narrative. Make sure the story still holds
together with only the selected apps in play.

### Step 4 — Generate per-app content (SELECTED apps only)
For **each selected** app — in the canonical order Copilot Chat → Word → Excel → Outlook → PowerPoint → Cowork →
Agent Builder (skip any the trainer didn't choose) — produce, per the anatomy in `references/kit-blueprint.md`:
- a **Trainer Script + ROI narrative** (2-3 short paragraphs in the trainer's voice, ending in a labelled ROI
  estimate), and
- **3-5 demo prompt cards**, each with: a title, the skill-level badge, the **verbatim copy-paste prompt**, an
  **"Aha moment"** one-liner, a **time-saved** estimate, tags, and the **sample file** it uses.
Keep every prompt on-story and calibrated to the chosen skill level. Compute every ROI/aggregate number with a
code tool (do not do arithmetic by hand) using the ROI model in the blueprint, and label all figures
"illustrative estimate — assumes X min/task, Y/day, Z people, $R/hr loaded." **Emit sections only for selected
apps — no empty placeholders for the rest**, and base the overall ROI on the selected apps' savings.

### Step 5 — Assemble the facilitation kit & deliver
1. Add the top-level **Business storyline**, **Trainer narrative** (how to run the session), overall **ROI
   narrative**, and closing **Facilitation notes** (setup checklist, timing, sample-file list, common pitfalls,
   debrief questions).
2. Build the deliverable as a **single self-contained HTML file** (invoke the **html** skill; inline CSS, no
   external assets so it opens/prints/shares cleanly; save to `output/` via the artifact tools). Give it a clean
   layout: a header, tab or anchor-link nav across the **selected** apps, and one styled "card" per prompt (with
   the prompt in a copy-friendly monospace block). Optionally also generate the 1-2 key **sample data files** the
   prompts reference (e.g. the Excel workbook) so the demos actually run.
3. Confirm the file exists (`Glob output/**/*.html`) before telling the user it's ready.
4. Show a brief inline summary — customer, industry, skill level, which apps were included, headline ROI
   estimate. A `render_ui` preview (e.g. a tab per selected app) is a nice optional extra. Do not paste the
   whole kit into chat.

## Output format

- **Format:** a single self-contained **HTML** file (`.html`) — inline CSS, no external assets, safe to open in
  a browser, print, or email. **Tone:** trainer's speaking voice, warm and practical. **Length:** scales with
  skill level, focus-area count, and how many apps were selected. **Structure:** the fixed section order below;
  every prompt card uses the fixed card layout from the blueprint (title + level badge, the prompt in a
  copy-friendly code block, "Aha moment", time saved, tags, sample file).
- **Primary:** `output/<Customer>-<Industry>-Copilot-Skilling-Kit.html` containing, in order: Cover/summary →
  Business storyline → Trainer narrative → ROI narrative → one section per **selected** app (canonical order:
  Copilot Chat, Word, Excel, Outlook, PowerPoint, Cowork, Agent Builder — unselected apps omitted) → Facilitation
  notes → Sample-files appendix. Include simple nav (tabs or anchor links) across the selected apps.
- **Optional:** key sample data file(s) in `output/`; an inline `render_ui` preview.

## Guardrails

- **One story, not a prompt dump.** Every prompt must reference the same customer, persona, and sample
  artifacts. If a prompt could be lifted into any other kit unchanged, rewrite it to sit inside the story.
- **Only the selected apps.** Generate sections for exactly the M365 apps the trainer chose — default to all 7
  only when they didn't choose. Never emit empty placeholder sections for unselected apps.
- **Never fabricate facts about a real customer** — no invented financials, headcounts, employee names, or
  internal systems. Use `[placeholders]` and label estimates. For fictional customers, invent freely but say so.
- **ROI figures are illustrative estimates**, always shown with their assumptions, and always computed with a
  code tool — never asserted as measured customer savings.
- **Match the skill level:** Beginner = single copy-paste wins; Intermediate = across apps + attached files;
  Advanced = chained/multi-step prompts and narrative building.
- **Deliver the file.** The kit is a file deliverable — it is not satisfied by an inline summary or a card.
  Confirm `output/` contains the `.html` file before reporting done.
- If an essential input can't be resolved (industry or customer), ask **once** via `core-AskUserQuestion`; never
  guess an industry from thin air.

## Reference

- [references/reuse-decision.md](references/reuse-decision.md) — whether to reuse an existing repo demo or
  create new (Step 0).
- [references/convert-existing-demo.md](references/convert-existing-demo.md) — converting a reused demo:
  keep its synthetic data, convert its README.md with `assets/use_case_doc_template.md`.

Full industry → focus-area catalog, the per-app prompt-card anatomy, the ROI model, and skill-level calibration
live in [references/kit-blueprint.md](references/kit-blueprint.md). Load it at Step 3.
