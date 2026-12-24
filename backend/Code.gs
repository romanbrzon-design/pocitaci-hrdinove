/**
 * Chytrolínci – úložiště v Google tabulce, oddělené podle rodin.
 *   list "_data"     – stav aplikace (needitovat ručně). Klíč = "KÓD|id"; řádky bez "|" patří původní rodině.
 *   list "Výsledky"  – přehled každého dokončeného dne
 *   list "_zpravy"   – nastavení týdenní zprávy e-mailem (needitovat ručně)
 *   list "Přání"     – kniha přání od rodičů (každé přání se zároveň pošle e-mailem na chytrolinci@email.cz)
 *   list "_plus"     – rodiny s odemčeným Chytrolínci Plus (koupě přes Google Play, dárek, věrnost). Řádek lze přidat i ručně:
 *                      sloupec Rodina = rodinný kód, Důvod = dárek. Stav „zrušeno“ Plus zase zamkne.
 *
 * CHYTROLÍNCI PLUS: dokud není spuštěno (funkce zapnoutPlus), má všechno každý zdarma.
 * Před spuštěním: Služby (+) → Google Play Android Developer API → Přidat, pak jednou spustit zkontrolovatPlayApi.
 *
 * TÝDENNÍ ZPRÁVY E-MAILEM: po vložení kódu jednou spusťte funkci nastavitTydenniZpravy
 * (Spustit ▶) a povolte odesílání e-mailů. Pak nasaďte novou verzi webové aplikace.
 * Každá rodina vidí jen svá data – pouze se svým rodinným kódem.
 */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.claim) return json_({ code: claim_(String(p.claim), String(p.n || '')) });
  const fam = fam_(p.f);
  if (!fam) return json_({ error: 'nofamily' });
  const data = loadAll_(fam);
  if (!data.settings && !Object.keys(data.profiles).length && !exists_(fam)) return json_({ error: 'unknown' });
  return json_(data);
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  const fam = fam_(body.family);
  if (body.action === 'create') return json_(create_(fam));
  if (body.action === 'plusStatus') return json_(plusStatus_(fam));
  if (!fam) return json_({ ok: false, error: 'nofamily' }); // v7: bez rodinného kódu se nic neukládá (dřív se to připsalo původní rodině)
  // v8: ukládat a posílat smí jen rodina, která byla založená ve hře. Smazaná rodina nebo starý kód dostane „unknown“.
  if (body.action !== 'deleteFamily' && !exists_(fam)) return json_({ ok: false, error: 'unknown' });
  if (body.action === 'save') { const r = saveItems_(fam, body.items || {}); return json_({ ok: true, rejected: r.rejected, failed: r.failed }); }
  else if (body.action === 'log') logResult_(fam, body.result || {});
  else if (body.action === 'backups') return json_({ ok: true, list: backups_(fam, String(body.id || '')) });
  else if (body.action === 'restore') return json_(restore_(fam, String(body.id || ''), +body.row || 0));
  else if (body.action === 'deleteFamily' && fam !== legacy_()) deleteFamily_(fam);
  else if (body.action === 'report') return json_(report_(fam, body));
  else if (body.action === 'wish') return json_(wish_(fam, body));
  else if (body.action === 'plusBuy') return json_(plusBuy_(fam, body));
  return json_({ ok: true });
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function sheet_(name) {
  const ss = SpreadsheetApp.getActive();
  return ss.getSheetByName(name) || ss.insertSheet(name);
}
function fam_(f) { return String(f || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12); }
// Vlastnosti skriptu mají denní limit čtení (50 000) → kód původní rodiny se čte nejvýš jednou za spuštění
var LEGACY_ = null;
function legacy_() {
  if (LEGACY_) return LEGACY_;
  const pr = PropertiesService.getScriptProperties();
  let c = pr.getProperty('LEGACY_CODE');
  if (!c) { c = newCode_(); pr.setProperty('LEGACY_CODE', c); }
  LEGACY_ = c;
  return c;
}
function newCode_() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = '';
  for (let i = 0; i < 6; i++) s += A.charAt(Math.floor(Math.random() * A.length));
  return s;
}
// v8: seznam založených rodin (list _rodiny). Starší rodiny se poznají podle svých dat.
function exists_(fam) {
  if (!fam) return false;
  if (fam === legacy_()) return true;
  const cache = CacheService.getScriptCache();
  if (cache.get('ex|' + fam)) return true;
  const ok = keysOf_(sheet_('_rodiny'), 1).indexOf(fam) >= 0 || keysOf_(sheet_('_data'), 1).some(function (k) { return k.indexOf(fam + '|') === 0; });
  if (ok) cache.put('ex|' + fam, '1', 21600);
  return ok;
}
// text od uživatele do tabulky: začátek =, +, - nebo @ by Tabulky braly jako vzorec
function txt_(v, n) { const s = String(v === undefined || v === null ? '' : v).slice(0, n || 200); return /^[=+\-@]/.test(s) ? "'" + s : s; }
// klíč v tabulce: původní rodina bez předpony, ostatní "KÓD|klíč"
function key_(fam, k) { return fam === legacy_() ? k : fam + '|' + k; }
function mine_(fam, rowKey) {
  rowKey = String(rowKey || ''); if (!rowKey) return null;
  if (fam === legacy_()) return rowKey.indexOf('|') < 0 ? rowKey : null;
  const pre = fam + '|';
  return rowKey.indexOf(pre) === 0 ? rowKey.slice(pre.length) : null;
}

