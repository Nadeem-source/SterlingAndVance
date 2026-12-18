import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Database,
  Eye,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Link2,
  Lock,
  LogOut,
  Mail,
  MessageSquareQuote,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Settings,
  SlidersHorizontal,
  Trash2,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import {
  DEFAULT_BLOGS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from '../data/corporateCatalog';
import type { PageId } from '../types/navigation';

type AdminTab =
  | 'overview'
  | 'Contact_Leads'
  | 'Quote_Requests'
  | 'Newsletter'
  | 'Careers'
  | 'Services'
  | 'Projects'
  | 'Blog'
  | 'Testimonials'
  | 'Website_Settings'
  | 'integration';

type SheetRecord = Record<string, string>;

interface DashboardData {
  Contact_Leads: SheetRecord[];
  Quote_Requests: SheetRecord[];
  Newsletter: SheetRecord[];
  Careers: SheetRecord[];
  Services: SheetRecord[];
  Projects: SheetRecord[];
  Blog: SheetRecord[];
  Testimonials: SheetRecord[];
  Website_Settings: SheetRecord[];
}

interface AdminConfig {
  connected: boolean;
  envManaged: boolean;
  appsScriptUrl: string;
  hasSecret: boolean;
  secretSource: 'env' | 'memory' | 'none';
  updatedAt: string;
}

interface AdminDashboardPageProps {
  token: string | null;
  onTokenChange: (token: string | null) => void;
  onNavigate: (page: PageId) => void;
  onContentUpdated: () => void;
}

const STATUS_OPTIONS: Record<string, string[]> = {
  Contact_Leads: ['New', 'In Progress', 'Responded', 'Closed'],
  Quote_Requests: ['Pending Review', 'Proposal Sent', 'Negotiating', 'Approved', 'Declined'],
  Newsletter: ['Active', 'Unsubscribed'],
  Careers: ['Received', 'Screening', 'Interview', 'Offer', 'Archived'],
  Services: ['Active', 'Inactive'],
  Projects: ['Active', 'Draft', 'Archived'],
  Blog: ['Published', 'Draft', 'Archived'],
  Testimonials: ['Active', 'Hidden'],
  Website_Settings: ['Active', 'Inactive'],
};

interface FieldConfig {
  key: string;
  label: string;
  type?: 'text' | 'textarea' | 'select' | 'date';
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

const CMS_FIELDS: Record<'Services' | 'Projects' | 'Blog' | 'Testimonials' | 'Website_Settings', FieldConfig[]> = {
  Services: [
    { key: 'Order', label: 'Display Order', placeholder: '01', required: true },
    { key: 'Title', label: 'Service Title', placeholder: 'Business Consulting', required: true },
    { key: 'Category', label: 'Category', placeholder: 'Advisory', required: true },
    {
      key: 'Icon',
      label: 'Icon Name',
      type: 'select',
      options: [
        'Briefcase',
        'Building2',
        'Server',
        'Globe',
        'TrendingUp',
        'Code2',
        'Workflow',
        'Landmark',
        'ClipboardCheck',
        'Compass',
      ],
    },
    { key: 'Summary', label: 'Short Summary', type: 'textarea', required: true },
    { key: 'Description', label: 'Full Description', type: 'textarea', required: true },
    {
      key: 'Deliverables',
      label: 'Deliverables (separated by |)',
      placeholder: '90-Day Audit | Operating Model | KPI Governance',
    },
    { key: 'Status', label: 'Status', type: 'select', options: ['Active', 'Inactive'] },
  ],
  Projects: [
    { key: 'Title', label: 'Project Title', required: true },
    { key: 'Client', label: 'Client Name', required: true },
    { key: 'Industry', label: 'Industry', required: true },
    { key: 'Year', label: 'Year', placeholder: '2026', required: true },
    { key: 'Metric', label: 'Headline Outcome Metric', placeholder: '38% Faster Order Cycle', required: true },
    { key: 'Summary', label: 'Executive Summary', type: 'textarea', required: true },
    { key: 'Challenge', label: 'Business Challenge', type: 'textarea' },
    { key: 'Solution', label: 'Implemented Solution', type: 'textarea' },
    { key: 'Outcome', label: 'Measurable Outcome', type: 'textarea' },
    { key: 'Status', label: 'Status', type: 'select', options: ['Active', 'Draft', 'Archived'] },
  ],
  Blog: [
    { key: 'Title', label: 'Article Title', required: true },
    { key: 'Category', label: 'Category', placeholder: 'Financial Strategy', required: true },
    { key: 'Author', label: 'Author (Male Executive)', placeholder: 'Arthur Sterling, Managing Partner', required: true },
    { key: 'Published_Date', label: 'Published Date', type: 'date' },
    { key: 'Read_Time', label: 'Read Time', placeholder: '5 min read' },
    { key: 'Excerpt', label: 'Excerpt', type: 'textarea', required: true },
    { key: 'Content', label: 'Full Article Content', type: 'textarea', required: true },
    { key: 'Status', label: 'Status', type: 'select', options: ['Published', 'Draft', 'Archived'] },
  ],
  Testimonials: [
    { key: 'Client_Name', label: 'Client Full Name', required: true },
    { key: 'Role', label: 'Executive Title', required: true },
    { key: 'Company', label: 'Company', required: true },
    { key: 'Outcome_Metric', label: 'Outcome Metric', placeholder: '$2.4M annual savings' },
    { key: 'Quote', label: 'Testimonial Quote', type: 'textarea', required: true },
    { key: 'Status', label: 'Status', type: 'select', options: ['Active', 'Hidden'] },
  ],
  Website_Settings: [
    { key: 'Key', label: 'Setting Key', placeholder: 'Years_Experience', required: true },
    { key: 'Value', label: 'Value', placeholder: '10+', required: true },
    { key: 'Status', label: 'Status', type: 'select', options: ['Active', 'Inactive'] },
  ],
};

function isSafeHref(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function formatDateCell(val?: string): string {
  if (!val) return '—';
  const trimmed = val.trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 10);
  }
  return trimmed;
}

function getStatusTextClass(status: string): string {
  const s = (status || '').toLowerCase();
  if (['new', 'pending review', 'received', 'negotiating'].includes(s)) return 'text-amber-700';
  if (['active', 'published', 'approved', 'responded', 'offer', 'closed'].includes(s)) return 'text-emerald-700';
  if (['declined', 'unsubscribed', 'archived', 'inactive', 'hidden'].includes(s)) return 'text-slate-500';
  return 'text-[#0B192C]';
}

export function AdminDashboardPage({
  token,
  onTokenChange,
  onNavigate,
  onContentUpdated,
}: AdminDashboardPageProps) {
  const [authLoading, setAuthLoading] = useState(true);
  const [initialized, setInitialized] = useState(false);
  const [envPasscodeConfigured, setEnvPasscodeConfigured] = useState(false);

  // Auth forms
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [config, setConfig] = useState<AdminConfig | null>(null);
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Filters & search
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modals
  const [detailRecord, setDetailRecord] = useState<{ sheet: string; record: SheetRecord } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ sheet: string; id: string; label: string } | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [editorState, setEditorState] = useState<{
    sheet: keyof typeof CMS_FIELDS;
    record: SheetRecord;
    isNew: boolean;
  } | null>(null);
  const [savingRecord, setSavingRecord] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);

  // Integration setup form
  const [scriptUrlInput, setScriptUrlInput] = useState('');
  const [scriptSecretInput, setScriptSecretInput] = useState('');
  const [savingConfig, setSavingConfig] = useState(false);
  const [verifySummary, setVerifySummary] = useState<{ name: string; sheets: Record<string, number> } | null>(null);

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 4500);
  }, []);

  const checkAuthStatus = useCallback(async () => {
    setAuthLoading(true);
    try {
      const headers: Record<string, string> = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch('/api/admin/auth-status', { headers });
      const json = await res.json();
      if (json.ok) {
        setInitialized(Boolean(json.initialized));
        setEnvPasscodeConfigured(Boolean(json.envPasscodeConfigured));
        if (token && !json.authenticated) {
          onTokenChange(null);
        }
      }
    } catch {
      setAuthError('Unable to reach server authentication endpoint.');
    } finally {
      setAuthLoading(false);
    }
  }, [token, onTokenChange]);

  useEffect(() => {
    void checkAuthStatus();
  }, [checkAuthStatus]);

  const loadAdminData = useCallback(async () => {
    if (!token) return;
    setDataLoading(true);
    setDataError(null);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [cfgRes, dashRes] = await Promise.all([
        fetch('/api/admin/config', { headers }),
        fetch('/api/admin/dashboard', { headers }),
      ]);

      if (cfgRes.status === 401 || dashRes.status === 401) {
        onTokenChange(null);
        setAuthError('Your admin session expired. Please sign in again.');
        return;
      }

      const cfgJson = await cfgRes.json();
      if (cfgJson.ok) {
        setConfig(cfgJson as AdminConfig);
        setScriptUrlInput(cfgJson.appsScriptUrl || '');
      }

      const dashJson = await dashRes.json();
      if (dashJson.ok) {
        setDashboard(dashJson.connected ? (dashJson.data as DashboardData) : null);
      } else {
        setDashboard(null);
        setDataError(dashJson.error || 'Failed to read data from Google Sheets.');
      }
    } catch {
      setDataError('Network error while contacting admin API.');
    } finally {
      setDataLoading(false);
    }
  }, [token, onTokenChange]);

  useEffect(() => {
    if (token) {
      void loadAdminData();
    }
  }, [token, loadAdminData]);

  useEffect(() => {
    setSearchQuery('');
    setStatusFilter('All');
  }, [activeTab]);

  const handleFirstRunSetup = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (password.trim().length < 8) {
      setAuthError('Please choose a password of at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setAuthError(json.error || 'Could not initialize admin access.');
        return;
      }
      setPassword('');
      setConfirmPassword('');
      setInitialized(true);
      onTokenChange(json.token);
    } catch {
      setAuthError('Network error during admin setup.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setAuthError(json.error || 'Invalid credentials.');
        return;
      }
      setPassword('');
      onTokenChange(json.token);
    } catch {
      setAuthError('Network error during sign-in.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSaveConfig = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSavingConfig(true);
    setVerifySummary(null);
    try {
      const res = await fetch('/api/admin/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          appsScriptUrl: scriptUrlInput.trim(),
          appsScriptSecret: scriptSecretInput.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        showToast('error', json.error || 'Verification failed.');
        return;
      }
      setScriptSecretInput('');
      setVerifySummary({
        name: String(json.spreadsheetName || 'Connected Spreadsheet'),
        sheets: (json.sheets as Record<string, number>) || {},
      });
      showToast('success', `Connected and verified spreadsheet: ${json.spreadsheetName || 'Google Sheets'}.`);
      await loadAdminData();
      onContentUpdated();
    } catch {
      showToast('error', 'Network error while verifying Apps Script URL.');
    } finally {
      setSavingConfig(false);
    }
  };

  const handleDisconnect = async () => {
    if (!token) return;
    setSavingConfig(true);
    try {
      const res = await fetch('/api/admin/config/disconnect', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (json.ok) {
        setVerifySummary(null);
        setScriptUrlInput('');
        setScriptSecretInput('');
        showToast(
          'success',
          json.envManaged
            ? 'Cleared local override. Remove APPS_SCRIPT_URL from server Secrets to fully disconnect.'
            : 'Disconnected from Google Sheets.'
        );
        await loadAdminData();
        onContentUpdated();
      }
    } catch {
      showToast('error', 'Failed to disconnect.');
    } finally {
      setSavingConfig(false);
    }
  };

  const handleStatusChange = async (sheetName: string, id: string, newStatus: string) => {
    if (!token) return;
    setUpdatingStatusId(id);
    try {
      const res = await fetch('/api/admin/records/status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ sheetName, id, status: newStatus }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        showToast('error', json.error || 'Failed to update status.');
        return;
      }
      setDashboard((prev) => {
        if (!prev) return prev;
        const key = sheetName as keyof DashboardData;
        return {
          ...prev,
          [key]: prev[key].map((row) => (row.ID === id ? { ...row, Status: newStatus } : row)),
        };
      });
      showToast('success', `Updated ${id} status to ${newStatus}.`);
      if (['Services', 'Projects', 'Blog', 'Testimonials', 'Website_Settings'].includes(sheetName)) {
        onContentUpdated();
      }
    } catch {
      showToast('error', 'Network error updating status.');
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!token || !deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch('/api/admin/records/delete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ sheetName: deleteTarget.sheet, id: deleteTarget.id }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        showToast('error', json.error || 'Could not delete record.');
        return;
      }
      setDashboard((prev) => {
        if (!prev) return prev;
        const key = deleteTarget.sheet as keyof DashboardData;
        return {
          ...prev,
          [key]: prev[key].filter((row) => row.ID !== deleteTarget.id),
        };
      });
      showToast('success', `Deleted record ${deleteTarget.id}.`);
      if (['Services', 'Projects', 'Blog', 'Testimonials', 'Website_Settings'].includes(deleteTarget.sheet)) {
        onContentUpdated();
      }
      setDeleteTarget(null);
    } catch {
      showToast('error', 'Network error deleting record.');
    } finally {
      setDeleting(false);
    }
  };

  const handleSaveEditor = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !editorState) return;
    setSavingRecord(true);
    try {
      const res = await fetch('/api/admin/records/upsert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          sheetName: editorState.sheet,
          record: editorState.record,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        showToast('error', json.error || 'Failed to save record.');
        return;
      }
      showToast('success', editorState.isNew ? 'Record added to Google Sheets.' : 'Record updated in Google Sheets.');
      setEditorState(null);
      await loadAdminData();
      onContentUpdated();
    } catch {
      showToast('error', 'Network error saving record.');
    } finally {
      setSavingRecord(false);
    }
  };

  const handleSeedDemoRows = async (sheet: keyof typeof CMS_FIELDS) => {
    if (!token || !config?.connected) return;
    const sourceMap: Record<keyof typeof CMS_FIELDS, SheetRecord[]> = {
      Services: DEFAULT_SERVICES as unknown as SheetRecord[],
      Projects: DEFAULT_PROJECTS as unknown as SheetRecord[],
      Blog: DEFAULT_BLOGS as unknown as SheetRecord[],
      Testimonials: DEFAULT_TESTIMONIALS as unknown as SheetRecord[],
      Website_Settings: DEFAULT_SETTINGS as unknown as SheetRecord[],
    };
    const rows = sourceMap[sheet];
    setSeeding(true);
    try {
      for (const row of rows) {
        const res = await fetch('/api/admin/records/upsert', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ sheetName: sheet, record: row }),
        });
        const json = await res.json();
        if (!res.ok || !json.ok) {
          throw new Error(json.error || `Failed while seeding ${sheet}.`);
        }
      }
      showToast('success', `Populated ${rows.length} starter rows into ${sheet}.`);
      await loadAdminData();
      onContentUpdated();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to populate starter rows.');
    } finally {
      setSeeding(false);
    }
  };

  const openNewCmsRecord = (sheet: keyof typeof CMS_FIELDS) => {
    const defaults: SheetRecord = { Status: sheet === 'Blog' ? 'Published' : 'Active' };
    if (sheet === 'Services') {
      const nextNum = (dashboard?.Services.length || 0) + 1;
      defaults.Order = String(nextNum).padStart(2, '0');
      defaults.Icon = 'Briefcase';
    }
    if (sheet === 'Blog') {
      defaults.Published_Date = new Date().toISOString().slice(0, 10);
      defaults.Read_Time = '5 min read';
    }
    if (sheet === 'Projects') {
      defaults.Year = String(new Date().getFullYear());
    }
    setEditorState({ sheet, record: defaults, isNew: true });
  };

  const currentSheetRows = useMemo(() => {
    if (!dashboard) return [];
    if (activeTab === 'overview' || activeTab === 'integration') return [];
    const rows = dashboard[activeTab] || [];
    const q = searchQuery.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesStatus = statusFilter === 'All' || (row.Status || '') === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return Object.values(row).some((val) => String(val).toLowerCase().includes(q));
    });
  }, [dashboard, activeTab, searchQuery, statusFilter]);

  // ---------------------------------------------------------------------------
  // UNAUTHENTICATED GATE (First-run Claim or Sign-In)
  // ---------------------------------------------------------------------------
  if (!token) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-slate-50 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 space-y-6">
          <div className="space-y-2">
            <div className="w-11 h-11 rounded-xl bg-[#0B192C] text-[#DFB748] flex items-center justify-center">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-bold text-[#0B192C]">
              {authLoading
                ? 'Checking Admin Access'
                : initialized
                  ? 'Admin Dashboard Sign In'
                  : 'Claim Admin Password'}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {authLoading
                ? 'Verifying server authentication state...'
                : initialized
                  ? envPasscodeConfigured
                    ? 'Enter the ADMIN_PASSCODE configured in your server secrets to manage Google Sheets records.'
                    : 'Enter your administrator password to access leads, quotations, and content management.'
                  : 'Set an initial administrator password for this workspace. It is hashed on the server using scrypt and locks once claimed. For shared deployments, you can also configure ADMIN_PASSCODE in Settings → Secrets.'}
            </p>
          </div>

          {!authLoading && !initialized && (
            <form onSubmit={handleFirstRunSetup} className="space-y-4">
              <div>
                <label htmlFor="admin-new-pass" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                  New Admin Password (min 8 characters)
                </label>
                <input
                  id="admin-new-pass"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                />
              </div>
              <div>
                <label htmlFor="admin-confirm-pass" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                  Confirm Password
                </label>
                <input
                  id="admin-confirm-pass"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                />
              </div>
              {authError && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <span>{authError}</span>
                </div>
              )}
              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full py-3 px-4 text-sm font-semibold bg-[#0B192C] hover:bg-[#112642] text-white rounded-lg transition-colors cursor-pointer disabled:opacity-60"
              >
                {authSubmitting ? 'Creating Admin Credentials...' : 'Initialize & Sign In'}
              </button>
            </form>
          )}

          {!authLoading && initialized && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="admin-login-pass" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                  Administrator Password
                </label>
                <input
                  id="admin-login-pass"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                />
              </div>
              {authError && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <span>{authError}</span>
                </div>
              )}
              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full py-3 px-4 text-sm font-semibold bg-[#0B192C] hover:bg-[#112642] text-white rounded-lg transition-colors cursor-pointer disabled:opacity-60"
              >
                {authSubmitting ? 'Verifying...' : 'Sign In to Admin Console'}
              </button>
            </form>
          )}

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#0B192C] font-medium cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Website</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('setup')}
              className="text-[#9A7414] hover:text-[#0B192C] font-medium cursor-pointer"
            >
              Sheets Setup Guide
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // AUTHENTICATED ADMIN CONSOLE (Sidebar + Workspace)
  // ---------------------------------------------------------------------------
  const navGroups: { title: string; items: { id: AdminTab; label: string; icon: typeof LayoutDashboard; count?: number }[] }[] = [
    {
      title: 'Workspace',
      items: [{ id: 'overview', label: 'Overview', icon: LayoutDashboard }],
    },
    {
      title: 'Submissions',
      items: [
        { id: 'Contact_Leads', label: 'Contact Inquiries', icon: Mail, count: dashboard?.Contact_Leads.length },
        { id: 'Quote_Requests', label: 'Quote Requests', icon: FileText, count: dashboard?.Quote_Requests.length },
        { id: 'Newsletter', label: 'Newsletter', icon: Users, count: dashboard?.Newsletter.length },
        { id: 'Careers', label: 'Career Applications', icon: UserCheck, count: dashboard?.Careers.length },
      ],
    },
    {
      title: 'Website Content',
      items: [
        { id: 'Services', label: 'Services', icon: Briefcase, count: dashboard?.Services.length },
        { id: 'Projects', label: 'Projects', icon: FolderKanban, count: dashboard?.Projects.length },
        { id: 'Blog', label: 'Blog & News', icon: BookOpen, count: dashboard?.Blog.length },
        { id: 'Testimonials', label: 'Testimonials', icon: MessageSquareQuote, count: dashboard?.Testimonials.length },
        { id: 'Website_Settings', label: 'Site Settings', icon: SlidersHorizontal, count: dashboard?.Website_Settings.length },
      ],
    },
    {
      title: 'Backend',
      items: [{ id: 'integration', label: 'Google Sheets API', icon: Settings }],
    },
  ];

  const tabLabel = navGroups.flatMap((g) => g.items).find((i) => i.id === activeTab)?.label || 'Overview';
  const isCmsTab =
    activeTab === 'Services' ||
    activeTab === 'Projects' ||
    activeTab === 'Blog' ||
    activeTab === 'Testimonials' ||
    activeTab === 'Website_Settings';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-[#0B192C] text-slate-300 border-b lg:border-b-0 lg:border-r border-[#1B365C] shrink-0 flex flex-col">
        <div className="h-16 px-5 border-b border-[#1B365C] flex items-center justify-between">
          <span className="font-display text-base font-bold text-white tracking-tight whitespace-nowrap">
            Sterling &amp; Vance
          </span>
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            className="lg:hidden px-3 py-1.5 text-xs font-medium text-white border border-[#23436E] rounded-lg cursor-pointer"
          >
            {mobileNavOpen ? 'Hide Menu' : 'Menu'}
          </button>
        </div>

        <nav className={`${mobileNavOpen ? 'block' : 'hidden'} lg:block flex-1 p-4 space-y-6 overflow-y-auto`}>
          {navGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              <p className="px-3 pb-1 text-xs font-medium text-slate-400">{group.title}</p>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileNavOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm rounded-lg transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1B365C] text-white font-semibold'
                        : 'text-slate-300 hover:bg-[#112642] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#DFB748]' : 'text-slate-400'}`} />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {typeof item.count === 'number' && (
                      <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">{item.count}</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}

          <div className="pt-4 border-t border-[#1B365C] space-y-1">
            <button
              type="button"
              onClick={() => onNavigate('setup')}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-[#DFB748] hover:bg-[#112642] rounded-lg cursor-pointer"
            >
              <Database className="w-4 h-4 shrink-0" />
              <span>Setup Guide &amp; Code.gs</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-slate-300 hover:bg-[#112642] hover:text-white rounded-lg cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Return to Website</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onTokenChange(null);
                setDashboard(null);
                setConfig(null);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-slate-300 hover:bg-[#112642] hover:text-white rounded-lg cursor-pointer"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>Sign Out</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm min-w-0">
            <span className="text-slate-500 whitespace-nowrap">Admin Console</span>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <h1 className="font-display font-semibold text-[#0B192C] truncate">{tabLabel}</h1>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => void loadAdminData()}
              disabled={dataLoading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#0B192C] bg-white border border-slate-300 hover:border-[#0B192C] rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${dataLoading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            {isCmsTab && config?.connected && (
              <button
                type="button"
                onClick={() => openNewCmsRecord(activeTab)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#112642] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#DFB748]" />
                <span>Add Record</span>
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 space-y-6 max-w-[1400px] w-full">
          {toast && (
            <div
              role="status"
              className={`flex items-center justify-between gap-3 p-4 rounded-xl border text-sm ${
                toast.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-red-50 border-red-200 text-red-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {toast.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                )}
                <span>{toast.text}</span>
              </div>
              <button type="button" onClick={() => setToast(null)} className="text-current/70 hover:text-current cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Disconnected Warning Banner (outside integration tab) */}
          {!dataLoading && config && !config.connected && activeTab !== 'integration' && (
            <div className="p-6 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h2 className="font-display text-base font-bold text-amber-950">
                    Google Sheets is not connected yet
                  </h2>
                  <p className="text-sm text-amber-900 leading-relaxed">
                    Connect a deployed Google Apps Script Web App URL to load real submissions, manage records, and accept live Contact, Quote, Career, and Newsletter forms.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab('integration')}
                  className="px-4 py-2 text-sm font-semibold bg-[#0B192C] hover:bg-[#112642] text-white rounded-lg whitespace-nowrap cursor-pointer"
                >
                  Connect Google Sheets
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('setup')}
                  className="px-4 py-2 text-sm font-semibold bg-white border border-amber-300 text-amber-950 hover:bg-amber-100 rounded-lg whitespace-nowrap cursor-pointer"
                >
                  View Setup Guide
                </button>
              </div>
            </div>
          )}

          {dataError && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-900 flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <span>{dataError}</span>
            </div>
          )}

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    label: 'Contact Inquiries',
                    value: dashboard ? dashboard.Contact_Leads.length : 0,
                    sub: 'Contact_Leads sheet',
                    tab: 'Contact_Leads' as AdminTab,
                  },
                  {
                    label: 'Quotation Requests',
                    value: dashboard ? dashboard.Quote_Requests.length : 0,
                    sub: 'Quote_Requests sheet',
                    tab: 'Quote_Requests' as AdminTab,
                  },
                  {
                    label: 'Newsletter Subscribers',
                    value: dashboard ? dashboard.Newsletter.length : 0,
                    sub: 'Newsletter sheet',
                    tab: 'Newsletter' as AdminTab,
                  },
                  {
                    label: 'Career Applications',
                    value: dashboard ? dashboard.Careers.length : 0,
                    sub: 'Careers sheet',
                    tab: 'Careers' as AdminTab,
                  },
                ].map((metric) => (
                  <button
                    key={metric.label}
                    type="button"
                    onClick={() => setActiveTab(metric.tab)}
                    className="text-left p-6 rounded-xl bg-white border border-slate-200 hover:border-[#0B192C]/40 transition-colors cursor-pointer space-y-2"
                  >
                    <p className="text-xs font-medium text-slate-500">{metric.label}</p>
                    <p className="font-display text-3xl font-bold text-[#0B192C] tabular-nums">
                      {dataLoading ? '—' : config?.connected ? metric.value : '—'}
                    </p>
                    <p className="font-mono text-xs text-slate-400">{metric.sub}</p>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Contact Leads */}
                <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                    <h2 className="font-display text-base font-bold text-[#0B192C]">Recent Contact Inquiries</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('Contact_Leads')}
                      className="text-xs font-semibold text-[#9A7414] hover:text-[#0B192C] cursor-pointer"
                    >
                      View All
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {!dashboard || dashboard.Contact_Leads.length === 0 ? (
                      <p className="p-6 text-sm text-slate-500">
                        {config?.connected ? 'No contact inquiries recorded yet.' : 'Connect Google Sheets to view live inquiries.'}
                      </p>
                    ) : (
                      dashboard.Contact_Leads.slice(-5)
                        .reverse()
                        .map((row) => (
                          <div key={row.ID} className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/70">
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#0B192C] truncate">{row.Name}</p>
                              <p className="text-xs text-slate-500 truncate">
                                {row.Subject} · {formatDateCell(row.Date)}
                              </p>
                            </div>
                            <span className={`text-xs font-semibold whitespace-nowrap ${getStatusTextClass(row.Status)}`}>
                              {row.Status || 'New'}
                            </span>
                          </div>
                        ))
                    )}
                  </div>
                </section>

                {/* Recent Quote Requests */}
                <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                    <h2 className="font-display text-base font-bold text-[#0B192C]">Recent Quotation Requests</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('Quote_Requests')}
                      className="text-xs font-semibold text-[#9A7414] hover:text-[#0B192C] cursor-pointer"
                    >
                      View All
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {!dashboard || dashboard.Quote_Requests.length === 0 ? (
                      <p className="p-6 text-sm text-slate-500">
                        {config?.connected ? 'No quotation requests recorded yet.' : 'Connect Google Sheets to view live requests.'}
                      </p>
                    ) : (
                      dashboard.Quote_Requests.slice(-5)
                        .reverse()
                        .map((row) => (
                          <div key={row.ID} className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/70">
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#0B192C] truncate">
                                {row.Company || row.Name}
                              </p>
                              <p className="text-xs text-slate-500 truncate">
                                {row.Service} · {row.Budget}
                              </p>
                            </div>
                            <span className={`text-xs font-semibold whitespace-nowrap ${getStatusTextClass(row.Status)}`}>
                              {row.Status || 'Pending Review'}
                            </span>
                          </div>
                        ))
                    )}
                  </div>
                </section>
              </div>
            </div>
          )}

          {/* INTEGRATION SETUP TAB */}
          {activeTab === 'integration' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[#9A7414]">
                    <Link2 className="w-5 h-5" />
                    <span className="text-sm font-semibold">Google Apps Script Configuration</span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#0B192C]">
                    {config?.connected ? 'Connected to Google Sheets' : 'Connect Google Apps Script Web App'}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Paste your deployed <span className="font-mono text-xs">/exec</span> Web App URL. The server validates it against Google’s <span className="font-mono text-xs">script.google.com</span> domain and executes a live health check before saving.
                  </p>
                </div>

                <form onSubmit={handleSaveConfig} className="space-y-5">
                  <div>
                    <label htmlFor="cfg-script-url" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                      Web App URL (https://script.google.com/macros/s/.../exec) *
                    </label>
                    <input
                      id="cfg-script-url"
                      type="url"
                      required
                      disabled={Boolean(config?.envManaged)}
                      value={scriptUrlInput}
                      onChange={(e) => setScriptUrlInput(e.target.value)}
                      placeholder="https://script.google.com/macros/s/AKfycb.../exec"
                      className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C] disabled:bg-slate-100 disabled:text-slate-500"
                    />
                    {config?.envManaged && (
                      <p className="mt-1.5 text-xs text-slate-500">
                        Managed by server environment variable APPS_SCRIPT_URL in Settings → Secrets.
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cfg-script-secret" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                      API_SECRET (Optional, matches Apps Script Project Property)
                    </label>
                    <input
                      id="cfg-script-secret"
                      type="password"
                      disabled={config?.secretSource === 'env'}
                      value={scriptSecretInput}
                      onChange={(e) => setScriptSecretInput(e.target.value)}
                      placeholder={
                        config?.hasSecret
                          ? 'Configured on server (leave blank to keep current)'
                          : 'Leave blank if no API_SECRET property is set'
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C] disabled:bg-slate-100 disabled:text-slate-500"
                    />
                    <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                      Secrets entered here are kept strictly in server memory (never saved to plaintext files or sent back to the browser). To persist across server restarts, add <span className="font-mono">APPS_SCRIPT_SECRET</span> in AI Studio Settings → Secrets.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={savingConfig || Boolean(config?.envManaged)}
                      className="px-5 py-2.5 text-sm font-semibold bg-[#0B192C] hover:bg-[#112642] text-white rounded-lg transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {savingConfig ? 'Testing Connection...' : 'Verify & Connect'}
                    </button>
                    {config?.connected && !config.envManaged && (
                      <button
                        type="button"
                        onClick={handleDisconnect}
                        disabled={savingConfig}
                        className="px-4 py-2.5 text-sm font-medium text-red-700 border border-red-200 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      >
                        Disconnect
                      </button>
                    )}
                  </div>
                </form>

                {verifySummary && (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2 text-sm text-emerald-950">
                    <p className="font-semibold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Verified Spreadsheet: {verifySummary.name}</span>
                    </p>
                    <p className="text-xs font-mono text-emerald-900">
                      {Object.entries(verifySummary.sheets)
                        .map(([name, count]) => `${name}: ${count}`)
                        .join(' · ')}
                    </p>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
                <h2 className="font-display text-lg font-bold text-[#0B192C]">Connection Summary</h2>
                <dl className="space-y-3 text-sm divide-y divide-slate-100">
                  <div className="pt-2 flex items-center justify-between gap-4">
                    <dt className="text-slate-500">Status</dt>
                    <dd className={`font-semibold ${config?.connected ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {config?.connected ? 'Connected' : 'Not Connected'}
                    </dd>
                  </div>
                  <div className="pt-3 flex items-center justify-between gap-4">
                    <dt className="text-slate-500">URL Source</dt>
                    <dd className="font-medium text-[#0B192C]">
                      {!config?.connected ? 'None' : config.envManaged ? 'Environment Secret' : 'Saved Admin Config'}
                    </dd>
                  </div>
                  <div className="pt-3 flex items-center justify-between gap-4">
                    <dt className="text-slate-500">API Secret</dt>
                    <dd className="font-medium text-[#0B192C]">
                      {config?.secretSource === 'env'
                        ? 'Environment Secret'
                        : config?.secretSource === 'memory'
                          ? 'Active in Server Memory'
                          : 'Not Set'}
                    </dd>
                  </div>
                  <div className="pt-3 flex items-center justify-between gap-4">
                    <dt className="text-slate-500">Last Updated</dt>
                    <dd className="font-mono text-xs text-slate-600 tabular-nums">
                      {config?.updatedAt ? formatDateCell(config.updatedAt) : '—'}
                    </dd>
                  </div>
                </dl>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Need the complete <span className="font-mono">Code.gs</span> file or deployment steps?
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('setup')}
                    className="w-full px-4 py-2.5 text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-[#0B192C] rounded-lg transition-colors cursor-pointer"
                  >
                    Open Full Setup Guide &amp; Code.gs
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* DATA TABLE TABS */}
          {activeTab !== 'overview' && activeTab !== 'integration' && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              {/* Toolbar */}
              <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative w-full md:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${tabLabel.toLowerCase()}...`}
                    className="w-full pl-10 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="text-xs font-medium text-slate-500" htmlFor="admin-status-filter">
                    Status
                  </label>
                  <select
                    id="admin-status-filter"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                  >
                    <option value="All">All Statuses</option>
                    {(STATUS_OPTIONS[activeTab] || []).map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  {isCmsTab && config?.connected && (dashboard?.[activeTab]?.length || 0) === 0 && (
                    <button
                      type="button"
                      disabled={seeding}
                      onClick={() => void handleSeedDemoRows(activeTab)}
                      className="px-3.5 py-2 text-xs sm:text-sm font-semibold bg-[#FBF6E6] border border-[#C59B27]/50 text-[#0B192C] hover:bg-[#DFB748]/20 rounded-lg whitespace-nowrap cursor-pointer disabled:opacity-60"
                    >
                      {seeding ? 'Populating...' : `Seed Starter ${tabLabel}`}
                    </button>
                  )}
                </div>
              </div>

              {/* Table Body */}
              {!config?.connected ? (
                <div className="p-12 text-center text-sm text-slate-500">
                  Connect Google Sheets in the Google Sheets API tab to view and manage {tabLabel.toLowerCase()}.
                </div>
              ) : dataLoading ? (
                <div className="p-6 space-y-3">
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="h-11 bg-slate-100 rounded-lg animate-pulse" />
                  ))}
                </div>
              ) : currentSheetRows.length === 0 ? (
                <div className="p-12 text-center space-y-3">
                  <p className="text-sm text-slate-600">
                    {(dashboard?.[activeTab]?.length || 0) === 0
                      ? `No rows found in the ${activeTab} sheet yet.`
                      : 'No records match your current search or status filter.'}
                  </p>
                  {isCmsTab && (
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => openNewCmsRecord(activeTab)}
                        className="px-4 py-2 text-sm font-semibold bg-[#0B192C] text-white rounded-lg cursor-pointer"
                      >
                        Add First Record
                      </button>
                      {(dashboard?.[activeTab]?.length || 0) === 0 && (
                        <button
                          type="button"
                          disabled={seeding}
                          onClick={() => void handleSeedDemoRows(activeTab)}
                          className="px-4 py-2 text-sm font-semibold border border-slate-300 text-[#0B192C] rounded-lg cursor-pointer"
                        >
                          {seeding ? 'Populating...' : 'Populate Starter Demo Content'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                        <th className="py-3 px-4 whitespace-nowrap">ID</th>
                        {activeTab === 'Contact_Leads' && (
                          <>
                            <th className="py-3 px-4">Name</th>
                            <th className="py-3 px-4">Email</th>
                            <th className="py-3 px-4">Subject</th>
                            <th className="py-3 px-4 whitespace-nowrap">Date</th>
                          </>
                        )}
                        {activeTab === 'Quote_Requests' && (
                          <>
                            <th className="py-3 px-4">Client / Company</th>
                            <th className="py-3 px-4">Service</th>
                            <th className="py-3 px-4 whitespace-nowrap">Budget</th>
                            <th className="py-3 px-4 whitespace-nowrap">Date</th>
                          </>
                        )}
                        {activeTab === 'Newsletter' && (
                          <>
                            <th className="py-3 px-4">Email</th>
                            <th className="py-3 px-4 whitespace-nowrap">Subscribed</th>
                          </>
                        )}
                        {activeTab === 'Careers' && (
                          <>
                            <th className="py-3 px-4">Applicant</th>
                            <th className="py-3 px-4">Position</th>
                            <th className="py-3 px-4">Experience</th>
                            <th className="py-3 px-4">Resume</th>
                            <th className="py-3 px-4 whitespace-nowrap">Date</th>
                          </>
                        )}
                        {activeTab === 'Services' && (
                          <>
                            <th className="py-3 px-4">Order</th>
                            <th className="py-3 px-4">Title</th>
                            <th className="py-3 px-4">Category</th>
                          </>
                        )}
                        {activeTab === 'Projects' && (
                          <>
                            <th className="py-3 px-4">Title</th>
                            <th className="py-3 px-4">Client</th>
                            <th className="py-3 px-4">Metric</th>
                            <th className="py-3 px-4">Year</th>
                          </>
                        )}
                        {activeTab === 'Blog' && (
                          <>
                            <th className="py-3 px-4">Title</th>
                            <th className="py-3 px-4">Category</th>
                            <th className="py-3 px-4">Author</th>
                            <th className="py-3 px-4 whitespace-nowrap">Published</th>
                          </>
                        )}
                        {activeTab === 'Testimonials' && (
                          <>
                            <th className="py-3 px-4">Client</th>
                            <th className="py-3 px-4">Company</th>
                            <th className="py-3 px-4">Metric</th>
                          </>
                        )}
                        {activeTab === 'Website_Settings' && (
                          <>
                            <th className="py-3 px-4">Key</th>
                            <th className="py-3 px-4">Value</th>
                            <th className="py-3 px-4 whitespace-nowrap">Updated</th>
                          </>
                        )}
                        <th className="py-3 px-4 whitespace-nowrap">Status</th>
                        <th className="py-3 px-4 text-right whitespace-nowrap">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {currentSheetRows.map((row) => (
                        <tr key={row.ID} className="hover:bg-slate-50/70">
                          <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums">
                            {row.ID}
                          </td>

                          {activeTab === 'Contact_Leads' && (
                            <>
                              <td className="py-3 px-4 font-medium text-[#0B192C] whitespace-nowrap">{row.Name}</td>
                              <td className="py-3 px-4 text-slate-600">{row.Email}</td>
                              <td className="py-3 px-4 text-slate-700 max-w-[260px] truncate">{row.Subject}</td>
                              <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums">
                                {formatDateCell(row.Date)}
                              </td>
                            </>
                          )}

                          {activeTab === 'Quote_Requests' && (
                            <>
                              <td className="py-3 px-4">
                                <p className="font-medium text-[#0B192C]">{row.Name}</p>
                                <p className="text-xs text-slate-500">{row.Company}</p>
                              </td>
                              <td className="py-3 px-4 text-slate-700">{row.Service}</td>
                              <td className="py-3 px-4 text-slate-700 whitespace-nowrap tabular-nums">{row.Budget}</td>
                              <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums">
                                {formatDateCell(row.Date)}
                              </td>
                            </>
                          )}

                          {activeTab === 'Newsletter' && (
                            <>
                              <td className="py-3 px-4 font-medium text-[#0B192C]">{row.Email}</td>
                              <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums">
                                {formatDateCell(row.Subscription_Date)}
                              </td>
                            </>
                          )}

                          {activeTab === 'Careers' && (
                            <>
                              <td className="py-3 px-4">
                                <p className="font-medium text-[#0B192C]">{row.Applicant_Name}</p>
                                <p className="text-xs text-slate-500">{row.Email}</p>
                              </td>
                              <td className="py-3 px-4 text-slate-700">{row.Position}</td>
                              <td className="py-3 px-4 text-slate-600">{row.Experience || '—'}</td>
                              <td className="py-3 px-4">
                                {row.Resume_Link && isSafeHref(row.Resume_Link) ? (
                                  <a
                                    href={row.Resume_Link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-semibold text-[#9A7414] hover:underline whitespace-nowrap"
                                  >
                                    Open Link
                                  </a>
                                ) : (
                                  <span className="text-xs text-slate-400">—</span>
                                )}
                              </td>
                              <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums">
                                {formatDateCell(row.Date)}
                              </td>
                            </>
                          )}

                          {activeTab === 'Services' && (
                            <>
                              <td className="py-3 px-4 font-mono text-xs text-slate-500 tabular-nums">{row.Order}</td>
                              <td className="py-3 px-4 font-medium text-[#0B192C]">{row.Title}</td>
                              <td className="py-3 px-4 text-slate-600">{row.Category}</td>
                            </>
                          )}

                          {activeTab === 'Projects' && (
                            <>
                              <td className="py-3 px-4 font-medium text-[#0B192C]">{row.Title}</td>
                              <td className="py-3 px-4 text-slate-600">{row.Client}</td>
                              <td className="py-3 px-4 text-[#9A7414] font-medium tabular-nums">{row.Metric}</td>
                              <td className="py-3 px-4 font-mono text-xs text-slate-500 tabular-nums">{row.Year}</td>
                            </>
                          )}

                          {activeTab === 'Blog' && (
                            <>
                              <td className="py-3 px-4 font-medium text-[#0B192C] max-w-[300px] truncate">{row.Title}</td>
                              <td className="py-3 px-4 text-slate-600">{row.Category}</td>
                              <td className="py-3 px-4 text-slate-600 max-w-[180px] truncate">{row.Author}</td>
                              <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums">
                                {formatDateCell(row.Published_Date)}
                              </td>
                            </>
                          )}

                          {activeTab === 'Testimonials' && (
                            <>
                              <td className="py-3 px-4 font-medium text-[#0B192C]">{row.Client_Name}</td>
                              <td className="py-3 px-4 text-slate-600">{row.Company}</td>
                              <td className="py-3 px-4 text-[#9A7414] font-medium">{row.Outcome_Metric || '—'}</td>
                            </>
                          )}

                          {activeTab === 'Website_Settings' && (
                            <>
                              <td className="py-3 px-4 font-mono text-xs font-semibold text-[#0B192C]">{row.Key}</td>
                              <td className="py-3 px-4 text-slate-700">{row.Value}</td>
                              <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums">
                                {formatDateCell(row.Updated_At)}
                              </td>
                            </>
                          )}

                          {/* Status selector */}
                          <td className="py-3 px-4 whitespace-nowrap">
                            <select
                              aria-label={`Status for ${row.ID}`}
                              disabled={updatingStatusId === row.ID}
                              value={row.Status || STATUS_OPTIONS[activeTab]?.[0] || ''}
                              onChange={(e) => void handleStatusChange(activeTab, row.ID, e.target.value)}
                              className={`text-xs font-semibold bg-transparent border border-slate-200 rounded-md px-2 py-1 focus:outline-none focus:border-[#0B192C] cursor-pointer ${getStatusTextClass(
                                row.Status
                              )}`}
                            >
                              {(STATUS_OPTIONS[activeTab] || ['Active']).map((opt) => (
                                <option key={opt} value={opt} className="text-slate-900">
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </td>

                          {/* Actions */}
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                title="View full details"
                                onClick={() => setDetailRecord({ sheet: activeTab, record: row })}
                                className="p-2 text-slate-500 hover:text-[#0B192C] hover:bg-slate-100 rounded-lg cursor-pointer"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              {isCmsTab && (
                                <button
                                  type="button"
                                  title="Edit record"
                                  onClick={() => setEditorState({ sheet: activeTab, record: { ...row }, isNew: false })}
                                  className="p-2 text-slate-500 hover:text-[#0B192C] hover:bg-slate-100 rounded-lg cursor-pointer"
                                >
                                  <Pencil className="w-4 h-4" />
                                </button>
                              )}
                              <button
                                type="button"
                                title="Delete record"
                                onClick={() =>
                                  setDeleteTarget({
                                    sheet: activeTab,
                                    id: row.ID,
                                    label: row.Title || row.Name || row.Applicant_Name || row.Client_Name || row.Email || row.Key || row.ID,
                                  })
                                }
                                className="p-2 text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Record Detail Modal */}
      {detailRecord && (
        <div
          className="fixed inset-0 z-50 bg-[#060F1D]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full p-6 sm:p-8 shadow-xl space-y-5 max-h-[88vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#9A7414]">{detailRecord.sheet}</p>
                <h2 className="font-display text-xl font-bold text-[#0B192C]">Record Details</h2>
              </div>
              <button
                type="button"
                aria-label="Close details"
                onClick={() => setDetailRecord(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <dl className="divide-y divide-slate-100 text-sm">
              {Object.entries(detailRecord.record).map(([key, val]) => (
                <div key={key} className="py-3 space-y-1">
                  <dt className="text-xs font-medium text-slate-500">{key}</dt>
                  <dd className="text-slate-900 whitespace-pre-wrap break-words leading-relaxed">
                    {key === 'Resume_Link' && val && isSafeHref(val) ? (
                      <a
                        href={val}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#9A7414] font-medium underline"
                      >
                        {val}
                      </a>
                    ) : (
                      val || '—'
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="flex justify-end pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setDetailRecord(null)}
                className="px-4 py-2 text-sm font-semibold bg-[#0B192C] text-white rounded-lg cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CMS Create/Edit Modal */}
      {editorState && (
        <div
          className="fixed inset-0 z-50 bg-[#060F1D]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSaveEditor}
            className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-6 sm:p-8 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#9A7414]">{editorState.sheet}</p>
                <h2 className="font-display text-xl font-bold text-[#0B192C]">
                  {editorState.isNew ? 'Add New Record' : `Edit ${editorState.record.ID}`}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close editor"
                onClick={() => setEditorState(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {CMS_FIELDS[editorState.sheet].map((field) => (
                <div key={field.key}>
                  <label htmlFor={`edit-${field.key}`} className="block text-sm font-medium text-[#0B192C] mb-1">
                    {field.label} {field.required ? '*' : ''}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      id={`edit-${field.key}`}
                      required={field.required}
                      rows={field.key === 'Content' ? 6 : 3}
                      value={editorState.record[field.key] || ''}
                      placeholder={field.placeholder}
                      onChange={(e) =>
                        setEditorState((prev) =>
                          prev ? { ...prev, record: { ...prev.record, [field.key]: e.target.value } } : prev
                        )
                      }
                      className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                    />
                  ) : field.type === 'select' ? (
                    <select
                      id={`edit-${field.key}`}
                      value={editorState.record[field.key] || field.options?.[0] || ''}
                      onChange={(e) =>
                        setEditorState((prev) =>
                          prev ? { ...prev, record: { ...prev.record, [field.key]: e.target.value } } : prev
                        )
                      }
                      className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                    >
                      {(field.options || []).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={`edit-${field.key}`}
                      type={field.type || 'text'}
                      required={field.required}
                      value={editorState.record[field.key] || ''}
                      placeholder={field.placeholder}
                      onChange={(e) =>
                        setEditorState((prev) =>
                          prev ? { ...prev, record: { ...prev.record, [field.key]: e.target.value } } : prev
                        )
                      }
                      className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setEditorState(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#0B192C] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingRecord}
                className="px-5 py-2.5 text-sm font-semibold bg-[#0B192C] hover:bg-[#112642] text-white rounded-lg cursor-pointer disabled:opacity-60"
              >
                {savingRecord ? 'Saving...' : 'Save to Google Sheets'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 bg-[#060F1D]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl space-y-5">
            <div className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#0B192C]">Confirm Record Deletion</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Are you sure you want to permanently delete <span className="font-semibold text-[#0B192C]">{deleteTarget.label}</span> ({deleteTarget.id}) from the <span className="font-mono text-xs">{deleteTarget.sheet}</span> Google Sheet? This cannot be undone from the dashboard.
              </p>
            </div>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#0B192C] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={() => void handleConfirmDelete()}
                className="px-4 py-2 text-sm font-semibold bg-red-600 hover:bg-red-700 text-white rounded-lg cursor-pointer disabled:opacity-60"
              >
                {deleting ? 'Deleting...' : 'Delete Record'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
