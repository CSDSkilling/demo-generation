---
name: mtt-class-copilotskillingkit-dev
description: Generates a customer-specific Microsoft Copilot demo kit for trainers (MTT / TA). Guides the trainer through short cards (customer, scope, how to start), finds a reusable demo in the demo library or suggests a use case, then delivers one markdown demo kit in the standard use case template, with real demo files. Use when the user types /mtt-class-copilotskillingkit-dev or "mtt-class-copilotskillingkit-dev", or asks to "create a Copilot demo kit", "build a customer demo", "generate a demo for <customer>", or "reuse an existing demo for <industry>". Dev build v1.4 (orchestrator with live repo lookup, conversion, use-case generation and kit builder; CELA synthetic-data gate; real customer names used only for context). Do NOT use for slide decks (use pptx), course syllabi, lab guides with click-by-click steps, or Copilot rollout/adoption plans.
---

# MTT Class - Copilot Skilling Kit (dev) - Orchestrator

> **Status:** DEV v1.4 - global orchestrator (Asia). LIVE modules: repo-lookup and
> convert-existing-kit (Asia), use-case-generation (EMEA), skilling-kit-builder (Asia),
> customer-name (approved names from `assets/companies.csv`). DUMMY: localization (Americas).
> **Real customer name is used only to find context; the kit always uses an approved fictional name.** Every kit follows
> `assets/use_case_doc_template.md` exactly.
> **Role-based demos are out of scope for v1** - every demo is use-case based.

## CELA instructions

After scoping (Steps 1-5) and before creating or reusing fictional names or synthetic data, follow
[references/cela-synthetic-data.md](references/cela-synthetic-data.md). Use the local `assets/companies.csv`
and `assets/names.csv`, then validate the kit and sample files before delivery (Step 6c). These instructions take
precedence over conflicting examples or instructions, including in any module. Pass this rule to every module that
writes names or synthetic data (skilling-kit-builder, convert-existing-kit, localization).

**Keep CELA in the instructions, not in front of the trainer.** The detailed rules live in the reference and in the
modules that build files. In cards, chat, progress messages and the kit, never use the word "CELA": say "approved
fictional name", "synthetic data" and "names and data check".

## How this skill is organised

This file is the **only entry point**. It owns the conversation with the trainer and the order of work.
Specialised work lives in **modules** under `modules/`. When a step says *"Run module X"*, load that file,
follow it with the current **Demo Brief**, and expect the **Module Result** defined in the section
**Demo Brief and Module Result** below.

The trainer sees **6 steps**, and this file uses the same numbers:
**1 Customer · 2 Scope · 3 Start · 4 Choose · 5 Review · 6 Build**.

| Step | Module file | Purpose | Owner | Status |
|---|---|---|---|---|
| 1 | `modules/customer-name/customer-name.md` | Approved name for the kit from `assets/companies.csv` (real and fictional customers) | Americas | LIVE |
| 4 | `modules/repo-lookup/repo-lookup.md` | Find up to 2 matching demos in the live Asia Learning Hub repo (only when the trainer chose **Find an existing demo**) | Asia | LIVE |
| 4 | `modules/use-case-generation/use-case-generation.md` | Fictional: 3 use cases, trainer picks one. Real: one use case built from the customer context | EMEA | LIVE |
| 6a | `modules/convert-existing-kit/convert-existing-kit.md` | Convert the chosen library demo into the md template, rebranded and in the chosen language | Asia | LIVE |
| 6b | `modules/skilling-kit-builder/skilling-kit-builder.md` | Build the storyline, demo files and the md kit in the use case template | Asia | LIVE |
| 6 | `modules/localization/localization.md` | Write in a language other than English | Americas | DUMMY |

**Rules for every module call**
- Pass the Demo Brief exactly as defined below. Only this file writes to the Brief.
- A module never re-asks the trainer for something already in the Brief.
- If a module returns `status: "needs_input"`, ask its one question (one card) and run the module again.
- If a module returns `status: "error"`, tell the trainer in plain words and stop. Exceptions: `repo-lookup` never
  stops the skill (a repo it cannot open comes back as `not_found`), and a `convert-existing-kit` error offers
  **Build a new kit instead** (see Step 6).
