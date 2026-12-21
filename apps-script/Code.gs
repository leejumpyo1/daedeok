/**
 * 열방 1부 — 출석·주보 앱 서버 (Google Apps Script)
 *
 * 설치:
 * 1. 구글 시트 "열방 1부 출석 데이터"를 엽니다.
 * 2. 확장 프로그램 → Apps Script 를 열고, 이 파일 내용을 전부 붙여넣습니다.
 * 3. 아래 ADMIN_PASSWORD 를 원하는 비밀번호로 바꿉니다.
 * 4. 배포 → 새 배포 → 유형: 웹 앱
 *    - 실행 계정: 나
 *    - 액세스 권한: 모든 사용자
 * 5. 나온 웹 앱 URL(…/exec)을 앱의 config.js 에 넣습니다.
 *
 * 코드를 고친 뒤에는 배포 → 배포 관리 → 편집 → 버전: 새 버전 으로 다시 배포해야 반영됩니다.
 */

const ADMIN_PASSWORD = '여기에-비밀번호';   // ← 꼭 바꾸세요
const BULLETIN_FOLDER = '열방 1부 주보';
const SHEET_ID = '1I9AYFjiheSJk725dxXVcz_jrSR1DXXTOrYe_sKO_ghs'; // "열방 1부 출석 데이터"

const SHEETS = {
  students:   ['id', 'name', 'note', 'active', 'since', 'group', 'birth', 'school', 'hometown', 'contact'],
  meetings:   ['date'],
  attendance: ['date', 'sid', 'at'],
  bulletins:  ['id', 'date', 'fileId', 'type', 'file', 'at'],
  duties:     ['date', 'prayer', 'reading', 'offering'],
};

function doGet(e) {
  return handle_(e && e.parameter ? e.parameter : {});
}

function doPost(e) {
  let body = {};
  try { body = JSON.parse(e.postData.contents || '{}'); } catch (err) {}
  return handle_(body);
}

function handle_(req) {
  try {
    const out = route_(req);
    return json_(Object.assign({ ok: true }, out));
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message || err) });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function isAdmin_(req) {
  return ADMIN_PASSWORD && ADMIN_PASSWORD !== '여기에-비밀번호' && req.pw === ADMIN_PASSWORD;
}

function requireAdmin_(req) {
  if (!isAdmin_(req)) throw new Error('unauthorized');
}

function route_(req) {
  const a = req.action;

  // ---- 누구나 ----
  if (a === 'bulletins') return { bulletins: rows_('bulletins'), duties: rows_('duties') };
  if (a === 'file') return file_(req.id);
  if (a === 'login') return { admin: isAdmin_(req) };

  // ---- 관리자만 ----
  requireAdmin_(req);
  if (a === 'all') {
    return {
      students: rows_('students').map(s => Object.assign(s, { active: s.active !== 'false' })),
      meetings: rows_('meetings').map(m => m.date),
      attendance: rows_('attendance'),
      bulletins: rows_('bulletins'),
      duties: rows_('duties'),
    };
  }
  return withLock_(() => {
    switch (a) {
      case 'mark':          return mark_(req.date, req.sid, req.present);
      case 'saveStudent':   return saveStudent_(req.student);
      case 'deleteStudent': deleteWhere_('students', r => r.id === req.id); return {};
      case 'deleteMeeting':
        deleteWhere_('meetings', r => r.date === req.date);
        deleteWhere_('attendance', r => r.date === req.date);
        return {};
      case 'upload':        return upload_(req);
      case 'deleteBulletin':return deleteBulletin_(req.id);
      case 'setDuty':       return setDuty_(req.duty);
    }
    throw new Error('unknown action');
  });
}

// ---------- 시트 도우미 ----------
function sheet_(name) {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, SHEETS[name].length).setValues([SHEETS[name]]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.getRange('A:Z').setNumberFormat('@');
  }
  return sh;
}

