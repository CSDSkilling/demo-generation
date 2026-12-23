# Kit blueprint (supporting file for skilling-kit-builder)

From the original `mtt-class-copilotskillingkit` blueprint. Only change: skill levels are not used in v1.

## 1. Industry → default focus areas

| Industry | Trainer hook | Default focus areas |
|---|---|---|
| Healthcare | Spend more time on patients, less on paperwork. | Patient visit summaries · Care coordination · Compliance & policy |
| Financial Services | From analysis to client-ready in minutes. | Client portfolio reviews · Risk & compliance · Market commentary |
| Manufacturing | Keep the line moving with less admin. | Shift handover reports · Quality & incident reports · Supplier communications |
| Retail | From floor to forecast - faster. | Merchandising plans · Store operations · Regional reporting |
| Public Sector | Serve constituents with less red tape. | Constituent responses · Policy briefs · Program reporting |
| Education | More time teaching, less time on admin. | Lesson planning · Family communication · Administrative reporting |
| Professional Services | Bill more, prep less. | Client deliverables · Engagement summaries · Proposal drafting |
| Energy & Utilities | Keep operations and compliance in sync. | Field operations reports · Regulatory compliance · Outage/incident communications |

Any other industry (e.g. Steel, Telecom): infer a hook and 3 focus areas the same way.

## 2. What each product demonstrates

| Brief code | Copilot experience | Demonstrates |
|---|---|---|
| copilot_chat | Microsoft 365 Copilot Chat | Grounded Q&A; summarise, draft or plan against the demo files |
| prebuilt_agents | Researcher / Analyst agents | Multi-source research brief (Researcher) or deeper data analysis of the workbook (Analyst) |
| word | Copilot in Word | Draft, rewrite or summarise the narrative deliverable (report, letter, SOP) |
| excel | Copilot in Excel | Analyse, clean and chart the workbook; formulas, conditional formatting, insights |
| outlook | Copilot in Outlook | Summarise the thread, draft the reply or send, coach tone |
| powerpoint | Copilot in PowerPoint | Turn the doc or data into a briefing deck with speaker notes |
| cowork | Copilot Cowork | The multi-app agentic move: chain a whole workflow (read the file → build the doc → draft the email) in one ask |
| agent_builder | Agent Builder | Package the recurring task as a reusable agent: name, purpose, grounding files, 2 starter instructions |

## 3. ROI model (compute with a code tool, never by hand)

```
minutes_saved_per_run   = before_minutes - with_copilot_minutes
daily_minutes_saved     = minutes_saved_per_run x runs_per_day
weekly_hours_per_person = daily_minutes_saved x work_days_per_week / 60
weekly_cost_saved       = weekly_hours_per_person x loaded_hourly_rate
annual_team_saving      = weekly_hours_per_person x work_weeks x team_size x loaded_hourly_rate
```

Defaults (state them in the kit): `loaded_hourly_rate = $85/hr`, `work_days_per_week = 5`, `work_weeks = 46`,
`team_size` = a modest, sensible number for the role. Time per task comes from each card's Time saved. Every figure
is shown with its assumptions and the phrase "illustrative estimate". Base the overall ROI on the selected products.

## 5. Demo-file conventions

- Name: `<Subject>_<Month>.<ext>` (no customer prefix), introduced in the storyline, reused verbatim in every prompt.
- Real structure: sheet and column names, realistic synthetic rows, or document sections - so the demo runs live.
- Real customer: data clearly synthetic; never present invented rows as the customer's real data.
