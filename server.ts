import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { GOOGLE_APPS_SCRIPT_CODE, SPREADSHEET_SCHEMA } from './src/data/appsScriptTemplate.ts';
import {
  DEFAULT_BLOGS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from './src/data/corporateCatalog.ts';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = process.cwd();
const DATA_DIR = process.env.VERCEL ? '/tmp' : ROOT_DIR;
const AUTH_FILE = path.join(DATA_DIR, '.admin-auth.json');
const CONFIG_FILE = path.join(DATA_DIR, '.sheets-config.json');

// In-memory session signing secret if SESSION_SECRET env var is not configured
const EPHEMERAL_SESSION_SECRET = crypto.randomBytes(32);

// Runtime Apps Script API secret entered via Admin UI stays strictly in server RAM (never written to disk)
let inMemoryAppsScriptSecret = '';

// Lightweight in-memory rate limiter for admin auth endpoints
const authAttempts = new Map<string, { count: number; resetAt: number }>();
const AUTH_WINDOW_MS = 15 * 60 * 1000;
const AUTH_MAX_ATTEMPTS = 20;

function checkAuthRateLimit(req: Request): boolean {
  const key = req.ip || 'unknown';
  const now = Date.now();
  const entry = authAttempts.get(key);
  if (!entry || entry.resetAt <= now) {
    authAttempts.set(key, { count: 1, resetAt: now + AUTH_WINDOW_MS });
    return true;
  }
  if (entry.count >= AUTH_MAX_ATTEMPTS) return false;
  entry.count += 1;
  return true;
}

interface StoredAuthRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

interface StoredSheetsConfig {
  appsScriptUrl: string;
  appsScriptSecret: string;
  secretSource: 'env' | 'memory' | 'none';
  updatedAt: string;
}

function getSessionSecret(): Buffer {
  const envSecret = process.env.SESSION_SECRET;
  if (envSecret && envSecret.trim().length >= 16) {
    return crypto.createHash('sha256').update(envSecret.trim()).digest();
  }
  return EPHEMERAL_SESSION_SECRET;
}

function readStoredAuth(): StoredAuthRecord | null {
  try {
    if (!fs.existsSync(AUTH_FILE)) return null;
    const raw = fs.readFileSync(AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as StoredAuthRecord;
    if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function writeStoredAuthAtomically(record: StoredAuthRecord): boolean {
  try {
    fs.writeFileSync(AUTH_FILE, JSON.stringify(record, null, 2), { mode: 0o600, flag: 'wx' });
    return true;
  } catch (err) {
    if ((err as NodeJS.ErrnoException)?.code === 'EEXIST') {
      return false;
    }
    throw err;
  }
}

function hashPassword(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifyScryptPassword(password: string, salt: string, expectedHashHex: string): boolean {
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHashHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function verifyEnvPasscode(candidate: string, envPasscode: string): boolean {
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(envPasscode).digest();
  return crypto.timingSafeEqual(a, b);
}

function signAdminToken(): string {
  const payload = {
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + 12 * 60 * 60 * 1000, // 12 hours
    jti: crypto.randomBytes(8).toString('hex'),
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encodedPayload, sig] = parts;
  if (!encodedPayload || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function extractBearerToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || typeof authHeader !== 'string') return null;
  if (!authHeader.startsWith('Bearer ')) return null;
  return authHeader.slice(7).trim() || null;
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);
  if (!token || !verifyAdminToken(token)) {
    res.status(401).json({ ok: false, error: 'Unauthorized: valid admin session required.' });
    return;
  }
  next();
}

function isValidAppsScriptUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return false;
    const allowedHosts = new Set(['script.google.com', 'script.googleusercontent.com']);
    if (!allowedHosts.has(parsed.hostname.toLowerCase())) return false;
    if (!parsed.pathname.includes('/macros/')) return false;
    return true;
  } catch {
    return false;
  }
}

function resolveAppsScriptSecret(): { secret: string; source: 'env' | 'memory' | 'none' } {
  const envSecret = (process.env.APPS_SCRIPT_SECRET || '').trim();
  if (envSecret) return { secret: envSecret, source: 'env' };
  if (inMemoryAppsScriptSecret) return { secret: inMemoryAppsScriptSecret, source: 'memory' };
  return { secret: '', source: 'none' };
}

function readSheetsConfig(): StoredSheetsConfig {
  const { secret, source } = resolveAppsScriptSecret();
  const envUrl = (process.env.APPS_SCRIPT_URL || '').trim();
  if (envUrl && isValidAppsScriptUrl(envUrl)) {
    return {
      appsScriptUrl: envUrl,
      appsScriptSecret: secret,
      secretSource: source,
      updatedAt: 'Environment Secret',
    };
  }
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8')) as {
        appsScriptUrl?: string;
        updatedAt?: string;
      };
      if (parsed && typeof parsed.appsScriptUrl === 'string' && isValidAppsScriptUrl(parsed.appsScriptUrl)) {
        return {
          appsScriptUrl: parsed.appsScriptUrl.trim(),
          appsScriptSecret: secret,
          secretSource: source,
          updatedAt: parsed.updatedAt || '',
        };
      }
    }
  } catch {
    // Ignore malformed local config
  }
  return { appsScriptUrl: '', appsScriptSecret: secret, secretSource: source, updatedAt: '' };
}

