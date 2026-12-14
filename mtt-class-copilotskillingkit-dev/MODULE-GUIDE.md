# How to deliver a module – guide for module owners

## 1. What a module is

A module is one instruction file (markdown, not code) in its own folder under `modules/`. SKILL.md (the orchestrator) calls your module at a set step and gives it the trainer's inputs. Your module does one job and returns its result to SKILL.md.

- **SKILL.md** – Nishant (Asia) – all steps – runs the trainer conversation, calls each module and delivers the kit 
- **customer-name** – Rob (Americas) – Step 1 – name in kit, real or fictional, email domain
- **repo-lookup** – Adam (Asia) – Step 4, Find an existing demo – 0–2 matching demos
- **use-case-generation** – Georgia (EMEA) – Step 4, Suggest a use case – 3 use cases (fictional customer) or 1 (real customer)
- **convert-existing-kit** – Adam (Asia) – Step 6a – kit file + demo files
- **skilling-kit-builder** – Juliet (Asia) – Step 6b – kit file + demo files

## 2. Make changes only in your own folder

- Update only your module file: `modules/<your-module>/<your-module>.md`. Keep the file and folder names.
- Put any reference files in your module folder only, and refer to them by path, e.g. "Read `modules/use-case-generation/industry-examples.md`".
- Don't change SKILL.md, `references/`, `assets/` or other modules.

## 3. Input comes from SKILL.md

- SKILL.md collects the trainer's answers and passes them to your module.
- Read the Brief but never change it. Your module may be called again after the trainer edits inputs, so always use the current Brief.
- Return the standard result: status = `ok`, `needs_input`, `not_found` or `error`, with your output in `data`.

## 4. Never ask the trainer questions directly

- No cards, no chat questions, no decisions about the flow. SKILL.md owns the conversation with the trainer.
- If you need something the Brief doesn't have, return `needs_input` with one question. SKILL.md asks the trainer and calls your module again.
- If an input question needs to change, or you need a new input, raise it with Nishant and Ning. Don't add it yourself.

## 5. Test whether your module is called

1. Open SKILL.md, section "Visual layer and test mode".
2. Make sure the line reads `TEST_MODE = ON`.
3. Start a new conversation with: `/mtt-class-copilotskillingkit-dev create a Copilot demo kit`, then go through the cards to your step.
4. The yellow routing trace shows your module's name when it runs. The final summary ends with a routing log listing every module called.

## 6. How to share

Raise a pull request to `CSDSkilling/demo-generation` that changes only your module folder. In the description, say what changed and the test you ran. If you can't raise a PR, share your zipped module folder. Nishant and Ning review every change before it's merged.

For Cowork testing, download the plugin ZIP from this repository's prereleases and follow the included `INSTALL.md`.