// ---- v7 (23. 12. 2026): čte se jen sloupec s klíči a pak řádky dané rodiny, ne celá tabulka ----
// Dlouhá data: buňka unese nejvýš 50 000 znaků → prvních CELL znaků je ve sloupci B, zbytek ve sloupci D (list _zaloha: D a E).
const CELL = 45000;
function keysOf_(sh, col) { const n = sh.getLastRow(); return n < 1 ? [] : sh.getRange(1, col, n, 1).getValues().map(function (r) { return String(r[0]); }); }
function readData_(sh, row) { const r = sh.getRange(row, 1, 1, 4).getValues()[0]; return String(r[1]) + String(r[3] === undefined || r[3] === null ? '' : r[3]); }
function writeData_(sh, row, json) {
  const rg = sh.getRange(row, 2, 1, 3);
  rg.setNumberFormats([['@', 'd. M. yyyy H:mm:ss', '@']]);
  rg.setValues([[json.slice(0, CELL), new Date(), json.slice(CELL)]]);
}
function loadAll_(fam) {
  const sh = sheet_('_data'), out = { settings: null, profiles: {} };
  keysOf_(sh, 1).forEach(function (key, i) {
    const k = mine_(fam, key); if (!k) return;
    const json = readData_(sh, i + 1);
    if (k === 'settings') out.settings = json; else out.profiles[k] = json;
  });
  return out;
}

// starší zařízení se přihlásí k původní rodině, pokud zná id některého jejího hrdiny
// (jen pro přechod ze starší verze; od v7 zavřeno, dočasně otevřete vlastností skriptu CLAIM_OPEN = yes)
function claim_(id, name) {
  if (PropertiesService.getScriptProperties().getProperty('CLAIM_OPEN') !== 'yes') return '';
  if (!id || !name || id.indexOf('|') >= 0) return '';
  const vals = sheet_('_data').getDataRange().getValues();
  for (let i = 0; i < vals.length; i++) {
    if (String(vals[i][0]) !== id) continue;
    try { if (JSON.parse(String(vals[i][1])).name === name) return legacy_(); } catch (e) {}
  }
  return '';
}

function create_(fam) {
  if (!fam || fam.length < 6 || fam === legacy_()) return { ok: false };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    if (exists_(fam)) return { ok: false, exists: true };
    sheet_('_rodiny').appendRow([fam, new Date()]);
    CacheService.getScriptCache().put('ex|' + fam, '1', 21600);
    return { ok: true };
  } finally { lock.releaseLock(); }
}