function writeSheetsUrl(appsScriptUrl: string): void {
  // Store only the non-secret Web App URL on disk; secrets remain in process.env or RAM.
  fs.writeFileSync(
    CONFIG_FILE,
    JSON.stringify({ appsScriptUrl, updatedAt: new Date().toISOString() }, null, 2),
    { mode: 0o600 }
  );
}

function isValidEmail(email: unknown): email is string {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && email.trim().length <= 160;
}

function isSafeExternalUrl(url: unknown): boolean {
  if (typeof url !== 'string' || !url.trim()) return true; // optional field
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

async function fetchAllowlistedAppsScript(
  initialUrl: string,
  init: RequestInit
): Promise<globalThis.Response> {
  let currentUrl = initialUrl;
  let currentMethod = init.method || 'GET';
  let currentBody = init.body;
  let currentHeaders = init.headers;

  for (let hop = 0; hop < 5; hop += 1) {
    if (!isValidAppsScriptUrl(currentUrl)) {
      throw new Error('Blocked redirect to non-Google Apps Script host.');
    }
    const response = await fetch(currentUrl, {
      ...init,
      method: currentMethod,
      body: currentBody,
      headers: currentHeaders,
      redirect: 'manual',
    });

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location');
      if (!location) {
        throw new Error('Apps Script returned a redirect without a target location.');
      }
      const nextUrl = new URL(location, currentUrl).toString();
      if (!isValidAppsScriptUrl(nextUrl)) {
        throw new Error('Blocked redirect outside Google Apps Script domains.');
      }
      currentUrl = nextUrl;
      // Google Apps Script responds to POST with a 302 redirect to a GET echo URL
      if (response.status === 301 || response.status === 302 || response.status === 303) {
        currentMethod = 'GET';
        currentBody = undefined;
        currentHeaders = undefined;
      }
      continue;
    }

    return response;
  }

  throw new Error('Too many redirects from Google Apps Script.');
}

async function callAppsScriptGet(
  appsScriptUrl: string,
  params: Record<string, string>
): Promise<{ ok: boolean; status: number; data: Record<string, unknown> }> {
  if (!isValidAppsScriptUrl(appsScriptUrl)) {
    throw new Error('Invalid Google Apps Script Web App URL.');
  }
  const url = new URL(appsScriptUrl);
  for (const [key, val] of Object.entries(params)) {
    if (val !== undefined && val !== '') {
      url.searchParams.set(key, val);
    }
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetchAllowlistedAppsScript(url.toString(), {
      method: 'GET',
      signal: controller.signal,
    });
    const text = await response.text();
    let json: Record<string, unknown>;
    try {
      json = JSON.parse(text) as Record<string, unknown>;
    } catch {
      throw new Error(
        'Google Apps Script did not return JSON. Verify the Web App deployment is set to "Who has access: Anyone" and uses the /exec URL.'
      );
    }
    return { ok: Boolean(json.ok), status: response.status, data: json };
  } finally {
    clearTimeout(timeout);
  }
}