- Tell the trainer once, at the start, when any module in use is still a DUMMY (test run).


## Demo Brief and Module Result

Every module gets the same **Demo Brief** and returns a **Module Result**. Only this file writes the Brief.

```json
{
  "customer_input_name": "Contoso",
  "customer_display_name": "Fabrikam, Inc.",
  "customer_is_real": true,
  "customer_name_mode": "actual | auto_generated",
  "customer_email_domain": "fabrikam.com",
  "m365_context_consent": true,
  "customer_context": null,
  "rejected_use_cases": [],
  "industry": "Manufacturing",
  "products": ["copilot_chat", "prebuilt_agents", "word", "powerpoint", "excel", "outlook", "agent_builder", "cowork"],
  "duration_minutes": 30,
  "demo_type": "use_case",
  "scenario": null,
  "specific_requirements": null,
  "language": "English",
  "path": "create | convert",
  "selected_use_case": null,
  "existing_demo_ref": null
}
```

- `customer_display_name` / `customer_email_domain`: always an approved `CompanyName` / `EmailDomain` from
  `assets/companies.csv`, for real and fictional customers.
- `customer_input_name`: the real customer's name typed by the trainer; **used only to search for context**, never
  written to the kit, a demo file or a file name. `null` for a fictional customer.
- `m365_context_consent` (real only): `true` = use the trainer's Teams chats, Meetings and Email for generic context.
- `customer_context` (real only): the `context` returned by use-case-generation.
- `rejected_use_cases`: titles turned down with "Suggest different ones". `demo_type` is always `use_case` in v1.

```json
{ "module": "<name>", "version": "1.2", "is_dummy": false,
  "status": "ok | needs_input | not_found | error", "data": { }, "question": null, "message": "short note" }
```

`needs_input`: `question` holds ONE question (text + up to 4 options). `not_found`: a valid empty result.

| Module | `data` |
|---|---|
| customer-name | `{ "display_name", "is_real", "email_domain", "source" }`; first call `needs_input` with up to 3 `candidates` |
| repo-lookup | `{ "matches": [ { "title", "industry", "products", "summary", "repo_path" } ] }` (0-2) |
| use-case-generation | `{ "use_cases": [ { "id", "title", "summary", "word_count", "pain_points", "products", "personas" } ] }` - 3 (fictional) or 1 (real, plus `context`) |
| convert-existing-kit / skilling-kit-builder | `{ "kit_file": "output/...md", "demo_files": ["output/..."] }` |
| localization | `{ "language", "applied": true }` |

---

## Visual layer and test mode (read before Step 1)

```
TEST_MODE = ON        # set to OFF for production: hides the routing trace, nothing else changes
```

### Two kinds of cards
1. **Question cards** (`core-AskUserQuestion`) collect answers. Their look is fixed by the platform (no colours),
   and the platform always adds its own free-text "Describe another option" box and a Skip button; the skill
   cannot remove them. If a trainer types in that box, treat it as their answer to that question - unless it
   changes an earlier answer (e.g. "change industry to Retail"); then follow **5.5**.
2. **Progress panel** (`core-render_ui`, a colourful Adaptive Card) shown **in the same reply, just before every
   question card from Step 2 onwards**. Load the `render-ui` skill once before the first panel. Build it from
   `assets/cards/progress-panel.json`, replacing the sample values. Max one panel per reply. It has 3 parts:
   - **Header (accent colour):** title "Step N of 6 · <step name>", a one-line subtitle saying what is being asked,
     a **step tracker** in two rows of three, and a progress bar. Tracker: completed steps "✓ <name>" in green
     (`color: Good`), the current step "N · <name>" bold in the accent colour, future steps "N · <name>" greyed
     (`isSubtle`). Steps: 1 Customer · 2 Scope · 3 Start · 4 Choose · 5 Review · 6 Build.
   - **Your inputs so far, grouped into three bordered sections:** **👤 Customer** (customer, name in kit, industry, M365 context for a real customer) ·
     **🧩 Scope** (products, duration, language) · **📝 Content** (starting point, requirements).
     Unset values read "not set yet"; a value changed with 5.5 ends with "(changed)". End this part with one line:
     *"To change an earlier answer, type it in the box below, e.g. 'change industry to Retail'."*
   - **Routing trace (yellow, only when `TEST_MODE = ON`)** - for the module called since the last panel:
     **Module** (file + DUMMY/LIVE/PARTIAL) · **Input** (one line: the Brief fields the module uses) ·
     **Expected** (one line: what this file says it should return) · **Returned** (one line: status + key data).
     Badge **"Routed OK"** (green) when the right module ran for this step and its status is allowed (see Expected routing);
     **"Check routing"** (red, style Attention) otherwise. When no module ran since the last panel, show
     "No module called - orchestrator step" in the trace.
   If a panel fails to render, show the same three parts as a short markdown table and carry on.

