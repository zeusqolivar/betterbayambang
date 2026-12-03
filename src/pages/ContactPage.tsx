import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  PhoneCall,
  Send,
  ShieldCheck,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { HOTLINES, MUNICIPALITY_INFO } from '../data/municipality';

const BETTERLGU_CHECKLIST = [
  {
    step: 'Step 1 — Directory Check',
    status: 'Verified',
    detail: 'Checked lgu.bettergov.ph — Bayambang is not yet listed. Ready to open PR to jmacj/better-lgu-directory.',
  },
  {
    step: 'Step 2 & 3 — Template & Repo',
    status: 'Complete',
    detail: 'Built with React 19 + TypeScript + Tailwind CSS v4 using BetterGov.ph ed-* tokens under repo name betterbayambang.',
  },
  {
    step: 'Step 4 — Public Data Published',
    status: 'Complete',
    detail: 'Officials (Executive, 11 SB members, 30 Dept Heads), FY 2025–2026 budgets, procurement, ordinances, EOs, services & 77 barangays.',
  },
  {
    step: 'Step 5 — Domain (Optional)',
    status: 'No Domain Yet',
    detail: 'Per user preference, no custom domain is configured yet. Deployable free on Vercel (*.vercel.app), Netlify, or GitHub Pages; betterbayambang.org can be added later.',
  },
  {
    step: 'Step 6 & 7 — Deploy & Register',
    status: 'Ready',
    detail: 'vercel.json SPA routing and production build ready. Once deployed, submit PR to jmacj/better-lgu-directory to mark Active.',
  },
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [barangay, setBarangay] = useState('');
  const [topic, setTopic] = useState('Data Correction / Update');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '') return; // Bot trap
    if (!message.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Hotlines, Office Directory & BetterLGU Status"
        title="Contact & Civic Feedback"
        description="Direct emergency and municipal office hotlines for Bayambang, Pangasinan, plus a civic feedback intake and BetterLGU launch checklist."
        breadcrumb="Contact"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Hotlines Directory */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-ed-paper rounded-2xl border border-ed-rule p-6 shadow-xs">
            <h2 className="font-display text-2xl font-bold text-ed-ink mb-1">
              Municipal &amp; Emergency Hotlines
            </h2>
            <p className="text-sm text-ed-ink-3 mb-5">
              Tap any telephone number on mobile to dial directly.
            </p>

            <div className="divide-y divide-ed-rule">
              {HOTLINES.map((h) => (
                <div
                  key={h.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-mono-label uppercase px-2 py-0.5 rounded font-bold ${
                          h.category === 'emergency'
                            ? 'bg-red-50 text-ed-red border border-red-200'
                            : h.category === 'health'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-ed-paper-3 text-ed-ink-2'
                        }`}
                      >
                        {h.category}
                      </span>
                      <span className="font-semibold text-sm text-ed-ink">{h.label}</span>
                    </div>
                    <p className="text-xs text-ed-ink-3 mt-0.5">
                      {h.office}
                      {h.notes ? ` · ${h.notes}` : ''}
                    </p>
                  </div>

                  <a
                    href={h.telHref}
                    className="min-h-10 px-3.5 py-2 rounded-lg bg-ed-paper-2 hover:bg-ed-navy-tint border border-ed-rule text-sm font-mono-label font-bold text-ed-navy inline-flex items-center gap-2 shrink-0 transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    {h.number}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Municipal Hall Address + Citizen Feedback Intake */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-ed-paper rounded-2xl border border-ed-rule p-6 shadow-xs">
              <h2 className="font-display text-xl font-bold text-ed-ink mb-4">
                Municipal Hall Location
              </h2>
              <ul className="space-y-3 text-sm text-ed-ink-2">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-ed-navy shrink-0 mt-1" />
                  <span>{MUNICIPALITY_INFO.address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-ed-navy shrink-0 mt-1" />
                  <span>Monday – Friday, 8:00 AM – 5:00 PM (24/7 for MDRRMO &amp; BPSO)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-ed-navy shrink-0 mt-1" />
                  <a href={`mailto:${MUNICIPALITY_INFO.email}`} className="text-ed-navy hover:underline">
                    {MUNICIPALITY_INFO.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Citizen Intake / Data Correction Form */}
            <div className="bg-ed-paper rounded-2xl border border-ed-rule p-6 shadow-xs">
              <h2 className="font-display text-xl font-bold text-ed-ink mb-1">
                Submit a Portal Feedback or Data Update
              </h2>
              <p className="text-xs text-ed-ink-3 mb-4 leading-relaxed">
                Found an outdated barangay captain, new ordinance, or broken official link? Draft a
                contribution note below (static preview — connect to a CAPTCHA/rate-limited endpoint
                before enabling Discord webhooks per BetterLGU Guide).
              </p>

              {submitted ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm space-y-2">
                  <div className="font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Feedback Draft Prepared
                  </div>
                  <p className="text-xs">
                    Thank you{name ? `, ${name}` : ''}. Since this portal currently runs as a static
                    client-side build with no backend webhook attached yet, you can also submit
                    updates directly via GitHub Pull Request or email LGU updates to{' '}
                    <span className="font-mono-label">{MUNICIPALITY_INFO.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="text-xs font-semibold underline cursor-pointer"
                  >
                    Submit another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  {/* Honeypot field for bot protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website-field">Leave blank</label>
                    <input
                      id="website-field"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="fb-name" className="block text-xs font-medium text-ed-ink-2 mb-1">
                        Your Name (Optional)
                      </label>
                      <input
                        id="fb-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Juan Dela Cruz"
                        className="w-full min-h-10 px-3 py-2 rounded-lg border border-ed-rule bg-ed-paper-2 text-sm text-ed-ink"
                      />
                    </div>
                    <div>
                      <label htmlFor="fb-brgy" className="block text-xs font-medium text-ed-ink-2 mb-1">
                        Barangay (Optional)
                      </label>
                      <input
                        id="fb-brgy"
                        type="text"
                        value={barangay}
                        onChange={(e) => setBarangay(e.target.value)}
                        placeholder="e.g., Zone II, Bani"
                        className="w-full min-h-10 px-3 py-2 rounded-lg border border-ed-rule bg-ed-paper-2 text-sm text-ed-ink"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="fb-topic" className="block text-xs font-medium text-ed-ink-2 mb-1">
                      Category
                    </label>
                    <select
                      id="fb-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full min-h-10 px-3 py-2 rounded-lg border border-ed-rule bg-ed-paper-2 text-sm text-ed-ink"
                    >
                      <option>Data Correction / Update</option>
                      <option>Missing Ordinance / Executive Order</option>
                      <option>Budget or Procurement Inquiry</option>
                      <option>Volunteer / Co-Maintainer Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="fb-msg" className="block text-xs font-medium text-ed-ink-2 mb-1">
                      Details &amp; Source Link
                    </label>
                    <textarea
                      id="fb-msg"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the update or correction and include an official source URL if available..."
                      className="w-full px-3 py-2 rounded-lg border border-ed-rule bg-ed-paper-2 text-sm text-ed-ink"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-ed-navy hover:bg-ed-navy-ink text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Prepare Feedback Note
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* BetterLGU Readiness Checklist */}
        <div
          id="bettergov"
          className="bg-ed-paper rounded-2xl border border-ed-rule p-6 sm:p-7 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <div className="font-mono-label text-xs uppercase tracking-wider text-ed-navy font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                lgu.bettergov.ph/guide Compliance
              </div>
              <h2 className="font-display text-2xl font-bold text-ed-ink mt-1">
                BetterLGU Launch Readiness Checklist
              </h2>
            </div>
            <a
              href={MUNICIPALITY_INFO.betterGov.guideUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-ed-navy hover:underline inline-flex items-center gap-1"
            >
              Read Official Guide <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {BETTERLGU_CHECKLIST.map((item) => (
              <div key={item.step} className="p-4 rounded-xl bg-ed-paper-2 border border-ed-rule">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-display font-bold text-sm text-ed-ink">{item.step}</span>
                  <span className="font-mono-label text-[11px] px-2 py-0.5 rounded bg-ed-navy-tint text-ed-navy-ink font-semibold shrink-0">
                    {item.status}
                  </span>
                </div>
                <p className="text-xs text-ed-ink-2 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
