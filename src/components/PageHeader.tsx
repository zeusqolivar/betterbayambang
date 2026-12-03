import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  actions?: ReactNode;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
  actions,
}: PageHeaderProps) {
  return (
    <section className="bg-ed-navy-2 text-white border-b border-ed-navy-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-blue-100 mb-4">
          <Link to="/" className="hover:text-white hover:underline">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-70" />
          <span className="text-white font-medium">{breadcrumb}</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="font-mono-label text-xs uppercase tracking-widest text-amber-300 font-semibold mb-2">
              {eyebrow}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {title}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-blue-100 leading-relaxed">{description}</p>
          </div>
          {actions && <div className="shrink-0 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