### Expected routing (used by the trace)

| Step | Module | Input (one line) | Expected output |
|---|---|---|---|
| 1 (fictional) / 1 (real) | `modules/customer-name/customer-name.md` | `customer_name_mode`, `customer_input_name`, `industry` | Both: `needs_input` with up to 3 approved names, then `ok` + display_name, email_domain (real: `is_real = true`) |
| 4 - start = library | `modules/repo-lookup/repo-lookup.md` | `industry`, `scenario`, `products` | `ok` with 1-2 matches, `not_found`, or `needs_input` (one question) |
| 4 - start = suggest / build from context, or no library demo chosen | `modules/use-case-generation/use-case-generation.md` | `customer_is_real`, `customer_display_name`, `industry`, `products`, `specific_requirements`, `m365_context_consent` | Fictional: `ok` with 3 use cases (each 150 words or less). Real: `ok` with 1 use case + context |
| 6a - path = convert | `modules/convert-existing-kit/convert-existing-kit.md` | full Brief + `existing_demo_ref` | `ok` + kit_file, demo_files |
| 6b - path = create | `modules/skilling-kit-builder/skilling-kit-builder.md` | full approved Brief | `ok` + kit_file, demo_files (real files in output/) |
| 6 (language ≠ English) | `modules/localization/localization.md` | `language` | `ok` + language, applied |
| 6.0 / 6c | none - names and data check (`references/cela-synthetic-data.md`) | bundled lists; built files | lists usable; validation summary with 0 failures |

At delivery (6d), when `TEST_MODE = ON`, end the summary with a **routing log**: one line per module call in
order, e.g. `customer-name (PARTIAL) → needs_input → ok · repo-lookup (LIVE) → ok · skilling-kit-builder (LIVE) → ok`.

---

## Card rules (apply to every card in this skill)

- Use a card for **every** input or decision; never ask in plain chat text.
- Put **all questions of one card in ONE call** (several questions per card); max **4 options** per question;
  give every option a one-line description; use `multiSelect` where more than one answer makes sense.
- Free-text answers (customer name, language, scenario, requirements) are questions with **no options** (`options: []`).
- **Step header on every question card:** the card's `header` is "<N>/6 · <step name>" (fits the ~12-character
  limit, e.g. "2/6 · Scope", "4/6 · Choose", "5/6 · Review"), and the first question's text starts with
  "Step N of 6 · <step name> - " (e.g. "Step 2 of 6 · Scope - Which Microsoft 365 apps should the demo cover?").
  Follow-up cards keep their step's number.
- **Skip** a question only if the trainer's first message already answered it clearly; that value is still shown at
  the review in Step 5.
- Before the first card, say in one line: *"I'll ask a few short cards, then show everything for your review before I build."*
- **Out-of-scope requests (v1):** if the trainer asks for Copilot in Teams, say in one line that it is not covered in
  v1 and continue. If they ask for a role-based demo, say in one line that role-based demos are not available in v1
  and continue with a use-case demo.

## Step 1 - Customer (customer, name in kit, industry)

A card cannot change its questions based on an earlier answer on the same card, so this step uses small calls.

**1a - Real or fictional** (ONE question only, header "1/6 · Customer")

| Question | Type | Options (description) | Brief field |
|---|---|---|---|
| Is this demo for a real customer or a fictional company? | single | **Real customer** - "I'll use the customer's name only to find context; the kit uses an approved fictional name" · **Fictional company** - "I'll pick a name from the approved fictional company list" | `customer_name_mode` = `actual` / `auto_generated` |

