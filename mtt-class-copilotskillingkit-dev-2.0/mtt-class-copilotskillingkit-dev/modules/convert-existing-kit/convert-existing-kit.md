# Module: convert-existing-kit

- **Owner:** Asia - Loop item #11 (lookup + conversion)
- **Status:** LIVE - logic from the convert-existing-demo PR, adapted to the Module Result in SKILL.md.
- **Called by:** SKILL.md Step 6a, only when repo-lookup found a match and the trainer chose to reuse it
  (`brief.path = "convert"`), after the trainer approved the inputs in Step 5.
- **Input:** Demo Brief - uses `existing_demo_ref`, `customer_display_name`, `customer_is_real`,
  `customer_email_domain`, `products`, `duration_minutes`, `language`.
- **Output:** Module Result with `data.kit_file` and `data.demo_files`.

## Sources (live only)

- The demo folder in `brief.existing_demo_ref.repo_path`, read in the **browser** from the live repo
  (never a cached or remembered copy): its `README.md` and its synthetic data files.
- The template `assets/use_case_doc_template.md`.

## Steps

### 1. Reuse the existing synthetic data - rebranded to the trainer's customer
- Keep each file's **structure, sheets, columns, rows, values and story** as they are. Do not invent new data,
  add or remove records, or "improve" the content.
- **Rebrand** to the customer chosen in SKILL.md Step 1: replace the original company name with
  `brief.customer_display_name` everywhere in the content. **File names:** keep the demo's own short file names;
  if a file name contains a company name, remove it (never add the customer name as a prefix), e.g.
  `JuniperLane_Returns.xlsx` → `Returns.xlsx`. Replace email domains with
  `brief.customer_email_domain` (always the approved domain; v1.1: for a real customer too, `brief.customer_display_name`
  is the approved fictional name and the real name is never written). Keep the demo's own synthetic values and label them
  as illustrative.
- **CELA (overrides "keep as is", SKILL.md Common rules, Reused demos):** follow `references/cela-synthetic-data.md`. Every other company,
  vendor, partner, school and person in the reused files that is not on `assets/companies.csv` / `assets/names.csv`
  is replaced with an approved name (or a role placeholder), consistently across all files; emails become
  `<FirstName>@<domain>`; phone numbers, addresses and logos are made compliant. Disclose the substitutions in the
  kit in one plain sentence, *"Some names were replaced with approved fictional names."*, without repeating the
  original name (no "CELA" label).
- **Language:** if `brief.language` is not English, write the files' text directly in that language (headers,
  labels, free-text cells, document body). Keep numbers, dates and IDs unchanged.
- Save each file to `output/` via the artifact tools. If a file cannot be downloaded, list it by name with its
  repo link in the result message and in the kit's Demo files table, marked "not copied".

### 2. Convert the README.md into the md template
- Write the kit in the structure of `assets/use_case_doc_template.md`, filling every `{{placeholder}}` and following
  each `<!-- instruction -->` comment, then remove the comments:
  - `{{use_case_title}}` + description → the README's title and scenario overview, including the purpose of each
    Copilot tool used.
  - **Pain points and demonstrated benefits** → the problems and benefits the README describes, one row each.
  - **Demo files** → one row per data file from Step 1 (rebranded names), with its purpose and the data it contains.
  - **Demo journey** → one row per demo stage (stage name under 5 words, Copilot experience, one-sentence story),
    then one `## {{demo_stage}}` section per row.
  - Under each stage, every prompt from the README in order, in this layout:
    - `### {{purpose_of_the_prompt}}` - short heading
    - **Description / purpose:** one sentence on what the prompt shows (and where to run it, if not obvious)
    - **Input files:** a bulleted list, one exact file name per bullet (from the Demo files table), or `None`
    - `>{{prompt}}` - the README's prompt, verbatim
    - **Expected results:** the README's expected outcome; **bold** the name of any file the prompt creates
    Keep file names out of the description line - they belong only in the Input files list.
  - **Final demo outcome** → the key outcome of each stage.
- **Keep the README's prompts, steps and story** - this is a conversion, not a rewrite. The only changes allowed:
  the customer name and email domain (rebranding), company names removed from file names, CELA name
  substitutions, the language, and the prompt layout above.
- **Language:** if `brief.language` is not English, write the whole kit, including every prompt, **directly in that
  language**. Do not write it in English first and translate.
- **Products and duration:** if the demo uses a product not in `brief.products`, or runs longer than
  `brief.duration_minutes`, keep it as is and add one line at the top of the kit naming the difference.
- If the README lacks something the template needs, write a `[bracketed placeholder]` rather than inventing it.
- Say once near the top: "Adapted from <demo title> (<repo_path>)." For a fictional customer, also say the
  customer name is an approved fictional name.
- Save as `output/<Customer>-<Demo-Name>-Use-Case.md`.

### 3. Return the result (do not end the skill)

```json
{
  "module": "convert-existing-kit",
  "version": "1.1",
  "is_dummy": false,
  "status": "ok",
  "data": {
    "kit_file": "output/<Customer>-<Demo-Name>-Use-Case.md",
    "demo_files": ["output/<demo file name, company name removed>", "..."]
  },
  "question": null,
  "message": "Converted <demo title>; <N> data files copied; <gaps left as placeholders, or none>."
}
```

- If the README or the folder cannot be opened, return `status: "error"` with one plain sentence; SKILL.md offers
  to build a new kit instead.
- SKILL.md confirms the files and delivers them (Step 6d) with the reused-demo summary headers: Demo reused, Repo link,
  Converted guide, Data files copied, Gaps left as placeholders. Keep `message` complete enough to fill them. Do not reply to the trainer from this module.
