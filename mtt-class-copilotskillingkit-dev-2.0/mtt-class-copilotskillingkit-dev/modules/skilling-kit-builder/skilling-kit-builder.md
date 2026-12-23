# Module: skilling-kit-builder

- **Owner:** Asia - logic from the original `mtt-class-copilotskillingkit` skill, adapted to the Module Result in SKILL.md
- **Status:** LIVE (v1.2: kit follows `assets/use_case_doc_template.md` exactly; approved name for real customers). Replaces the DUMMY `kit-builder` module.
- **Called by:** SKILL.md Step 6b (path = create)
- **Input:** the full approved Demo Brief (SKILL.md, section Demo Brief and Module Result)
- **Supporting file:** [kit-blueprint.md](kit-blueprint.md) - industry focus areas, app coverage, prompt calibration,
  time-saved model, demo-file conventions. Load it before writing the storyline (Step 2 below).

Never ask the trainer anything: every input is already in the Brief. Follow `references/cela-synthetic-data.md`
for every name, email and data row; it overrides anything below.

## What differs from the source skill (only what the orchestrator requires)

The source logic is used as-is, with these exceptions:

| Source skill | This module | Why |
|---|---|---|
| Asks industry, skill level, customer, apps | Reads them from the Brief (no questions) | Only SKILL.md talks to the trainer |
| Skill level (Beginner / Intermediate / Advanced) | **Not used** - no level badge, no level calibration | Skipped for v1 (decision 10 Dec) |
| Single HTML file with cover, trainer narrative, ROI narrative, prompt cards with Aha moment / time saved / tags, facilitation notes, appendix | One markdown kit that follows `assets/use_case_doc_template.md` **exactly** - none of her extra sections | Decision 14 Dec: template is the single output format |
| Invents fictional names | Names only from `assets/companies.csv` / `assets/names.csv` | CELA rules |

Everything else follows her skill: one connected storyline across the selected products, 3-5 prompts per
product, verbatim copy-paste prompts, and real demo files. Her ROI model in the blueprint is not used.

## Step 1 - Read the Brief

| Brief field | Used for |
|---|---|
| `customer_display_name`, `customer_email_domain` | Customer in the story and emails - always the approved name and domain (real and fictional); never in demo file names |
| `customer_is_real`, `customer_context` | Real customer: tailor the story with the generic context from use-case-generation (never the real name) |
| `industry` | Focus areas from the blueprint (section 1); "Other"/unlisted → infer 3 sensible ones |
| `products` | Only these get stages, in this order: copilot_chat → prebuilt_agents → word → excel → outlook → powerpoint → cowork → agent_builder |
| `duration_minutes` | Cards per product within 3-5 (Step 3) |
| `selected_use_case` | Title, summary, pain points and personas of the story. If null, build the story from the industry's first focus area |
| `scenario`, `specific_requirements` | Must be visible in the story and prompts. Read audience/role and tone (Default · Formal · Conversational) from `specific_requirements` when given; otherwise the default trainer voice |
| `language` | Write the kit and every demo file directly in this language (see `modules/localization/localization.md`) |

## Step 2 - Write ONE storyline (the spine)

Before any prompt, write a short scene: the customer, 1-2 personas, a busy real-world moment and the friction.
- **Personas:** take full names from `assets/names.csv` (exact spelling; when not
  English, the script form per SKILL.md Common rules, Other languages); role from `selected_use_case.personas`. Emails: `<FirstName>@<customer_email_domain>`.
- **Demo files:** name 2-3 artifacts the story revolves around, `<Subject>_<Month>.<ext>` (no spaces, **no customer
  prefix** - keep names short so trainers find them fast), e.g. `Shift_Handover_July.xlsx`. Every prompt that touches one uses the exact name.
- **Real customer:** use `brief.customer_context` (and, if needed, a light web search with
  `customer_input_name`) to tailor the story; only state what a source returns, in generic form. Write the story
  under `customer_display_name` (the approved name) - **never the real name, domain or people**. Never invent
  financials, headcounts, employee names, internal systems or metrics; use `[placeholders]` and keep the data
  clearly synthetic. Other organisations and people still come from the approved lists.
