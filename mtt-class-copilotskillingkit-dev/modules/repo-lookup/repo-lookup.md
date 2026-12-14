# Module: repo-lookup

- **Owner:** Asia (Adam Li) - Loop item #11 (lookup + conversion)
- **Status:** LIVE - logic from Adam's PR (reuse-decision), adapted to the Module Result in SKILL.md.
- **Called by:** SKILL.md Step 4, only when the trainer chose **Find an existing demo** in Step 3 (industry is set in
  Step 1). Re-run from Step 5 when the industry, products or starting point change.
- **Input:** Demo Brief - uses `industry`, `scenario`, `products`, `specific_requirements`.
- **Output:** Module Result with `data.matches` (0-2).

## Source repo (live only)

CSD Skilling Asia Learning Hub, industry folder, opened in the **browser**:
<https://github.com/CSDSkilling/asia-learning-hub/tree/main/industry>

- Only the **live repo** counts. A cached, fetched or remembered listing is **never** the inventory.
- Open the `industry` folder, then the folder that matches `brief.industry` (if one exists).
- Read each demo's `README.md` to understand its scenario, persona, Copilot experiences and synthetic data files.

## How to find matches

1. **Scenario given** (`brief.scenario` is set): keep demos whose scenario **matches that scenario**.
2. **No scenario:** keep demos that are **relevant to `brief.industry`**.
3. Rank the kept demos by how many of `brief.products` they use; on a tie, prefer the closer fit to
   `brief.specific_requirements`.
4. Return the **top 2 at most**. Never invent or pad a match.

## Result

**Matches found** - `status: "ok"`:

```json
{
  "module": "repo-lookup",
  "version": "1.0",
  "is_dummy": false,
  "status": "ok",
  "data": {
    "matches": [
      {
        "title": "<demo name from the README>",
        "industry": "<industry folder>",
        "products": ["<product codes from the Brief list that the demo uses>"],
        "summary": "<the scenario in one or two sentences, plus the synthetic data files it ships with>",
        "repo_path": "<demo folder URL exactly as it appears in the browser>"
      }
    ]
  },
  "question": null,
  "message": "<N> matching demo(s) found."
}
```

**No matching demo, or no folder for the industry** - `status: "not_found"`, `data.matches: []`
(a valid result, not an error).

**Repo cannot be opened in the browser** - `status: "not_found"`, `data.matches: []`, and
`message: "Repo unavailable: <one plain sentence why>"`. Never fall back to a remembered listing.

**Industry folder missing but a closely related one exists** - `status: "needs_input"`, `data.matches: []`, and
one question, e.g. `{ "text": "There is no Life Sciences folder. Search a related one?", "options": ["Search Healthcare", "Skip the search"] }`.
SKILL.md asks it and runs this module again with the answer.

## Do not

- Ask the trainer anything directly, or show a "reuse or create new" card - SKILL.md does that (Step 4).
- Decide reuse vs create, collect scoping inputs, pick a customer name, generate use cases, convert or build a kit.
