import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle, ExternalLink, FileSpreadsheet, Landmark, Search, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { sourceLabel } from '../lib/sourceLabel';
import {
  ANNUAL_BUDGETS,
  PROCUREMENT_ITEMS,
  SOMA_HIGHLIGHT_FUNDING,
  type ProcurementItem,
} from '../data/budget';

const formatPeso = (val: number) =>
  new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 2,
  }).format(val);

export default function BudgetPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [procFilter, setProcFilter] = useState<'All' | ProcurementItem['type']>('All');

  const latestBudget = ANNUAL_BUDGETS[0];
  const previousBudget = ANNUAL_BUDGETS[1];
  const latestGeneralFund = latestBudget.generalFund ?? 0;
  const latestSee = latestBudget.specialEconomicEnterprise ?? 0;
  const gfShare = (latestGeneralFund / latestBudget.totalAmount) * 100;
  const seeShare = (latestSee / latestBudget.totalAmount) * 100;

  const filteredProcurement = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROCUREMENT_ITEMS.filter((item) => {
      if (procFilter !== 'All' && item.type !== procFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.officeOrScope.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
      );
    });
  }, [query, procFilter]);

  return (
    <>
      <PageHeader
        eyebrow="Open Fiscal Data & Procurement"
        title="Municipal Budget & Bids Monitor"
        description="Verified FY 2025 and FY 2026 Annual Appropriations, SOMA 2026 multi-sector investments, Commission on Audit standing, and active public procurement records."
        breadcrumb="Budget & Bids"
        actions={
          <a
            href="https://bayambang.gov.ph/bids-and-awards/"
            target="_blank"
            rel="noreferrer"
            className="min-h-11 px-4 py-2.5 rounded-xl bg-white text-ed-navy-ink font-semibold text-sm inline-flex items-center gap-2 hover:bg-blue-50 transition-colors"
          >
            Official Bids &amp; Awards <ExternalLink className="w-4 h-4" />
          </a>
        }
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Top Annual Budget Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-ed-paper rounded-2xl border border-ed-rule p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <div className="font-mono-label text-xs uppercase tracking-wider text-ed-navy font-semibold">
                  Approved Municipal Appropriation
                </div>
                <h2 className="font-display text-2xl font-bold text-ed-ink mt-0.5">
                  FY {latestBudget.fiscalYear} Annual Budget Breakdown
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
                {latestBudget.status}
              </span>
            </div>

            <div className="text-3xl sm:text-4xl font-display font-extrabold text-ed-ink">
              {formatPeso(latestBudget.totalAmount)}
            </div>
            <p className="text-xs sm:text-sm text-ed-ink-3 mt-1">{latestBudget.legalBasis}</p>
            <a
              href={latestBudget.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-block text-xs text-ed-navy underline break-all"
            >
              {sourceLabel(latestBudget.sourceUrl)}
            </a>

            {/* Accessible Stacked Proportional Bar */}
            <div className="mt-6">
              <div className="h-5 w-full rounded-full overflow-hidden flex bg-ed-paper-3 border border-ed-rule">
                <div
                  style={{ width: `${gfShare.toFixed(1)}%` }}
                  className="bg-ed-navy h-full"
                  title={`General Fund: ${gfShare.toFixed(1)}%`}
                />
                <div
                  style={{ width: `${seeShare.toFixed(1)}%` }}
                  className="bg-ed-gold h-full"
                  title={`Special Economic Enterprise: ${seeShare.toFixed(1)}%`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div className="p-4 rounded-xl bg-ed-paper-2 border border-ed-rule">
                  <div className="flex items-center gap-2 text-xs font-semibold text-ed-ink-2">
                    <span className="w-3 h-3 rounded-sm bg-ed-navy inline-block" />
                    General Fund ({gfShare.toFixed(1)}%)
                  </div>
                  <div className="font-display font-bold text-xl text-ed-ink mt-1">
                    {formatPeso(latestGeneralFund)}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-ed-paper-2 border border-ed-rule">
                  <div className="flex items-center gap-2 text-xs font-semibold text-ed-ink-2">
                    <span className="w-3 h-3 rounded-sm bg-ed-gold inline-block" />
                    Special Economic Enterprise ({seeShare.toFixed(1)}%)
                  </div>
                  <div className="font-display font-bold text-xl text-ed-ink mt-1">
                    {formatPeso(latestSee)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FY 2025 Comparison & Audit Standing */}
          <div className="bg-ed-paper rounded-2xl border border-ed-rule p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="font-mono-label text-xs uppercase tracking-wider text-ed-ink-3 font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-ed-sage" />
                Audit &amp; Year-on-Year Comparison
              </div>
              <h2 className="font-display text-xl font-bold text-ed-ink mt-1">
                FY {previousBudget.fiscalYear} vs. FY {latestBudget.fiscalYear}
              </h2>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="p-3.5 rounded-xl bg-ed-paper-2 border border-ed-rule">
                  <dt className="text-xs text-ed-ink-3">
                    FY {previousBudget.fiscalYear} ({previousBudget.status})
                  </dt>
                  <dd className="font-display font-bold text-lg text-ed-ink mt-0.5">
                    {formatPeso(previousBudget.totalAmount)}
                  </dd>
                  <dd className="text-xs text-ed-ink-3 mt-1">{previousBudget.legalBasis}</dd>
                  <dd className="mt-1">
                    <a
                      href={previousBudget.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-ed-navy underline break-all"
                    >
                      {sourceLabel(previousBudget.sourceUrl)}
                    </a>
                  </dd>
                </div>
                <div className="p-3.5 rounded-xl bg-ed-paper-2 border border-ed-rule">
                  <dt className="text-xs text-ed-ink-3">
                    FY {latestBudget.fiscalYear} ({latestBudget.status})
                  </dt>
                  <dd className="font-display font-bold text-lg text-ed-navy mt-0.5">
                    {formatPeso(latestBudget.totalAmount)}
                  </dd>
                </div>
              </dl>
            </div>

            <ul className="mt-5 pt-4 border-t border-ed-rule space-y-2 text-xs text-ed-ink-2">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-ed-sage shrink-0" />
                COA Unmodified (Clean Audit) Opinion — 2024
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-ed-sage shrink-0" />
                DILG Full Disclosure Policy (FDP) Compliant
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-ed-sage shrink-0" />
                2024 Good Financial Housekeeping Certified
              </li>
            </ul>
          </div>
        </div>

        {/* Major SOMA 2026 Verified Program Allocations & Grants */}
        <div className="bg-ed-paper rounded-2xl border border-ed-rule p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <div className="font-mono-label text-xs uppercase tracking-wider text-ed-navy font-semibold flex items-center gap-1.5">
                <Landmark className="w-4 h-4" />
                SOMA 2026 Verified Disclosures
              </div>
              <h2 className="font-display text-2xl font-bold text-ed-ink mt-1">
                Key Program Allocations, Loans &amp; National/World Bank Grants
              </h2>
            </div>
            <a
              href="https://bayambang.gov.ph/soma-2026/"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-ed-navy underline"
            >
              Source: https://bayambang.gov.ph/soma-2026/
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-ed-rule text-xs font-mono-label uppercase text-ed-ink-3">
                  <th className="py-3 pr-4">Program / Project</th>
                  <th className="py-3 px-4">Sector</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 pl-4">Funding Source &amp; Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ed-rule">
                {SOMA_HIGHLIGHT_FUNDING.map((row) => (
                  <tr key={row.program} className="hover:bg-ed-paper-2 align-top">
                    <td className="py-3.5 pr-4 font-semibold text-ed-ink min-w-[220px]">{row.program}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="text-xs font-medium px-2.5 py-1 rounded bg-ed-paper-3 text-ed-ink-2">
                        {row.sector}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono-label font-bold text-ed-navy whitespace-nowrap">
                      {row.amountLabel}
                    </td>
                    <td className="py-3.5 pl-4 text-ed-ink-2 min-w-[260px]">
                      <div className="font-medium text-ed-ink">{row.fundingSource}</div>
                      <div className="text-xs text-ed-ink-3 mt-0.5">{row.details}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Procurement Monitor */}
        <div className="bg-ed-paper rounded-2xl border border-ed-rule p-6 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="font-mono-label text-xs uppercase tracking-wider text-ed-navy font-semibold flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4" />
                Bids &amp; Awards Committee (BAC)
              </div>
              <h2 className="font-display text-2xl font-bold text-ed-ink mt-1">
                2026 Procurement Notices (NOA, ITB &amp; APP)
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-ed-ink-3 absolute left-3 top-1/2 -translate-y-1/2" />
                <label htmlFor="proc-search" className="sr-only">
                  Search procurement records
                </label>
                <input
                  id="proc-search"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    const v = e.target.value;
                    setQuery(v);
                    if (v) setSearchParams({ q: v });
                    else setSearchParams({});
                  }}
                  placeholder="Search goods, road, BPC, barangays..."
                  className="min-h-10 pl-9 pr-3 py-1.5 rounded-lg border border-ed-rule bg-ed-paper-2 text-sm text-ed-ink"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Notice of Award', 'Invitation to Bid', 'Annual Procurement Plan'] as const).map(
                  (t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setProcFilter(t)}
                      className={`min-h-10 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                        procFilter === t
                          ? 'bg-ed-navy text-white'
                          : 'bg-ed-paper-2 text-ed-ink-2 border border-ed-rule hover:bg-ed-paper-3'
                      }`}
                    >
                      {t === 'Annual Procurement Plan' ? 'APP' : t}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="divide-y divide-ed-rule">
            {filteredProcurement.map((item) => (
              <div
                key={item.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap text-xs mb-1">
                    <span
                      className={`font-mono-label px-2 py-0.5 rounded font-semibold ${
                        item.type === 'Notice of Award'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : item.type === 'Invitation to Bid'
                            ? 'bg-ed-navy-tint text-ed-navy-ink'
                            : 'bg-amber-50 text-amber-900 border border-amber-200'
                      }`}
                    >
                      {item.type}
                    </span>
                    <span className="font-mono-label text-ed-ink-3">{item.date}</span>
                    <span className="text-ed-ink-3">· {item.officeOrScope}</span>
                  </div>
                  <h3 className="font-medium text-sm sm:text-base text-ed-ink">{item.title}</h3>
                </div>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-10 px-3.5 py-2 rounded-lg border border-ed-rule bg-ed-paper-2 hover:bg-ed-paper-3 text-xs font-semibold text-ed-navy inline-flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  Source Notice <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