function rows_(name) {
  const sh = sheet_(name), cols = SHEETS[name];
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, cols.length).getDisplayValues()
    .filter(r => r.some(v => v !== ''))
    .map(r => { const o = {}; cols.forEach((c, i) => o[c] = r[i]); return o; });
}

function append_(name, obj) {
  const sh = sheet_(name), cols = SHEETS[name];
  sh.appendRow(cols.map(c => obj[c] == null ? '' : String(obj[c])));
}

function deleteWhere_(name, pred) {
  const sh = sheet_(name), cols = SHEETS[name];
  const n = sh.getLastRow() - 1;
  if (n < 1) return 0;
  const vals = sh.getRange(2, 1, n, cols.length).getDisplayValues();
  let removed = 0;
  for (let i = vals.length - 1; i >= 0; i--) {
    const o = {}; cols.forEach((c, j) => o[c] = vals[i][j]);
    if (pred(o)) { sh.deleteRow(i + 2); removed++; }
  }
  return removed;
}

function withLock_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}

// ---------- 동작 ----------
function mark_(date, sid, present) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '') || !sid) throw new Error('bad request');
  deleteWhere_('attendance', r => r.date === date && r.sid === sid);
  if (present) {
    if (!rows_('meetings').some(m => m.date === date)) append_('meetings', { date });
    append_('attendance', { date, sid, at: Date.now() });
  }
  return {};
}

function saveStudent_(s) {
  if (!s || !s.id || !String(s.name || '').trim()) throw new Error('bad request');
  const rec = { id: s.id, name: String(s.name).trim(), note: String(s.note || '').trim(), active: s.active === false ? 'false' : 'true', since: s.since || '', group: String(s.group || '').trim(),
    birth: String(s.birth || '').trim(), school: String(s.school || '').trim(), hometown: String(s.hometown || '').trim(), contact: String(s.contact || '').trim() };
  const sh = sheet_('students'), cols = SHEETS.students;
  const n = sh.getLastRow() - 1;
  if (n > 0) {
    const ids = sh.getRange(2, 1, n, 1).getDisplayValues().map(r => r[0]);
    const i = ids.indexOf(rec.id);
    if (i >= 0) { sh.getRange(i + 2, 1, 1, cols.length).setValues([cols.map(c => rec[c])]); return {}; }
  }
  append_('students', rec);
  return {};
}

function folder_() {
  const it = DriveApp.getFoldersByName(BULLETIN_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(BULLETIN_FOLDER);
}

function upload_(req) {
  const type = String(req.type || '');
  if (!/^image\/|^application\/pdf$/.test(type)) throw new Error('PDF 또는 이미지만 올릴 수 있습니다');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(req.date || '')) throw new Error('bad date');
  const blob = Utilities.newBlob(Utilities.base64Decode(req.data), type, req.name || ('bulletin-' + req.date));
  const f = folder_().createFile(blob);
  const rec = { id: 'b_' + Date.now().toString(36), date: req.date, fileId: f.getId(), type, file: req.name || '', at: Date.now() };
  append_('bulletins', rec);
  return { bulletin: rec };
}

function deleteBulletin_(id) {
  const b = rows_('bulletins').find(r => r.id === id);
  if (b && b.fileId) { try { DriveApp.getFileById(b.fileId).setTrashed(true); } catch (e) {} }
  deleteWhere_('bulletins', r => r.id === id);
  return {};
}

function setDuty_(d) {
  if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d.date || '')) throw new Error('bad date');
  const rec = { date: d.date, prayer: String(d.prayer || '').trim(), reading: String(d.reading || '').trim(), offering: String(d.offering || '').trim() };
  deleteWhere_('duties', r => r.date === rec.date);
  if (rec.prayer || rec.reading || rec.offering) append_('duties', rec);
  return {};
}

function file_(id) {
  const b = rows_('bulletins').find(r => r.id === id);
  if (!b) throw new Error('not found');
  const blob = DriveApp.getFileById(b.fileId).getBlob();
  return { type: b.type, data: Utilities.base64Encode(blob.getBytes()) };
}