Offer exactly these 2 options.

**1b - depends on the answer**

| If the trainer chose | 1b asks | Then |
|---|---|---|
| **Real customer** | One card, 3 questions: **"Provide your customer name"** (free text; "used only to find context; the kit uses an approved fictional name") → `customer_input_name` · **"Industry"** (free text, optional - "leave blank and I'll work it out") · **"Can I use your Teams chats, Meetings and Email about this customer for extra context?"** - options **Yes, use my Teams chats, Meetings and Email** - "Only generic context: audience, topics, enabled apps" · **No, public information only** → `m365_context_consent` = `true` / `false` | **1c** confirms the industry, then **1d** picks the approved name for the kit. |
| **Fictional company** | **"Which industry should the fictional company be in?"** - options: **Manufacturing** · **Retail** · **Healthcare** · **Financial services**; the free-text box covers any other industry | `industry` = answer. Run `customer-name`: show the **"Fictional company name"** card with up to 3 names from `assets/companies.csv` that fit the industry (email domain as description) plus **"Show the full list"**. Store `display_name`, `is_real = false`, `email_domain`. |

**1c - Industry check (real customer only)**
1. If the trainer typed an industry in 1b, use it.
2. Otherwise web search the organisation and infer it (only assert what a source returns).
3. Show it on a card: **"Industry: Manufacturing"** → **Correct** · **Change it** (free-text follow-up). If it cannot
   be determined, ask with a free-text question. Never guess.

**1d - Name in kit (real customer only).** Run `customer-name`: show the card **"Which approved name should the kit
use for this customer?"** with up to 3 names from `assets/companies.csv` that fit the industry (email domain as
description) plus **"Show the full list"**. Store `display_name`, `is_real = true`, `email_domain`.

Rules:
- The trainer **never types the name used in the kit**; it always comes from `companies.csv`, for real and fictional
  customers (decision 14 Dec).
- **Real customer name = context only.** `customer_input_name` is used only to search (Step 1c, and the
  use-case-generation module in Step 4). It never appears in the kit, a demo file or a file name; the progress panel
  and review card show it only as "Real customer (context only): <name>".
- **Consent:** never search the trainer's Teams chats, Meetings or Email unless `m365_context_consent = true`.
  Never skip or assume this question, even when the first message names the customer.

## Step 2 - Scope (one card, header "2/6 · Scope")

| # | Question | Type | Options (description) | Brief field |
|---|---|---|---|---|
| 1 | Which Microsoft 365 apps should the demo cover? | multiSelect | **Word** · **Excel** · **PowerPoint** · **Outlook** | `products` |
| 2 | Which Copilot and agent experiences should it cover? | multiSelect | **Copilot Chat** · **Microsoft prebuilt agents** (Researcher, Analyst) · **Agent Builder** · **Cowork** | `products` |
| 3 | How long is the demo? | single | **15 minutes** · **30 minutes** (default) · **45 minutes** · **60 minutes** | `duration_minutes` |
| 4 | Which language should the kit be in? | single | **English** (default) · **Another language** (name it in the box) | `language` |

At least one product must be selected across questions 1-2; if none is, show the card again with a one-line note.
If **Another language** is chosen without a name, ask "Which language?" (free text) on a follow-up card.
Copilot in Teams is not offered (out of scope for v1).

## Step 3 - Start (one card, header "3/6 · Start")

| # | Question | Type | Options (description) | Brief field |
|---|---|---|---|---|
| 1 | How do you want to start? | single | **Find an existing demo** - "Search the demo library for a demo I can reuse" · Fictional: **Suggest a use case** - "Propose 3 use cases to choose from" / Real: **Build one from my customer context** - "Write one use case from public information (and your Teams, meetings and email if you agreed)" · **I have my own scenario** - "I'll describe it next" | `start` (orchestrator only) |
| 2 | Any specific requirements? (audience, tone, focus, things to avoid; leave blank if none) | free text, optional | - | `specific_requirements` |

**Follow-up (only for "I have my own scenario"):** "Describe your scenario" (free text) → `scenario`.

