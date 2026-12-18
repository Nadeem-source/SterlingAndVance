import { useState } from 'react';
import { ArrowRight, Check, Copy, Download, ExternalLink, FileSpreadsheet, KeyRound, ShieldCheck } from 'lucide-react';
import { GOOGLE_APPS_SCRIPT_CODE, SPREADSHEET_SCHEMA } from '../data/appsScriptTemplate';
import type { PageId } from '../types/navigation';

interface SetupGuidePageProps {
  onNavigate: (page: PageId) => void;
}

const SETUP_STEPS = [
  {
    number: '01',
    title: 'Create a Google Spreadsheet',
    description:
      'Open Google Sheets (sheets.new) while signed into the Google account that will own the database. Name your spreadsheet, for example "Sterling & Vance Corporate Database". You do not need to create the 9 tabs manually—our script creates them automatically.',
  },
  {
    number: '02',
    title: 'Open Apps Script & Paste Code.gs',
    description:
      'Inside your spreadsheet, click Extensions → Apps Script. Delete any default starter function inside Code.gs, then copy and paste the complete Google Apps Script below and save the project.',
  },
  {
    number: '03',
    title: 'Set a Shared API_SECRET (Recommended)',
    description:
      'In the Apps Script left sidebar, open Project Settings (gear icon) → Script Properties → Add script property. Set Property to API_SECRET and Value to a strong random passphrase. Save the same value as APPS_SCRIPT_SECRET in AI Studio Settings → Secrets (or enter it in the Admin Setup panel).',
  },
  {
    number: '04',
    title: 'Run initializeSpreadsheet Once',
    description:
      'Return to the Apps Script Editor, pick initializeSpreadsheet from the function dropdown in the top toolbar, and click Run. Review and authorize the spreadsheet permission prompt. All 9 tabs with frozen header rows will be created immediately.',
  },
  {
    number: '05',
    title: 'Deploy as a Web App',
    description:
      'Click Deploy → New deployment → select type Web app. Add a description (e.g. "Corporate API v1"), set Execute as to Me, and set Who has access to Anyone. Click Deploy and copy the resulting Web App URL ending in /exec.',
  },
  {
    number: '06',
    title: 'Paste the Web App URL & Verify',
    description:
      'Open the Admin Dashboard → Integration Setup tab in this app, paste your https://script.google.com/macros/s/.../exec URL (and API_SECRET if configured), and click Verify & Connect. You can also store APPS_SCRIPT_URL and APPS_SCRIPT_SECRET in AI Studio Settings → Secrets.',
  },
];

