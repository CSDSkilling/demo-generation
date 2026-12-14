# Module: use-case-generation

- **Owner:** EMEA (Georgia Kalyva)
- **Status:** LIVE (v1.1) - logic from Georgia's skill, Step 2 "Real vs. fictional customer"
  (`georgiakalyva/demo-generation`, branch `georgiafeatures`, SKILL.md; PR #3 "Step 2 Updates"), adapted to the
  Module Result in SKILL.md. Replaces the DUMMY.
- **Called by:** SKILL.md Step 4 B - the trainer chose **Suggest a use case** (fictional) or **Build one from my
  customer context** (real), chose none of the library demos, or no library demo was found.
- **Input:** Demo Brief - uses `customer_is_real`, `customer_input_name` (real only, for searching), `customer_display_name`,
  `industry`, `products`, `specific_requirements`, `m365_context_consent` (real only), `rejected_use_cases`, `language`.
- **Output:** Module Result with `data.use_cases` (3 for a fictional customer, 1 for a real customer) and, for a
  real customer, `data.context`.

Never talk to the trainer. Follow `references/cela-synthetic-data.md`; it overrides anything below.

## What differs from Georgia's file (only what the orchestrator or CELA requires)

| Georgia's file | This module | Why |
|---|---|---|
| Asks consent and "show me 3 scenarios?" on her input card | Consent is asked by SKILL.md (Step 1b) and read from `m365_context_consent`; the "show me 3 scenarios?" question is dropped - a fictional customer always gets 3 | Only SKILL.md talks to the trainer; the trainer already chose **Suggest a use case** |
| Fictional: "invent a clearly fictional company + persona" | The company is the approved name chosen in Step 1 (`customer_display_name`); personas are roles only (people are named later from `assets/names.csv` by the kit builder) | CELA overrides |
| Real: "frame all notes and prompts around that customer by name" | The real name (`customer_input_name`) is used **only to search**; every word returned uses `customer_display_name` (the approved CELA name) | Decision 14 Dec: the real customer name never appears in the kit |
| Fits scenarios to skill level | Skill level not used | Skipped for v1 |
| Builds the storyline and the kit itself | Returns the use case(s); `skilling-kit-builder` writes the storyline and kit | One job per module |

Everything else is Georgia's logic as written.

## A. Real customer (`customer_is_real = true`) - ONE use case, no choice

1. **Public context only.** Build the use case from the customer's **name** (`customer_input_name`), **publicly
   available information** (`web_search` / `web_fetch`; assert only what a source returns) and its **industry**.
2. **M365 context only with consent.** Read `brief.m365_context_consent`. Never search Teams chats, Meetings or
   Email unless it is `true`.
3. **If `true`**, search the trainer's Teams chats, Meetings (calendar events, meeting chats and, where available,
   meeting transcripts) and Email (`m365_search-SearchM365`) for this customer and take **only generic
   information**, specifically:
   - the **intended audience** (roles, teams, skill level of the attendees),
   - the **topics they want to see**, and
   - the **features / apps they have enabled** (e.g. which Copilot experiences or M365 apps are licensed or turned on).
   Use these only to choose focus areas, persona and prompt emphasis. The trainer's products in `brief.products`
   are not changed; if the context shows other enabled apps, name them in `message`.
4. **If `false` or `null`**, do not touch Teams chats, Meetings or Email; continue with public information only.
5. **Never use internal data to generate the use case** - whether found on the web or in Teams chats, Meetings or
   Email: no financials, deal or contract details, headcounts, named employees, internal systems, project names,
   private metrics, or any confidential or customer-specific internal detail. Use `[bracketed placeholders]` for any
   figure you can't ground publicly.
6. **Write ONE use case directly** (no options). Write it about `customer_display_name`; never write
   `customer_input_name` or the real customer's domain, products, brands or people in any returned field.
   Public facts go into the use case in generic form (e.g. "a steel manufacturer expanding green production"),
   with their sources kept in `data.context`.

## B. Fictional customer (`customer_is_real = false`) - THREE use cases

1. Generate **3 distinct scenario options** that fit `industry`, `products` and `specific_requirements`. None may
   repeat a title in `brief.rejected_use_cases`. Each option has:
   - a short **title**, and
   - a **scenario description of 150 words or less**, focused on the story (the company `customer_display_name`,
     the persona, the busy real-world moment, the friction Copilot relieves) - not a feature list.
2. **Measure each description's word count with a code tool** and keep it at or under 150 words.
3. Invent freely, or draw ideas from the Microsoft Scenario Library
   (https://adoption.microsoft.com/en-us/scenario-library/) - use it for inspiration only; don't copy its text.
   (Inventing applies to the scenario only: company and people names follow CELA.)

## Language

If `brief.language` is not English, write titles and descriptions directly in that language.

## Result

Fictional:

```json
{
  "module": "use-case-generation",
  "version": "1.2",
  "is_dummy": false,
  "status": "ok",
  "data": {
    "use_cases": [
      { "id": "uc1", "title": "<short title>", "summary": "<150 words or less>", "word_count": 132,
        "pain_points": ["..."], "products": ["copilot_chat", "excel"], "personas": ["Store manager"] },
      { "id": "uc2", "...": "..." },
      { "id": "uc3", "...": "..." }
    ]
  },
  "question": null,
  "message": "3 scenarios for <customer_display_name>, all 150 words or less."
}
```

Real:

```json
{
  "module": "use-case-generation",
  "version": "1.2",
  "is_dummy": false,
  "status": "ok",
  "data": {
    "use_cases": [
      { "id": "uc1", "title": "<short title>", "summary": "<story about customer_display_name>",
        "pain_points": ["..."], "products": ["..."], "personas": ["<role>"] }
    ],
    "context": {
      "m365_used": true,
      "audience": "<generic, or null>",
      "topics": ["..."],
      "enabled_features": ["..."],
      "public_facts": [ { "fact": "<generic wording>", "source": "<URL>" } ]
    }
  },
  "question": null,
  "message": "1 use case from public information and the trainer's Teams, meetings and email (generic context only)."
}
```

`error` (one plain sentence) only if no use case can be written; a failed search is not an error - continue with
what is available and say so in `message`.

## Do not

- Ask the trainer anything, or search Teams chats, Meetings or Email without `m365_context_consent = true`.
- Return internal data, or the real customer's name, domain or people, in any field.
- Invent company or person names.
