import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Compass, History, Landmark, TrendingDown } from 'lucide-react';
import { slugify } from '../lib/slug';
import PageHeader from '../components/PageHeader';
import { BPRP_METRICS, HERITAGE_HIGHLIGHTS, MAJOR_PROJECTS, type MajorProject } from '../data/projects';
import { MUNICIPALITY_INFO, RECOGNITIONS } from '../data/municipality';

const SECTORS: Array<'All' | MajorProject['sector']> = [
  'All',
  'Infrastructure',
  'Education',
  'Agriculture',
  'Health & Social',
  'Clean Energy & Environment',
  'Tourism & Economy',
];

export default function ProjectsPage() {
  const [sector, setSector] = useState<'All' | MajorProject['sector']>('All');

  const projects =
    sector === 'All' ? MAJOR_PROJECTS : MAJOR_PROJECTS.filter((p) => p.sector === sector);

  return (
    <>
      <PageHeader
        eyebrow="Development, Impact & Heritage"
        title="Projects, BPRP & Municipal Profile"
        description="Tracking the Bayambang Poverty Reduction Action Plan (2018–2028), infrastructure and agricultural investments, national awards, and Bayambang's 400+ year history."
        breadcrumb="Projects & Profile"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        <p className="rounded-xl border border-ed-rule bg-ed-paper p-4 text-sm text-ed-ink-2">
          Placeholder — the template’s live DPWH project index is not connected. The projects on this page are the local records already stored in this repository.
        </p>
        {/* BPRP Impact Banner */}
        <div className="bg-ed-paper rounded-2xl border border-ed-rule p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="font-mono-label text-xs uppercase tracking-wider text-ed-sage font-semibold flex items-center gap-1.5">
                <TrendingDown className="w-4 h-4" />
                Ten-Year Development Roadmap
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ed-ink mt-1">
                {BPRP_METRICS.title}
              </h2>
              <p className="text-sm sm:text-base text-ed-ink-2 mt-2 leading-relaxed">
                Launched in 2018 to align municipal budgeting, education, health, and agricultural
                support around measurable poverty reduction across all 77 barangays.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 shrink-0">
              <div className="p-4 rounded-xl bg-ed-paper-2 border border-ed-rule">
                <div className="text-xs text-ed-ink-3">2015 Baseline → 2021 PSA</div>
                <div className="font-display font-bold text-xl text-ed-sage mt-1">
                  {BPRP_METRICS.baseline2015} → {BPRP_METRICS.latestPsa2021}
                </div>
                <div className="text-[11px] font-medium text-ed-ink-2">{BPRP_METRICS.reduction}</div>
              </div>
              <div className="p-4 rounded-xl bg-ed-paper-2 border border-ed-rule">
                <div className="text-xs text-ed-ink-3">4Ps Graduated Families</div>
                <div className="font-display font-bold text-xl text-ed-ink mt-1">4,821</div>
                <div className="text-[11px] font-medium text-ed-ink-2">2,804 latest yr (Region I #1)</div>
              </div>
              <div className="p-4 rounded-xl bg-ed-paper-2 border border-ed-rule">
                <div className="text-xs text-ed-ink-3">KSB Outreach Beneficiaries</div>
                <div className="font-display font-bold text-xl text-ed-navy mt-1">66,564+</div>
                <div className="text-[11px] font-medium text-ed-ink-2">Since 2022 across 77 brgys</div>
              </div>
            </div>
          </div>
        </div>

        {/* Major Projects Section */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="font-mono-label text-xs uppercase tracking-wider text-ed-navy font-semibold flex items-center gap-1.5">
                <Landmark className="w-4 h-4" />
                Capital &amp; Convergence Projects
              </div>
              <h2 className="font-display text-2xl font-bold text-ed-ink mt-1">
                Infrastructure, Agriculture &amp; Social Programs
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {SECTORS.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setSector(sec)}
                  className={`min-h-10 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    sector === sec
                      ? 'bg-ed-navy text-white'
                      : 'bg-ed-paper text-ed-ink-2 border border-ed-rule hover:bg-ed-paper-3'
                  }`}
                >
                  {sec}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((p) => (
              <article
                key={p.title}
                className="bg-ed-paper rounded-2xl border border-ed-rule p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-label text-[11px] uppercase px-2.5 py-0.5 rounded bg-ed-paper-3 text-ed-ink-2 font-semibold">
                      {p.sector}
                    </span>
                    <span
                      className={`font-mono-label text-[11px] px-2.5 py-0.5 rounded font-semibold ${
                        p.status === 'Completed'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : p.status === 'Ongoing'
                            ? 'bg-ed-navy-tint text-ed-navy-ink'
                            : 'bg-amber-50 text-amber-900 border border-amber-200'
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-ed-ink">
                    <Link to={`/transparency/infrastructure/${slugify(p.title)}`} className="hover:underline">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-ed-ink-2 mt-2 leading-relaxed">{p.impact}</p>
                </div>

                <dl className="mt-5 pt-4 border-t border-ed-rule space-y-1.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-ed-ink-3">Location:</dt>
                    <dd className="font-medium text-ed-ink text-right">{p.location}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ed-ink-3">Funding:</dt>
                    <dd className="font-semibold text-ed-navy text-right">{p.funding}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>

        {/* History, Profile & Recognitions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-ed-paper rounded-2xl border border-ed-rule p-6 sm:p-7 shadow-xs">
            <div className="font-mono-label text-xs uppercase tracking-wider text-ed-navy font-semibold flex items-center gap-1.5">
              <History className="w-4 h-4" />
              Municipal Profile &amp; Heritage
            </div>
            <h2 className="font-display text-2xl font-bold text-ed-ink mt-1 mb-5">
              History, Geography &amp; Cultural Landmarks
            </h2>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-xs">
              <div className="p-3.5 rounded-xl bg-ed-paper-2 border border-ed-rule">
                <dt className="text-ed-ink-3">Classification &amp; District</dt>
                <dd className="font-semibold text-ed-ink mt-0.5">
                  {MUNICIPALITY_INFO.classification} · {MUNICIPALITY_INFO.congressionalDistrict}
                </dd>
              </div>
              <div className="p-3.5 rounded-xl bg-ed-paper-2 border border-ed-rule">
                <dt className="text-ed-ink-3">Foundation Day</dt>
                <dd className="font-semibold text-ed-ink mt-0.5">
                  {MUNICIPALITY_INFO.foundationDate} ({MUNICIPALITY_INFO.foundationProclamation})
                </dd>
              </div>
              <div className="p-3.5 rounded-xl bg-ed-paper-2 border border-ed-rule">
                <dt className="text-ed-ink-3">Land Area &amp; River Basin</dt>
                <dd className="font-semibold text-ed-ink mt-0.5">
                  {MUNICIPALITY_INFO.landArea} ({MUNICIPALITY_INFO.landAreaNote})
                </dd>
              </div>
              <div className="p-3.5 rounded-xl bg-ed-paper-2 border border-ed-rule">
                <dt className="text-ed-ink-3">Neighboring Municipalities</dt>
                <dd className="font-semibold text-ed-ink mt-0.5">
                  Malasiqui (N), Camiling, Tarlac (S), Bautista (E), Urbiztondo (W)
                </dd>
              </div>
            </dl>

            <div className="space-y-4">
              {HERITAGE_HIGHLIGHTS.map((h) => (
                <div key={h.title} className="p-4 rounded-xl bg-ed-paper-2 border border-ed-rule">
                  <h3 className="font-display font-bold text-base text-ed-ink flex items-center gap-2">
                    <Compass className="w-4 h-4 text-ed-navy shrink-0" />
                    {h.title}
                  </h3>
                  <p className="text-sm text-ed-ink-2 mt-1.5 leading-relaxed">{h.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-ed-paper rounded-2xl border border-ed-rule p-6 sm:p-7 shadow-xs">
            <div className="font-mono-label text-xs uppercase tracking-wider text-ed-gold font-semibold flex items-center gap-1.5">
              <Award className="w-4 h-4" />
              All Verified Awards
            </div>
            <h2 className="font-display text-2xl font-bold text-ed-ink mt-1 mb-5">
              Institutional Recognitions
            </h2>

            <ul className="divide-y divide-ed-rule">
              {RECOGNITIONS.map((rec) => (
                <li key={rec.title} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-sm text-ed-ink">{rec.title}</span>
                    <span className="font-mono-label text-xs px-2 py-0.5 rounded bg-ed-paper-2 border border-ed-rule text-ed-ink-2 shrink-0">
                      {rec.year}
                    </span>
                  </div>
                  <div className="text-xs text-ed-ink-3 mt-0.5">
                    {rec.issuer} · {rec.category}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