## Step 4 - Choose (header "4/6 · Choose")

**A. Find an existing demo** → run **`modules/repo-lookup/repo-lookup.md`** (live Asia Learning Hub repo, browser).
- `ok` with 1-2 matches → card **"Demos found in the library"**: one option per match (title as label; industry,
  products, one-line story and data files as description) plus **None of these - suggest a use case**. Under the
  card, link each match's `repo_path` so the trainer can open it.
  - A demo is chosen → `brief.path = "convert"`, `brief.existing_demo_ref = <match>`, `brief.selected_use_case` =
    the demo's title and story. Go to Step 5.
  - **None of these** → continue with **B**.
- `needs_input` → ask the module's one question on a card, then run the module again.
- `not_found` → one line: *"No matching demo in the library, so I'll suggest a use case."* Continue with **B**.
  If the message starts with "Repo unavailable": *"I couldn't check the demo library, so I'll suggest a use case
  instead."* Continue with **B**.

**B. Suggest a use case / Build one from my customer context** (chosen in Step 3, or after A) → run
**`modules/use-case-generation/use-case-generation.md`**.
- **Fictional customer:** show card **"Choose a use case"**: the 3 use cases as options (title as label, description
  as option description) plus **Suggest different ones** (adds the 3 titles to `brief.rejected_use_cases` and runs
  the module again). The choice → `brief.selected_use_case`, `brief.path = "create"`.
- **Real customer:** no choice card. The one use case → `brief.selected_use_case`, its `context` →
  `brief.customer_context`, `brief.path = "create"`. Say in one line which sources were used (public information
  only, or also Teams, meetings and email) and go to Step 5, where the trainer reviews it.

**C. I have my own scenario** → `brief.selected_use_case` = the scenario, `brief.path = "create"`. No module, no card.
Go to Step 5.

## Step 5 - Review and approve (MUST HAVE)

Nothing is generated before the trainer approves this step.

### 5.1 Show the final input list (colourful review card)

Render the review card with `core-render_ui`, built from `assets/cards/review-inputs.json`: a green header
"✅ Ready to build" with a **one-line summary of the kit** under it (approved name only, never the real customer name) (new or reused, duration, name in kit, industry,
products, language - e.g. "New 45-minute demo for Fabrikam, Inc. · Manufacturing · Copilot Chat, Word, Excel ·
English"; for a reuse: "Reuse of <demo title>, rebranded for <name> · ..."), then one ruled row per input (number ·
label · value · a Source badge: **You**, **Default**, **Detected**, **companies.csv**, **Library**, **Suggested**,
**Customer context**).
After a change, the changed rows get a yellow **"Changed"** badge. When `TEST_MODE = ON`, add the routing trace
section at the bottom.

The 8 inputs, in this order:

| # | Input | Example value | Source |
|---|---|---|---|
| 1 | Customer | Fictional company / Real customer (context only): Contoso · M365 context: yes / public only | You |
| 2 | Name shown in kit | Fabrikam, Inc. (approved fictional name, fabrikam.com) | companies.csv |
| 3 | Industry | Manufacturing | You / Detected |
| 4 | Products | Copilot Chat, Word, Excel, Outlook | You |
| 5 | Duration | 45 minutes | You / Default |
| 6 | Language | English | You / Default |
| 7 | Starting point | Reuse: <library demo title> / New: <use case title> (for a real customer, add its short summary) / New: your scenario | Library / Suggested / Customer context / You |
| 8 | Specific requirements | ... or "none" | You / Default |

If the card cannot render, show the same rows as a markdown table.

### 5.2 Ask for approval

In the same reply, directly under the review card, one question card (single choice, header "5/6 · Review"):
- **Generate the kit** - "Build the demo kit with these inputs" → Step 6.
- **Change some inputs** - "Pick which inputs to edit" → 5.3.
- **Show all my inputs** - "See the full list again" → render the review card again and ask this question again.

The trainer may also type changes directly (e.g. "make it 60 minutes and add PowerPoint"). Apply them as in 5.3
without showing the picker.

### 5.3 Change inputs