export function SetupGuidePage({ onNavigate }: SetupGuidePageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = GOOGLE_APPS_SCRIPT_CODE;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownloadCode = () => {
    const blob = new Blob([GOOGLE_APPS_SCRIPT_CODE], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Code.gs';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0B192C] text-white py-16 sm:py-20 border-b border-[#1B365C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-sm font-semibold text-[#DFB748]">Google Sheets · Google Apps Script Backend</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Connect your live Google Spreadsheet in six steps.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            No GitHub, Vercel, Firebase, or external hosting required. Deploy the included Google Apps Script as a Web App and link its URL directly inside the protected Admin Dashboard.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#C59B27] hover:bg-[#DFB748] text-[#0B192C] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Open Admin Integration Setup</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="https://sheets.new"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#112642] hover:bg-[#1B365C] text-white border border-[#23436E] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Create New Google Sheet</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Honest Architecture Notice */}
      <section className="py-12 border-b border-slate-200 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-2">
            <FileSpreadsheet className="w-5 h-5 text-[#9A7414]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[#0B192C]">No Fake Submissions</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Until a live Apps Script Web App URL is verified, Contact, Quote, Career, and Newsletter forms report that the backend is not connected rather than faking success.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-2">
            <ShieldCheck className="w-5 h-5 text-[#9A7414]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[#0B192C]">Server-Side Proxy &amp; CORS</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              All requests pass through this app’s built-in server routes, avoiding browser CORS errors and keeping your Apps Script URL and API secret out of frontend JavaScript.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-2">
            <KeyRound className="w-5 h-5 text-[#9A7414]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[#0B192C]">Protected Admin Access</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Admin authentication is enforced on the server with hashed passwords and signed session tokens. Set ADMIN_PASSCODE, APPS_SCRIPT_URL, and APPS_SCRIPT_SECRET in AI Studio Secrets for production.
            </p>
          </div>
        </div>
      </section>

      {/* Step-by-step instructions */}
      <section className="py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-sm font-semibold text-[#9A7414]">Deployment Walkthrough</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C]">
              Step-by-step spreadsheet and Web App setup.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SETUP_STEPS.map((step) => (
              <div key={step.number} className="p-6 rounded-xl border border-slate-200 bg-white space-y-3">
                <p className="font-mono text-sm font-bold text-[#9A7414] tabular-nums">{step.number}</p>
                <h3 className="font-display text-lg font-bold text-[#0B192C]">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Google Apps Script Code */}
      <section className="py-16 border-b border-slate-200 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#9A7414]">Complete Backend Script</p>
              <h2 className="font-display text-3xl font-bold text-[#0B192C]">Code.gs (Google Apps Script)</h2>
              <p className="text-sm text-slate-600 max-w-2xl">
                Includes <span className="font-mono text-xs">doGet()</span>, <span className="font-mono text-xs">doPost()</span>, <span className="font-mono text-xs">initializeSpreadsheet()</span>, input validation, formula neutralization, duplicate newsletter prevention, and concurrency locking via <span className="font-mono text-xs">LockService</span>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#0B192C] hover:bg-[#112642] text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#DFB748]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied Code.gs' : 'Copy Script'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadCode}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-white border border-slate-300 hover:border-[#0B192C] text-[#0B192C] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Code.gs</span>
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#060F1D] overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Code.gs</span>
              <span>Paste inside Extensions → Apps Script</span>
            </div>
            <pre className="p-4 sm:p-6 text-xs sm:text-[13px] leading-relaxed font-mono text-slate-200 overflow-x-auto max-h-[520px] overflow-y-auto">
              <code>{GOOGLE_APPS_SCRIPT_CODE}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* 9-Sheet Database Schema */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-[#9A7414]">Database Structure</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C]">
              Nine structured Google Sheets tabs.
            </h2>
            <p className="text-sm text-slate-600">
              Automatically created when you run <span className="font-mono text-xs">initializeSpreadsheet()</span>. You can also inspect or edit rows directly in Google Sheets or from the Admin Dashboard.
            </p>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-5 whitespace-nowrap">Sheet Name</th>
                    <th className="py-3.5 px-5">Purpose</th>
                    <th className="py-3.5 px-5">Columns (Row 1 Headers)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {SPREADSHEET_SCHEMA.map((sheet) => (
                    <tr key={sheet.sheetName} className="hover:bg-slate-50/60">
                      <td className="py-4 px-5 font-mono text-xs sm:text-sm font-semibold text-[#0B192C] whitespace-nowrap align-top">
                        {sheet.sheetName}
                      </td>
                      <td className="py-4 px-5 text-slate-600 align-top min-w-[220px]">{sheet.purpose}</td>
                      <td className="py-4 px-5 font-mono text-xs text-slate-700 leading-relaxed align-top">
                        {sheet.columns.join(', ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-base font-bold text-[#0B192C]">
                Ready to link your spreadsheet?
              </h3>
              <p className="text-sm text-slate-600">
                Sign in to the Admin Dashboard to paste your Web App URL, verify the connection, and optionally seed demo services, projects, blogs, and testimonials.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#0B192C] hover:bg-[#112642] text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Go to Admin Dashboard</span>
              <ArrowRight className="w-4 h-4 text-[#DFB748]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
