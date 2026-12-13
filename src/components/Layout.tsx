import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, ExternalLink, Menu, PhoneCall, Search, X } from 'lucide-react';
import { Button } from '@bettergov/kapwa/button';
import { config } from '../lib/lguConfig';
import { footerNavigation, mainNavigation } from '../data/navigation';
import SearchModal from './SearchModal';

function isCurrent(pathname: string, href: string) {
  const path = href.split('?')[0];
  if (path === '/') return pathname === '/';
  return pathname === path || pathname.startsWith(`${path}/`);
}

export default function Layout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-kapwa-bg-surface-raised text-kapwa-text-strong">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="bg-kapwa-bg-surface-bold text-kapwa-text-inverse text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <span>Independent civic portal · BetterGov.ph BetterLGU · Not the official LGU website</span>
          <a href="tel:#4357" className="inline-flex items-center gap-1 text-kapwa-text-warning font-medium">
            <PhoneCall className="w-3.5 h-3.5" />
            Emergency #4357 · MDRRMO (075) 633-1004
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-kapwa-bg-surface border-b border-kapwa-border-weak">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 gap-3">
            <Link to="/" className="flex items-center gap-2.5 min-w-0">
              <img src={config.portal.navbarLogoPath} alt="" className="w-9 h-9 rounded-xl shrink-0" />
              <span className="min-w-0">
                <span className="block font-display font-bold leading-tight truncate">{config.portal.footerBrandName}</span>
                <span className="block text-[11px] text-kapwa-text-disabled truncate">
                  {config.lgu.name}, {config.lgu.province}
                </span>
              </span>
            </Link>

            <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
              {mainNavigation.map((item) => (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <NavLink
                    to={item.href}
                    className={() =>
                      `px-3 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-1 ${
                        isCurrent(location.pathname, item.href)
                          ? 'bg-kapwa-bg-brand-weak text-kapwa-text-brand font-semibold'
                          : 'text-kapwa-text-support hover:bg-kapwa-bg-hover'
                      }`
                    }
                  >
                    {item.label}
                    {item.children && <ChevronDown className="w-3.5 h-3.5" />}
                  </NavLink>
                  {item.children && openMenu === item.label && (
                    <div className="absolute left-0 top-full z-50 min-w-64 rounded-xl border border-kapwa-border-weak bg-kapwa-bg-surface p-2 shadow-lg">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className="block rounded-lg px-3 py-2 text-sm text-kapwa-text-support hover:bg-kapwa-bg-hover"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-label="Search portal records"
                onClick={() => setSearchOpen(true)}
                leftIcon={<Search className="w-4 h-4" />}
              >
                <span className="hidden sm:inline">Search</span>
              </Button>
              <button
                type="button"
                className="xl:hidden min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg border border-kapwa-border-weak"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((open) => !open)}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <nav className="xl:hidden border-t border-kapwa-border-weak px-4 py-3 space-y-2" aria-label="Mobile navigation">
            {mainNavigation.map((item) => (
              <div key={item.href}>
                <NavLink to={item.href} className="block px-3 py-2 rounded-lg font-medium">
                  {item.label}
                </NavLink>
                {item.children && (
                  <div className="pl-4">
                    {item.children.map((child) => (
                      <Link key={child.href} to={child.href} className="block px-3 py-1.5 text-sm text-kapwa-text-support">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link to="/contact" className="block px-3 py-2 rounded-lg font-medium">
              Contact
            </Link>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="mt-16 bg-kapwa-bg-surface-bold text-kapwa-text-inverse">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-8">
            <div className="xl:col-span-1">
              <div className="font-display text-lg font-bold">{footerNavigation.brand.title}</div>
              <p className="mt-3 text-sm text-kapwa-text-inverse-subtle leading-relaxed">{footerNavigation.brand.description}</p>
              <p className="mt-4 text-sm font-semibold text-kapwa-text-success">{footerNavigation.brand.cost}</p>
              <p className="mt-3 text-xs text-kapwa-text-inverse-subtle">{config.portal.domainStatus}</p>
            </div>
            {footerNavigation.mainSections.map((section) => (
              <div key={section.title}>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-kapwa-text-inverse-subtle">{section.title}</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      {link.href.startsWith('/') ? (
                        <Link to={link.href} className="hover:underline">
                          {link.label}
                        </Link>
                      ) : (
                        <a href={link.href} target={link.target} rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                          {link.label}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row gap-3 justify-between text-xs text-kapwa-text-inverse-subtle">
            <p>
              Public data already compiled in this repository from bayambang.gov.ph and related public records. This site is not an official government website.
            </p>
            <div className="flex gap-4">
              {footerNavigation.socialLinks.map((link) => (
                <a key={link.href} href={link.href} target={link.target} rel="noreferrer" className="hover:underline">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
