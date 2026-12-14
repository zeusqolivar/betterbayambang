# Contributing to BetterBayambang

Thank you for helping keep Bayambang's public data accessible, accurate, and up to date!

## How to Update Data

All structured municipal data lives under `src/data/`:
- `src/data/municipality.ts` — General facts, hotlines, awards, history, and BetterLGU guide metadata
- `src/data/officials.ts` — Executive leadership, Sangguniang Bayan members, and 30 Department Heads
- `src/data/barangays.ts` — All 77 barangays grouped by District 1–9 with Barangay & SK Chairmen
- `src/data/budget.ts` — annual budgets, SOMA grants, and procurement notices. Budgets and procurement notices are loaded from `src/data/live/`
- `src/data/live/` — news, budgets, and procurement JSON updated by `npm run refresh:facts`. Gaps stay in `refresh-report.json`
- `src/data/ordinances.ts` — Municipal Ordinances and Executive Orders
- `src/data/services.ts` — Frontline municipal services and e-service links
- `src/data/projects.ts` — BPRP 2018–2028 metrics, infrastructure, agriculture, social programs, and news

## Verification Standards

1. Cite official public sources (`bayambang.gov.ph`, Sangguniang Panlalawigan resolutions, COA reports, PSA census, DBM).
2. Run `npm run lint` and `npm run build` before opening a Pull Request.
3. Never include unverified private personal phone numbers or non-public personal data.
