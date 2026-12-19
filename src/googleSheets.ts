type SheetName = 'rsvp';

type SheetPayload = Record<string, string | number>;

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyz7UlUP4zFNMp0BhtbxFozjHQ9kaFz3RqKSiy9iy0yjCe4PcwGwXn008tnf2rZDu1i/exec";

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Missing GOOGLE_SCRIPT_URL');
  }

  const body = new URLSearchParams();
  body.append('sheet', sheet);
  body.append('payload', JSON.stringify(payload));

  // The form-encoded body keeps this a "simple" request; Apps Script can't answer a CORS preflight.
  const response = await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', body });
  const result = await response.json();
  if (!result.ok) {
    throw new Error(result.error || 'RSVP was not saved');
  }
}
