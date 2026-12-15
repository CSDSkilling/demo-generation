# Module: localization

- **Owner:** Americas (Rob)
- **Status:** DUMMY - replace this file's content with the real module; keep the Module Result in SKILL.md.
- **Called by:** skilling-kit-builder / convert-existing-kit, only when `brief.language` is not English.
  (The trainer chooses the language on the SKILL.md Step 2 Scope card.)
- **Input:** Demo Brief

## DUMMY behaviour

Do not translate anything. Add this line under the kit title:

`> Language requested: <brief.language> (DUMMY - content left in English)`

Return:

```json
{
  "module": "localization",
  "version": "0.1",
  "is_dummy": true,
  "status": "ok",
  "data": { "language": "<brief.language>", "applied": false },
  "question": null,
  "message": "DUMMY: language recorded, not applied."
}
```

## Real module to deliver (Americas)

Generate the kit directly in the target language, not by translating from English (feature #8).


**Names (SKILL.md Common rules, Other languages):** write approved company and person names in the chosen language's script - use
`FullNameNative` from `assets/names.csv` when its script matches, otherwise transliterate the approved name (never a
different or translated name). Email usernames stay the Latin `FirstName`.
