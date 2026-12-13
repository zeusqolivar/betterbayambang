import { useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useSearchParams } from 'react-router-dom';
import { Building2, Mail, MapPin, Phone, Search, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import {
  DEPARTMENT_HEADS,
  EXECUTIVE_OFFICIALS,
  SANGGUNIANG_BAYAN_MEMBERS,
} from '../data/officials';
import { BARANGAYS } from '../data/barangays';
import { slugify } from '../lib/slug';

type GovSection = 'elected' | 'departments' | 'barangays';

export default function GovernmentPage() {
  const [searchParams] = useSearchParams();
  const { pathname } = useLocation();
  const section: GovSection = pathname.startsWith('/government/barangays')
    ? 'barangays'
    : pathname.startsWith('/government/departments')
      ? 'departments'
      : 'elected';
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [districtFilter, setDistrictFilter] = useState<number | 'All'>('All');

  const filteredDepartments = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEPARTMENT_HEADS;
    return DEPARTMENT_HEADS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.office.toLowerCase().includes(q) ||
        d.abbr.toLowerCase().includes(q) ||
        d.title.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredSb = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SANGGUNIANG_BAYAN_MEMBERS;
    return SANGGUNIANG_BAYAN_MEMBERS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.committees.some((c) => c.toLowerCase().includes(q))
    );
  }, [query]);

  const filteredBarangays = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BARANGAYS.filter((b) => {
      if (districtFilter !== 'All' && b.district !== districtFilter) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.captain.toLowerCase().includes(q) ||
        b.skChairman.toLowerCase().includes(q)
      );
    });
  }, [query, districtFilter]);

  return (
    <>
      <PageHeader
        eyebrow="Municipal Government & Local Leadership"
        title="Officials, 30 Departments & 77 Barangays"
        description="Directory of elected executive and legislative officials (2025–2028 term), municipal department heads, and Barangay / SK Chairmen across Districts 1–9."
        breadcrumb="Officials & Barangays"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-ed-rule pb-4 mb-6" aria-label="Government sections">
          {(
            [
              { id: 'elected', href: '/government/elected-officials', label: 'Elected Officials' },
              { id: 'departments', href: '/government/departments', label: `Departments (${DEPARTMENT_HEADS.length})` },
              { id: 'barangays', href: '/government/barangays', label: '77 Barangays' },
            ] as const
          ).map((item) => (
            <NavLink
              key={item.id}
              to={item.href}
              className={`min-h-11 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                section === item.id
                  ? 'bg-ed-navy text-white shadow-xs'
                  : 'bg-ed-paper text-ed-ink-2 border border-ed-rule hover:bg-ed-paper-3'
              }`}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {section === 'elected' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXECUTIVE_OFFICIALS.map((official) => (
              <article
                key={official.name}
                className="bg-ed-paper rounded-2xl border border-ed-rule p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-label text-[11px] uppercase tracking-wider px-2.5 py-1 rounded bg-ed-navy-tint text-ed-navy-ink font-semibold">
                    {official.term}
                  </span>
                  <h2 className="font-display text-xl font-bold text-ed-ink mt-3">{official.name}</h2>
                  <p className="text-sm font-semibold text-ed-navy mt-1">{official.role}</p>
                  <p className="text-xs text-ed-ink-3 mt-0.5">{official.office}</p>
                  <p className="text-sm text-ed-ink-2 mt-4 leading-relaxed">{official.bio}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-ed-rule space-y-2 text-xs text-ed-ink-2">
                  {official.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-ed-navy shrink-0" />
                      <span>{official.phone}</span>
                    </div>
                  )}
                  {official.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-ed-navy shrink-0" />
                      <a href={`mailto:${official.email}`} className="hover:underline text-ed-navy">
                        {official.email}
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Legislative Tab */}
        {section === 'elected' && (
          <div className="space-y-6">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-ed-ink-3 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <label htmlFor="sb-search" className="sr-only">
                Filter Sangguniang Bayan members or committees
              </label>
              <input
                id="sb-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search councilor or committee (e.g., Health, Finance)..."
                className="w-full min-h-11 pl-10 pr-4 py-2 rounded-xl border border-ed-rule bg-ed-paper text-sm text-ed-ink"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredSb.map((member) => (
                <article
                  key={member.name}
                  className="bg-ed-paper rounded-2xl border border-ed-rule p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono-label text-[11px] uppercase px-2.5 py-1 rounded font-semibold ${
                        member.category === 'Elected Councilor'
                          ? 'bg-ed-navy-tint text-ed-navy-ink'
                          : 'bg-amber-50 text-amber-900 border border-amber-200'
                      }`}
                    >
                      {member.category}
                    </span>
                    <span className="font-mono-label text-xs text-ed-ink-3">Term {member.term}</span>
                  </div>
                  <h2 className="font-display font-bold text-lg text-ed-ink">{member.name}</h2>
                  <p className="text-xs font-medium text-ed-ink-3 mb-3">{member.role}</p>

                  <div className="border-t border-ed-rule pt-3">
                    <div className="text-[11px] font-mono-label uppercase text-ed-ink-3 mb-1.5">
                      Committee Assignments
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-ed-ink-2">
                      {member.committees.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-ed-navy mt-2 shrink-0" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Department Heads Tab */}
        {section === 'departments' && (
          <div className="space-y-6">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-ed-ink-3 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <label htmlFor="dept-search" className="sr-only">
                Search municipal departments or office heads
              </label>
              <input
                id="dept-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search office, acronym (BPLO, MDRRMO), or head..."
                className="w-full min-h-11 pl-10 pr-4 py-2 rounded-xl border border-ed-rule bg-ed-paper text-sm text-ed-ink"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredDepartments.map((dept) => (
                <article
                  key={`${dept.abbr}-${dept.office}`}
                  className="bg-ed-paper rounded-2xl border border-ed-rule p-5 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono-label text-[11px] font-bold px-2.5 py-1 rounded bg-ed-paper-3 text-ed-ink">
                        {dept.abbr}
                      </span>
                      <Building2 className="w-4 h-4 text-ed-ink-4" />
                    </div>
                    <h2 className="font-display font-bold text-base text-ed-ink">
                      <Link to={`/government/departments/${slugify(dept.office)}`} className="hover:underline">
                        {dept.name}
                      </Link>
                    </h2>
                    <p className="text-xs font-medium text-ed-navy mt-0.5">{dept.title}</p>
                    <p className="text-xs text-ed-ink-3 mt-1">{dept.office}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-ed-rule space-y-1.5 text-xs text-ed-ink-2">
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-ed-ink-3 shrink-0" />
                      <span>{dept.phone ?? 'Via trunkline (075) 633-0000'}</span>
                    </div>
                    {dept.email && (
                      <div className="flex items-center gap-2 truncate">
                        <Mail className="w-3.5 h-3.5 text-ed-navy shrink-0" />
                        <a href={`mailto:${dept.email}`} className="text-ed-navy hover:underline truncate">
                          {dept.email}
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* 77 Barangays Tab */}
        {section === 'barangays' && (
          <div className="space-y-6">
            <div className="bg-ed-paper rounded-2xl p-4 border border-ed-rule flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-ed-ink-3 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <label htmlFor="brgy-search" className="sr-only">
                  Search any of the 77 barangays, Barangay Captain, or SK Chairman
                </label>
                <input
                  id="brgy-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search barangay, Barangay Chairman, or SK Chairman..."
                  className="w-full min-h-11 pl-10 pr-4 py-2 rounded-xl border border-ed-rule bg-ed-paper-2 text-sm text-ed-ink"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setDistrictFilter('All')}
                  className={`min-h-10 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    districtFilter === 'All'
                      ? 'bg-ed-navy text-white'
                      : 'bg-ed-paper-2 text-ed-ink-2 border border-ed-rule hover:bg-ed-paper-3'
                  }`}
                >
                  All (77)
                </button>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDistrictFilter(d)}
                    className={`min-h-10 px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      districtFilter === d
                        ? 'bg-ed-navy text-white'
                        : 'bg-ed-paper-2 text-ed-ink-2 border border-ed-rule hover:bg-ed-paper-3'
                    }`}
                  >
                    D{d}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-ed-paper rounded-2xl border border-ed-rule overflow-hidden shadow-xs">
              <div className="px-5 py-3.5 bg-ed-paper-2 border-b border-ed-rule flex items-center justify-between text-xs text-ed-ink-2">
                <span className="font-semibold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-ed-navy" />
                  Showing {filteredBarangays.length} of 77 barangays
                </span>
                <span className="font-mono-label flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  11 Urban · 66 Rural
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-ed-rule text-xs font-mono-label uppercase text-ed-ink-3 bg-ed-paper">
                      <th className="py-3 px-5">Barangay</th>
                      <th className="py-3 px-4">District</th>
                      <th className="py-3 px-4">Type</th>
                      <th className="py-3 px-4">Punong Barangay (Captain)</th>
                      <th className="py-3 px-5">SK Chairperson</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ed-rule">
                    {filteredBarangays.map((b) => (
                      <tr key={`${b.district}-${b.name}`} className="hover:bg-ed-paper-2">
                        <td className="py-3 px-5 font-semibold text-ed-ink">
                          <Link to={`/government/barangays/${slugify(b.name)}`} className="hover:underline">
                            {b.name}
                          </Link>
                        </td>
                        <td className="py-3 px-4 font-mono-label text-xs text-ed-ink-2">
                          District {b.district}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                              b.classification === 'Urban'
                                ? 'bg-ed-navy-tint text-ed-navy-ink'
                                : 'bg-ed-paper-3 text-ed-ink-2'
                            }`}
                          >
                            {b.classification}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-ed-ink-2">{b.captain}</td>
                        <td className="py-3 px-5 text-ed-ink-2">{b.skChairman}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
