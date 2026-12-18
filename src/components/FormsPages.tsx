import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import type { ServiceItem } from '../data/corporateCatalog';
import type { PageId } from '../types/navigation';

export function ContactPage({
  corporateEmail,
  corporatePhone,
  onNavigate,
}: {
  corporateEmail: string;
  corporatePhone: string;
  onNavigate: (page: PageId) => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    text: string;
    notConnected?: boolean;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatus({
          type: 'error',
          text: json.error || 'Could not submit inquiry.',
          notConnected: Boolean(json.notConnected),
        });
      } else {
        setStatus({
          type: 'success',
          text: `${json.message} Reference ID: ${json.id}`,
        });
        setName('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMessage('');
      }
    } catch {
      setStatus({ type: 'error', text: 'Network error submitting form. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="bg-[#0B192C] text-white py-16 sm:py-20 border-b border-[#1B365C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#DFB748]">Contact Us</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Speak directly with our advisory leadership.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Every inquiry is validated and logged into our Google Sheets Contact_Leads database for prompt partner response.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0B192C]">Corporate Offices</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Reach our regional desks Monday through Friday, 08:30–18:30 local time, or send a structured inquiry via the form.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#9A7414] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0B192C]">Advisory Email</p>
                  <p className="text-sm text-slate-600">{corporateEmail}</p>
                </div>
              </div>
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#9A7414] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0B192C]">Executive Desk</p>
                  <p className="text-sm text-slate-600 tabular-nums">{corporatePhone}</p>
                </div>
              </div>
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#9A7414] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0B192C]">Global Hubs</p>
                  <p className="text-sm text-slate-600">New York · London · Toronto · Zurich</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-7 sm:p-8 rounded-2xl border border-slate-200 bg-white space-y-5 shadow-xs"
            >
              <h2 className="font-display text-2xl font-bold text-[#0B192C]">Send a Message</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Robert Mercer"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="robert@enterprise.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (212) 555-0148"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Executive Advisory Inquiry"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your corporate goals, timeline, and key priorities..."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                />
              </div>

              {status && (
                <div
                  className={`flex items-start gap-2.5 p-4 rounded-lg border text-sm ${
                    status.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p>{status.text}</p>
                    {status.notConnected && (
                      <div className="mt-2 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => onNavigate('setup')}
                          className="text-xs font-semibold underline text-[#0B192C] cursor-pointer"
                        >
                          Open Google Sheets Setup Guide
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate('admin')}
                          className="text-xs font-semibold underline text-[#0B192C] cursor-pointer"
                        >
                          Configure in Admin Portal
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-7 py-3 text-sm font-semibold bg-[#0B192C] hover:bg-[#112642] text-white rounded-lg transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Sending to Google Sheets...' : 'Submit Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

const BUDGET_OPTIONS = [
  'Under $15,000',
  '$15,000 – $50,000',
  '$50,000 – $150,000',
  '$150,000 – $500,000',
  '$500,000+',
];

export function QuotePage({
  services,
  preselectedService,
  onNavigate,
}: {
  services: ServiceItem[];
  preselectedService: string;
  onNavigate: (page: PageId) => void;
}) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService || services[0]?.Title || 'Business Consulting');
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [requirements, setRequirements] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    text: string;
    notConnected?: boolean;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch('/api/public/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
          service,
          budget,
          requirements,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatus({
          type: 'error',
          text: json.error || 'Failed to submit quotation request.',
          notConnected: Boolean(json.notConnected),
        });
      } else {
        setStatus({
          type: 'success',
          text: `${json.message} Reference ID: ${json.id}`,
        });
        setName('');
        setCompany('');
        setEmail('');
        setPhone('');
        setRequirements('');
      }
    } catch {
      setStatus({ type: 'error', text: 'Network error submitting quotation request.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="bg-[#0B192C] text-white py-16 sm:py-20 border-b border-[#1B365C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#DFB748]">Get a Quote</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Request a tailored corporate proposal.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Provide your target service, estimated investment range, and project requirements. Submissions record directly to our Google Sheets Quote_Requests ledger.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSubmit}
            className="p-7 sm:p-10 rounded-2xl border border-slate-200 bg-white space-y-6 shadow-xs"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="quote-name" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Edward Thornton"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                />
              </div>
              <div>
                <label htmlFor="quote-company" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                  Company Name *
                </label>
                <input
                  id="quote-company"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Thornton Logistics Ltd."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="quote-email" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                  Work Email *
                </label>
                <input
                  id="quote-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ethornton@company.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                />
              </div>
              <div>
                <label htmlFor="quote-phone" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="quote-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (212) 555-0188"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="quote-service" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                  Required Service *
                </label>
                <select
                  id="quote-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                >
                  {services.map((srv) => (
                    <option key={srv.ID} value={srv.Title}>
                      {srv.Title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="quote-budget" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                  Estimated Budget
                </label>
                <select
                  id="quote-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="quote-requirements" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                Project Requirements &amp; Objectives *
              </label>
              <textarea
                id="quote-requirements"
                required
                rows={5}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="Outline current operational challenges, target deliverables, and desired start timeline..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
              />
            </div>

            {status && (
              <div
                className={`flex items-start gap-2.5 p-4 rounded-lg border text-sm ${
                  status.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <p>{status.text}</p>
                  {status.notConnected && (
                    <div className="mt-2 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('setup')}
                        className="text-xs font-semibold underline text-[#0B192C] cursor-pointer"
                      >
                        Open Google Sheets Setup Guide
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('admin')}
                        className="text-xs font-semibold underline text-[#0B192C] cursor-pointer"
                      >
                        Connect Apps Script in Admin Portal
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold bg-[#0B192C] hover:bg-[#112642] text-white rounded-lg transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Submitting Request...' : 'Submit Quotation Request'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
