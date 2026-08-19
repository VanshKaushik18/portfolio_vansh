const NOTIFICATION_EMAIL = 'vsharma17828@gmail.com';
const SPREADSHEET_NAME = 'Vansh Kaushik Portfolio Contact Submissions';
const SHEET_NAME = 'Submissions';
const SPREADSHEET_ID_PROPERTY = 'CONTACT_SPREADSHEET_ID';

function setup() {
  const spreadsheet = getOrCreateSpreadsheet();

  const sheet = getSubmissionSheet(spreadsheet);
  Logger.log('Spreadsheet URL: ' + spreadsheet.getUrl());
  Logger.log('Sheet ready: ' + sheet.getName());
}

function getOrCreateSpreadsheet() {
  const properties = PropertiesService.getScriptProperties();
  const savedId = properties.getProperty(SPREADSHEET_ID_PROPERTY);

  if (savedId) {
    try {
      return SpreadsheetApp.openById(savedId);
    } catch (error) {
      properties.deleteProperty(SPREADSHEET_ID_PROPERTY);
    }
  }

  const spreadsheet = SpreadsheetApp.create(SPREADSHEET_NAME);
  properties.setProperty(SPREADSHEET_ID_PROPERTY, spreadsheet.getId());
  return spreadsheet;
}

function getSubmissionSheet(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Date', 'Name', 'Email', 'Subject', 'Message']);
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function doGet() {
  return jsonResponse({ success: true, message: 'Contact form backend is online.' });
}

function doPost(event) {
  try {
    const parameters = event.parameter || {};
    const name = requiredValue(parameters.name, 'name');
    const email = requiredValue(parameters.email, 'email');
    const subject = requiredValue(parameters.subject, 'subject');
    const message = requiredValue(parameters.message, 'message');
    const sheet = getSubmissionSheet(getOrCreateSpreadsheet());
    sheet.appendRow([new Date(), safeCellValue(name), safeCellValue(email), safeCellValue(subject), safeCellValue(message)]);

    MailApp.sendEmail({
      to: NOTIFICATION_EMAIL,
      subject: 'Portfolio contact: ' + subject,
      htmlBody: '<p><strong>Name:</strong> ' + escapeHtml(name) + '</p>'
        + '<p><strong>Email:</strong> ' + escapeHtml(email) + '</p>'
        + '<p><strong>Message:</strong><br>' + escapeHtml(message).replace(/\n/g, '<br>') + '</p>',
      replyTo: email,
      name: 'Portfolio Contact Form'
    });

    return jsonResponse({ success: true });
  } catch (error) {
    return jsonResponse({ success: false, error: error.message });
  }
}

function requiredValue(value, fieldName) {
  const cleanedValue = String(value || '').trim();
  if (!cleanedValue) throw new Error('Missing ' + fieldName + '.');
  return cleanedValue;
}

function safeCellValue(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, function(character) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[character];
  });
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
