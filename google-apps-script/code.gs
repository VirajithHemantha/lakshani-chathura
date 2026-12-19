// Wedding RSVP -> Google Sheet (Lakshani & Chathura)
const SPREADSHEET_ID = '143sOL35vRn_8Knlo4dZ0SFRqWYcNkSdqw8KDnxE25fA';
const SHEET_NAME = 'rsvp';
const TIMEZONE = 'Asia/Colombo';
const HEADERS = ['Date & Time', 'Name', 'Status'];

// Receives an RSVP from the website
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000); // guests replying at the same moment wait their turn

    const payload = JSON.parse((e && e.parameter && e.parameter.payload) || '{}');
    const name = cleanText(payload.name);
    const status = cleanText(payload.status);

    if (!name) throw new Error('Name is required');
    if (status !== 'Accepts' && status !== 'Declines') throw new Error('Invalid status');

    const time = Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss');
    getRsvpSheet().appendRow([time, name, status]);
    SpreadsheetApp.flush();

    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, error: String((error && error.message) || error) });
  } finally {
    lock.releaseLock();
  }
}

// Open the web app URL in a browser to check the connection
function doGet() {
  try {
    const sheet = getRsvpSheet();
    return jsonResponse({ ok: true, message: 'RSVP is connected', sheet: sheet.getName() });
  } catch (error) {
    return jsonResponse({ ok: false, error: String((error && error.message) || error) });
  }
}

// Run this once in the editor to give permission and create the "rsvp" tab
function setup() {
  getRsvpSheet();
}

// Finds the "rsvp" tab, creating it with headers if needed
function getRsvpSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#f3e7c9');
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, HEADERS.length, 200);
  }
  return sheet;
}

// Trims text and stops names like "=..." from running as a formula
function cleanText(value) {
  const text = String(value === null || value === undefined ? '' : value).trim().slice(0, 200);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
