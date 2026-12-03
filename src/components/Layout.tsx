import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ExternalLink,
  Menu,
  PhoneCall,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { MUNICIPALITY_INFO } from '../data/municipality';
import SearchModal from './SearchModal';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', end: true },
  { to: '/services', label: 'Services' },
  { to: '/budget', label: 'Budget & Bids' },
  { to: '/government', label: 'Officials & 77 Barangays' },
  { to: '/ordinances', label: 'Ordinances' },
  { to: '/projects', label: 'Projects & Profile' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-ed-paper-2 text-ed-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Civic Utility Bar */}
      <div className="bg-ed-ink text-white text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 font-medium text-white/95">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              Independent Civic Transparency Portal · BetterGov.ph BetterLGU
            </span>
            <span className="hidden md:inline text-white/40">|</span>
            <a
              href="tel:#4357"
              className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-medium transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 shrink-0" />
              Emergency #4357 · MDRRMO (075) 633-1004
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={MUNICIPALITY_INFO.officialWebsite}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-white/85 hover:text-white transition-colors"
            >
              Official bayambang.gov.ph
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={MUNICIPALITY_INFO.betterGov.guideUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-white/85 hover:text-white transition-colors"
            >
              BetterLGU Guide
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Primary Header */}
      <header className="sticky top-0 z-40 bg-ed-paper border-b border-ed-rule shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-18 gap-3">
            <Link to="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 lg:flex-initial group">
              <img
                src="/favicon.svg"
                alt="BetterBayambang Emblem"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl shadow-xs shrink-0"
              />
              <div className="min-w-0">
                <div className="font-display font-bold text-base sm:text-lg leading-tight text-ed-ink group-hover:text-ed-navy transition-colors truncate">
                  BetterBayambang
                </div>
                <div className="text-[11px] font-medium text-ed-ink-3 tracking-wide truncate">
                  Bayambang, Pangasinan
                </div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-ed-navy-tint text-ed-navy-ink font-semibold'
                        : 'text-ed-ink-2 hover:text-ed-navy hover:bg-ed-paper-2'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search portal records"
                className="min-h-11 px-3 py-2 rounded-lg border border-ed-rule bg-ed-paper-2 hover:bg-ed-paper-3 text-ed-ink-2 text-sm inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Search className="w-4 h-4 text-ed-navy" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden xl:inline-block text-[10px] font-mono-label px-1.5 py-0.5 rounded bg-ed-paper border border-ed-rule text-ed-ink-3">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="lg:hidden min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg border border-ed-rule text-ed-ink hover:bg-ed-paper-2 cursor-pointer transition-colors"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            className="lg:hidden bg-ed-paper border-t border-ed-rule px-4 py-3 space-y-1"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-ed-navy-tint text-ed-navy-ink font-semibold'
                      : 'text-ed-ink-2 hover:bg-ed-paper-2'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Civic Footer */}
      <footer className="bg-ed-ink text-white mt-16 border-t border-ed-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/15">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <img src="/favicon.svg" alt="" className="w-10 h-10 rounded-xl" />
                <div>
                  <div className="font-display font-bold text-lg">BetterBayambang</div>
                  <div className="text-xs text-slate-300">
                    Community-Run Transparency Portal · Municipality of Bayambang, Pangasinan
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-300 max-w-lg leading-relaxed">
                An independent, open-source civic transparency portal built following the{' '}
                <a
                  href={MUNICIPALITY_INFO.betterGov.guideUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline text-white hover:text-amber-300"
                >
                  BetterGov.ph BetterLGU Guide
                </a>
                . Designed to make public budgets, officials, ordinances, 77 barangays, and
                municipal services clear and accessible for every Bayambangueño.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 bg-white/10 border border-white/15 px-4 py-2.5 rounded-xl text-sm">
                <span className="text-slate-200">Cost to the People of the Philippines:</span>
                <span className="font-bold text-emerald-400">₱0</span>
              </div>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-300 mb-3">
                Portal Sections
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-200">
                <li>
                  <Link to="/services" className="hover:text-white hover:underline">
                    Citizen&apos;s Charter &amp; Services
                  </Link>
                </li>
                <li>
                  <Link to="/budget" className="hover:text-white hover:underline">
                    FY 2025–2026 Budget &amp; Procurement
                  </Link>
                </li>
                <li>
                  <Link to="/government" className="hover:text-white hover:underline">
                    Officials &amp; 77 Barangays
                  </Link>
                </li>
                <li>
                  <Link to="/ordinances" className="hover:text-white hover:underline">
                    Ordinances &amp; Executive Orders
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="hover:text-white hover:underline">
                    Projects, BPRP &amp; Heritage
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-300 mb-3">
                Official &amp; Ecosystem Links
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-200">
                <li>
                  <a
                    href={MUNICIPALITY_INFO.officialWebsite}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white hover:underline"
                  >
                    bayambang.gov.ph
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={MUNICIPALITY_INFO.eServices.onlineBusinessPermit}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white hover:underline"
                  >
                    iBPLS Online Business Permits
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={MUNICIPALITY_INFO.eServices.documentManagement}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white hover:underline"
                  >
                    ModernDMS Document Tracking
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={MUNICIPALITY_INFO.betterGov.directoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white hover:underline"
                  >
                    BetterLGU Directory
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white hover:underline">
                    Hotlines &amp; BetterLGU Checklist
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
            <p>
              Public data compiled from LGU Bayambang, Sangguniang Panlalawigan of Pangasinan, PSA,
              COA &amp; DILG public records. Independent civic project · No custom domain configured yet.
            </p>
            <p className="font-mono-label">MIT / CC BY 4.0 · ZIP 2423</p>
          </div>
        </div>
      </footer>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