async function callAppsScriptPost(
  appsScriptUrl: string,
  payload: Record<string, unknown>
): Promise<{ ok: boolean; status: number; data: Record<string, unknown> }> {
  if (!isValidAppsScriptUrl(appsScriptUrl)) {
    throw new Error('Invalid Google Apps Script Web App URL.');
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetchAllowlistedAppsScript(appsScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const text = await response.text();
    let json: Record<string, unknown>;
    try {
      json = JSON.parse(text) as Record<string, unknown>;
    } catch {
      throw new Error(
        'Google Apps Script did not return JSON. Verify the Web App deployment is set to "Who has access: Anyone" and uses the /exec URL.'
      );
    }
    return { ok: Boolean(json.ok), status: response.status, data: json };
  } finally {
    clearTimeout(timeout);
  }
}

export function createApiApp(): express.Express {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  // ---------------------------------------------------------------------------
  // PUBLIC CONTENT & STATUS ROUTES
  // ---------------------------------------------------------------------------
  app.get('/api/public/content', async (_req: Request, res: Response) => {
    const cfg = readSheetsConfig();
    if (!cfg.appsScriptUrl) {
      res.json({
        ok: true,
        connected: false,
        source: 'demo',
        data: {
          services: DEFAULT_SERVICES,
          projects: DEFAULT_PROJECTS,
          blogs: DEFAULT_BLOGS,
          testimonials: DEFAULT_TESTIMONIALS,
          settings: DEFAULT_SETTINGS,
        },
      });
      return;
    }

    try {
      const result = await callAppsScriptGet(cfg.appsScriptUrl, { action: 'public_content' });
      if (!result.ok) {
        res.json({
          ok: true,
          connected: false,
          source: 'demo',
          connectionError: String(result.data.error || 'Unable to load public content from Google Sheets.'),
          data: {
            services: DEFAULT_SERVICES,
            projects: DEFAULT_PROJECTS,
            blogs: DEFAULT_BLOGS,
            testimonials: DEFAULT_TESTIMONIALS,
            settings: DEFAULT_SETTINGS,
          },
        });
        return;
      }

      const remoteServices = Array.isArray(result.data.services) && result.data.services.length > 0
        ? result.data.services
        : DEFAULT_SERVICES;
      const remoteProjects = Array.isArray(result.data.projects) && result.data.projects.length > 0
        ? result.data.projects
        : DEFAULT_PROJECTS;
      const remoteBlogs = Array.isArray(result.data.blogs) && result.data.blogs.length > 0
        ? result.data.blogs
        : DEFAULT_BLOGS;
      const remoteTestimonials = Array.isArray(result.data.testimonials) && result.data.testimonials.length > 0
        ? result.data.testimonials
        : DEFAULT_TESTIMONIALS;
      const remoteSettings = Array.isArray(result.data.settings) && result.data.settings.length > 0
        ? result.data.settings
        : DEFAULT_SETTINGS;

      res.json({
        ok: true,
        connected: true,
        source: 'google_sheets',
        data: {
          services: remoteServices,
          projects: remoteProjects,
          blogs: remoteBlogs,
          testimonials: remoteTestimonials,
          settings: remoteSettings,
        },
      });
    } catch (err) {
      res.json({
        ok: true,
        connected: false,
        source: 'demo',
        connectionError: err instanceof Error ? err.message : 'Failed to connect to Google Sheets.',
        data: {
          services: DEFAULT_SERVICES,
          projects: DEFAULT_PROJECTS,
          blogs: DEFAULT_BLOGS,
          testimonials: DEFAULT_TESTIMONIALS,
          settings: DEFAULT_SETTINGS,
        },
      });
    }
  });

  app.get('/api/public/setup-resources', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      schema: SPREADSHEET_SCHEMA,
      appsScriptCode: GOOGLE_APPS_SCRIPT_CODE,
    });
  });

  // ---------------------------------------------------------------------------
  // PUBLIC FORM SUBMISSION ROUTES (NEVER FAKE SUCCESS WHEN UNCONNECTED)
  // ---------------------------------------------------------------------------
  app.post('/api/public/contact', async (req: Request, res: Response) => {
    const { name, email, phone, subject, message } = req.body || {};
    if (
      typeof name !== 'string' ||
      !name.trim() ||
      !isValidEmail(email) ||
      typeof subject !== 'string' ||
      !subject.trim() ||
      typeof message !== 'string' ||
      !message.trim()
    ) {
      res.status(400).json({ ok: false, error: 'Please provide a valid full name, email address, subject, and message.' });
      return;
    }

    const cfg = readSheetsConfig();
    if (!cfg.appsScriptUrl) {
      res.status(503).json({
        ok: false,
        notConnected: true,
        error:
          'Google Sheets backend is not connected yet. An administrator must paste and test the Google Apps Script Web App URL in the Admin Setup panel before live leads can be recorded.',
      });
      return;
    }

    try {
      const result = await callAppsScriptPost(cfg.appsScriptUrl, {
        action: 'submit_contact',
        name: name.trim(),
        email: email.trim(),
        phone: typeof phone === 'string' ? phone.trim() : '',
        subject: subject.trim(),
        message: message.trim(),
      });
      if (!result.ok) {
        res.status(400).json({ ok: false, error: String(result.data.error || 'Failed to save contact inquiry.') });
        return;
      }
      res.json({
        ok: true,
        id: result.data.id,
        message: 'Thank you. Your inquiry has been recorded directly in our Google Sheets Contact_Leads database.',
      });
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to reach Google Apps Script endpoint.',
      });
    }
  });

  app.post('/api/public/quote', async (req: Request, res: Response) => {
    const { name, company, email, phone, service, budget, requirements } = req.body || {};
    if (
      typeof name !== 'string' ||
      !name.trim() ||
      typeof company !== 'string' ||
      !company.trim() ||
      !isValidEmail(email) ||
      typeof service !== 'string' ||
      !service.trim() ||
      typeof requirements !== 'string' ||
      !requirements.trim()
    ) {
      res.status(400).json({
        ok: false,
        error: 'Please complete your full name, company name, valid email, required service, and project requirements.',
      });
      return;
    }

    const cfg = readSheetsConfig();
    if (!cfg.appsScriptUrl) {
      res.status(503).json({
        ok: false,
        notConnected: true,
        error:
          'Google Sheets backend is not connected yet. Please connect your Google Apps Script Web App URL in the Admin Setup panel to record quotation requests.',
      });
      return;
    }

    try {
      const result = await callAppsScriptPost(cfg.appsScriptUrl, {
        action: 'submit_quote',
        name: name.trim(),
        company: company.trim(),
        email: email.trim(),
        phone: typeof phone === 'string' ? phone.trim() : '',
        service: service.trim(),
        budget: typeof budget === 'string' ? budget.trim() : 'Not specified',
        requirements: requirements.trim(),
      });
      if (!result.ok) {
        res.status(400).json({ ok: false, error: String(result.data.error || 'Failed to submit quote request.') });
        return;
      }
      res.json({
        ok: true,
        id: result.data.id,
        message: 'Your quotation request has been logged in our Google Sheets Quote_Requests ledger.',
      });
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to reach Google Apps Script endpoint.',
      });
    }
  });

  app.post('/api/public/newsletter', async (req: Request, res: Response) => {
    const { email } = req.body || {};
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid corporate or personal email address.' });
      return;
    }

    const cfg = readSheetsConfig();
    if (!cfg.appsScriptUrl) {
      res.status(503).json({
        ok: false,
        notConnected: true,
        error:
          'Google Sheets backend is not connected yet. Connect your Google Apps Script Web App URL in the Admin Setup panel to save newsletter subscribers.',
      });
      return;
    }

    try {
      const result = await callAppsScriptPost(cfg.appsScriptUrl, {
        action: 'subscribe_newsletter',
        email: email.trim().toLowerCase(),
      });
      if (!result.ok) {
        const status = result.data.duplicate ? 409 : 400;
        res.status(status).json({
          ok: false,
          duplicate: Boolean(result.data.duplicate),
          error: String(result.data.error || 'Subscription failed.'),
        });
        return;
      }
      res.json({
        ok: true,
        id: result.data.id,
        message: 'You are now subscribed to Sterling & Vance executive briefings.',
      });
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to reach Google Apps Script endpoint.',
      });
    }
  });

  app.post('/api/public/careers', async (req: Request, res: Response) => {
    const { applicantName, email, phone, position, experience, resumeLink } = req.body || {};
    if (
      typeof applicantName !== 'string' ||
      !applicantName.trim() ||
      !isValidEmail(email) ||
      typeof position !== 'string' ||
      !position.trim()
    ) {
      res.status(400).json({ ok: false, error: 'Please provide your full name, valid email, and target position.' });
      return;
    }
    if (!isSafeExternalUrl(resumeLink)) {
      res.status(400).json({ ok: false, error: 'Resume/portfolio link must start with https:// or http://.' });
      return;
    }

    const cfg = readSheetsConfig();
    if (!cfg.appsScriptUrl) {
      res.status(503).json({
        ok: false,
        notConnected: true,
        error:
          'Google Sheets backend is not connected yet. Connect your Google Apps Script Web App URL in the Admin Setup panel to receive career applications.',
      });
      return;
    }

    try {
      const result = await callAppsScriptPost(cfg.appsScriptUrl, {
        action: 'submit_career',
        applicantName: applicantName.trim(),
        email: email.trim(),
        phone: typeof phone === 'string' ? phone.trim() : '',
        position: position.trim(),
        experience: typeof experience === 'string' ? experience.trim() : '',
        resumeLink: typeof resumeLink === 'string' ? resumeLink.trim() : '',
      });
      if (!result.ok) {
        res.status(400).json({ ok: false, error: String(result.data.error || 'Failed to submit application.') });
        return;
      }
      res.json({
        ok: true,
        id: result.data.id,
        message: 'Application submitted and saved to our Google Sheets Careers roster.',
      });
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to reach Google Apps Script endpoint.',
      });
    }
  });

  // ---------------------------------------------------------------------------
  // ADMIN AUTHENTICATION ROUTES
  // ---------------------------------------------------------------------------
  app.get('/api/admin/auth-status', (req: Request, res: Response) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    const stored = readStoredAuth();
    const token = extractBearerToken(req);
    const authenticated = Boolean(token && verifyAdminToken(token));

    res.json({
      ok: true,
      envPasscodeConfigured: envPasscode.length > 0,
      initialized: envPasscode.length > 0 || stored !== null,
      authenticated,
    });
  });

  app.post('/api/admin/setup', (req: Request, res: Response) => {
    if (!checkAuthRateLimit(req)) {
      res.status(429).json({ ok: false, error: 'Too many authentication attempts. Please try again shortly.' });
      return;
    }
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      res.status(403).json({
        ok: false,
        error: 'Admin passcode is managed by server environment configuration (ADMIN_PASSCODE).',
      });
      return;
    }
    if (readStoredAuth() !== null) {
      res.status(409).json({
        ok: false,
        error: 'Admin password has already been initialized. Please sign in.',
      });
      return;
    }

    const { password } = req.body || {};
    if (typeof password !== 'string' || password.trim().length < 8) {
      res.status(400).json({
        ok: false,
        error: 'Please choose an admin password of at least 8 characters.',
      });
      return;
    }

    const hashed = hashPassword(password.trim());
    const claimed = writeStoredAuthAtomically({
      salt: hashed.salt,
      hash: hashed.hash,
      createdAt: new Date().toISOString(),
    });
    if (!claimed) {
      res.status(409).json({
        ok: false,
        error: 'Admin password has already been initialized. Please sign in.',
      });
      return;
    }
    const token = signAdminToken();
    res.json({ ok: true, token });
  });

  app.post('/api/admin/login', (req: Request, res: Response) => {
    if (!checkAuthRateLimit(req)) {
      res.status(429).json({ ok: false, error: 'Too many authentication attempts. Please try again shortly.' });
      return;
    }
    const { password } = req.body || {};
    if (typeof password !== 'string' || !password) {
      res.status(400).json({ ok: false, error: 'Password is required.' });
      return;
    }

    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      if (!verifyEnvPasscode(password, envPasscode)) {
        res.status(401).json({ ok: false, error: 'Invalid admin credentials.' });
        return;
      }
      res.json({ ok: true, token: signAdminToken() });
      return;
    }

    const stored = readStoredAuth();
    if (!stored) {
      res.status(400).json({ ok: false, error: 'Admin access has not been initialized yet.' });
      return;
    }

    if (!verifyScryptPassword(password, stored.salt, stored.hash)) {
      res.status(401).json({ ok: false, error: 'Invalid admin credentials.' });
      return;
    }

    res.json({ ok: true, token: signAdminToken() });
  });

  // ---------------------------------------------------------------------------
  // PROTECTED ADMIN CONFIGURATION & GOOGLE SHEETS PROXY ROUTES
  // ---------------------------------------------------------------------------
  app.get('/api/admin/config', requireAdminAuth, (_req: Request, res: Response) => {
    const cfg = readSheetsConfig();
    const envManaged = Boolean((process.env.APPS_SCRIPT_URL || '').trim());
    res.json({
      ok: true,
      connected: Boolean(cfg.appsScriptUrl),
      envManaged,
      appsScriptUrl: cfg.appsScriptUrl,
      hasSecret: Boolean(cfg.appsScriptSecret),
      secretSource: cfg.secretSource,
      updatedAt: cfg.updatedAt,
    });
  });

  app.post('/api/admin/config', requireAdminAuth, async (req: Request, res: Response) => {
    if ((process.env.APPS_SCRIPT_URL || '').trim()) {
      res.status(403).json({
        ok: false,
        error: 'APPS_SCRIPT_URL is managed via server Settings → Secrets.',
      });
      return;
    }

    const { appsScriptUrl, appsScriptSecret } = req.body || {};
    if (typeof appsScriptUrl !== 'string' || !isValidAppsScriptUrl(appsScriptUrl)) {
      res.status(400).json({
        ok: false,
        error:
          'Please enter a valid Google Apps Script Web App URL starting with https://script.google.com/macros/s/.../exec',
      });
      return;
    }

    const trimmedUrl = appsScriptUrl.trim();
    const existingSecret = resolveAppsScriptSecret();
    const secretToVerify =
      existingSecret.source === 'env'
        ? existingSecret.secret
        : typeof appsScriptSecret === 'string' && appsScriptSecret.trim() !== ''
          ? appsScriptSecret.trim()
          : existingSecret.secret;

    try {
      const health = await callAppsScriptGet(trimmedUrl, { action: 'health' });
      if (!health.ok) {
        res.status(400).json({
          ok: false,
          error: String(health.data.error || 'Health check failed on Google Apps Script URL.'),
        });
        return;
      }

      // Also verify admin authorization against admin_dashboard
      const authCheck = await callAppsScriptGet(trimmedUrl, {
        action: 'admin_dashboard',
        secret: secretToVerify,
      });
      if (!authCheck.ok) {
        res.status(400).json({
          ok: false,
          error: String(authCheck.data.error || 'Apps Script rejected admin authorization. Check API_SECRET.'),
        });
        return;
      }

      writeSheetsUrl(trimmedUrl);
      if (existingSecret.source !== 'env' && typeof appsScriptSecret === 'string' && appsScriptSecret.trim() !== '') {
        inMemoryAppsScriptSecret = appsScriptSecret.trim();
      }

      res.json({
        ok: true,
        connected: true,
        spreadsheetName: health.data.spreadsheetName || 'Connected Google Spreadsheet',
        sheets: health.data.sheets || {},
      });
    } catch (err) {
      res.status(400).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Could not verify Google Apps Script Web App URL.',
      });
    }
  });

  app.post('/api/admin/config/disconnect', requireAdminAuth, (_req: Request, res: Response) => {
    if (fs.existsSync(CONFIG_FILE)) {
      fs.unlinkSync(CONFIG_FILE);
    }
    inMemoryAppsScriptSecret = '';
    const envManaged = Boolean((process.env.APPS_SCRIPT_URL || '').trim());
    res.json({ ok: true, connected: envManaged, envManaged });
  });

  app.get('/api/admin/dashboard', requireAdminAuth, async (_req: Request, res: Response) => {
    const cfg = readSheetsConfig();
    if (!cfg.appsScriptUrl) {
      res.json({
        ok: true,
        connected: false,
        data: null,
      });
      return;
    }

    try {
      const result = await callAppsScriptGet(cfg.appsScriptUrl, {
        action: 'admin_dashboard',
        secret: cfg.appsScriptSecret,
      });
      if (!result.ok) {
        res.status(400).json({
          ok: false,
          connected: false,
          error: String(result.data.error || 'Failed to read Google Sheets dashboard data.'),
        });
        return;
      }
      res.json({
        ok: true,
        connected: true,
        data: result.data.data,
      });
    } catch (err) {
      res.status(502).json({
        ok: false,
        connected: false,
        error: err instanceof Error ? err.message : 'Unable to reach Google Sheets backend.',
      });
    }
  });

  app.post('/api/admin/records/status', requireAdminAuth, async (req: Request, res: Response) => {
    const { sheetName, id, status } = req.body || {};
    if (typeof sheetName !== 'string' || typeof id !== 'string' || typeof status !== 'string') {
      res.status(400).json({ ok: false, error: 'Missing sheetName, id, or status.' });
      return;
    }
    const cfg = readSheetsConfig();
    if (!cfg.appsScriptUrl) {
      res.status(503).json({ ok: false, error: 'Google Sheets is not connected.' });
      return;
    }

    try {
      const result = await callAppsScriptPost(cfg.appsScriptUrl, {
        action: 'admin_update_status',
        secret: cfg.appsScriptSecret,
        sheetName,
        id,
        status,
      });
      if (!result.ok) {
        res.status(400).json({ ok: false, error: String(result.data.error || 'Status update failed.') });
        return;
      }
      res.json({ ok: true, id, status });
    } catch (err) {
      res.status(502).json({ ok: false, error: err instanceof Error ? err.message : 'Proxy request failed.' });
    }
  });

  app.post('/api/admin/records/upsert', requireAdminAuth, async (req: Request, res: Response) => {
    const { sheetName, record } = req.body || {};
    if (typeof sheetName !== 'string' || !record || typeof record !== 'object') {
      res.status(400).json({ ok: false, error: 'Missing sheetName or record payload.' });
      return;
    }
    const cfg = readSheetsConfig();
    if (!cfg.appsScriptUrl) {
      res.status(503).json({ ok: false, error: 'Google Sheets is not connected.' });
      return;
    }

    try {
      const result = await callAppsScriptPost(cfg.appsScriptUrl, {
        action: 'admin_upsert_record',
        secret: cfg.appsScriptSecret,
        sheetName,
        record,
      });
      if (!result.ok) {
        res.status(400).json({ ok: false, error: String(result.data.error || 'Failed to save record.') });
        return;
      }
      res.json({ ok: true, id: result.data.id });
    } catch (err) {
      res.status(502).json({ ok: false, error: err instanceof Error ? err.message : 'Proxy request failed.' });
    }
  });

  app.post('/api/admin/records/delete', requireAdminAuth, async (req: Request, res: Response) => {
    const { sheetName, id } = req.body || {};
    if (typeof sheetName !== 'string' || typeof id !== 'string' || !id.trim()) {
      res.status(400).json({ ok: false, error: 'Missing sheetName or id.' });
      return;
    }
    const cfg = readSheetsConfig();
    if (!cfg.appsScriptUrl) {
      res.status(503).json({ ok: false, error: 'Google Sheets is not connected.' });
      return;
    }

    try {
      const result = await callAppsScriptPost(cfg.appsScriptUrl, {
        action: 'admin_delete_record',
        secret: cfg.appsScriptSecret,
        sheetName,
        id: id.trim(),
      });
      if (!result.ok) {
        res.status(400).json({ ok: false, error: String(result.data.error || 'Delete failed.') });
        return;
      }
      res.json({ ok: true, deleted: id });
    } catch (err) {
      res.status(502).json({ ok: false, error: err instanceof Error ? err.message : 'Proxy request failed.' });
    }
  });

  return app;
}

export const app = createApiApp();
export default app;

async function startServer(): Promise<void> {
  // ---------------------------------------------------------------------------
  // VITE / STATIC SPA SERVING
  // ---------------------------------------------------------------------------
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}
