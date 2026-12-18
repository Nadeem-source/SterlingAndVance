import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import type { PageId } from '../types/navigation';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  corporateEmail: string;
  corporatePhone: string;
}

export function Footer({ onNavigate, corporateEmail, corporatePhone }: FooterProps) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string; notConnected?: boolean } | null>(null);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch('/api/public/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatus({
          type: 'error',
          text: json.error || 'Subscription could not be saved.',
          notConnected: Boolean(json.notConnected),
        });
      } else {
        setStatus({ type: 'success', text: json.message || 'Subscribed successfully.' });
        setEmail('');
      }
    } catch {
      setStatus({ type: 'error', text: 'Network error while subscribing. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#0B192C] text-white border-t border-[#1B365C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <p className="font-display text-xl font-bold text-white tracking-tight">Sterling &amp; Vance</p>
              <p className="mt-2 text-sm text-white leading-relaxed max-w-sm">
                Corporate advisory, enterprise software engineering, and automated operations backed by structured Google Sheets architecture.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="space-y-3 pt-2">
              <label htmlFor="footer-newsletter" className="block text-sm font-medium text-white">
                Executive Briefings Newsletter
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-[#112642] border border-[#23436E] rounded-lg text-white placeholder:text-[#E2E8F0] focus:outline-none focus:border-[#DFB748]"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold bg-[#8C670C] hover:bg-[#946E0F] text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  <span>{submitting ? 'Saving...' : 'Subscribe'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {status && (
                <div
                  className={`flex items-start gap-2 text-xs leading-relaxed p-2.5 rounded-lg border ${
                    status.type === 'success'
                      ? 'bg-emerald-950/50 border-emerald-700/60 text-emerald-200'
                      : 'bg-amber-950/60 border-amber-700/60 text-amber-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                  )}
                  <div>
                    <p>{status.text}</p>
                    {status.notConnected && (
                      <button
                        type="button"
                        onClick={() => onNavigate('setup')}
                        className="mt-1 underline font-medium text-[#DFB748] hover:text-white cursor-pointer"
                      >
                        Open Google Sheets Setup Guide
                      </button>
                    )}
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Column 1: Company */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  ['home', 'Home'],
                  ['about', 'About Us'],
                  ['team', 'Executive Team'],
                  ['careers', 'Careers'],
                  ['blog', 'Blog & News'],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="text-white hover:text-[#DFB748] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Capabilities */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Advisory &amp; Delivery</h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  ['services', 'Our Services'],
                  ['industries', 'Industries We Serve'],
                  ['projects', 'Projects & Portfolio'],
                  ['quote', 'Request a Quote'],
                  ['contact', 'Contact Us'],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="text-white hover:text-[#DFB748] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Operations & Offices */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Operations &amp; Portals</h3>
            <div className="space-y-2 text-sm text-white">
              <p>New York · London · Toronto · Zurich</p>
              <p>{corporateEmail}</p>
              <p className="tabular-nums">{corporatePhone}</p>
            </div>
            <div className="pt-2 flex flex-col items-start gap-2">
              <button
                type="button"
                onClick={() => onNavigate('setup')}
                className="text-sm font-medium text-[#DFB748] hover:text-white transition-colors cursor-pointer"
              >
                Google Sheets Setup Guide
              </button>
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="text-sm font-medium text-white hover:text-[#DFB748] transition-colors cursor-pointer"
              >
                Admin Dashboard Login
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1B365C] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white">
          <p>© {new Date().getFullYear()} Sterling &amp; Vance Corporate Group. Editable demonstration profile.</p>
          <p>Structured for Google Sheets &amp; Google Apps Script operations.</p>
        </div>
      </div>
    </footer>
  );
}