- **Synthetic-data note:** put the synthetic-data sentence from SKILL.md Common rules into the kit's description (Step 5).
- The storyline is not a separate section: it becomes the description under the title and the Story column.

## Step 3 - Prompts per product

- **3-5 prompts per selected product** (source rule), in the order of Step 1.
- Use `duration_minutes` to choose within that range (compute with a code tool, about 5 minutes per prompt):
  short demos get 3 per product; if even 3 per product exceeds the duration, keep 3 and start one prompt per stage's
  **Description / purpose** line with "Core:" so the trainer knows which to show when time is short.

## Step 4 - Create the demo files (MUST)

Create every file named in the storyline in `output/`, so the prompts run live:
- **.xlsx** (data the prompts analyse): load the **xlsx** skill; one or two sheets, 15-40 rows, columns that match
  the pain points; values plausible and clearly synthetic; a "Synthetic data for training" note in the first sheet.
- **.docx** (policy, report draft, notes): load the **docx** skill; 1-2 pages.
- **Email thread:** a `.docx` or `.md` file named `<Subject>_Email_Thread.<ext>` with 3-5 messages
  (From/To/Date/Subject/body) between the personas - the trainer pastes or forwards it before the demo.
- **.pptx** only when PowerPoint must edit an existing deck (otherwise PowerPoint creates the deck live).
Only create files a prompt uses. Every person, company and email in a file follows the CELA rules.

## Step 5 - Write the kit - exactly in the format of `assets/use_case_doc_template.md`

Save as `output/<Customer>-<Use-Case>-Use-Case.md` (no spaces; `<Customer>` = approved name, `<Use-Case>` = short
use-case title), the same pattern as convert-existing-kit. Copy the template's structure exactly - same headings,
same order, same table columns - fill every `{{placeholder}}`, follow every `<!-- -->` comment, then remove the
comments. **Add no other sections** (no cover, ROI, trainer narrative, facilitation notes, appendix, Aha moment,
time saved or tags).

1. `# {{use_case_title}}` → the use case title. Under it, a brief description of the use case (the storyline from
   Step 2: customer, persona, the moment, the friction) and the purpose of each Copilot tool used, plus the synthetic-data
   sentence.
2. `# Pain points and demonstrated benefits` → the table, 3-4 rows; each cell one sentence.
3. `# Demo files` → the table, one row per file created in Step 4: exact file name, its purpose and the data it holds.
4. `# Demo journey` → the table, one row per stage (one stage per selected product, in Step 1 order): stage name
   under 5 words · Copilot experience · one-sentence story.
5. One `## {{demo_stage}}` per row of the Demo journey, in the same order. Under it, the Copilot experience and the
   story as in the table, then every prompt in logical order:
   - `### {{purpose_of_the_prompt}}` - short heading
   - **Description / purpose:** one sentence on what the prompt shows (and where to run it, if not obvious)
   - **Input files:** a bulleted list, one exact file name per bullet (from the Demo files table), or `None`
   - `>{{prompt}}` - verbatim, copy-paste-ready, real runnable text (never a description of a prompt)
   - **Expected results:** a brief description of the outcome; **bold** the name of any file the prompt creates
   Keep file names out of the description line - they belong only in the Input files list.
6. `## Final demo outcome` → the key outcome of each stage, as a list.

Guardrails: **one story, not a prompt dump** - if a prompt could be lifted into another kit
unchanged, rewrite it; outputs flow from one product to the next. Before returning, compare the kit's headings
with the template and fix any difference.

## Step 6 - Return

```json
{
  "module": "skilling-kit-builder",
  "version": "1.4",
  "is_dummy": false,
  "status": "ok",
  "data": {
    "kit_file": "output/<Customer>-<Use-Case>-Use-Case.md",
    "demo_files": ["output/<Subject>_<Month>.xlsx", "..."]
  },
  "question": null,
  "message": "Kit with N stages, M prompts, K demo files."
}
```

Return `status: "error"` with a one-line `message` only if a file could not be created; list the files that were.
