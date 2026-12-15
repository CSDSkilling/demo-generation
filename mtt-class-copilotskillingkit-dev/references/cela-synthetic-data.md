# CELA synthetic-data gate

> Source: Rob Foulkrod, CSDSkilling/demo-generation PR #2 ("Add CELA guidance for synthetic demo content").

Follow these instructions before selecting or generating fictional names or synthetic data, and validate the
deliverable before sharing it. It applies to storylines, prompts, sample files, and reused material,
including fictional clients, customers, vendors, partners, agencies, employees, authors, and approvers.

## Validate the bundled sources

Resolve the skill root from the host-provided skill location, then read the bundled files relative to it:

- [`assets/companies.csv`](../assets/companies.csv): nonempty, readable CSV with usable `CompanyName`
  and `EmailDomain` columns and company records.
- [`assets/names.csv`](../assets/names.csv): nonempty, readable CSV with usable `FullName` values, or
  usable `FirstName` and `LastName` values on the same row.

Report the exact file and condition if a file is missing, unreadable, empty, malformed, or lacks usable
columns or records. Use the files bundled with this release; do not fetch newer lists or replacement
skill files during a run. If a company-list provenance PDF is present in `assets/`, treat it as the
source of record for the CSV; if absent, the CSV is authoritative and no warning is needed.

If the company list is unusable, stop named data generation; never invent or guess a replacement.
If the person list is unusable, ask for an explicitly approved person-name source, such as an export
from the [CELA Fictitious Names Finder](https://aka.ms/fnftool). If none is provided, proceed with
role placeholders as described below. Validate any supplied source before using it.

## Select and use names

- Every fictional company or organization name must exactly match a `CompanyName` value. Never
  shorten, expand, pluralize, parody, combine, or add a suffix, division, or business line to create
  a variant. This applies to every name in the scenario, not just the primary company.
- If a user supplies an unapproved fictional company, substitute `Contoso, Ltd.` if that exact name
  is available in the validated list. Disclose the substitution and reason in the deliverable and
  response without repeating the unapproved name. If the default is unavailable, ask the user to
  select another approved company; do not invent one.
- Every fictional person name must come from the validated person list or another explicitly supplied
  approved-name source. Use `FullName` exactly as written when available; otherwise combine
  `FirstName` and `LastName` from the same row. Never invent, rearrange, or combine names from different
  rows. If a supplied fictional person name is unapproved, use an approved name and disclose the
  substitution and reason in the deliverable and response without repeating the unapproved name.
- If more distinct entities are needed than the validated sources provide, stop before generation and
  tell the user the available counts. Agree on fewer entities or reuse approved names across roles;
  never create extra names or silently exceed the lists.

When no usable approved person-name source is available, use role placeholders such as `Person_001`
or `Store Manager 01`, never realistic invented names. Add a clearly marked `Name Replacement Required`
table to the deliverable and explain which placeholders need approved names. Mark the package as
review-only and tell the user to replace the placeholders using the CELA Fictitious Names Finder
before the content is used in packaging, documentation, advertising, promotional materials, recordings,
or customer-facing demos.

## Email, visuals, and other synthetic details

- For an approved fictional company, use the matching row's `EmailDomain`, not `SourceDomainText`,
  for its email addresses. The username must be only the person's first name. Use `FirstName` from
  that person's approved row when available; do not assume `FullName` is in first-name-first order.
  Ensure addresses are unique across the package. If a first name is unavailable, unsuitable, or
  duplicates another address, select a different approved person or omit the address rather than
  guessing or adding a surname or number.
- For role placeholders, use unique placeholder-safe addresses such as `person001@example.com`.
  Never create addresses that could route to real people unless they use an approved fictional domain
  or `example.com`. Do not guess or derive a company-domain mapping.
- Avoid unique logos and design elements, including AI-generated ones. Prefer the approved company
  name as a stylized logotype or a non-descript functional symbol. If unique artwork is necessary,
  use it only when verified as made by a Microsoft employee or a vendor under a work-for-hire
  agreement; do not use or resemble third-party marks or logos, and do not use clip art. Omit
  unverified artwork.
- Use sequential street numbers, common street names, and deliberately incorrect ZIP codes for
  fictional addresses. For US phone numbers, use `555-0100` through `555-0199` with a North American
  area code other than `800`, `866`, `877`, `888`, or `900`; for international numbers use sequential
  numbers. Never use real personal contact information.
- School names must also meet the approved organization-name rule. Use a theme such as trees where
  possible, and never use a known real school or a person's name. If no approved name meets these
  conditions, refer to the school by its role rather than inventing a name.
- Never use real customer or employee records, confidential project names, financials, incidents,
  performance data, medical records, legal matters, or other production data. Clearly label the
  scenario and its data as synthetic. Do not rank, score, evaluate, or compare named individuals'
  workplace performance; role-based workloads and training capacity are acceptable.

## Validate before delivery

1. Inspect every deliverable and supporting file, including filenames, prompts, tables, images, and
   any copied material. Cross-check every fictional company and person name against its validated
   source, including names supplied by the user. Confirm exact spelling, no variants, and the
   company-to-domain mapping. Check unique and safe email addresses and the other rules above.
2. Confirm that no real sensitive or production data, real-person performance evaluations, or unsafe
   visual or contact details remain. Label the scenario and data synthetic, disclose substitutions,
   and include the replacement table and review-only warning when placeholders were used.
3. Record and report a validation summary: sources checked, usable record counts, selected names and
   domains, number of names checked, substitutions, and whether placeholders were used. Report
   the exact file and condition for failures or uninspectable content; do not deliver affected material
   until it has been verified.
