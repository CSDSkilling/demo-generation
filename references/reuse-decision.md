# Determine whether to reuse an existing demo

Load this reference at **Step 0** of the workflow, before collecting the remaining inputs or writing any
content. It decides whether the kit is **converted from an existing demo** or **created new**.

## Source repo (live only)

Check the CSD Skilling Asia Learning Hub repo in the **browser**:
<https://github.com/CSDSkilling/asia-learning-hub/tree/main/industry>

- Only the **live repo** counts. A cached, fetched or remembered listing is **never** the inventory.
- Open the `industry` folder, then the folder for the user's industry (if one exists), and read each demo's
  `README.md` to understand its scenario, persona, Copilot experiences and data files.
- If the browser cannot open the repo, say so in one plain sentence and continue down the **Create new**
  path. Never present a remembered listing as what the repo contains.

## Decision

Base the decision on the user's input.

1. **Demo scenario provided by the user** (e.g. "claims triage for an insurer")
   - Look for demos in the repo that **match that scenario**.
   - If matching demos are found → summarize the existing demos (**up to 2**) and ask the user to confirm
     reuse.
2. **Demo scenario not provided by the user** (industry only, or industry + customer)
   - Look for demos in the repo that are **relevant to the user's industry**.
   - If relevant industry demos are found → summarize the existing demos (**up to 2**) and ask the user to
     confirm reuse.
3. **No matching or relevant demo found** → go straight to the **Create new** path below; do not ask.

### Summarizing and asking

- For each candidate demo (max 2), give: demo name, the scenario in one or two sentences, the Copilot
  experiences/apps it uses, and the synthetic data files it ships with. Link the demo folder URL as it
  appears in the browser.
- Ask with **one** `core-AskUserQuestion` card: one option per candidate ("Reuse <demo name>") plus
  "Create a new demo". Do not ask anything else on that card.

## Routing after the answer

- **If reuse** → go to **Convert existing demo kit**
  ([convert-existing-demo.md](convert-existing-demo.md)), then **end**. Do not run the Create new steps.
- **Else (create new):**
  1. **Confirm all scoping parameters** — run Step 1 of the main skill (industry, skill level, customer,
     apps, focus areas). Ask only for what the request has not already answered.
  2. **Customer name** — if the user asks to auto-generate a customer name for the demo kit, pick one from
     [`assets/companies.csv`](../assets/companies.csv) based on the industry. The file has no industry
     column, so choose the company whose name best fits the industry (e.g. *Lamna Healthcare Company* for
     healthcare, *Woodgrove Bank* for financial services, *Humongous Insurance* for insurance,
     *Lakeshore Retail* for retail). Use the `EmailDomain` column for any email addresses in the story.
     Treat it as a fictional customer (Step 2 of the main skill).
  3. **Generate 2 use cases and let the user choose** — draft two distinct use cases for the industry and
     focus areas (a title plus a one-sentence scenario each) and present them on one
     `core-AskUserQuestion` card. The chosen use case becomes the storyline seed for Step 3.
  4. Go to **Create new demo kit** (Steps 2-5 of the main skill).
