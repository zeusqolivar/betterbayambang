import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ExternalLink, FileText, Search } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { ISSUANCES, type Issuance } from '../data/ordinances';

export default function OrdinancesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const typeParam = searchParams.get('type');
  const initialKind: 'All' | Issuance['kind'] =
    typeParam === 'ordinance' ? 'Ordinance' : typeParam === 'executive_order' ? 'Executive Order' : 'All';
  const [kindFilter, setKindFilter] = useState<'All' | Issuance['kind']>(initialKind);
  const resolutionsRequested = typeParam === 'resolution';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (resolutionsRequested) return [];
    return ISSUANCES.filter((item) => {
      if (kindFilter !== 'All' && item.kind !== kindFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, kindFilter, resolutionsRequested]);

  return (
    <>
      <PageHeader
        eyebrow="Legislative & Executive Issuances"
        title="Municipal Ordinances & Executive Orders"
        description="Searchable citizen summaries of Sangguniang Bayan ordinances and Executive Orders issued by the Municipality of Bayambang, linked to official records."
        breadcrumb="Ordinances & Orders"
        actions={
          <div className="flex flex-wrap gap-2">
            <a
              href="https://bayambang.gov.ph/municipal-ordinances/"
              target="_blank"
              rel="noreferrer"
              className="min-h-11 px-4 py-2.5 rounded-xl bg-white text-ed-navy-ink font-semibold text-sm inline-flex items-center gap-2 hover:bg-blue-50 transition-colors"
            >
              Official Ordinances <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://bayambang.gov.ph/municipal-executive-orders/"
              target="_blank"
              rel="noreferrer"
              className="min-h-11 px-4 py-2.5 rounded-xl bg-white/15 border border-white/25 text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-white/25 transition-colors"
            >
              Executive Orders <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        }
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-ed-paper rounded-2xl p-4 sm:p-5 border border-ed-rule shadow-xs mb-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-ed-ink-3 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <label htmlFor="ordinances-search" className="sr-only">
              Search municipal ordinances and executive orders
            </label>
            <input
              id="ordinances-search"
              type="search"
              value={query}
              onChange={(e) => {
                const v = e.target.value;
                setQuery(v);
                if (v) setSearchParams({ q: v });
                else setSearchParams({});
              }}
              placeholder="Search ordinance, anti-noise, market, BPC, San Roque Dam..."
              className="w-full min-h-11 pl-10 pr-4 py-2 rounded-xl border border-ed-rule bg-ed-paper-2 text-sm text-ed-ink"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', 'Ordinance', 'Executive Order'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setKindFilter(k)}
                className={`min-h-10 px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  kindFilter === k
                    ? 'bg-ed-navy text-white'
                    : 'bg-ed-paper-2 text-ed-ink-2 border border-ed-rule hover:bg-ed-paper-3'
                }`}
              >
                {k === 'All' ? `All (${ISSUANCES.length})` : `${k}s`}
              </button>
            ))}
          </div>
        </div>

        {resolutionsRequested && (
          <p className="mb-4 rounded-xl border border-ed-rule bg-ed-paper p-4 text-sm text-ed-ink-2">
            Placeholder — Sangguniang Bayan resolutions are not in the current records. Ordinances and executive orders below are the issuances this repository already has.
          </p>
        )}

        <div className="space-y-4">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="bg-ed-paper rounded-2xl border border-ed-rule p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
                  <span
                    className={`font-mono-label uppercase px-2.5 py-0.5 rounded font-semibold ${
                      item.kind === 'Ordinance'
                        ? 'bg-ed-navy-tint text-ed-navy-ink'
                        : 'bg-amber-50 text-amber-900 border border-amber-200'
                    }`}
                  >
                    {item.kind}
                  </span>
                  <span className="font-mono-label text-ed-ink-3">{item.date}</span>
                  <span className="px-2 py-0.5 rounded bg-ed-paper-2 border border-ed-rule text-ed-ink-2 font-medium">
                    {item.category}
                  </span>
                </div>
                <h2 className="font-display font-bold text-lg text-ed-ink">
                  <Link to={`/openlgu/${item.id}`} className="hover:underline">
                    {item.title}
                  </Link>
                </h2>
                <p className="text-sm text-ed-ink-2 mt-1.5 leading-relaxed max-w-3xl">{item.summary}</p>
              </div>

              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="min-h-11 px-4 py-2 rounded-xl border border-ed-rule bg-ed-paper-2 hover:bg-ed-paper-3 text-xs font-semibold text-ed-navy inline-flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <FileText className="w-4 h-4" />
                View Official Record
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
