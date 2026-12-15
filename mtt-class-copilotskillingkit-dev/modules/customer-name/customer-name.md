# Module: customer-name

- **Owner:** Americas (Rob)
- **Status:** LIVE (v1.1) - every name in the kit comes from `assets/companies.csv`, for real and fictional
  customers. (v1.0 echoed the real customer's name.)
- **Called by:** SKILL.md Step 1 (1b) for both real and fictional customers, and again from Step 5 when the industry
  or real/fictional choice changes
- **Input:** Demo Brief (`customer_input_name`, `customer_name_mode`, `industry`)
- **Asset:** `assets/companies.csv` - columns `CompanyName`, `SourceDomainText`, `EmailDomain` (38 companies)

---

## A. `customer_name_mode = "actual"` (real customer) - LIVE (v1.1)

**Decision (14 Dec):** the real customer name is used **only to find context** for the use case; the kit always
uses an approved name from `assets/companies.csv` (CELA). So a real customer gets the same name choice as a
fictional one:

1. Keep the typed name in the Brief as `customer_input_name` (context only; never written to any file).
2. Shortlist up to 3 approved names for `brief.industry` and return `needs_input` exactly as in **B, Step 2**
   (question text: "Which approved name should the kit use for this customer?").
3. Return the chosen name as in **B, Step 3**, with `"is_real": true` and `"source": "companies_csv"`:
   `display_name` = the approved `CompanyName`, `email_domain` = its `EmailDomain`.

`[customer-domain]` is no longer used: emails use the approved company's `EmailDomain`.

## B. `customer_name_mode = "auto_generated"` (fictional customer) - LIVE

### Rules
1. **Only use names from `assets/companies.csv`.** Never invent a company name and never use a name outside the list.
2. Read the file as CSV (some names contain commas and are quoted, e.g. `"Contoso, Ltd."`).
3. Use `CompanyName` exactly as written for the name and `EmailDomain` for every email address in the demo files
   (e.g. `olivia.wilson@lakeshore-retail.com`). Ignore `SourceDomainText`.

### Step 1 - shortlist up to 3 companies that fit `brief.industry`

Use this industry fit table (names exactly as in the CSV). Match the industry loosely (e.g. "Hospital" → Healthcare).

| Industry | Best-fit companies from companies.csv |
|---|---|
| Healthcare / Life sciences / Pharma | Lamna Healthcare Company, Contoso Pharmaceuticals |
| Banking / Financial services | Woodgrove Bank |
| Insurance | Humongous Insurance |
| Retail / Consumer goods | Lakeshore Retail, Tailwind Traders, Woodgrove Groceries |
| Manufacturing / Industrial | Adventure Works Cycles, Fabrikam, Inc., Boulder Innovations |
| Hospitality / Travel / Leisure | Contoso Suites, Margie's Travel, Alpine Ski House |
| Food & beverage / Agriculture | Fourth Coffee, Best For You Organics Company, Munson's Pickles and Preserves Farm |
| Education | Bellows College, Graphic Design Institute, School of Fine Art |
| Media / Publishing | Lucerne Publishing, Nod Publishers, Southridge Video |
| Telecommunications | The Phone Company |
| Technology / Cloud | Relecloud, Adatum Corporation |
| Professional services / Consulting / Research | First Up Consultants, Trey Research, "Proseware, Inc." |
| Logistics / Distribution / Trade | Wide World Importers, Northwind Traders, Consolidated Messenger |
| Real estate / Construction | Fabrikam Residences |
| Toys / Gaming | Tailspin Toys, Wingtip Toys |
| **No match / general** | "Contoso, Ltd.", "Zava (Inc., LLC, Ltd.)", "VanArsdel, Ltd." |

If the industry has fewer than 3 best-fit names, fill the shortlist from the **No match / general** row.

### Step 2 - ask the trainer to choose (first call)

Return `needs_input` so the orchestrator shows one card:

```json
{
  "module": "customer-name",
  "version": "1.1",
  "is_dummy": false,
  "status": "needs_input",
  "data": { "candidates": [
      { "display_name": "Lakeshore Retail", "email_domain": "lakeshore-retail.com" },
      { "display_name": "Tailwind Traders", "email_domain": "tailwindtraders.com" },
      { "display_name": "Woodgrove Groceries", "email_domain": "woodgrovegroceries.com" }
  ] },
  "question": {
    "text": "Which fictional company name should the demo use?",
    "options": ["Lakeshore Retail", "Tailwind Traders", "Woodgrove Groceries", "Show the full list"]
  },
  "message": "3 names from companies.csv that fit Retail."
}
```

- If the trainer picks **"Show the full list"**, show the full list of 38 names as a numbered table
  and let them type a name or number (the trainer never types a name that is not on the list).
- If the trainer types a name that is **not** in `companies.csv`, say it is not on the approved fictional list and
  ask again.

### Step 3 - return the chosen name (second call)

```json
{
  "module": "customer-name",
  "version": "1.1",
  "is_dummy": false,
  "status": "ok",
  "data": {
    "display_name": "Lakeshore Retail",
    "is_real": false,
    "email_domain": "lakeshore-retail.com",
    "source": "companies_csv"
  },
  "question": null,
  "message": "Fictional name chosen from companies.csv."
}
```

If the file cannot be read, return `status: "error"` with the message "The fictional company list
(assets/companies.csv) could not be read." Do not fall back to an invented name.
