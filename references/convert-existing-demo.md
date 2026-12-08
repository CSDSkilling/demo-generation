# Convert existing demo kit

Load this reference only when the user confirmed reuse of an existing demo in
[reuse-decision.md](reuse-decision.md). It replaces the **Create new demo kit** steps; when it finishes,
the skill ends.

## Inputs

- The confirmed demo folder in the live repo:
  <https://github.com/CSDSkilling/asia-learning-hub/tree/main/industry>
- Its `README.md` and its synthetic data files, read from the **live repo in the browser** (never from a
  cached or remembered copy).
- The template [`assets/use_case_doc_template.md`](../assets/use_case_doc_template.md).

## Steps

### 1. Reuse the existing synthetic data
- Take the demo's existing synthetic data files **as they are** — same file names, same content. Do not
  regenerate, rename or "improve" them.
- Save each file to `output/` (via the artifact tools) so the trainer has the complete kit in one place.
- If a file cannot be downloaded, list it by name with its repo link and say it was not copied.

### 2. Convert the existing README.md using the md template
- Rewrite the demo's `README.md` into the structure of `assets/use_case_doc_template.md`, filling every
  `{{placeholder}}` and following each `<!-- instruction -->` comment, then remove the comments:
  - `{{use_case_title}}` + description → the README's title and scenario overview, including the purpose
    of each Copilot tool used.
  - **Pain points and demonstrated benefits** → the problems and benefits the README describes, one row each.
  - **Demo files** → one row per synthetic data file from Step 1, with its purpose and the data it contains.
  - **Demo journey** → one row per demo stage (stage name under 5 words, Copilot experience, one-sentence
    story), then one `## {{demo_stage}}` section per row.
  - Under each stage, every prompt from the README in order: `### {{purpose_of_the_prompt}}`, execution
    notes (e.g. which file to attach), the prompt **verbatim** as a `>` quote, and the expected outcome.
  - **Final demo outcome** → the key outcome of each stage.
- Keep the README's prompts, file names and story exactly — this is a conversion, not a rewrite. If the
  README lacks something the template needs, write a `[bracketed placeholder]` rather than inventing it.
- Save as `output/<Demo-Name>-Use-Case.md`.

### 3. Deliver
- Confirm the converted `.md` and the data files exist in `output/` before saying the kit is ready.
- Reply with a short summary: which demo was reused (with its repo link), the converted guide's file name,
  the data files copied, and any gaps left as placeholders. Then **end** — do not run the Create new steps.
