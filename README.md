# BetterBayambang (`betterbayambang`)

A community-maintained civic transparency and public services portal for the **Municipality of Bayambang, Pangasinan**, built in accordance with the [BetterGov.ph BetterLGU Guide](https://lgu.bettergov.ph/guide).

> **Independent Civic Initiative** — Built and maintained by civic-minded volunteers for public transparency. Not an official government website. Official LGU portal: [bayambang.gov.ph](https://bayambang.gov.ph). Cost to the People of the Philippines: **₱0**.

## Features

- **Citizen's Charter & Services Directory (`/services`)** — Searchable municipal frontline services, requirements, fees, processing times, and direct links to official e-services (iBPLS Online Business Permits, ModernDMS).
- **Budget & Procurement Transparency (`/budget`)** — FY 2025 (₱651.58M) and FY 2026 (₱711.38M) Annual Budget breakdown (General Fund & Special Economic Enterprise), SOMA 2026 major grants/projects, COA audit status, and 2026 Notices of Award / Invitations to Bid / Supplemental APP.
- **Officials & 77 Barangays Directory (`/government`)** — Executive leadership, 2025–2028 Sangguniang Bayan members with committee assignments, all 30 Department Heads with office contacts, and all 77 Barangays across 9 districts with Barangay & SK Chairmen.
- **Ordinances & Executive Orders (`/ordinances`)** — Searchable legislative issuances and 2025–2026 Executive Orders linked to official `bayambang.gov.ph` records.
- **Projects, Profile & Heritage (`/projects`)** — Bayambang Poverty Reduction Action Plan (BPRP 2018–2028) impact metrics, major infrastructure and agricultural modernization projects, and local history/tourism landmarks.
- **Hotlines, Contact & BetterLGU Checklist (`/contact`)** — Municipal Hall & emergency hotlines, rate-limited citizen feedback intake template, and BetterLGU Directory readiness checklist.

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** with BetterGov.ph `ed-*` design tokens
- **React Router v7** & **Lucide Icons**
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

## Data Sources

All municipal records are compiled from public sources:
- [Municipality of Bayambang Official Website](https://bayambang.gov.ph)
- [State of the Municipality Address (SOMA) 2026](https://bayambang.gov.ph/soma-2026/)
- [Province of Pangasinan](https://pangasinan.gov.ph) & DILG / PSA Public Records

## License

Code is licensed under the MIT License; public data summaries are shared under CC BY 4.0.
