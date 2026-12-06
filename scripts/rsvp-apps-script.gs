/**
 * Google Apps Script - receives RSVP replies and writes them to a Google Sheet.
 *
 * Setup:
 *  1. Create a Google Sheet. Extensions > Apps Script. Paste this file.
 *  2. Deploy > New deployment > type "Web app".
 *     Execute as: Me.  Who has access: Anyone.
 *  3. Copy the Web app URL into `rsvp.endpoint` in src/config.ts, then push.
 */
const HEADERS = [
  "Received", "Invited as", "Seats reserved", "Attending",
  "Number attending", "Guest names", "Message", "Language",
];

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  const d = JSON.parse(e.postData.contents);
  const seats = Number(d.seatsReserved) || 0;
  const count = Math.min(Number(d.attendingCount) || 0, seats); // never exceed allowed seats
  sheet.appendRow([
    new Date(d.submittedAt || Date.now()),
    d.invitedAs,
    seats,
    d.attending ? "Yes" : "No",
    d.attending ? count : 0,
    (d.guests || []).slice(0, seats).join(", "),
    d.message || "",
    d.language || "",
  ]);
  return ContentService.createTextOutput("ok");
}