// Ukládání s pojistkou (24. 11. 2026): starší kopie hrdiny (méně XP / méně správných odpovědí)
// NEPŘEPÍŠE uloženého hrdinu – zůstane serverová verze, zamítnutá kopie jde do listu _zaloha.
// Výjimka: vědomý reset rodičem (vyšší číslo výpravy „season“ nebo smazání hrdiny).
// Před každým přepsáním se (nejvýše jednou za hodinu na hrdinu) uloží záloha předchozího stavu.
function progress_(j) {
  try { const p = JSON.parse(j); return { xp: +p.xp || 0, tc: +p.totalCorrect || 0, ts: +p.ts || 0, season: +p.season || 1, del: !!p.deleted, name: p.name || '' }; }
  catch (e) { return null; }
}
function backup_(full, json, why) {
  const sh = sheet_('_zaloha');
  if (sh.getLastRow() === 0) { sh.appendRow(['Kdy', 'Klíč', 'Důvod', 'Data', 'Data – pokračování']); sh.setFrozenRows(1); sh.getRange('D:E').setNumberFormat('@'); }
  json = String(json);
  sh.appendRow([new Date(), full, why, json.slice(0, CELL), json.slice(CELL)]);
}
// Každý hrdina se zapisuje zvlášť: když se jeden nepovede, ostatním to nevadí. Vrací i seznam nepovedených (hra je pošle znovu).
function saveItems_(fam, items) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  const rejected = [], failed = [];
  try {
    const sh = sheet_('_data'), keys = keysOf_(sh, 1), cache = CacheService.getScriptCache();
    let heroes = keys.filter(function (x) { return mine_(fam, x) !== null; }).length;
    Object.keys(items).slice(0, 40).forEach(function (k) {
      if (!/^[A-Za-z0-9_-]{1,40}$/.test(k) || String(items[k]).length > 200000) { failed.push(k); return; }
      try {
        const json = String(items[k]), full = key_(fam, k), i = keys.indexOf(full);
        if (i < 0 && ++heroes > 41) { failed.push(k); return; } // nejvýš 40 hrdinů a nastavení na rodinu
        if (i < 0) { sh.appendRow([full, '', new Date()]); keys.push(full); writeData_(sh, keys.length, json); return; }
        const old = readData_(sh, i + 1);
        if (old === json) return;
        if (k !== 'settings') {
          const o = progress_(old), n = progress_(json);
          if (o && n && !n.del && n.season <= o.season && (n.xp < o.xp || n.tc < o.tc || (n.xp === o.xp && n.tc === o.tc && o.ts && n.ts < o.ts))) {
            if (!cache.get('rj|' + full)) { // stejné staré zařízení se ptá opakovaně – stačí jedna záloha za hodinu
              backup_(full, json, 'zamítnuto: starší kopie (' + n.name + ' xp ' + n.xp + ' < ' + o.name + ' xp ' + o.xp + ')'); cache.put('rj|' + full, '1', 3600); }
            rejected.push(k); return;
          }
          if (o && !cache.get('bk|' + full)) { backup_(full, old, 'průběžná záloha'); cache.put('bk|' + full, '1', 21600); } // nejvýš jednou za 6 hodin
        }
        writeData_(sh, i + 1, json);
      } catch (e) { failed.push(k); console.error('Uložení ' + fam + '|' + k + ' (' + String(items[k]).length + ' znaků): ' + e); }
    });
  } finally {
    lock.releaseLock();
  }
  return { rejected: rejected, failed: failed };
}
// seznam záloh hrdiny pro rodičovskou sekci (bez samotných dat – jen přehled)
function backups_(fam, id) {
  const sh = SpreadsheetApp.getActive().getSheetByName('_zaloha'); if (!sh) return [];
  const full = key_(fam, id), rows = [];
  keysOf_(sh, 2).forEach(function (k, i) { if (i > 0 && k === full) rows.push(i + 1); });
  const out = [];
  rows.slice(-30).forEach(function (row) {
    const r = sh.getRange(row, 1, 1, 5).getValues()[0], p = progress_(String(r[3]) + String(r[4] || '')); if (!p) return;
    out.push({ row: row, when: Utilities.formatDate(new Date(r[0]), 'Europe/Prague', 'd. M. yyyy H:mm'), why: String(r[2]), name: p.name, xp: p.xp, tc: p.tc });
  });
  return out.reverse();
}
// Úklid záloh – ve výchozím stavu VYPNUTÝ. Zapnutí: jednou spustit zapnoutUklidZaloh; pak běží sám denně ve 3 ráno (z tydenniZpravy).
function zapnoutUklidZaloh() { PropertiesService.getScriptProperties().setProperty('UKLID_ZALOH', '1'); return 'Úklid starých záloh zapnutý.'; }
// U každého hrdiny zůstane všechno za poslední 3 dny,
// potom jedna záloha na den a nic staršího než 45 dní; poslední 3 zálohy každého hrdiny zůstanou vždy.
function uklidZaloh() {
  const sh = SpreadsheetApp.getActive().getSheetByName('_zaloha'); if (!sh || sh.getLastRow() < 3) return 'Není co uklízet.';
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const v = sh.getRange(1, 1, sh.getLastRow(), 2).getValues(), now = Date.now(), DAY = 864e5, seen = {}, cnt = {}, del = [];
    for (let i = v.length - 1; i >= 1; i--) {
      const k = String(v[i][1]), t = new Date(v[i][0]).getTime(); cnt[k] = (cnt[k] || 0) + 1;
      if (!(t > 0) || cnt[k] <= 3 || now - t < 3 * DAY) continue;
      const d = k + '|' + Utilities.formatDate(new Date(t), 'Europe/Prague', 'yyyy-MM-dd');
      if (now - t > 45 * DAY || seen[d]) del.push(i + 1); else seen[d] = 1;
    }
    delRows_(sh, del); // del je od největšího řádku
    return 'Smazáno ' + del.length + ' starých záloh, zbývá ' + (sh.getLastRow() - 1) + '.';
  } finally { lock.releaseLock(); }
}
// smaže řádky zadané sestupně, souvislé úseky najednou
function delRows_(sh, desc) {
  if (!desc.length) return;
  if (sh.getMaxRows() - sh.getFrozenRows() <= desc.length) sh.insertRowAfter(sh.getMaxRows()); // Tabulky nedovolí smazat všechny neukotvené řádky
  let i = 0;
  while (i < desc.length) { let j = i; while (j + 1 < desc.length && desc[j + 1] === desc[j] - 1) j++; sh.deleteRows(desc[j], j - i + 1); i = j + 1; }
}
// obnovení hrdiny ze zálohy (řádek listu _zaloha musí patřit stejné rodině a hrdinovi)
function restore_(fam, id, row) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const bk = SpreadsheetApp.getActive().getSheetByName('_zaloha'); if (!bk || row < 2 || row > bk.getLastRow()) return { ok: false };
    const r = bk.getRange(row, 1, 1, 5).getValues()[0], full = key_(fam, id);
    if (String(r[1]) !== full) return { ok: false };
    const sh = sheet_('_data'), keys = keysOf_(sh, 1), i = keys.indexOf(full);
    const p = JSON.parse(String(r[3]) + String(r[4] || '')); p.ts = Date.now();
    const json = JSON.stringify(p);
    if (i >= 0) { backup_(full, readData_(sh, i + 1), 'před obnovením'); writeData_(sh, i + 1, json); }
    else { sh.appendRow([full, '', new Date()]); writeData_(sh, sh.getLastRow(), json); }
    return { ok: true, profile: json };
  } finally { lock.releaseLock(); }
}

