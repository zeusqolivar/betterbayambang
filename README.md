# BetterBayambang (`betterbayambang`)

A community-maintained civic transparency and public services portal for the **Municipality of Bayambang, Pangasinan**, built in accordance with the [BetterGov.ph BetterLGU Guide](https://lgu.bettergov.ph/guide).

> **Independent Civic Initiative** — Built and maintained by civic-minded volunteers for public transparency. Not an official government website. Official LGU portal: [bayambang.gov.ph](https://bayambang.gov.ph). Cost to the People of the Philippines: **₱0**.

## Features

Information architecture follows the [Better Los Baños starter](https://github.com/BetterLosBanos/betterlb) (`config/lgu.config.json`, directory JSON, citizens charter, services by category). Bayambang facts stay in `src/data/*.ts`. `npm run export:data` (also run by `npm run build`) writes the template JSON from those files. Missing facts are labeled `Placeholder`.

- **Services (`/services`)** — Citizen’s charter entries with requirements, fees, and steps where the current records include them, plus iBPLS and ModernDMS links.
- **Government (`/government`)** — Elected officials, 30 departments, and all 77 barangays.
- **OpenLGU (`/openlgu`)** — Ordinances and executive orders already compiled here. Resolutions are not in the current records.
- **Transparency (`/transparency`)** — FY 2025 (₱651.58M) and FY 2026 (₱711.38M) budgets, SOMA allocations, procurement notices, and local projects.
- **Statistics (`/statistics`)** — Population, land area, poverty figures, and published awards already on file.
- **Heritage (`/tourism`)**, **About**, **Contact**, and client-side **Search (`/search`)** using Fuse.js.
- Older paths `/budget`, `/ordinances`, and `/projects` redirect to the sections above.

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** and **@bettergov/kapwa** (the starter’s design system)
- **React Router v7**, **Fuse.js**, and **Lucide Icons**

Not wired in this build, because they need services or secrets this static portal does not have: Cloudflare D1, Meilisearch, Playwright, live PhilGEPS/DPWH indexes, weather, and forex.
- Static-site friendly — deploys free to **Vercel**, **Netlify**, or **GitHub Pages** with no custom domain required (`*.vercel.app` / `*.netlify.app` / `*.github.io`).

## Local Development

```bash
npm install
npm run dev
```

## Build & Verify

```bash
npm run lint
npm run build
npm run preview
```

## Deployment (No Domain Required)

Per [BetterLGU Guide Step 5 & 6](https://lgu.bettergov.ph/guide):
- **Vercel**: Connect the `betterbayambang` GitHub repo — `vercel.json` is preconfigured for SPA routing (`betterbayambang.vercel.app`).
- **Netlify / GitHub Pages**: Run `npm run build` and deploy the `dist/` directory.

## Daily public-fact refresh

`.github/workflows/refresh-public-facts.yml` runs every day at 06:00 Asia/Manila (`0 22 * * *` UTC) and when someone starts it with `workflow_dispatch`. It runs `npm run refresh:facts`, then `npm run build`, and pushes a commit to `main` only when cited news, budget, or procurement data changed.

The script reads the public WordPress JSON on [bayambang.gov.ph](https://bayambang.gov.ph). It does not use paid APIs or repository secrets. If a source blocks the fetch or the figure is ambiguous, the last stored value stays and the gap is written to `src/data/live/refresh-report.json` and to the Actions job summary.

## Data Sources

All municipal records are compiled from public sources:
- [Municipality of Bayambang Official Website](https://bayambang.gov.ph)
- [State of the Municipality Address (SOMA) 2026](https://bayambang.gov.ph/soma-2026/)
- [Province of Pangasinan](https://pangasinan.gov.ph) & DILG / PSA Public Records

## License

Code is licensed under the MIT License; public data summaries are shared under CC BY 4.0.
