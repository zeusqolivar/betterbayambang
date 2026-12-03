import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  FileText,
  Landmark,
  MapPin,
  Search,
  Briefcase,
  X,
  ArrowRight,
} from 'lucide-react';
import { MUNICIPAL_SERVICES } from '../data/services';
import { DEPARTMENT_HEADS, SANGGUNIANG_BAYAN_MEMBERS } from '../data/officials';
import { BARANGAYS } from '../data/barangays';
import { ISSUANCES } from '../data/ordinances';
import { PROCUREMENT_ITEMS } from '../data/budget';

interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  category: 'Service' | 'Official' | 'Barangay' | 'Issuance' | 'Procurement';
  path: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

export default function SearchModal({ isOpen, onClose, initialQuery = '' }: SearchModalProps) {
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const allItems = useMemo<SearchResult[]>(() => {
    const services: SearchResult[] = MUNICIPAL_SERVICES.map((s) => ({
      id: `srv-${s.id}`,
      title: s.title,
      subtitle: `${s.office} · ${s.category}`,
      category: 'Service',
      path: `/services?q=${encodeURIComponent(s.title)}`,
    }));
    const officials: SearchResult[] = [
      ...SANGGUNIANG_BAYAN_MEMBERS.map((m) => ({
        id: `sb-${m.name}`,
        title: m.name,
        subtitle: `${m.role} · ${m.committees[0] ?? 'Sangguniang Bayan'}`,
        category: 'Official' as const,
        path: `/government?tab=legislative&q=${encodeURIComponent(m.name)}`,
      })),
      ...DEPARTMENT_HEADS.map((d) => ({
        id: `dept-${d.abbr}-${d.name}`,
        title: `${d.name} (${d.abbr})`,
        subtitle: `${d.title} · ${d.office}`,
        category: 'Official' as const,
        path: `/government?tab=departments&q=${encodeURIComponent(d.office)}`,
      })),
    ];
    const barangays: SearchResult[] = BARANGAYS.map((b) => ({
      id: `brgy-${b.name}`,
      title: `Barangay ${b.name}`,
      subtitle: `District ${b.district} (${b.classification}) · Capt. ${b.captain}`,
      category: 'Barangay',
      path: `/government?tab=barangays&q=${encodeURIComponent(b.name)}`,
    }));
    const issuances: SearchResult[] = ISSUANCES.map((i) => ({
      id: `iss-${i.id}`,
      title: i.title,
      subtitle: `${i.kind} · ${i.date} · ${i.category}`,
      category: 'Issuance',
      path: `/ordinances?q=${encodeURIComponent(i.title)}`,
    }));
    const procurement: SearchResult[] = PROCUREMENT_ITEMS.map((p) => ({
      id: `proc-${p.id}`,
      title: p.title,
      subtitle: `${p.type} · ${p.date} · ${p.officeOrScope}`,
      category: 'Procurement',
      path: `/budget?q=${encodeURIComponent(p.title)}`,
    }));

    return [...services, ...officials, ...issuances, ...procurement, ...barangays];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 18);
  }, [allItems, query]);

  if (!isOpen) return null;

  const iconFor = (cat: SearchResult['category']) => {
    switch (cat) {
      case 'Service':
        return <Briefcase className="w-4 h-4 text-ed-navy shrink-0" />;
      case 'Official':
        return <Building2 className="w-4 h-4 text-ed-sage shrink-0" />;
      case 'Barangay':
        return <MapPin className="w-4 h-4 text-ed-gold shrink-0" />;
      case 'Issuance':
        return <FileText className="w-4 h-4 text-ed-navy-ink shrink-0" />;
      case 'Procurement':
        return <Landmark className="w-4 h-4 text-ed-red shrink-0" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-ed-ink/60 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search BetterBayambang"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-ed-paper rounded-2xl border border-ed-rule shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-ed-rule">
          <Search className="w-5 h-5 text-ed-ink-3 shrink-0" />
          <label htmlFor="global-portal-search" className="sr-only">
            Search services, officials, barangays, ordinances, or procurement
          </label>
          <input
            id="global-portal-search"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search permits, officials, barangays, ordinances, bids..."
            className="w-full bg-transparent text-base text-ed-ink placeholder:text-ed-ink-4 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg text-ed-ink-3 hover:bg-ed-paper-2 hover:text-ed-ink cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-ed-rule">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-ed-ink-3">
              No municipal records matched &ldquo;{query}&rdquo;. Try searching &ldquo;business permit&rdquo;, &ldquo;Bani&rdquo;, &ldquo;health&rdquo;, or &ldquo;ordinance&rdquo;.
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  navigate(item.path);
                }}
                className="w-full text-left px-4 py-3.5 hover:bg-ed-paper-2 flex items-center justify-between gap-3 cursor-pointer transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 p-2 rounded-lg bg-ed-paper-2 border border-ed-rule">
                    {iconFor(item.category)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-sm text-ed-ink truncate">{item.title}</span>
                      <span className="text-[11px] font-mono-label uppercase tracking-wide px-2 py-0.5 rounded bg-ed-paper-3 text-ed-ink-2">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-ed-ink-3 mt-0.5 truncate">{item.subtitle}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-ed-ink-4 shrink-0" />
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2.5 bg-ed-paper-2 border-t border-ed-rule flex items-center justify-between text-xs text-ed-ink-3">
          <span>Searching 77 barangays, 30 departments, ordinances, services &amp; procurement</span>
          <span className="font-mono-label hidden sm:inline">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
