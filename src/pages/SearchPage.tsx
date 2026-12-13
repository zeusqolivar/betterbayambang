import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Fuse from 'fuse.js';
import { Input } from '@bettergov/kapwa/input';
import PageHeader from '../components/PageHeader';
import { usePageMeta } from '../lib/usePageMeta';
import charterData from '../data/citizens-charter/citizens-charter.json';
import departments from '../data/directory/departments.json';
import barangays from '../data/directory/barangays.json';
import issuances from '../data/legislation/issuances.json';

interface Hit {
  title: string;
  href: string;
  kind: string;
  text: string;
}

export default function SearchPage() {
  usePageMeta('/search');
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');

  const records = useMemo<Hit[]>(
    () => [
      ...charterData.services.map((service) => ({
        title: service.plain_language_name,
        href: `/services/${service.slug}`,
        kind: 'Service',
        text: `${service.service_name} ${service.office_division}`,
      })),
      ...departments.map((office) => ({
        title: office.office_name,
        href: `/government/departments/${office.slug}`,
        kind: 'Department',
        text: `${office.department_head.name} ${office.abbr}`,
      })),
      ...barangays.map((barangay) => ({
        title: barangay.barangay_name,
        href: `/government/barangays/${barangay.slug}`,
        kind: 'Barangay',
        text: barangay.officials.map((official) => official.name).join(' '),
      })),
      ...issuances.map((issuance) => ({
        title: issuance.title,
        href: `/openlgu/${issuance.slug}`,
        kind: issuance.kind,
        text: issuance.summary,
      })),
    ],
    [],
  );

  const fuse = useMemo(() => new Fuse(records, { keys: ['title', 'text', 'kind'], threshold: 0.35 }), [records]);
  const results = query.trim() ? fuse.search(query.trim()).map((result) => result.item) : records.slice(0, 20);

  return (
    <>
      <PageHeader
        eyebrow="Search"
        title="Search Bayambang records"
        description="Client-side search across services, departments, barangays, and issuances. The template’s Meilisearch index is not connected."
        breadcrumb="Search"
      />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setParams(query ? { q: query } : {});
          }}
        >
          <label htmlFor="site-search" className="sr-only">
            Search
          </label>
          <Input
            id="site-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try business permit, Wawa, or ordinance"
          />
        </form>
        <p className="mt-4 text-sm text-kapwa-text-disabled">{results.length} shown</p>
        <ul className="mt-4 divide-y divide-kapwa-border-weak rounded-xl border border-kapwa-border-weak bg-kapwa-bg-surface">
          {results.map((hit) => (
            <li key={hit.href}>
              <Link to={hit.href} className="block px-4 py-3 hover:bg-kapwa-bg-hover">
                <div className="text-xs uppercase tracking-wide text-kapwa-text-disabled">{hit.kind}</div>
                <div className="font-medium">{hit.title}</div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