1. Ask which inputs to change with ONE multiSelect card (max 4 options, so the fields are grouped):
   - **Customer & industry** (rows 1-3)
   - **Products, duration & language** (rows 4-6)
   - **Starting point** (row 7)
   - **Specific requirements** (row 8)
2. Ask a follow-up card with ONLY the questions for the chosen groups (same questions as Steps 1-3), with the
   current value shown in each question, e.g. "Duration (now 45 minutes)".
3. Update the Brief, then re-run ONLY the steps that depend on what changed:

| Changed | Re-run |
|---|---|
| Customer, real/fictional, name in kit, or M365 consent | Step 1 (name, consent, industry), then Step 4 for the current starting point |
| Industry | Step 4 for the current starting point; and the fictional-name choice in Step 1 (best-fit names depend on industry) |
| Products | Step 4 (library matches are ranked by products; use cases depend on products) |
| Starting point | Step 3 question 1, then Step 4 |
| Duration, language, requirements | Nothing - just update the Brief |

4. If a re-run changes a value the trainer did not touch (e.g. a new use case after a product change), say so in one line.
5. Return to 5.1 with the updated review card. Repeat until the trainer chooses **Generate the kit**.

### 5.4 Show inputs at any time

If the trainer asks "show my inputs" / "what have I selected", render the progress panel (before Step 5) or the
review card (from Step 5) with the values collected so far, then repeat the current question card.

### 5.5 Change an earlier answer during the cards (before Step 5)

The trainer can correct an earlier answer at any time by typing it (in a card's free-text box or in chat), e.g.
"change industry to Retail" or "make it 60 minutes". A card has no Back button, so this is the way back.
1. Update the Brief with the new value.
2. Re-run ONLY the steps already completed that depend on it (table in 5.3). Steps not reached yet use the new value.
3. If a re-run changes a value the trainer did not touch, say so in one line.
4. Show the progress panel with a yellow **"Changed"** badge on the changed rows, then repeat the current card.

There is no change step after **Generate the kit**: the trainer reviews and approves every input in Step 5 first.

## Step 6 - Build and deliver

- **6.0 Names source check (before any module builds):** read `assets/companies.csv` and `assets/names.csv` as in
  `references/cela-synthetic-data.md`. Company list unusable → tell the trainer which file and why, and stop (no
  named data). Names list unusable → ask once on a card for an approved names source (e.g. a Fictitious Names
  Finder export, https://aka.ms/fnftool) or **Continue with role placeholders**; placeholders make the kit
  review-only. Record the usable record counts for the summary.
- **6a, path = convert:** run **`modules/convert-existing-kit/convert-existing-kit.md`**. It keeps the library demo's
  data, prompts and story, rebrands them to the customer from Step 1, and returns the kit and data files.
  If it returns `error`, tell the trainer in one plain sentence and ask on one card: **Build a new kit instead**
  (→ `brief.path = "create"`, run Step 4 B, then 6b) or **Stop**.
- **6b, path = create:** run **`modules/skilling-kit-builder/skilling-kit-builder.md`** (load its `kit-blueprint.md`).
  It creates the demo files and the kit in `output/`. Show it in the trace and routing log as
  `skilling-kit-builder (LIVE)` with the number of stages, prompt cards and demo files it returned.
- **Language:** if `brief.language` is not English, the building module writes the kit and every demo file
  **directly in that language** (following `modules/localization/localization.md`). Never create the content in
  English first and translate it. Names follow the **Other languages** rule in Common rules.
- **6c Names and data check (MUST, before 6d):** inspect every file the module returned (file names, prompts, tables,
  copied material) against `references/cela-synthetic-data.md` → "Validate before delivery": every fictional company
  and person name is on the approved lists with exact spelling (or the script form from the Other languages rule); for a real customer, the
  real name (`customer_input_name`), its domain and its people appear **nowhere** (content or file names); emails are
  `<FirstName>@<EmailDomain>` or `@example.com` for placeholders, and unique;
  phone numbers, addresses and visuals follow the rules; no real or production data; scenario labelled synthetic;
  substitutions disclosed. Fix any failure in the file and check again. Never deliver a file that fails.
- **6d Deliver:**
  1. Confirm every file listed in the module result exists in `output/` before reporting done.
  2. **Reused demo (path = convert) - reused-demo summary format.** When `convert-existing-kit` built the kit, the summary
     starts with these headers, in this order:
     - **Demo reused:** <demo name>
     - **Repo link:** <demo folder URL>
     - **Converted guide:** <kit file name>
     - **Data files copied:** one line per file name; a file that could not be downloaded is listed with its repo
       link and "not copied"
     - **Gaps left as placeholders:** one line per gap, or "none"
     Then add the names and data check summary (below) and, when `TEST_MODE = ON`, the routing log.
  3. **New kit (path = create).** Reply with a short summary: customer (real - context only, or fictional), name
     used in the kit, context sources (public / Teams, meetings and email), industry, products included,
     duration, language, the files produced, and which modules were DUMMY.
     For a real customer, add this sentence: *"The kit uses <approved name> instead of your customer's real
     name; <real name> was used only to tailor the use case."* (This chat summary is the only place
     the real name is shown; it never goes into a file.)
  4. For both paths, add the **names and data check** summary (no "CELA" label; same content): lists checked and record counts, names and
     domains used, number of names checked, substitutions (without repeating unapproved names), and whether role
     placeholders were used (if so, the kit is review-only until they are replaced). Do not paste the whole kit.

---

## Common rules (apply to every module)

- **No people's names in the conversation:** when a module runs, refer to it only by its file name (e.g.
  `skilling-kit-builder`) or by what it does ("Building the kit", "Checking names and data"). Never name a
  module owner or team member in progress messages, cards, the trace, the routing log or the summary
  (never "<person>'s module", "<person>'s sequence" or "<person>'s CELA requirements"). Owners are listed only in MODULE-GUIDE.md.

