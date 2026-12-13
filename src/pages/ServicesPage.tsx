import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, ExternalLink, Phone, Search, Wallet } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { MUNICIPAL_SERVICES, type MunicipalService } from '../data/services';
import { MUNICIPALITY_INFO } from '../data/municipality';
import serviceCatalog from '../data/services/services.json';

const CATEGORIES: Array<'All' | MunicipalService['category']> = [
  'All',
  'Business & Tax',
  'Civil Registry',
  'Health & Nutrition',
  'Social Assistance',
  'Employment & Education',
  'Safety & Documents',
];

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState<'All' | MunicipalService['category']>('All');
  const categorySlug = searchParams.get('category');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const allowed = new Set(
      serviceCatalog
        .filter((service) => !categorySlug || service.category.slug === categorySlug)
        .map((service) => service.slug),
    );
    return MUNICIPAL_SERVICES.filter((s) => {
      if (!allowed.has(s.id)) return false;
      const catMatch = categorySlug || selectedCategory === 'All' || s.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.office.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.requirements.some((r) => r.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory, categorySlug]);

  return (
    <>
      <PageHeader
        eyebrow="Citizen's Charter · Anti-Red Tape Act (ARTA)"
        title="Municipal Services Directory"
        description="Step-by-step requirements, processing timelines, office contacts, and direct links to LGU Bayambang online e-services."
        breadcrumb="Services"
        actions={
          <>
            <a
              href={MUNICIPALITY_INFO.eServices.onlineBusinessPermit}
              target="_blank"
              rel="noreferrer"
              className="min-h-11 px-4 py-2.5 rounded-xl bg-white text-ed-navy-ink font-semibold text-sm inline-flex items-center gap-2 hover:bg-blue-50 transition-colors"
            >
              iBPLS Business Permit <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={MUNICIPALITY_INFO.eServices.documentManagement}
              target="_blank"
              rel="noreferrer"
              className="min-h-11 px-4 py-2.5 rounded-xl bg-white/15 border border-white/25 text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-white/25 transition-colors"
            >
              ModernDMS Tracker <ExternalLink className="w-4 h-4" />
            </a>
          </>
        }
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Search & Category Filters */}
        <div className="bg-ed-paper rounded-2xl p-4 sm:p-5 border border-ed-rule shadow-xs mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-ed-ink-3 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <label htmlFor="services-search" className="sr-only">
                Filter municipal services
              </label>
              <input
                id="services-search"
                type="search"
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  if (val) setSearchParams({ q: val });
                  else setSearchParams({});
                }}
                placeholder="Search business permit, birth certificate, AICS, RHU..."
                className="w-full min-h-11 pl-10 pr-4 py-2 rounded-xl border border-ed-rule bg-ed-paper-2 text-sm text-ed-ink placeholder:text-ed-ink-4"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-10 px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    selectedCategory === cat
                      ? 'bg-ed-navy text-white'
                      : 'bg-ed-paper-2 text-ed-ink-2 border border-ed-rule hover:bg-ed-paper-3'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Service Cards */}
        {filtered.length === 0 ? (
          <div className="bg-ed-paper rounded-2xl p-10 border border-ed-rule text-center text-ed-ink-3">
            No municipal services match your filter. Try clearing the search box or switching categories.
          </div>
        ) : (
          <div className="space-y-6">
            {filtered.map((srv) => (
              <article
                key={srv.id}
                className="bg-ed-paper rounded-2xl border border-ed-rule p-6 sm:p-7 shadow-xs"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-ed-rule pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-mono-label text-[11px] uppercase tracking-wider px-2.5 py-1 rounded bg-ed-navy-tint text-ed-navy-ink font-semibold">
                        {srv.category}
                      </span>
                      <span className="text-xs font-medium text-ed-ink-3">
                        {srv.office} · Head: {srv.officeHead}
                      </span>
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-ed-ink">
                      <Link to={`/services/${srv.id}`} className="hover:underline">
                        {srv.title}
                      </Link>
                    </h2>
                    <p className="text-sm sm:text-base text-ed-ink-2 mt-2 leading-relaxed max-w-3xl">
                      {srv.summary}
                    </p>
                  </div>

                  {srv.onlineUrl && (
                    <a
                      href={srv.onlineUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-11 px-4 py-2.5 rounded-xl bg-ed-navy hover:bg-ed-navy-ink text-white font-semibold text-sm inline-flex items-center gap-2 shrink-0 transition-colors"
                    >
                      {srv.onlineLabel ?? 'Open Portal'}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {/* Metadata Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-5">
                  <div className="p-3 rounded-xl bg-ed-paper-2 border border-ed-rule flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-ed-navy shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-mono-label uppercase text-ed-ink-3">Processing Time</div>
                      <div className="text-xs sm:text-sm font-semibold text-ed-ink mt-0.5">
                        {srv.processingTime}
                      </div>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-ed-paper-2 border border-ed-rule flex items-start gap-2.5">
                    <Wallet className="w-4 h-4 text-ed-sage shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-mono-label uppercase text-ed-ink-3">Fees &amp; Payment</div>
                      <div className="text-xs sm:text-sm font-semibold text-ed-ink mt-0.5">{srv.feeNote}</div>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-ed-paper-2 border border-ed-rule flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-ed-ink-2 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-mono-label uppercase text-ed-ink-3">Direct Contact</div>
                      <div className="text-xs sm:text-sm font-semibold text-ed-ink mt-0.5">{srv.contact}</div>
                    </div>
                  </div>
                </div>

                {/* Requirements & Steps */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-display font-bold text-sm uppercase tracking-wider text-ed-ink-2 mb-3">
                      Documentary Requirements
                    </h3>
                    <ul className="space-y-2">
                      {srv.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-2 text-sm text-ed-ink-2">
                          <CheckCircle2 className="w-4 h-4 text-ed-sage shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-sm uppercase tracking-wider text-ed-ink-2 mb-3">
                      Citizen Procedure
                    </h3>
                    <ol className="space-y-2">
                      {srv.steps.map((step, idx) => (
                        <li key={step} className="flex items-start gap-2.5 text-sm text-ed-ink-2">
                          <span className="w-5 h-5 rounded-full bg-ed-navy-tint text-ed-navy-ink font-mono-label text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
