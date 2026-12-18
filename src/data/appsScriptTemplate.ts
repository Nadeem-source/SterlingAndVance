export interface SheetColumnSpec {
  sheetName: string;
  purpose: string;
  columns: string[];
}

export const SPREADSHEET_SCHEMA: SheetColumnSpec[] = [
  {
    sheetName: 'Contact_Leads',
    purpose: 'Stores Contact Us form inquiries with status tracking.',
    columns: ['ID', 'Name', 'Email', 'Phone', 'Subject', 'Message', 'Date', 'Status'],
  },
  {
    sheetName: 'Quote_Requests',
    purpose: 'Stores Get a Quote submissions with service & budget details.',
    columns: ['ID', 'Name', 'Email', 'Phone', 'Company', 'Service', 'Budget', 'Requirements', 'Date', 'Status'],
  },
  {
    sheetName: 'Newsletter',
    purpose: 'Stores unique newsletter subscribers and prevents duplicate emails.',
    columns: ['ID', 'Email', 'Subscription_Date', 'Status'],
  },
  {
    sheetName: 'Careers',
    purpose: 'Stores candidate applications submitted via the Careers page.',
    columns: ['ID', 'Applicant_Name', 'Email', 'Phone', 'Position', 'Experience', 'Resume_Link', 'Date', 'Status'],
  },
  {
    sheetName: 'Blog',
    purpose: 'Manages corporate insights, articles, and news posts.',
    columns: ['ID', 'Title', 'Category', 'Author', 'Published_Date', 'Read_Time', 'Excerpt', 'Content', 'Status'],
  },
  {
    sheetName: 'Services',
    purpose: 'Manages corporate consulting, IT, and advisory service offerings.',
    columns: ['ID', 'Order', 'Title', 'Category', 'Summary', 'Description', 'Deliverables', 'Icon', 'Status'],
  },
  {
    sheetName: 'Projects',
    purpose: 'Manages featured corporate portfolio case studies and outcomes.',
    columns: ['ID', 'Title', 'Client', 'Industry', 'Year', 'Metric', 'Summary', 'Challenge', 'Solution', 'Outcome', 'Status'],
  },
  {
    sheetName: 'Testimonials',
    purpose: 'Stores verified male executive client testimonials and outcomes.',
    columns: ['ID', 'Client_Name', 'Role', 'Company', 'Quote', 'Outcome_Metric', 'Status'],
  },
  {
    sheetName: 'Website_Settings',
    purpose: 'Stores editable website configuration values and demo statistics.',
    columns: ['ID', 'Key', 'Value', 'Updated_At', 'Status'],
  },
];

