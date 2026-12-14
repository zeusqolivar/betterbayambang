import { Link } from 'react-router-dom';
import { Banner } from '@bettergov/kapwa/banner';
import { Card, CardContent } from '@bettergov/kapwa/card';
import PageHeader from '../components/PageHeader';
import { config } from '../lib/lguConfig';
import { sourceLabel } from '../lib/sourceLabel';
import { usePageMeta } from '../lib/usePageMeta';
import { mainNavigation } from '../data/navigation';
import profile from '../data/about/profile.json';
import statistics from '../data/statistics/profile.json';
import tourism from '../data/tourism/highlights.json';
import financial from '../data/transparency/financial.json';

export function AboutPage() {
  usePageMeta('/');
  return (
    <>
      <PageHeader
        eyebrow="About this portal"
        title={profile.portalName}
        description="A volunteer civic portal for the Municipality of Bayambang. It is not the official government website."
        breadcrumb="About"
      />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 grid gap-4 md:grid-cols-2">
        <Card>
          <CardContent>
            <h2 className="font-display text-xl font-bold">Municipality</h2>
            <ul className="mt-3 space-y-1 text-sm">
              <li>{profile.municipality}</li>
              <li>{profile.province}</li>
              <li>{profile.region}</li>
              <li>{profile.classification}</li>
              <li>{profile.congressionalDistrict}</li>
              <li>Founded {profile.foundationDate}</li>
              <li>{profile.historicalTitle}</li>
              <li>Population {profile.population2020} — {profile.populationNote}</li>
              <li>Land area {profile.landArea} — {profile.landAreaNote}</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <h2 className="font-display text-xl font-bold">Published contacts</h2>
            <ul className="mt-3 space-y-1 text-sm">
              <li>{profile.address}</li>
              <li>{profile.trunkline}</li>
              <li>{profile.email}</li>
              <li>
                <a className="text-kapwa-text-brand hover:underline" href={profile.officialWebsite}>
                  Official website
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-kapwa-text-disabled">{profile.coordinateSource}</p>
          </CardContent>
        </Card>
      </section>
    </>
  );
}

export function StatisticsPage({ section }: { section: 'demographics' | 'competitiveness' | 'income' }) {
  usePageMeta('/statistics');
  return (
    <>
      <PageHeader
        eyebrow="Statistics"
        title={section === 'income' ? 'Municipal income' : section === 'competitiveness' ? 'Competitiveness' : 'Demographics'}
        description="Figures already stored for Bayambang. Missing series are labeled as placeholders."
        breadcrumb="Statistics"
      />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-4">
        <div className="flex flex-wrap gap-2 text-sm">
          <Link to="/statistics" className="underline">Demographics</Link>
          <Link to="/statistics/competitiveness" className="underline">Competitiveness</Link>
          <Link to="/statistics/municipal-income" className="underline">Income</Link>
        </div>
        {section === 'demographics' && (
          <Card>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>2020 population: {statistics.population2020}</li>
                <li>{statistics.populationNote}</li>
                <li>Land area: {statistics.landArea}</li>
                <li>{statistics.landAreaNote}</li>
                <li>
                  Barangays: {statistics.barangayCount} ({statistics.urbanBarangays} urban, {statistics.ruralBarangays} rural)
                </li>
                <li>
                  Poverty incidence: {statistics.poverty.baseline2015} (2015) to {statistics.poverty.latestPsa2021} (PSA 2021), {statistics.poverty.reduction}
                </li>
              </ul>
            </CardContent>
          </Card>
        )}
        {section === 'competitiveness' && (
          <Card>
            <CardContent>
              <p className="text-sm">{statistics.cmciScore}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {statistics.recognitions
                  .filter((item) => item.category === 'Competitiveness')
                  .map((item) => (
                    <li key={item.title}>
                      {item.year}: {item.title} — {item.issuer}
                    </li>
                  ))}
              </ul>
            </CardContent>
          </Card>
        )}
        {section === 'income' && (
          <Card>
            <CardContent>
              <p className="text-sm mb-3">{statistics.incomeTimeSeries}</p>
              <ul className="space-y-2 text-sm">
                {financial.annualBudgets.map((budget) => (
                  <li key={budget.fiscalYear}>
                    FY {budget.fiscalYear}: ₱{budget.totalAmount.toLocaleString('en-PH')} — {budget.status}{' '}
                    <a href={budget.sourceUrl} className="text-kapwa-text-brand underline break-all" target="_blank" rel="noreferrer">
                      {sourceLabel(budget.sourceUrl)}
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </section>
    </>
  );
}

export function TourismPage() {
  usePageMeta('/');
  if (!config.features.tourism) return null;
  return (
    <>
      <PageHeader eyebrow="Heritage" title="Bayambang heritage notes" description={tourism.visitorCounts} breadcrumb="Heritage" />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 grid gap-4">
        {tourism.highlights.map((item) => (
          <Card key={item.title}>
            <CardContent>
              <h2 className="font-display text-xl font-bold">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed">{item.detail}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </>
  );
}

export function TransparencyHubPage() {
  usePageMeta('/transparency');
  return (
    <>
      <PageHeader
        eyebrow="Transparency"
        title="Budgets, procurement, and projects"
        description="Local records already compiled for Bayambang. Live PhilGEPS and DPWH search indexes from the template are not connected."
        breadcrumb="Transparency"
      />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 grid gap-4 md:grid-cols-3">
        {[
          ['Financial reports', '/transparency/financial', 'FY 2025 and FY 2026 annual budgets and SOMA allocations.'],
          ['Procurement', '/transparency/procurement', 'Notices of award, invitations to bid, and the supplemental APP already on file.'],
          ['Local projects', '/transparency/infrastructure', 'Infrastructure and program projects stored in this repository.'],
        ].map(([title, href, text]) => (
          <Card key={href}>
            <CardContent>
              <h2 className="font-display text-xl font-bold">
                <Link to={href} className="hover:underline">{title}</Link>
              </h2>
              <p className="mt-2 text-sm">{text}</p>
            </CardContent>
          </Card>
        ))}
        <div className="md:col-span-3">
          <Banner
            type="info"
            title="Live indexes"
            description={config.transparency.procurement.organizationNameStatus}
          />
        </div>
      </section>
    </>
  );
}

export function SitemapPage() {
  usePageMeta('/');
  const links = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Search', href: '/search' },
    { label: 'Contact', href: '/contact' },
    { label: 'Heritage', href: '/tourism' },
    ...mainNavigation.flatMap((item) => [{ label: item.label, href: item.href }, ...(item.children ?? [])]),
  ];
  return (
    <>
      <PageHeader eyebrow="Sitemap" title="Pages on this portal" description="Every section in the BetterBayambang information architecture." breadcrumb="Sitemap" />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <ul className="space-y-2 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <Link to={link.href} className="text-kapwa-text-brand hover:underline">{link.label}</Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function NotFoundPage() {
  usePageMeta('/');
  return (
    <section className="max-w-xl mx-auto px-4 py-20 text-center">
      <h1 className="font-display text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-kapwa-text-support">That address is not part of this portal.</p>
      <Link to="/" className="mt-6 inline-block text-kapwa-text-brand hover:underline">
        Go to the overview
      </Link>
    </section>
  );
}