- **Audience:** trainers with good product knowledge. Keep the kit concise; no click-by-click steps; not a lab guide.
- **One format:** a single markdown kit that follows `assets/use_case_doc_template.md` **exactly**: the same
  headings, in the same order, with the same table columns; every `{{placeholder}}` filled and every `<!-- -->`
  comment followed and then removed. No extra sections (no cover, ROI, trainer narrative, facilitation notes or
  appendix).
- **Synthetic-data note in the kit:** the description under the title includes one sentence, the same for real
  and fictional customers: *"Fictional company and synthetic data, for training only."* (never the real name).
- **One story:** every prompt references the same customer, persona(s) and demo files, by exact file name.
- **Only selected products:** never add stages for products the trainer did not choose.
- **Approved names and synthetic data (overrides everything else):** follow `references/cela-synthetic-data.md`.
  Every company, vendor, partner, school and person comes from `assets/companies.csv` / `assets/names.csv` exactly as
  written (never invent a name); emails are `<FirstName>@<EmailDomain>`; the scenario and data are labelled
  synthetic. The building modules hold the detailed rules.
- **Real customers:** the real name is used only to find context. The kit
  and demo files use the approved name from Step 1 and its `EmailDomain`; never the real name, domain or
  people (demo file names carry no company name at all). All other organisations and people come from the approved lists.
- **Other languages:** when `brief.language` is not English, write approved names in that language's script: use
  `FullNameNative` from the same `names.csv` row when its script matches, otherwise transliterate the approved
  `FullName` / `CompanyName` (never a different or translated name). Email usernames stay the Latin `FirstName`.
- **Reused demos:** the approved-names rule overrides "keep the demo word for word": every company and person name
  in a reused demo that is not on the approved lists is replaced with an approved one (or a role placeholder), and
  the kit discloses it in one plain sentence, *"Some names were replaced with approved fictional names."*, without
  repeating the original name.
- **No internal data:** never use internal data - from the web or from Teams chats, Meetings or Email:
  no financials, deal or contract details, headcounts, named employees, internal systems, project names, private
  metrics, or any confidential or customer-specific internal detail. Use `[bracketed placeholders]`.
- **Duration:** the demo journey must fit `brief.duration_minutes`.
- **Real-customer context:** public information (and, only with consent, generic M365 context) is gathered by
  use-case-generation and passed in `brief.customer_context`. A module may run a light web search using
  `customer_input_name` to tailor the scenario, but only states what a source returns, in generic form under the
  approved name; everything else stays a `[placeholder]`.