export const GOOGLE_APPS_SCRIPT_CODE = `/**
 * Sterling & Vance — Corporate Website Google Apps Script Backend
 *
 * SETUP INSTRUCTIONS:
 * 1. Create a new Google Spreadsheet at https://sheets.new
 * 2. Open Extensions -> Apps Script, delete any starter code, and paste this entire script.
 * 3. (Recommended) In Apps Script Project Settings -> Script Properties, add:
 *      Property: API_SECRET
 *      Value:    <your-random-secret-key>
 * 4. Run the function "initializeSpreadsheet" once from the Apps Script toolbar to auto-create
 *    all 9 sheets and headers.
 * 5. Click Deploy -> New deployment -> Select type: Web app
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 6. Copy the Web App URL (https://script.google.com/macros/s/.../exec) and paste it
 *    into the Admin Dashboard -> Google Sheets Integration Setup panel.
 */

const SHEET_DEFINITIONS = {
  Contact_Leads: ['ID', 'Name', 'Email', 'Phone', 'Subject', 'Message', 'Date', 'Status'],
  Quote_Requests: ['ID', 'Name', 'Email', 'Phone', 'Company', 'Service', 'Budget', 'Requirements', 'Date', 'Status'],
  Newsletter: ['ID', 'Email', 'Subscription_Date', 'Status'],
  Careers: ['ID', 'Applicant_Name', 'Email', 'Phone', 'Position', 'Experience', 'Resume_Link', 'Date', 'Status'],
  Blog: ['ID', 'Title', 'Category', 'Author', 'Published_Date', 'Read_Time', 'Excerpt', 'Content', 'Status'],
  Services: ['ID', 'Order', 'Title', 'Category', 'Summary', 'Description', 'Deliverables', 'Icon', 'Status'],
  Projects: ['ID', 'Title', 'Client', 'Industry', 'Year', 'Metric', 'Summary', 'Challenge', 'Solution', 'Outcome', 'Status'],
  Testimonials: ['ID', 'Client_Name', 'Role', 'Company', 'Quote', 'Outcome_Metric', 'Status'],
  Website_Settings: ['ID', 'Key', 'Value', 'Updated_At', 'Status']
};

function initializeSpreadsheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEET_DEFINITIONS).forEach(function (name) {
    let sheet = ss.getSheetByName(name);
    if (!sheet) {
      sheet = ss.insertSheet(name);
    }
    const headers = SHEET_DEFINITIONS[name];
    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }
  });
  return { ok: true, sheets: Object.keys(SHEET_DEFINITIONS) };
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function getSecret() {
  return PropertiesService.getScriptProperties().getProperty('API_SECRET') || '';
}

function isAuthorized(providedSecret) {
  const expected = getSecret();
  if (!expected) return true;
  return Boolean(providedSecret && providedSecret === expected);
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.trim());
}

function sanitizeText(value, maxLen) {
  if (value === null || value === undefined) return '';
  let str = String(value).trim().slice(0, maxLen || 2000);
  // Neutralize spreadsheet formula prefixes
  if (/^[=+\\-@]/.test(str)) {
    str = "'" + str;
  }
  return str;
}

function readSheetRows(sheetName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    initializeSpreadsheet();
    sheet = ss.getSheetByName(sheetName);
  }
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];
  const headers = values[0];
  const rows = [];
  for (let i = 1; i < values.length; i++) {
    const rowObj = {};
    let hasValue = false;
    for (let c = 0; c < headers.length; c++) {
      const cell = values[i][c];
      if (cell !== '' && cell !== null && cell !== undefined) {
        hasValue = true;
      }
      rowObj[headers[c]] = cell instanceof Date ? cell.toISOString() : String(cell);
    }
    if (hasValue) {
      rows.push(rowObj);
    }
  }
  return rows;
}

function generateId(prefix) {
  return prefix + '-' + Date.now().toString(36).toUpperCase() + '-' + Math.floor(100 + Math.random() * 900);
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const action = params.action || 'health';

    if (action === 'health') {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      initializeSpreadsheet();
      const sheetNames = Object.keys(SHEET_DEFINITIONS);
      const counts = {};
      sheetNames.forEach(function (name) {
        const sheet = ss.getSheetByName(name);
        counts[name] = Math.max(0, sheet.getLastRow() - 1);
      });
      return jsonResponse({
        ok: true,
        spreadsheetName: ss.getName(),
        sheets: counts,
        timestamp: new Date().toISOString()
      });
    }

    if (action === 'public_content') {
      const filterActive = function (rows) {
        return rows.filter(function (r) {
          const st = (r.Status || 'Active').toLowerCase();
          return st === 'active' || st === 'published' || st === '';
        });
      };
      return jsonResponse({
        ok: true,
        services: filterActive(readSheetRows('Services')),
        projects: filterActive(readSheetRows('Projects')),
        blogs: filterActive(readSheetRows('Blog')),
        testimonials: filterActive(readSheetRows('Testimonials')),
        settings: readSheetRows('Website_Settings')
      });
    }

    if (action === 'admin_dashboard') {
      if (!isAuthorized(params.secret)) {
        return jsonResponse({ ok: false, error: 'Unauthorized: invalid API_SECRET.' });
      }
      return jsonResponse({
        ok: true,
        data: {
          Contact_Leads: readSheetRows('Contact_Leads'),
          Quote_Requests: readSheetRows('Quote_Requests'),
          Newsletter: readSheetRows('Newsletter'),
          Careers: readSheetRows('Careers'),
          Services: readSheetRows('Services'),
          Projects: readSheetRows('Projects'),
          Blog: readSheetRows('Blog'),
          Testimonials: readSheetRows('Testimonials'),
          Website_Settings: readSheetRows('Website_Settings')
        }
      });
    }

    return jsonResponse({ ok: false, error: 'Unsupported GET action.' });
  } catch (err) {
    return jsonResponse({ ok: false, error: err && err.message ? err.message : String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const action = body.action || '';
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    initializeSpreadsheet();
    const nowIso = new Date().toISOString();

    if (action === 'submit_contact') {
      const name = sanitizeText(body.name, 120);
      const email = sanitizeText(body.email, 160);
      const phone = sanitizeText(body.phone, 40);
      const subject = sanitizeText(body.subject, 200);
      const message = sanitizeText(body.message, 4000);

      if (!name || !isValidEmail(email) || !subject || !message) {
        return jsonResponse({ ok: false, error: 'Please provide valid name, email, subject, and message.' });
      }

      const id = generateId('CL');
      const sheet = ss.getSheetByName('Contact_Leads');
      sheet.appendRow([id, name, email, phone, subject, message, nowIso, 'New']);
      return jsonResponse({ ok: true, id: id, message: 'Contact inquiry saved to Google Sheets.' });
    }

    if (action === 'submit_quote') {
      const name = sanitizeText(body.name, 120);
      const email = sanitizeText(body.email, 160);
      const phone = sanitizeText(body.phone, 40);
      const company = sanitizeText(body.company, 160);
      const service = sanitizeText(body.service, 160);
      const budget = sanitizeText(body.budget, 100);
      const requirements = sanitizeText(body.requirements, 4000);

      if (!name || !isValidEmail(email) || !company || !service || !requirements) {
        return jsonResponse({ ok: false, error: 'Please complete all required quotation fields.' });
      }

      const id = generateId('QR');
      const sheet = ss.getSheetByName('Quote_Requests');
      sheet.appendRow([id, name, email, phone, company, service, budget, requirements, nowIso, 'Pending Review']);
      return jsonResponse({ ok: true, id: id, message: 'Quotation request saved to Google Sheets.' });
    }

    if (action === 'subscribe_newsletter') {
      const email = sanitizeText(body.email, 160).toLowerCase();
      if (!isValidEmail(email)) {
        return jsonResponse({ ok: false, error: 'Please provide a valid email address.' });
      }
      const existing = readSheetRows('Newsletter');
      const duplicate = existing.some(function (row) {
        return String(row.Email || '').trim().toLowerCase() === email;
      });
      if (duplicate) {
        return jsonResponse({ ok: false, duplicate: true, error: 'This email is already subscribed to our corporate briefings.' });
      }

      const id = generateId('NL');
      const sheet = ss.getSheetByName('Newsletter');
      sheet.appendRow([id, email, nowIso, 'Active']);
      return jsonResponse({ ok: true, id: id, message: 'Subscribed to corporate newsletter.' });
    }

    if (action === 'submit_career') {
      const applicantName = sanitizeText(body.applicantName, 120);
      const email = sanitizeText(body.email, 160);
      const phone = sanitizeText(body.phone, 40);
      const position = sanitizeText(body.position, 160);
      const experience = sanitizeText(body.experience, 80);
      const resumeLink = sanitizeText(body.resumeLink, 500);

      if (!applicantName || !isValidEmail(email) || !position) {
        return jsonResponse({ ok: false, error: 'Please provide applicant name, valid email, and target position.' });
      }

      const id = generateId('CR');
      const sheet = ss.getSheetByName('Careers');
      sheet.appendRow([id, applicantName, email, phone, position, experience, resumeLink, nowIso, 'Received']);
      return jsonResponse({ ok: true, id: id, message: 'Career application saved to Google Sheets.' });
    }

    // Protected Admin Operations
    if (!isAuthorized(body.secret)) {
      return jsonResponse({ ok: false, error: 'Unauthorized: invalid API_SECRET.' });
    }

    if (action === 'admin_update_status') {
      const sheetName = body.sheetName;
      const id = String(body.id || '').trim();
      const status = sanitizeText(body.status, 60);
      if (!SHEET_DEFINITIONS[sheetName] || !id || !status) {
        return jsonResponse({ ok: false, error: 'Invalid sheetName, id, or status.' });
      }
      const sheet = ss.getSheetByName(sheetName);
      const values = sheet.getDataRange().getValues();
      const headers = values[0];
      const statusCol = headers.indexOf('Status') + 1;
      if (statusCol < 1) {
        return jsonResponse({ ok: false, error: 'Status column not found.' });
      }
      for (let i = 1; i < values.length; i++) {
        if (String(values[i][0]).trim() === id) {
          sheet.getRange(i + 1, statusCol).setValue(status);
          return jsonResponse({ ok: true, id: id, status: status });
        }
      }
      return jsonResponse({ ok: false, error: 'Record ID not found.' });
    }

    if (action === 'admin_upsert_record') {
      const sheetName = body.sheetName;
      const record = body.record || {};
      const headers = SHEET_DEFINITIONS[sheetName];
      if (!headers) {
        return jsonResponse({ ok: false, error: 'Unsupported sheetName.' });
      }
      const sheet = ss.getSheetByName(sheetName);
      const values = sheet.getDataRange().getValues();
      const recordId = String(record.ID || '').trim() || generateId(sheetName.slice(0, 2).toUpperCase());
      record.ID = recordId;

      const rowArray = headers.map(function (h) {
        if (h === 'Updated_At' && !record[h]) return nowIso;
        if (h === 'Published_Date' && !record[h]) return nowIso.slice(0, 10);
        if (h === 'Status' && !record[h]) return 'Active';
        return sanitizeText(record[h] || '', 5000);
      });

      for (let i = 1; i < values.length; i++) {
        if (String(values[i][0]).trim() === recordId) {
          sheet.getRange(i + 1, 1, 1, headers.length).setValues([rowArray]);
          return jsonResponse({ ok: true, id: recordId, updated: true });
        }
      }
      sheet.appendRow(rowArray);
      return jsonResponse({ ok: true, id: recordId, created: true });
    }

    if (action === 'admin_delete_record') {
      const sheetName = body.sheetName;
      const id = String(body.id || '').trim();
      if (!SHEET_DEFINITIONS[sheetName] || !id) {
        return jsonResponse({ ok: false, error: 'Invalid sheetName or id.' });
      }
      const sheet = ss.getSheetByName(sheetName);
      const values = sheet.getDataRange().getValues();
      for (let i = 1; i < values.length; i++) {
        if (String(values[i][0]).trim() === id) {
          sheet.deleteRow(i + 1);
          return jsonResponse({ ok: true, deleted: id });
        }
      }
      return jsonResponse({ ok: false, error: 'Record ID not found.' });
    }

    return jsonResponse({ ok: false, error: 'Unsupported POST action.' });
  } catch (err) {
    return jsonResponse({ ok: false, error: err && err.message ? err.message : String(err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}
`;
