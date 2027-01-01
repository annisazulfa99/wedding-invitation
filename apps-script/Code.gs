// Tempel di Google Sheets: Extensions > Apps Script

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000); // antre kalau banyak tamu mengirim bersamaan
  try {
    const p = e.parameter;
    const nama = clean(p.nama, 80);
    const hadir = p.kehadiran;
    if (!nama || (hadir !== 'Hadir' && hadir !== 'Tidak Hadir')) {
      return reply({ ok: false, error: 'Data tidak lengkap' });
    }
    const jumlah = hadir === 'Hadir'
      ? Math.min(Math.max(parseInt(p.jumlah, 10) || 1, 1), 10)
      : 0;

    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName('RSVP') || book.insertSheet('RSVP');
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Waktu', 'Nama', 'Kehadiran', 'Jumlah', 'Ucapan']);
    }
    sheet.appendRow([new Date(), nama, hadir, jumlah, clean(p.ucapan, 500)]);
    return reply({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// hanya nama, kehadiran, dan ucapan yang dikirim ke publik
function doGet(e) {
  if (!e || !e.parameter || e.parameter.action !== 'list') {
    return reply({ ok: true, info: 'RSVP aktif' });
  }
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('RSVP');
  const last = sheet ? sheet.getLastRow() : 0;
  const total = Math.max(last - 1, 0);
  const offset = Math.max(parseInt(e.parameter.offset, 10) || 0, 0);
  const count = Math.max(Math.min(5, total - offset), 0);
  const items = count === 0 ? [] : sheet
    .getRange(last - offset - count + 1, 2, count, 4) // kolom B sampai E
    .getValues()
    .reverse()
    .map(r => ({ nama: String(r[0]), kehadiran: String(r[1]), ucapan: String(r[3]) }));
  return reply({ ok: true, total: total, items: items });
}

// cegah teks tamu dibaca sebagai rumus spreadsheet
function clean(value, max) {
  const text = String(value || '').trim().slice(0, max);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
