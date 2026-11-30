# Copilot Skilling Kit — Blueprint

The catalog, templates, and ROI model that keep every generated kit consistent and on-story.

---

## 1. Industry → focus-area catalog

Each industry has a one-line promise and three default focus areas. If the user names focus areas, use theirs;
otherwise default to these three. "Other" industry → ask for the promise + 3 focus areas or infer sensibly.

| Industry | Promise (trainer hook) | Default focus areas |
|----------|------------------------|---------------------|
| **Healthcare** | Spend more time on patients, less on paperwork. | Patient visit summaries · Care coordination · Compliance & policy |
| **Financial Services** | From analysis to client-ready in minutes. | Client portfolio reviews · Risk & compliance · Market commentary |
| **Manufacturing** | Keep the line moving with less admin. | Shift handover reports · Quality & incident reports · Supplier communications |
| **Retail** | From floor to forecast — faster. | Merchandising plans · Store operations · Regional reporting |
| **Public Sector** | Serve constituents with less red tape. | Constituent responses · Policy briefs · Program reporting |
| **Education** | More time teaching, less time on admin. | Lesson planning · Family communication · Administrative reporting |
| **Professional Services** | Bill more, prep less. | Client deliverables · Engagement summaries · Proposal drafting |
| **Energy & Utilities** | Keep operations and compliance in sync. | Field operations reports · Regulatory compliance · Outage/incident communications |

---

## 2. Skill-level calibration

| Level | Meaning | Prompt style |
|-------|---------|--------------|
| **Beginner** | Build confidence with copy-paste wins. | Single, self-contained prompts. One instruction, one output. No chaining, minimal file dependencies. |
| **Intermediate** | Use Copilot across apps and files. | Prompts reference attached files and hand output to the next app in the story. Light multi-step. |
| **Advanced** | Chain prompts, build narratives. | Multi-step / chained prompts, conditional logic, tone control, and prompts that assemble a full deliverable or agent. |

Tag every prompt card with the level. A kit is mostly its chosen level, but Beginner kits may include 1 "stretch"
Intermediate card, and Advanced kits may open each app with 1 warm-up card.

---

## 3. Kit anatomy (section order in the HTML kit)

1. **Cover / summary** — Customer · Industry · Skill level · Focus areas · App coverage · headline ROI estimate.
   If fictional, state "*Fictional scenario for training.*" once here.
2. **Business storyline** — 1 short scene: customer, persona (name + role), the busy real-world moment, the
   friction. Introduces the **sample artifacts** by exact filename.
3. **Trainer narrative** — how to run the session: sequence, what to show first, how the apps connect.
4. **ROI narrative (overall)** — the aggregate time/cost story for the whole workflow, with assumptions.
5. **Per-app sections** — include ONLY the apps the trainer selected (default all 7), keeping this canonical
   order: Copilot Chat → Word → Excel → Outlook → PowerPoint → Cowork → Agent Builder (omit any unselected app).
   Each section = a **Trainer Script + ROI narrative** then **3-5 prompt cards**.
6. **Facilitation notes** — setup checklist, timing, sample-file list, common pitfalls, debrief questions.
7. **Sample-files appendix** — every artifact the prompts reference, with its columns/contents so a trainer can
   recreate or hand it out.

### 3a. Per-app "Trainer Script + ROI narrative"
2-3 short paragraphs in the trainer's speaking voice ("Picture a … at <Customer> …"). Walk the class through the
before (the manual pain), the with-Copilot moment, and close with a **labelled ROI estimate** for that app's task.
Keep it story-continuous with the sections around it.

### 3b. Prompt-card template (repeat 3-5× per app)
```
Title:        <verb-first, specific — e.g. "Summarize <Customer> outpatient visit">
Level:        <Beginner | Intermediate | Advanced>
Prompt:       <verbatim, copy-paste-ready text the learner pastes into the app>
Aha moment:   <one line — the surprising, delightful thing it does>
Time saved:   <e.g. "~15 min saved">
Tags:         <2-4 short tags — e.g. summary, clinical, compliance>
Sample file:  <exact artifact name the prompt uses, or "none">
```
Rules: the **Prompt** is real, runnable text — not a description of a prompt. Reference sample files by the exact
names introduced in the storyline. Keep every card inside the one story.

### 3c. App coverage notes (what each app demonstrates)
- **Copilot Chat** — grounded Q&A, summarize/draft/plan against files and the day's context.
- **Word** — draft/rewrite/format the narrative deliverable (summary, letter, report, SOP).
- **Excel** — analyze/clean/chart the sample workbook; pivots, conditional formatting, formula help.
- **Outlook** — summarize a thread, draft the send, triage the inbox for the persona.
- **PowerPoint** — turn the doc/data into a briefing deck; design + speaker notes.
- **Cowork** — the multi-app agentic move: chain a whole workflow (read file → build doc → draft email) in one ask.
- **Agent Builder** — package the recurring task into a reusable declarative agent (knowledge, instructions,
  a trigger). Describe the agent's name, purpose, grounding, and 1-2 starter instructions.

---

## 4. ROI model (compute, don't guess)

Use a single transparent formula and **compute it with a code tool** (per the numeric-accuracy rule). Never
hand-assert a dollar figure.

```
minutes_saved_per_run   = before_minutes − with_copilot_minutes
daily_minutes_saved     = minutes_saved_per_run × runs_per_day
weekly_hours_per_person = daily_minutes_saved × work_days_per_week / 60
weekly_cost_saved       = weekly_hours_per_person × loaded_hourly_rate
annual_team_saving       = weekly_hours_per_person × work_weeks × team_size × loaded_hourly_rate
```

Default assumptions (state them, let the user override): `loaded_hourly_rate = $85/hr`, `work_days_per_week = 5`,
`work_weeks = 46`, `team_size` = a modest, sensible number for the role. Time-per-task figures come from each
prompt's `Time saved`. **Every** figure is shown with its assumptions and the phrase "illustrative estimate."

---

## 5. Sample-file conventions

- Name artifacts `<Customer>_<Subject>_<Month>.<ext>` (e.g. `Contoso_Outpatient_Visit_Notes_July.xlsx`).
- Introduce each in the storyline; reuse the exact name in every prompt that touches it.
- In the appendix, give each file's real structure (sheet/column names, a couple of sample rows, or the sections
  of a document) so the demo is reproducible.
- Optionally generate the 1-2 pivotal files in `output/` (via the **xlsx** / **docx** skills) so prompts run live.
  For a **real** customer, keep sample data clearly synthetic — never present invented rows as their real data.