// Smazání rodiny = opravdu všechno: hrdinové, výsledky, zálohy, e-mail a týdenní zprávy, přání.
// (List _plus zůstává – doklad o nákupu, jen kód rodiny a číslo objednávky.)
function deleteFamily_(fam) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const wipe = function (name, col, test) {
      const sh = SpreadsheetApp.getActive().getSheetByName(name); if (!sh) return;
      const del = []; keysOf_(sh, col).forEach(function (k, i) { if (test(k)) del.unshift(i + 1); });
      delRows_(sh, del);
    };
    const own = function (k) { return mine_(fam, k) !== null; }, same = function (k) { return k === fam; };
    wipe('_rodiny', 1, same); CacheService.getScriptCache().put('ex|' + fam, '', 1);
    wipe('_data', 1, own); wipe('_zaloha', 2, own); wipe('Výsledky', 9, same); wipe('_zpravy', 1, same); wipe('Přání', 2, same);
  } finally {
    lock.releaseLock();
  }
}

function logResult_(fam, r) {
  const sh = sheet_('Výsledky');
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Datum', 'Dokončeno', 'Jméno', 'Ročník', 'Správně', 'Z', 'Body za den', 'Kde chyboval', 'Rodina']);
    sh.setFrozenRows(1);
    sh.getRange('1:1').setFontWeight('bold');
  }
  sh.appendRow([txt_(r.date, 10), new Date(), txt_(r.name, 60), (+r.grade || 0) + '. třída', +r.c || 0, +r.n || 0, +r.pts || 0, txt_(r.wrong, 500), fam === legacy_() ? '' : fam]);
}

