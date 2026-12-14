import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  ExternalLink,
  FileCheck2,
  FileText,
  Landmark,
  MapPin,
  Newspaper,
  PhoneCall,
  Search,
  ShieldAlert,
  TrendingDown,
  Users,
} from 'lucide-react';
import { MUNICIPALITY_INFO, HOTLINES, RECOGNITIONS } from '../data/municipality';
import { ANNUAL_BUDGETS, PROCUREMENT_ITEMS } from '../data/budget';
import { MUNICIPAL_SERVICES } from '../data/services';
import { ISSUANCES } from '../data/ordinances';
import { BPRP_METRICS, LATEST_NEWS } from '../data/projects';
import SearchModal from '../components/SearchModal';
import { sourceLabel } from '../lib/sourceLabel';

export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [heroQuery, setHeroQuery] = useState('');

  const latestBudget = ANNUAL_BUDGETS[0];
  const previousBudget = ANNUAL_BUDGETS[1];
  const budgetGrowthPct = (
    ((latestBudget.totalAmount - previousBudget.totalAmount) / previousBudget.totalAmount) *
    100
  ).toFixed(1);
  const formatMillions = (amount: number) => `₱${(amount / 1_000_000).toFixed(2)}M`;

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(true);
  };

  return (
    <>
      {/* Band Navy Hero (Flat, High-Contrast BetterGov.ph Aesthetic) */}
      <section className="bg-ed-navy-2 text-white border-b border-ed-navy-ink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-medium text-blue-50 mb-5">
                <Landmark className="w-3.5 h-3.5 text-amber-300" />
                BetterGov.ph Civic Transparency Portal · Municipality of Bayambang
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                Public records, budgets, and municipal services—clear and open to every Bayambangueño.
              </h1>

              <p className="mt-4 text-base sm:text-lg text-blue-100 leading-relaxed max-w-2xl">
                An independent, volunteer-maintained portal for the{' '}
                <strong className="text-white font-semibold">1st-Class Municipality of Bayambang, Pangasinan</strong>{' '}
                (3rd Congressional District). Explore FY {latestBudget.fiscalYear} budgets, 30 departments, Sangguniang Bayan ordinances,
                procurement awards, and all 77 barangays in one place.
              </p>

              {/* Hero Search */}
              <form onSubmit={handleHeroSearch} className="mt-7 max-w-xl">
                <label htmlFor="hero-search-input" className="sr-only">
                  Search Bayambang services, officials, barangays, or ordinances
                </label>
                <div className="flex flex-col sm:flex-row gap-2 bg-white p-1.5 rounded-xl shadow-lg border border-white/20">
                  <div className="flex items-center gap-2.5 flex-1 px-3">
                    <Search className="w-5 h-5 text-ed-ink-3 shrink-0" />
                    <input
                      id="hero-search-input"
                      type="text"
                      value={heroQuery}
                      onChange={(e) => setHeroQuery(e.target.value)}
                      placeholder="Search permits, officials, barangay, or ordinance..."
                      className="w-full py-2.5 text-sm sm:text-base text-ed-ink placeholder:text-ed-ink-4 bg-transparent focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-11 px-5 py-2.5 rounded-lg bg-ed-navy hover:bg-ed-navy-ink text-white font-semibold text-sm cursor-pointer transition-colors shrink-0"
                  >
                    Search Portal
                  </button>
                </div>
              </form>

              {/* Quick Action Links */}
              <div className="mt-6 flex flex-wrap gap-2.5 text-xs sm:text-sm">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/12 hover:bg-white/20 text-white border border-white/15 transition-colors"
                >
                  <FileCheck2 className="w-4 h-4 text-amber-300" />
                  Business Permits &amp; Services
                </Link>
                <Link
                  to="/transparency/financial"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/12 hover:bg-white/20 text-white border border-white/15 transition-colors"
                >
                  <Landmark className="w-4 h-4 text-emerald-300" />
                  FY {latestBudget.fiscalYear} Budget ({formatMillions(latestBudget.totalAmount)})
                </Link>
                <Link
                  to="/government/barangays"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/12 hover:bg-white/20 text-white border border-white/15 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-blue-200" />
                  77 Barangays Directory
                </Link>
              </div>
            </div>

            {/* Municipal Snapshot Card */}
            <div className="lg:col-span-5">
              <div className="bg-ed-paper text-ed-ink rounded-2xl p-6 shadow-xl border border-ed-rule">
                <div className="flex items-center justify-between border-b border-ed-rule pb-3 mb-4">
                  <div>
                    <div className="font-mono-label text-[11px] uppercase tracking-wider text-ed-ink-3">
                      Municipality Snapshot
                    </div>
                    <h2 className="font-display font-bold text-lg text-ed-ink">
                      Bayambang, Pangasinan ({MUNICIPALITY_INFO.zipCode})
                    </h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
                    ISO 9001:2015 · SGLG
                  </span>
                </div>

                <dl className="grid grid-cols-2 gap-4 text-sm">
                  <div className="p-3 rounded-xl bg-ed-paper-2 border border-ed-rule">
                    <dt className="text-xs text-ed-ink-3">FY {latestBudget.fiscalYear} Budget</dt>
                    <dd className="font-display font-bold text-xl text-ed-navy mt-0.5">
                      {formatMillions(latestBudget.totalAmount)}
                    </dd>
                    <dd className="text-[11px] text-emerald-700 font-medium">
                      +{budgetGrowthPct}% vs FY {previousBudget.fiscalYear}
                    </dd>
                    <dd className="mt-1">
                      <a
                        href={latestBudget.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-ed-navy underline break-all"
                      >
                        {sourceLabel(latestBudget.sourceUrl)}
                      </a>
                    </dd>
                  </div>
                  <div className="p-3 rounded-xl bg-ed-paper-2 border border-ed-rule">
                    <dt className="text-xs text-ed-ink-3">Population (PSA 2020)</dt>
                    <dd className="font-display font-bold text-xl text-ed-ink mt-0.5">129,011</dd>
                    <dd className="text-[11px] text-ed-ink-3">77 Barangays · 143.94 km²</dd>
                  </div>
                  <div className="p-3 rounded-xl bg-ed-paper-2 border border-ed-rule">
                    <dt className="text-xs text-ed-ink-3">Poverty Incidence (BPRP)</dt>
                    <dd className="font-display font-bold text-xl text-ed-sage mt-0.5">19.4%</dd>
                    <dd className="text-[11px] text-ed-ink-3">Down from 24.5% (2015)</dd>
                  </div>
                  <div className="p-3 rounded-xl bg-ed-paper-2 border border-ed-rule">
                    <dt className="text-xs text-ed-ink-3">Audit Status (COA 2024)</dt>
                    <dd className="font-display font-bold text-lg text-ed-ink mt-0.5">Unmodified</dd>
                    <dd className="text-[11px] text-ed-ink-3">Clean audit &amp; FDP compliant</dd>
                  </div>
                </dl>

                <div className="mt-4 pt-4 border-t border-ed-rule flex flex-wrap items-center justify-between gap-2 text-xs text-ed-ink-3">
                  <span>Mayor: Hon. Niña Jose-Quiambao</span>
                  <Link
                    to="/government"
                    className="font-semibold text-ed-navy hover:underline inline-flex items-center gap-1"
                  >
                    All Officials <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Hotlines & Official e-Services Strip */}
      <section className="bg-ed-paper border-b border-ed-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-50 text-ed-red border border-red-200 text-xs font-bold uppercase tracking-wide">
              <ShieldAlert className="w-3.5 h-3.5" />
              24/7 Hotlines
            </span>
            {HOTLINES.slice(0, 3).map((h) => (
              <a
                key={h.id}
                href={h.telHref}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-ed-ink hover:text-ed-navy transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-ed-red" />
                <span className="text-ed-ink-3">{h.label.split(' ')[0]}:</span>
                <span className="font-mono-label font-semibold">{h.number}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 flex-wrap text-xs sm:text-sm">
            <a
              href={MUNICIPALITY_INFO.eServices.onlineBusinessPermit}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-ed-navy hover:underline"
            >
              iBPLS Business Permit
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <span className="text-ed-rule-strong">•</span>
            <a
              href={MUNICIPALITY_INFO.eServices.documentManagement}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-ed-navy hover:underline"
            >
              ModernDMS Tracking
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Core Public Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="font-mono-label text-xs uppercase tracking-wider text-ed-navy font-semibold">
              Citizen&apos;s Charter Directory
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ed-ink mt-1">
              Frontline Municipal Services
            </h2>
            <p className="text-sm sm:text-base text-ed-ink-3 mt-1">
              Clear requirements, processing times, fees, and direct office contacts without red tape.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ed-navy hover:underline shrink-0"
          >
            View all {MUNICIPAL_SERVICES.length} service guides
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MUNICIPAL_SERVICES.slice(0, 6).map((service) => (
            <Link
              key={service.id}
              to={`/services?q=${encodeURIComponent(service.title)}`}
              className="group bg-ed-paper rounded-2xl p-6 border border-ed-rule hover:border-ed-navy transition-colors shadow-xs flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono-label uppercase tracking-wide px-2.5 py-1 rounded-md bg-ed-navy-tint text-ed-navy-ink font-semibold">
                    {service.category}
                  </span>
                  <span className="text-xs text-ed-ink-3">{service.processingTime.split(';')[0]}</span>
                </div>
                <h3 className="font-display font-bold text-lg text-ed-ink group-hover:text-ed-navy transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-ed-ink-3 mt-2 leading-relaxed line-clamp-3">
                  {service.summary}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-ed-rule flex items-center justify-between text-xs text-ed-ink-2">
                <span className="truncate font-medium">{service.office}</span>
                <ArrowRight className="w-4 h-4 text-ed-navy shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Transparency Pillars: Budget + Ordinances + BPRP */}
      <section className="bg-ed-paper border-y border-ed-rule py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Budget & Procurement Card */}
            <div className="rounded-2xl border border-ed-rule bg-ed-paper-2 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-ed-navy font-semibold text-xs uppercase tracking-wider font-mono-label">
                  <Landmark className="w-4 h-4" />
                  Fiscal Transparency
                </div>
                <h3 className="font-display font-bold text-xl text-ed-ink mt-2">
                  FY {latestBudget.fiscalYear} Annual Budget: {formatMillions(latestBudget.totalAmount)}
                </h3>
                <p className="text-sm text-ed-ink-3 mt-2 leading-relaxed">
                  {latestBudget.legalBasis}
                  {latestBudget.generalFund != null && latestBudget.specialEconomicEnterprise != null
                    ? `: ${formatMillions(latestBudget.generalFund)} General Fund and ${formatMillions(latestBudget.specialEconomicEnterprise)} Special Economic Enterprise.`
                    : '.'}
                </p>
                <a
                  href={latestBudget.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-xs text-ed-navy underline break-all"
                >
                  {sourceLabel(latestBudget.sourceUrl)}
                </a>
                <div className="mt-4 space-y-2.5">
                  {PROCUREMENT_ITEMS.slice(0, 3).map((item) => (
                    <div key={item.id} className="p-3 rounded-xl bg-ed-paper border border-ed-rule text-xs">
                      <div className="font-mono-label text-[11px] text-ed-navy font-semibold">
                        {item.type} · {item.date}
                      </div>
                      <div className="text-ed-ink font-medium mt-0.5 line-clamp-2">{item.title}</div>
                    </div>
                  ))}
                </div>
              </div>
              <Link
                to="/transparency/financial"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ed-navy hover:underline"
              >
                Explore budget &amp; {PROCUREMENT_ITEMS.length} procurement notices
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Legislative Issuances Card */}
            <div className="rounded-2xl border border-ed-rule bg-ed-paper-2 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-ed-navy font-semibold text-xs uppercase tracking-wider font-mono-label">
                  <FileText className="w-4 h-4" />
                  Sangguniang Bayan &amp; Executive
                </div>
                <h3 className="font-display font-bold text-xl text-ed-ink mt-2">
                  Recent Ordinances &amp; Orders
                </h3>
                <p className="text-sm text-ed-ink-3 mt-2 leading-relaxed">
                  Browse local laws enacted by the Sangguniang Bayan (2025–2028 term) and Executive Orders from the
                  Office of the Mayor.
                </p>
                <div className="mt-4 space-y-2.5">
                  {ISSUANCES.slice(0, 3).map((iss) => (
                    <div key={iss.id} className="p-3 rounded-xl bg-ed-paper border border-ed-rule text-xs">
                      <div className="font-mono-label text-[11px] text-ed-ink-3 font-semibold">
                        {iss.kind} · {iss.date}
                      </div>
                      <div className="text-ed-ink font-medium mt-0.5 line-clamp-2">{iss.title}</div>
                    </div>
                  ))}
                </div>
              </div>
              <Link
                to="/openlgu"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ed-navy hover:underline"
              >
                Browse all {ISSUANCES.length} tracked issuances
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* BPRP & Community Impact Card */}
            <div className="rounded-2xl border border-ed-rule bg-ed-paper-2 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-ed-sage font-semibold text-xs uppercase tracking-wider font-mono-label">
                  <TrendingDown className="w-4 h-4" />
                  Poverty Reduction &amp; Projects
                </div>
                <h3 className="font-display font-bold text-xl text-ed-ink mt-2">
                  BPRP 2018–2028 Impact
                </h3>
                <p className="text-sm text-ed-ink-3 mt-2 leading-relaxed">
                  {BPRP_METRICS.title} tracks multi-sector investments in education, healthcare, agriculture, and
                  livelihood.
                </p>
                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-ed-paper border border-ed-rule flex justify-between items-center gap-2">
                    <dt className="text-ed-ink-3">Poverty Incidence Reduction</dt>
                    <dd className="font-display font-bold text-sm text-ed-sage">
                      {BPRP_METRICS.baseline2015} → {BPRP_METRICS.latestPsa2021}
                    </dd>
                  </div>
                  <div className="p-3 rounded-xl bg-ed-paper border border-ed-rule flex justify-between items-center gap-2">
                    <dt className="text-ed-ink-3">4Ps Graduated Families</dt>
                    <dd className="font-display font-bold text-sm text-ed-ink">
                      {BPRP_METRICS.fourPsGraduated2022to2025}
                    </dd>
                  </div>
                  <div className="p-3 rounded-xl bg-ed-paper border border-ed-rule flex justify-between items-center gap-2">
                    <dt className="text-ed-ink-3">KSB Outreach (2022–Present)</dt>
                    <dd className="font-display font-bold text-sm text-ed-ink">66,564+ served</dd>
                  </div>
                </dl>
              </div>
              <Link
                to="/transparency/infrastructure"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ed-navy hover:underline"
              >
                View major projects &amp; heritage
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Governance Awards & Latest News */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="font-mono-label text-xs uppercase tracking-wider text-ed-navy font-semibold flex items-center gap-1.5">
                  <Newspaper className="w-3.5 h-3.5" />
                  Latest LGU Updates (2026)
                </div>
                <h2 className="font-display text-2xl font-bold text-ed-ink mt-1">
                  News &amp; Public Announcements
                </h2>
              </div>
              <a
                href="https://bayambang.gov.ph/news/"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-ed-navy hover:underline inline-flex items-center gap-1"
              >
                Official Newsroom <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="space-y-4">
              {LATEST_NEWS.map((news) => (
                <a
                  key={news.sourceUrl}
                  href={news.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block bg-ed-paper rounded-2xl p-5 border border-ed-rule hover:border-ed-navy transition-colors"
                >
                  <div className="flex items-center gap-2 text-xs text-ed-ink-3 mb-1.5">
                    <span className="font-mono-label px-2 py-0.5 rounded bg-ed-paper-3 text-ed-ink-2 font-medium">
                      {news.tag}
                    </span>
                    <span>{news.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-ed-ink flex items-start justify-between gap-2">
                    <span>{news.title}</span>
                    <ExternalLink className="w-4 h-4 text-ed-ink-4 shrink-0 mt-1" />
                  </h3>
                  <p className="text-sm text-ed-ink-3 mt-1.5 leading-relaxed">{news.excerpt}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-ed-paper rounded-2xl p-6 border border-ed-rule">
              <div className="font-mono-label text-xs uppercase tracking-wider text-ed-gold font-semibold flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                Verified Recognitions
              </div>
              <h2 className="font-display text-xl font-bold text-ed-ink mt-1 mb-4">
                Governance &amp; Quality Benchmarks
              </h2>
              <ul className="divide-y divide-ed-rule">
                {RECOGNITIONS.slice(0, 6).map((rec) => (
                  <li key={rec.title} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-semibold text-ed-ink">{rec.title}</span>
                      <span className="font-mono-label text-xs px-2 py-0.5 rounded bg-ed-paper-2 border border-ed-rule text-ed-ink-2 shrink-0">
                        {rec.year}
                      </span>
                    </div>
                    <p className="text-xs text-ed-ink-3 mt-0.5">{rec.issuer}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-ed-rule grid grid-cols-2 gap-3">
                <Link
                  to="/government"
                  className="p-3 rounded-xl bg-ed-paper-2 hover:bg-ed-paper-3 border border-ed-rule text-xs font-semibold text-ed-ink inline-flex items-center gap-2 transition-colors"
                >
                  <Building2 className="w-4 h-4 text-ed-navy" />
                  30 Dept. Heads
                </Link>
                <Link
                  to="/government/barangays"
                  className="p-3 rounded-xl bg-ed-paper-2 hover:bg-ed-paper-3 border border-ed-rule text-xs font-semibold text-ed-ink inline-flex items-center gap-2 transition-colors"
                >
                  <Users className="w-4 h-4 text-ed-navy" />
                  77 Barangays
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} initialQuery={heroQuery} />
    </>
  );
}