/* ---------- týdenní zpráva e-mailem ---------- */
// řádek na rodinu: Rodina | E-mail | Den (5=pá, 6=so, 7=ne) | Týden | HTML | Aktualizováno | Odesláno | Zkoušky dnes | Ověření
// v8 – OVĚŘENÍ ADRESY: na novou adresu jde nejdřív jen kód (pevný text). Zprávy se posílají, až rodič kód zadá ve hře.
// Sloupec Ověření: "ano", nebo "kód:kdy:pokusy". Prázdné = adresa zadaná před verzí 8, bere se jako ověřená.
const REZERVA = 30;                       // tolik e-mailů denně zůstává stranou na týdenní zprávy a knihu přání
const KODU_DENNE = 40;                    // nejvýš tolik ověřovacích kódů denně za všechny rodiny
function iso_(v) { return v instanceof Date ? Utilities.formatDate(v, 'Europe/Prague', 'yyyy-MM-dd') : String(v || '').slice(0, 10); } // Tabulky umí text 2026-12-24 samy změnit na datum
function overeno_(v) { v = String(v === undefined || v === null ? '' : v); return v === '' || v === 'ano'; }
function posliKod_(email, code) {
  const pr = PropertiesService.getScriptProperties(), today = Utilities.formatDate(new Date(), 'Europe/Prague', 'yyyy-MM-dd');
  const t = String(pr.getProperty('KODY_DNES') || '').split(':'), n = t[0] === today ? (+t[1] || 0) : 0;
  if (n >= KODU_DENNE || MailApp.getRemainingDailyQuota() <= REZERVA) return false;
  pr.setProperty('KODY_DNES', today + ':' + (n + 1));
  const text = 'Dobrý den,\n\nněkdo zadal tuto adresu ve hře Chytrolínci pro zasílání týdenní zprávy o procvičování.\n\nVáš ověřovací kód: ' + code +
    '\n\nZadejte ho ve hře v sekci Rodič, Nastavení. Pokud jste o zprávy nežádali, e-mail smažte. Bez kódu vám nic dalšího nepřijde.\n\nChytrolínci';
  let alias = false;
  try { alias = GmailApp.getAliases().map(function (a) { return a.toLowerCase(); }).indexOf(ODESILATEL) >= 0; } catch (e) {}
  const opt = { name: 'Chytrolínci', replyTo: ODESILATEL };
  if (alias) { opt.from = ODESILATEL; GmailApp.sendEmail(email, 'Chytrolínci – ověřovací kód', text, opt); }
  else { opt.to = email; opt.subject = 'Chytrolínci – ověřovací kód'; opt.body = text; MailApp.sendEmail(opt); }
  return true;
}
function report_(fam, b) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  let row;
  try {
    const sh = sheet_('_zpravy');
    if (sh.getLastRow() === 0) sh.appendRow(['Rodina', 'E-mail', 'Den', 'Týden', 'HTML', 'Aktualizováno', 'Odesláno', 'Zkoušky', 'Ověření']);
    const vals = sh.getDataRange().getValues();
    let i = -1;
    for (let r = 1; r < vals.length; r++) if (String(vals[r][0]) === fam) { i = r; break; }
    const email = String(b.email || '').trim().slice(0, 120);
    if (!email) { if (i > 0) sh.deleteRow(i + 1); return { ok: true, off: true }; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { ok: false, error: 'email' };
    const html = String(b.html || '').slice(0, 45000);
    const day = [5, 6, 7].indexOf(+b.day) >= 0 ? +b.day : 6;
    const old = i > 0 ? vals[i] : null;
    const today = Utilities.formatDate(new Date(), 'Europe/Prague', 'yyyy-MM-dd');
    const same = old && String(old[1]).toLowerCase() === email.toLowerCase();
    let ver = same ? String(old[8] === undefined || old[8] === null ? '' : old[8]) : 'novy';
    let out = null;
    if (!overeno_(ver)) {
      const q = ver.split(':'), live = q.length === 3 && Date.now() - (+q[1]) < 864e5;
      if (b.code && live && +q[2] < 5) {
        if (String(b.code).replace(/\D/g, '') === q[0]) ver = 'ano';
        else { ver = q[0] + ':' + q[1] + ':' + (+q[2] + 1); out = { ok: false, error: 'code' }; }
      } else if (live && !b.resend && +q[2] < 5) out = { ok: true, verify: true };
      else {
        const c = CacheService.getScriptCache(), k = 'kod|' + fam, m = +(c.get(k) || 0);   // rodina nejvýš 3 kódy za 6 hodin
        const code = String(100000 + Math.floor(Math.random() * 900000));
        if (m >= 3 || !posliKod_(email, code)) out = { ok: false, error: 'busy' };
        else { c.put(k, String(m + 1), 21600); ver = code + ':' + Date.now() + ':0'; out = { ok: true, verify: true, mailed: true }; }
        if (out.error) ver = same ? ver : 'ceka';
      }
    }
    row = [fam, email, day, txt_(b.week, 10), overeno_(ver) ? html : '', new Date(), same ? iso_(old[6]) : '', same ? old[7] : '', ver];
    if (i <= 0) { sh.appendRow([fam]); i = sh.getLastRow() - 1; }
    const rg = sh.getRange(i + 1, 1, 1, 9);
    rg.setNumberFormats([['@', '@', '0', '@', '@', 'd. M. yyyy H:mm:ss', '@', '@', '@']]);
    rg.setValues([row]);
    if (out) return out;
    if (b.now) {
      const t = String(row[7] || '').split(':');
      const n = t[0] === today ? (+t[1] || 0) : 0;
      if (n >= 3 || MailApp.getRemainingDailyQuota() <= REZERVA) return { ok: false, error: 'limit' };
      sendReport_(email, html, true);
      sh.getRange(i + 1, 8).setValue(today + ':' + (n + 1));
      return { ok: true, sent: true };
    }
  } finally {
    lock.releaseLock();
  }
  return { ok: true };
}
// Odesílatel: chytrolinci@email.cz. Funguje, když je v Gmailu účtu, pod kterým skript běží, přidaný jako
// „Odeslat poštu jako“ (Nastavení → Účty a import). Jinak se pošle z Gmailu s odpovědí na chytrolinci@email.cz.
const ODESILATEL = 'chytrolinci@email.cz';
function sendReport_(email, html, test) {
  const subject = (test ? '[zkouška] ' : '') + 'Chytrolínci – týdenní zpráva';
  const plain = 'Týdenní zpráva ze hry Chytrolínci. Pro zobrazení otevřete e-mail v programu, který umí HTML.';
  // Odesílací server Seznamu poškozuje 4bajtové znaky (emoji) – všechno mimo ASCII pošleme jako HTML entity
  html = String(html || '').replace(/[^\x00-\x7F]/gu, function (c) { return '&#' + c.codePointAt(0) + ';'; });
  let alias = false;
  try { alias = GmailApp.getAliases().map(function (a) { return a.toLowerCase(); }).indexOf(ODESILATEL) >= 0; } catch (e) {}
  if (alias) GmailApp.sendEmail(email, subject, plain, { htmlBody: html, name: 'Chytrolínci', from: ODESILATEL, replyTo: ODESILATEL });
  else MailApp.sendEmail({ to: email, subject: subject, htmlBody: html, name: 'Chytrolínci', replyTo: ODESILATEL });
}
// kontrola z editoru: Spustit ▶ zkontrolovatOdesilatele → v Protokolu provádění je vidět, odkud se bude posílat
function zkontrolovatOdesilatele() {
  const a = GmailApp.getAliases();
  const ok = a.map(function (x) { return x.toLowerCase(); }).indexOf(ODESILATEL) >= 0;
  const msg = ok ? 'OK – zprávy půjdou z ' + ODESILATEL : 'Alias ' + ODESILATEL + ' NENÍ v Gmailu nastaven (aliasy: ' + (a.join(', ') || 'žádné') + '). Zprávy půjdou z ' + Session.getEffectiveUser().getEmail() + ' s odpovědí na ' + ODESILATEL + '.';
  Logger.log(msg); return msg;
}
// zkušební zpráva sobě (na účet, pod kterým skript běží)
function zkusebniZprava() {
  const me = Session.getEffectiveUser().getEmail();
  sendReport_(me, '<div style="font-family:Arial,sans-serif"><h2>🧠 Chytrolínci – zkušební zpráva</h2><p>Když tohle čtete a odesílatel je ' + ODESILATEL + ', je vše nastaveno. 🎉</p></div>', true);
  Logger.log('Odesláno na ' + me); return me;
}
// spouští se každou hodinu; v nastavený den od 19:00 pošle každé rodině jednu zprávu.
// Když denní limit e-mailů nestačí, zbylé rodiny ji dostanou další večer téhož týdne.
function tydenniZpravy() {
  const now = new Date(), tz = 'Europe/Prague';
  const dow = +Utilities.formatDate(now, tz, 'u'), hour = +Utilities.formatDate(now, tz, 'H');
  const today = Utilities.formatDate(now, tz, 'yyyy-MM-dd');
  const d = new Date(now.getTime()); d.setDate(d.getDate() - (dow - 1));
  const week = Utilities.formatDate(d, tz, 'yyyy-MM-dd');
  if (hour === 3 && PropertiesService.getScriptProperties().getProperty('UKLID_ZALOH') === '1') { try { uklidZaloh(); } catch (e) { console.error('Úklid záloh: ' + e); } }
  if (hour < 19) return;
  const sh = sheet_('_zpravy'), vals = sh.getDataRange().getValues();
  for (let r = 1; r < vals.length; r++) {
    const v = vals[r];
    if (dow < +v[2] || !v[1] || !overeno_(v[8])) continue;
    if (iso_(v[6]) >= week) continue;                      // tento týden už odešla
    if (MailApp.getRemainingDailyQuota() < 1) return;
    let html = String(v[4] || '');
    if (iso_(v[3]) !== week) html = '<div style="font-family:Arial,sans-serif;color:#3b2a14"><h2>🧠 Chytrolínci – týdenní zpráva</h2>' +
      '<p>Tento týden se ve hře nedokončil žádný úkol. Možná je čas na krátké procvičení? 🙂</p>' +
      '<p style="color:#7a6448;font-size:13px">Zprávy vypnete ve hře v Rodičovské sekci → Nastavení.</p></div>';
    try { sendReport_(String(v[1]), html, false); sh.getRange(r + 1, 7).setNumberFormat('@').setValue(today); } catch (e) {}
  }
}
// jednorázové nastavení: spustit ručně z editoru skriptu
function nastavitTydenniZpravy() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'tydenniZpravy') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('tydenniZpravy').timeBased().everyHours(1).create();
  return 'Týdenní zprávy nastaveny (kontrola každou hodinu).';
}

/* ---------- kniha přání od rodičů ---------- */
// list "Přání": Kdy | Rodina | Druh | Text | E-mail rodiče | Info o zařízení | Odesláno e-mailem
const PRANI_DRUHY = { idea: 'Nápad na vylepšení', learn: 'Chybí mi učivo', bug: 'Chyba v otázce nebo ve hře', praise: 'Pochvala', other: 'Jiné' };
function wish_(fam, b) {
  const text = String(b.text || '').trim().slice(0, 3000);
  if (text.length < 3) return { ok: false, error: 'empty' };
  let email = String(b.email || '').trim().slice(0, 120);
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) email = '';
  const kind = PRANI_DRUHY[b.kind] ? b.kind : 'other';
  const info = String(b.info || '').slice(0, 500);
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  let row;
  try {
    const sh = sheet_('Přání');
    if (sh.getLastRow() === 0) { sh.appendRow(['Kdy', 'Rodina', 'Druh', 'Text', 'E-mail rodiče', 'Info', 'Odesláno e-mailem']); sh.setFrozenRows(1); }
    // ochrana proti zahlcení: nejvýš 10 přání od jedné rodiny za den
    const today = Utilities.formatDate(new Date(), 'Europe/Prague', 'yyyy-MM-dd');
    const vals = sh.getDataRange().getValues();
    let n = 0;
    for (let r = Math.max(1, vals.length - 300); r < vals.length; r++)
      if (String(vals[r][1]) === fam && vals[r][0] instanceof Date && Utilities.formatDate(vals[r][0], 'Europe/Prague', 'yyyy-MM-dd') === today) n++;
    if (n >= 10) return { ok: false, error: 'limit' };
    sh.appendRow([new Date(), fam, PRANI_DRUHY[kind], txt_(text, 3000), txt_(email), txt_(info, 500), '']);
    row = sh.getLastRow();
  } finally {
    lock.releaseLock();
  }
  let sent = false;
  try { sendWish_(fam, PRANI_DRUHY[kind], text, email, info); sent = true; sheet_('Přání').getRange(row, 7).setValue('ano'); } catch (e) { sheet_('Přání').getRange(row, 7).setValue('chyba: ' + e); }
  return { ok: true, wish: true, sent: sent };
}
function esc_(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function sendWish_(fam, druh, text, email, info) {
  const subject = 'Chytrolínci – kniha přání: ' + druh;
  let html = '<div style="font-family:Arial,sans-serif;font-size:15px">' +
    '<h2 style="margin:0 0 10px">💡 Nové přání do hry Chytrolínci</h2>' +
    '<p><b>Druh:</b> ' + esc_(druh) + '<br><b>Rodina:</b> ' + esc_(fam) + '<br><b>Kdy:</b> ' + Utilities.formatDate(new Date(), 'Europe/Prague', 'd. M. yyyy H:mm') +
    '<br><b>E-mail rodiče:</b> ' + (email ? esc_(email) + ' (stačí odpovědět na tento e-mail)' : 'neuveden') + '</p>' +
    '<div style="background:#fff7e0;border:1px solid #e8d49a;border-radius:10px;padding:12px;white-space:pre-wrap">' + esc_(text) + '</div>' +
    '<p style="color:#888;font-size:12px;margin-top:12px">' + esc_(info) + '<br>Všechna přání jsou i v Google tabulce na listu „Přání“.</p></div>';
  const plain = druh + '\nRodina: ' + fam + '\nE-mail: ' + (email || 'neuveden') + '\n\n' + text + '\n\n' + info;
  html = html.replace(/[^\x00-\x7F]/gu, function (c) { return '&#' + c.codePointAt(0) + ';'; });
  const opt = { htmlBody: html, name: 'Chytrolínci – kniha přání' };
  if (email) opt.replyTo = email;
  let alias = false;
  try { alias = GmailApp.getAliases().map(function (a) { return a.toLowerCase(); }).indexOf(ODESILATEL) >= 0; } catch (e) {}
  if (alias) { opt.from = ODESILATEL; GmailApp.sendEmail(ODESILATEL, subject, plain, opt); }
  else { opt.to = ODESILATEL; opt.subject = subject; MailApp.sendEmail(opt); }
}
// zkouška z editoru: Spustit ▶ zkusebniPrani → na chytrolinci@email.cz přijde zkušební přání
function zkusebniPrani() { return wish_('TEST', { kind: 'idea', text: 'Zkušební přání z editoru skriptu.', email: '', info: 'test' }); }

// ================= ⭐ Chytrolínci Plus =================
const PLUS_PKG = 'cz.chytrolinci.app';
const PLUS_SKUS = ['chytrolinci_plus'];
function plusOn_() { return PropertiesService.getScriptProperties().getProperty('PLUS_ON') === '1'; }
function plusSheet_() {
  const sh = sheet_('_plus');
  if (sh.getLastRow() === 0) { sh.appendRow(['Kdy', 'Rodina', 'Důvod', 'Produkt', 'Objednávka', 'Token', 'Stav']); sh.setFrozenRows(1); sh.getRange('F:F').setNumberFormat('@'); }
  return sh;
}
function plusRows_() { const sh = plusSheet_(); const n = sh.getLastRow(); return n < 2 ? [] : sh.getRange(2, 1, n - 1, 7).getValues(); }
function plusOf_(fam) {
  if (!fam) return null;
  const rows = plusRows_().filter(function (r) { return fam_(r[1]) === fam; });
  if (!rows.length) return null;
  const last = rows[rows.length - 1];
  return String(last[6]).toLowerCase().indexOf('zruš') === 0 ? null : { why: String(last[2] || '') };
}
function plusStatus_(fam) {
  const on = plusOn_(); const p = plusOf_(fam);
  return { ok: true, plus: true, on: on, active: !!p, why: p ? p.why : '', skus: PLUS_SKUS };
}
// Ověření nákupu u Google Play + potvrzení (acknowledge – jinak Google platbu do 3 dnů vrátí)
function playGet_(sku, token) {
  if (typeof AndroidPublisher === 'undefined') throw new Error('Není přidaná služba Google Play Android Developer API');
  return AndroidPublisher.Purchases.Products.get(PLUS_PKG, sku, token);
}
function playAck_(sku, token) { AndroidPublisher.Purchases.Products.acknowledge({}, PLUS_PKG, sku, token); }
function plusBuy_(fam, b) {
  const token = String(b.token || '').trim(), sku = String(b.sku || '');
  if (!token || PLUS_SKUS.indexOf(sku) < 0) return { ok: false, error: 'bad' };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const known = plusRows_().filter(function (r) { return String(r[5]) === token && fam_(r[1]) === fam && String(r[6]).indexOf('zruš') !== 0; });
    if (known.length) return { ok: true, active: true, why: 'koupě' };
    let state = '', order = '', grant = false;
    try {
      const pur = playGet_(sku, token);
      order = pur.orderId || '';
      if (+pur.purchaseState === 0) {                       // 0 = zaplaceno, 1 = zrušeno, 2 = čeká na platbu
        grant = true; state = 'zaplaceno';
        if (+pur.acknowledgementState !== 1) { try { playAck_(sku, token); state = 'zaplaceno, potvrzeno'; } catch (e) { state = 'zaplaceno – NEPOTVRZENO: ' + e.message; } }
      } else state = +pur.purchaseState === 2 ? 'čeká na platbu' : 'zrušeno (Google)';
    } catch (e) {
      // ověření nejde (služba není přidaná / chyba API) → odemknout, ale dát vědět, ať se to zkontroluje ručně do 3 dnů
      const m = String(e.message || e);
      if (/invalid|not found|404|400|purchaseToken/i.test(m)) { grant = false; state = 'neplatný token: ' + m; }
      else { grant = true; state = 'NEOVĚŘENO: ' + m; }
    }
    plusSheet_().appendRow([new Date(), fam, b.restore ? 'obnovení nákupu' : 'koupě', sku, order, token, state]);
    if (!b.restore || state.indexOf('NE') >= 0) { try { notifyPlus_(fam, state, order, !!b.restore); } catch (e) {} }
    return { ok: true, active: grant, why: 'koupě', state: state };
  } finally { lock.releaseLock(); }
}
function notifyPlus_(fam, state, order, restore) {
  const warn = state.indexOf('NE') >= 0;
  const subject = (warn ? '⚠️ ' : '⭐ ') + 'Chytrolínci Plus – ' + (restore ? 'obnovení nákupu' : 'nový nákup') + ' (' + fam + ')';
  const text = 'Rodina: ' + fam + '\nStav: ' + state + '\nObjednávka: ' + (order || '-') + '\nKdy: ' + Utilities.formatDate(new Date(), 'Europe/Prague', 'd. M. yyyy H:mm') +
    (warn ? '\n\nPOZOR: nákup se nepodařilo ověřit nebo potvrdit u Google Play. Nepotvrzený nákup Google do 3 dnů vrátí. Zkontrolujte službu Google Play Android Developer API (funkce zkontrolovatPlayApi) a objednávku v Play Console.' : '') +
    '\n\nVšechny nákupy jsou v Google tabulce na listu „_plus“.';
  MailApp.sendEmail(ODESILATEL, subject, text);
}
// ---- spouštějte ručně z editoru (Spustit ▶) ----
function zapnoutPlus() { PropertiesService.getScriptProperties().setProperty('PLUS_ON', '1'); return 'Plus ZAPNUTO – bez Plus se zamkne čeština, angličtina, přírodověda, úrovně 11+, soupeři 11–15, výbava 6+, minihry.'; }
function vypnoutPlus() { PropertiesService.getScriptProperties().deleteProperty('PLUS_ON'); return 'Plus vypnuto – všechno je zase zdarma pro všechny.'; }
function darovatPlusMojiRodine() { plusSheet_().appendRow([new Date(), legacy_(), 'dárek (vlastní rodina)', '', '', '', 'aktivní']); return 'Původní rodina má Plus.'; }
// NOVÝ KÓD PŮVODNÍ RODINY (spustit jednou z editoru, když se starý kód dostal ven). Data zůstanou, změní se jen kód.
// Nový kód je v Protokolu provádění. Na každém zařízení pak: Rodič → Nastavení → Odhlásit toto zařízení a zadat nový kód.
function zmenitKodPuvodniRodiny() {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const stary = legacy_(); let novy = newCode_(); while (exists_(novy)) novy = newCode_();
    [['_zpravy', 1], ['_plus', 2], ['Přání', 2]].forEach(function (x) {
      const sh = SpreadsheetApp.getActive().getSheetByName(x[0]); if (!sh) return;
      keysOf_(sh, x[1]).forEach(function (k, i) { if (k === stary) sh.getRange(i + 1, x[1]).setValue(novy); });
    });
    PropertiesService.getScriptProperties().setProperty('LEGACY_CODE', novy); LEGACY_ = novy;
    console.log('Nový rodinný kód: ' + novy); return novy;
  } finally { lock.releaseLock(); }
}
// věrnost: všem rodinám, které hru už používají, dát Plus zdarma (spustit těsně před zapnutím Plus)
function darovatPlusVsemSoucasnym() {
  const keys = keysOf_(sheet_('_data'), 1);
  const fams = {}; keys.forEach(function (k) { const i = k.indexOf('|'); if (i > 0) fams[k.slice(0, i)] = 1; });
  const have = {}; plusRows_().forEach(function (r) { have[fam_(r[1])] = 1; });
  let n = 0; Object.keys(fams).forEach(function (f) { if (!have[f] && f !== 'TEST') { plusSheet_().appendRow([new Date(), f, 'věrnost (hráli před spuštěním Plus)', '', '', '', 'aktivní']); n++; } });
  return 'Plus darováno ' + n + ' rodinám.';
}
// ověří, že skript smí volat Google Play Developer API (vyžaduje přidanou službu a autorizaci)
function zkontrolovatPlayApi() {
  if (typeof AndroidPublisher === 'undefined') return 'CHYBÍ služba: Služby (+) → Google Play Android Developer API → Přidat.';
  try { AndroidPublisher.Purchases.Products.get(PLUS_PKG, PLUS_SKUS[0], 'test-neexistujici-token'); return 'Neočekávaná odpověď'; }
  catch (e) { const m = String(e.message || e); return /invalid|not found|404|Purchase token|400/i.test(m) ? 'OK – API odpovídá (testovací token je podle očekávání neplatný): ' + m : 'PROBLÉM s přístupem: ' + m; }
}
