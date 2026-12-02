import { initStore, isDemo } from './store.js';
import * as L from './logic.js';

// ---------------------------------------------------------------- Grundlagen
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const A = (f) => '' + f;
const NAME = { f: 'Fabian', p: 'Lena', b: 'Gemeinsam' };
const COL = { f: '#C4243B', p: '#F2B8C2', b: '#2A2422', h: '#2E5E45' };
const ACC = {
  f: { fill: '#C4243B', on: '#FFFFFF', txt: '#B01F34', soft: '#F9E3E6' },
  p: { fill: '#F2B8C2', on: '#5A1F2B', txt: '#A8475F', soft: '#FBEAED' }
};
const TOPS = ['top-nuernberg', 'top-seerosen', 'top-gasse', 'top-sonnenblumen', 'top-cafe', 'top-sternennacht', 'top-hafen', 'top-wanderer', 'top-garten', 'top-blau'];
const TOPPOS = { 'top-nuernberg': 'center 60%', 'top-gasse': 'center 60%', 'top-sonnenblumen': 'center 30%', 'top-cafe': 'center 60%', 'top-wanderer': 'center 40%', 'top-blau': 'center 40%' };
const DAYIMG = {
  neujahr: ['d-neujahr', 'Neujahr'], valentin: ['d-valentin', 'Valentinstag'], mai: ['d-mai', 'Maifeiertag'], pfingsten: ['d-pfingsten', 'Pfingsten'],
  sommer: ['d-sommer', 'Sommeranfang'], einheit: ['d-einheit', 'Tag der Deutschen Einheit'], reformation: ['d-reformation', 'Reformationstag', 296],
  martin: ['d-martin', 'St. Martin'], silvester: ['d-silvester', 'Silvester']
};
const ICON = {
  check: '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.5l2.5 2.5L11 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  heart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  smile: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c1 1.5 2.2 2.2 3.5 2.2s2.5-.7 3.5-2.2M9 9.5h.01M15 9.5h.01"/></svg>',
  star: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/></svg>',
  flame: (fill) => '<svg width="15" height="15" viewBox="0 0 24 24" fill="' + fill + '" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 0 2 1 3 2 3 0-3-1-5 1-8z"/></svg>',
  lock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  photo: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#6B5A55" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/></svg>',
  logo: '<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle cx="11" cy="15" r="8" fill="none" stroke="#C4243B" stroke-width="3"/><circle cx="19" cy="15" r="8" fill="none" stroke="#F2B8C2" stroke-width="3"/></svg>'
};
const NAV = [
  ['start', 'Start', '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'],
  ['cal', 'Kalender', '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'],
  ['list', 'Listen', '<path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>'],
  ['money', 'Geld', '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 15h2"/>'],
  ['sport', 'Sport', '<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>'],
  ['diary', 'Tagebuch', '<path d="M6 4h11a1 1 0 0 1 1 1v15H7a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1z"/><path d="M5 18a2 2 0 0 1 2-2h11M9 8h5"/>']
];

let store;
const S = {
  who: null, tab: 'start', sub: null, ready: false,
  d: { events: [], todos: [], shop: [], expenses: [], fixed: [], sport: [], recipes: [], dates: [], trips: [], messages: [], reminders: [], photos: [], goals: [], plans: [], exphotos: [], trainlog: [], diary: [], notes: [], wishes: [], pexpenses: [] },
  settings: {}, photo: null,
  ui: { calView: 'month', calOff: 0, filter: 'all', listTab: 'todo', mOff: 0, spEdit: false, doorOpen: false, msgOpen: false, recipe: null, dateIdea: null, trip: null },
  topImg: TOPS[Math.floor(Math.random() * TOPS.length)]
};
const today = () => { const o = localStorage.getItem('tandem:simDate'); return o ? L.parseISO(o) : new Date(); };
const tISO = () => L.iso(today());
const other = () => S.who === 'f' ? 'p' : 'f';
const me = () => NAME[S.who];
const them = () => NAME[other()];
const set = (k, v) => { if (typeof k === 'object') Object.assign(S.ui, k); else S.ui[k] = v; render(); };

// ---------------------------------------------------------------- Start
async function boot() {
  store = await initStore((loggedIn, who) => {
    if (!loggedIn) return showLogin();
    hideGate();
    if (!who) return showWhoPicker();
    startSession(who);
  });
}

// Fotos zusätzlich auf dem Gerät zwischenspeichern, damit der Rahmen beim Start sofort gefüllt ist
const pcache = {
  db: null,
  open() { return this.db || (this.db = new Promise((res) => { try { const r = indexedDB.open('tandem-cache', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch (e) { res(null); } })); },
  async get(k) { const db = await this.open(); if (!db) return null; return new Promise(res => { try { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch (e) { res(null); } }); },
  async put(k, v) { const db = await this.open(); if (!db) return; try { db.transaction('kv', 'readwrite').objectStore('kv').put(v, k); } catch (e) {} }
};
let photosLive = false, pcT = null;
pcache.get('photos').then(arr => { if (arr && !photosLive && !S.d.photos.length) { S.d.photos = arr; render(); } });
function startSession(who) {
  S.who = who;
  applyAccent();
  if (!S.ready) {
    S.ready = true;
    ['events', 'todos', 'shop', 'expenses', 'fixed', 'sport', 'recipes', 'dates', 'trips', 'messages', 'reminders', 'photos', 'goals', 'plans', 'exphotos', 'trainlog'].forEach(n => store.watch(n, (arr) => {
      if (n === 'photos') { if (!arr.length && !photosLive && S.d.photos.length) { setTimeout(() => { if (!photosLive) { photosLive = true; S.d.photos = arr; pcache.put('photos', arr); render(); } }, 5000); return; } photosLive = true; clearTimeout(pcT); pcT = setTimeout(() => pcache.put('photos', arr), 1500); }
      S.d[n] = arr; render();
    }));
    ['diary', 'notes', 'wishes', 'pexpenses'].forEach(n => store.watch(n, (arr) => { S.d[n] = arr; render(); }, { priv: true }));
    store.watchDoc('settings', (doc) => { S.settings = doc || {}; render(); startFx(); });
    store.watchDoc('photo', (doc) => { S.photo = doc; render(); });
    setTimeout(cleanupMessages, 3000);
  }
  render();
}

function applyAccent() {
  const a = ACC[S.who || 'f'], r = document.documentElement.style;
  r.setProperty('--acc', a.fill); r.setProperty('--acc-on', a.on); r.setProperty('--acc-txt', a.txt); r.setProperty('--acc-soft', a.soft);
}

// ---------------------------------------------------------------- Login (nur Live-Modus)
function showLogin(err) {
  const g = $('#gate'); g.className = 'show';
  g.innerHTML = '<div class="in stack"><div class="brand">' + ICON.logo + 'Tandem</div><p class="muted">Melde dich mit deinem Tandem-Konto an.</p>' +
    '<form id="loginForm" class="stack"><label class="field">E-Mail<input name="email" type="email" autocomplete="username" required></label>' +
    '<label class="field">Passwort<input name="pw" type="password" autocomplete="current-password" required></label>' +
    (err ? '<div class="err">' + esc(err) + '</div>' : '') + '<button class="btn" type="submit">Anmelden</button></form></div>';
  $('#loginForm').onsubmit = async (e) => {
    e.preventDefault(); const f = new FormData(e.target);
    try { await store.login(f.get('email').trim(), f.get('pw')); } catch (x) { showLogin('Anmeldung fehlgeschlagen. Stimmen E-Mail und Passwort?'); }
  };
}
function showWhoPicker() {
  const g = $('#gate'); g.className = 'show';
  g.innerHTML = '<div class="in stack"><div class="brand">' + ICON.logo + 'Tandem</div><div class="h1">Wer bist du?</div><p class="muted">Das fragt Tandem nur einmal.</p>' +
    '<button class="btn" style="background:#C4243B;color:#fff" data-pick="f">Ich bin Fabian</button><button class="btn" style="background:#F2B8C2;color:#5A1F2B" data-pick="p">Ich bin Lena</button></div>';
  g.querySelectorAll('[data-pick]').forEach(b => b.onclick = async () => { await store.setWho(b.dataset.pick); hideGate(); startSession(b.dataset.pick); });
}
function hideGate() { const g = $('#gate'); g.className = ''; g.innerHTML = ''; }

// ---------------------------------------------------------------- Rendern
// Bereiche mit großen Bildern (Bilderrahmen, Adventstür) werden nur neu gebaut, wenn sich ihr Inhalt ändert –
// sonst wird derselbe DOM-Knoten wiederverwendet. Dadurch flackern die Bilder beim Neuzeichnen nicht.
const KEEP = {};
function keepHTML(key, html) { if (!KEEP[key] || KEEP[key].html !== html) KEEP[key] = { html, node: null }; return '<i data-kn="' + key + '"></i>'; }
function placeKept(root) {
  root.querySelectorAll('i[data-kn]').forEach(ph => {
    const k = ph.dataset.kn, c = KEEP[k]; if (!c) return ph.remove();
    if (!c.node) { const t = document.createElement('template'); t.innerHTML = c.html.trim(); c.node = t.content.firstElementChild; }
    ph.replaceWith(c.node);
    if (k === 'door') { c.node.classList.toggle('open', !!S.ui.doorOpen); }
    if (k === 'roul') { const b = c.node; if (b.__b == null) requestAnimationFrame(() => { const sz = b.clientWidth, a = (35 - 90) * Math.PI / 180, r = 188 * sz / 490; b.querySelector('.rball').style.transform = 'translate(' + (sz / 2 + r * Math.cos(a)).toFixed(1) + 'px,' + (sz / 2 + r * Math.sin(a)).toFixed(1) + 'px)'; b.__b = 35; }); }
    if (k === 'drum') { const cv = c.node.querySelector('canvas'); if (cv && !cv.__drum) requestAnimationFrame(() => initDrum(cv)); }
    if (k === 'frame') { const im = c.node.querySelectorAll('img.sl'); im.forEach((x, i) => x.classList.toggle('on', i === S.slide % im.length)); }
  });
}
let rq = false;
function render() { if (rq) return; rq = true; requestAnimationFrame(() => { rq = false; doRender(); }); }
function doRender() {
  if (!S.who) return;
  const main = $('#main');
  // Eingaben sichern
  const keep = {}; let focus = null, selS = null, selE = null;
  main.querySelectorAll('[data-keep]').forEach(el => { keep[el.dataset.keep] = el.value; });
  const ae = document.activeElement;
  if (ae && ae.dataset && ae.dataset.keep && main.contains(ae)) { focus = ae.dataset.keep; try { selS = ae.selectionStart; selE = ae.selectionEnd; } catch (e) {} }
  const st = main.scrollTop;
  $('#top').innerHTML = viewTop();
  main.innerHTML = viewMain();
  placeKept(main);
  $('#nav').innerHTML = NAV.map(n => '<button data-a="tab" data-v="' + n[0] + '" class="' + (S.tab === n[0] ? 'on' : '') + '"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + n[2] + '</svg>' + n[1] + '</button>').join('');
  main.querySelectorAll('[data-keep]').forEach(el => { if (keep[el.dataset.keep] != null) el.value = keep[el.dataset.keep]; });
  if (focus) { const el = main.querySelector('[data-keep="' + focus + '"]'); if (el) { el.focus(); try { el.setSelectionRange(selS, selE); } catch (e) {} } }
  main.scrollTop = st;
}

function viewTop() {
  const right = isDemo
    ? '<div class="seg-pill" aria-label="Ansicht wechseln"><button data-a="demoWho" data-v="f" class="' + (S.who === 'f' ? 'on' : '') + '">Fabian</button><button data-a="demoWho" data-v="p" class="' + (S.who === 'p' ? 'on' : '') + '">Lena</button></div>'
    : '<span class="who-chip">' + me() + '</span>';
  return '<div class="brand">' + ICON.logo + 'Tandem</div>' + right;
}

function viewMain() {
  if (S.tab === 'start') return S.sub ? viewSub() : viewStart();
  if (S.tab === 'cal') return viewCal();
  if (S.tab === 'list') return viewList();
  if (S.tab === 'money') return viewMoney();
  if (S.tab === 'sport') return viewSport();
  if (S.tab === 'diary') return viewDiary();
  return '';
}

// ---------------------------------------------------------------- Festtage
function computeTheme() {
  const d = today(), occ = L.occasionFor(d, S.settings);
  if (!occ) return null;
  const st = S.settings, D = d.getDate();
  const togetherD = L.parseISO(st.together);
  if (occ === 'bdayF' || occ === 'bdayP') {
    const w = occ === 'bdayF' ? 'f' : 'p', mine = S.who === w, n = NAME[w];
    return { occ, img: w === 'f' ? 'geburtstag-fabian' : 'geburtstag-lena', kicker: mine ? 'Heute ist dein Tag' : 'Heute ist ' + n + 's Tag',
      title: mine ? 'Alles Gute, ' + n + '!' : n + ' hat Geburtstag', sub: mine ? 'Lass dich heute feiern' : 'Zeit für die Überraschung', gift: !mine, fx: 'balloons', parts: 'confetti' };
  }
  if (occ === 'anniv') {
    const yrs = togetherD ? d.getFullYear() - togetherD.getFullYear() : 0;
    return { occ, img: 'jahrestag', kicker: 'Seit dem ' + togetherD.getDate() + '. ' + L.MON[togetherD.getMonth()] + ' ' + togetherD.getFullYear(), title: yrs + (yrs === 1 ? ' Jahr' : ' Jahre') + ' Tandem',
      sub: 'Auf viele weitere Kilometer', extra: L.dayDiff(togetherD, d).toLocaleString('de-DE') + ' Tage zusammen', parts: 'hearts' };
  }
  if (occ === 'xmas') {
    const yr = d.getFullYear(), n = togetherD ? yr - togetherD.getFullYear() + ((togetherD.getMonth() === 11 && togetherD.getDate() > 24) ? 0 : 1) : 0;
    return { occ, img: 'weihnachten', kicker: D === 24 ? 'Heiligabend' : D + '. Dezember', title: 'Frohe Weihnachten', sub: 'Schöne Feiertage',
      extra: n > 0 ? 'Euer ' + n + '. Weihnachten zusammen' : '', door: D === 24 ? 24 : 0, lit: 4, fx: 'lights', parts: 'snow' };
  }
  if (occ === 'nikolaus') {
    return { occ, img: 'd-nikolaus', pos: 'center 30%', kicker: 'Nikolaus · 6. Dezember', title: 'Frohen Nikolaus', sub: 'Noch ' + (24 - D) + ' Tage bis Heiligabend', door: 6, lit: L.adventCount(d), fx: 'snow', parts: 'snow' };
  }
  if (occ === 'advent') {
    const M = d.getMonth() + 1;
    return { occ, img: 'advent', pos: 'center 55%', kicker: 'Adventszeit · ' + D + '. ' + L.MON[d.getMonth()], title: 'Schöne Adventszeit',
      sub: 'Noch ' + L.dayDiff(d, new Date(d.getFullYear(), 11, 24)) + ' Tage bis Heiligabend', door: M === 12 ? D : 0, lit: L.adventCount(d), fx: 'snow', parts: 'snow' };
  }
  if (occ === 'easter') {
    const mon = L.dayDiff(L.easter(d.getFullYear()), d) === 1;
    return { occ, img: 'ostern', pos: 'center top', kicker: mon ? 'Ostermontag' : 'Ostersonntag', title: 'Frohe Ostern', sub: 'Wer findet mehr Eier?', fx: 'flowers' };
  }
  return null;
}

const rnd = (n) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
// Schneeflocke mit sechs Armen (zweimal gezeichnet: dunkler Rand für Kontrast, weiß darüber – ohne teure Filter)
function flakeSVG(w, op) {
  const arm = '<path d="M0-9V9M0-6l-2.6-2.4M0-6l2.6-2.4M0 6l-2.6 2.4M0 6l2.6 2.4"/>';
  const g = (st, sw) => '<g stroke="' + st + '" stroke-width="' + sw + '" stroke-linecap="round" fill="none">' + [0, 60, 120].map(r => '<g transform="rotate(' + r + ')">' + arm + '</g>').join('') + '</g>';
  return '<svg viewBox="-11 -11 22 22" width="' + w + '" height="' + w + '" style="display:block;opacity:' + op + '">' + g('rgba(80,105,140,.35)', 2.8) + g('#fff', 1.4) + '</svg>';
}
function snowHTML(n, seed, dur, spread) {
  return Array.from({ length: n }, (_, i) => {
    const r = (k) => rnd(seed + i * 7 + k), w = Math.round(8 + r(2) * 14), d = (dur[0] + r(3) * (dur[1] - dur[0])).toFixed(1);
    return '<span class="flk" style="left:' + (r(5) * 100).toFixed(1) + '%;animation-duration:' + d + 's;animation-delay:-' + (r(6) * spread).toFixed(1) + 's"><span class="flk-in" style="animation-duration:' + (2.4 + r(7) * 2.4).toFixed(1) + 's">' + flakeSVG(w, (0.8 + r(4) * 0.2).toFixed(2)) + '</span></span>';
  }).join('');
}
function particlesHTML(kind, n) {
  if (kind === 'snow') return snowHTML(n || 22, 1, [6, 11], 11);
  if (kind === 'snowOld') return Array.from({ length: 30 }, (_, i) => '<span style="position:absolute;top:-12px;left:' + Math.round(rnd(i + 1) * 100) + '%;width:' + (3 + Math.round(rnd(i + 7) * 3)) + 'px;height:' + (3 + Math.round(rnd(i + 7) * 3)) + 'px;border-radius:50%;background:#fff;opacity:' + (0.6 + rnd(i + 5) * 0.4).toFixed(2) + ';animation:fall ' + (7 + rnd(i + 9) * 7).toFixed(1) + 's linear infinite;animation-delay:-' + (rnd(i + 11) * 14).toFixed(1) + 's"></span>').join('');
  if (kind === 'confetti') { const c = ['#C4243B', '#F2B8C2', '#E8C468', '#fff', '#B9C8EC']; return Array.from({ length: 28 }, (_, i) => '<span style="position:absolute;top:-12px;left:' + Math.round(rnd(i + 1) * 100) + '%;width:' + (5 + Math.round(rnd(i + 7) * 4)) + 'px;height:' + (8 + Math.round(rnd(i + 3) * 6)) + 'px;border-radius:2px;background:' + c[i % c.length] + ';animation:fall ' + (4 + rnd(i + 9) * 4).toFixed(1) + 's linear infinite;animation-delay:-' + (rnd(i + 11) * 8).toFixed(1) + 's"></span>').join(''); }
  if (kind === 'hearts') { const c = ['#C4243B', '#F2B8C2', '#E8C468']; return Array.from({ length: 14 }, (_, i) => { const w = 10 + Math.round(rnd(i + 6) * 10); return '<svg viewBox="0 0 24 24" width="' + w + '" height="' + w + '" style="position:absolute;top:' + Math.round(rnd(i + 2) * 85) + '%;left:' + Math.round(rnd(i + 4) * 92) + '%;animation:tw ' + (1.8 + rnd(i + 8) * 2).toFixed(1) + 's ease-in-out infinite;animation-delay:-' + (rnd(i + 10) * 3).toFixed(1) + 's"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.2 5 6.6 5c2 0 3.6 1.1 5.4 3 1.8-1.9 3.4-3 5.4-3 3.4 0 5.6 3.3 4.1 6.8C19.5 16.4 12 21 12 21z" fill="' + c[i % 3] + '"/></svg>'; }).join(''); }
  return '';
}

// Effekt-Ebene über dem ganzen Bildschirm, einmal pro Start, verblasst ab 30 s, weg nach 60 s
let fxStarted = false;
function startFx() {
  if (fxStarted || !S.who) return;
  const th = computeTheme(); fxStarted = true;
  if (!th || !th.fx) return;
  const fx = $('#fx'); let h = '';
  if (th.fx === 'snow') h = snowHTML(40, 61, [4.5, 7.5], 7);
  if (th.fx === 'flowers') { const c = ['#F2B8C2', '#FFFFFF', '#B9C8EC', '#F7D8E0', '#D7B4E8']; h = Array.from({ length: 16 }, (_, i) => { const w = 18 + Math.round(rnd(i + 101) * 20); return '<svg viewBox="0 0 40 40" width="' + w + '" height="' + w + '" style="position:absolute;left:-50px;top:' + Math.round(rnd(i + 111) * 70) + '%;--dx:' + (Math.round(window.innerWidth) + 100) + 'px;--dy:' + (Math.round(rnd(i + 131) * 260) - 60) + 'px;opacity:0;animation:drift ' + (5 + rnd(i + 141) * 3).toFixed(1) + 's ease-in-out ' + (rnd(i + 151) * 2.5).toFixed(1) + 's forwards"><g fill="' + c[i % 5] + '"><ellipse cx="20" cy="9" rx="6" ry="9"/><ellipse cx="20" cy="31" rx="6" ry="9"/><ellipse cx="9" cy="20" rx="9" ry="6"/><ellipse cx="31" cy="20" rx="9" ry="6"/></g><circle cx="20" cy="20" r="5" fill="#F3C64B"/></svg>'; }).join(''); }
  if (th.fx === 'balloons') { const c = ['#C4243B', '#F2B8C2', '#E8C468', '#B9C8EC', '#9CC5A1', '#D7B4E8']; h = Array.from({ length: 8 }, (_, i) => { const w = 46 + Math.round(rnd(i + 21) * 22); return '<button class="balloon" data-pop="1" aria-label="Ballon platzen lassen" style="left:' + Math.round(4 + rnd(i + 31) * 78) + '%;animation:rise ' + (6 + rnd(i + 41) * 3).toFixed(1) + 's ease-in ' + (rnd(i + 51) * 1.8).toFixed(1) + 's forwards"><svg viewBox="0 0 60 110" width="' + w + '" height="' + Math.round(w * 110 / 60) + '" aria-hidden="true"><path d="M30 72c-4 14 6 22 0 38" fill="none" stroke="#9A8F87" stroke-width="1.2"/><ellipse cx="30" cy="34" rx="26" ry="32" fill="' + c[i % 6] + '"/><path d="M26 66h8l-4 6z" fill="' + c[i % 6] + '"/><ellipse cx="21" cy="22" rx="6" ry="10" fill="#fff" opacity=".35"/></svg></button>'; }).join(''); }
  if (th.fx === 'lights') {
    const W = window.innerWidth, cols = ['#FF5B5B', '#FFD45C', '#7FD38A', '#6FB6FF', '#FF9BD0'];
    h = [[12, 92], [150, 230], [300, 380]].map((sd, k) => {
      const y0 = sd[0], c = sd[1] * 2 - y0, y1 = y0 + 14;
      let b = ''; for (let j = 0; j < 14; j++) { const t = (j + .5) / 14, x = (1 - t) * (1 - t) * -10 + 2 * (1 - t) * t * W / 2 + t * t * (W + 10), y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * c + t * t * y1, col = cols[(j + k) % 5];
        b += '<rect x="' + (x - 2.5).toFixed(0) + '" y="' + y.toFixed(0) + '" width="5" height="6" rx="1" fill="#3A3A32"/><circle cx="' + x.toFixed(0) + '" cy="' + (y + 10).toFixed(0) + '" r="11" fill="' + col + '" opacity=".25" style="animation:tw ' + (1 + rnd(j + k * 20) * 1.6).toFixed(1) + 's ease-in-out infinite"/><ellipse cx="' + x.toFixed(0) + '" cy="' + (y + 10).toFixed(0) + '" rx="4.5" ry="6.5" fill="' + col + '"/>'; }
      return '<svg viewBox="0 0 ' + W + ' 900" width="' + W + '" height="900" style="position:absolute;left:0;top:env(safe-area-inset-top)"><path d="M-10 ' + y0 + ' Q' + W / 2 + ' ' + c + ' ' + (W + 10) + ' ' + y1 + '" fill="none" stroke="#2F3A2C" stroke-width="2"/>' + b + '</svg>';
    }).join('');
  }
  const short = th.fx === 'snow';
  fx.innerHTML = '<div class="layer' + (short ? ' short' : '') + '">' + h + '</div>';
  setTimeout(() => { fx.innerHTML = ''; }, short ? 16000 : 61000);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-pop]'); if (!b) return;
  const r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * 0.3, cols = ['#C4243B', '#F2B8C2', '#E8C468', '#B9C8EC', '#9CC5A1'];
  b.style.visibility = 'hidden';
  const layer = $('#fx .layer'); if (!layer) return;
  for (let j = 0; j < 14; j++) { const a = j / 14 * Math.PI * 2, d = 40 + Math.random() * 40, s = document.createElement('span');
    s.style.cssText = 'position:absolute;left:' + cx + 'px;top:' + cy + 'px;width:7px;height:7px;border-radius:' + (j % 2 ? '50%' : '2px') + ';background:' + cols[j % 5] + ';--dx:' + Math.round(Math.cos(a) * d) + 'px;--dy:' + Math.round(Math.sin(a) * d) + 'px;animation:burst .9s ease-out forwards';
    layer.appendChild(s); }
});

// ---------------------------------------------------------------- Startseite
function greeting() {
  const h = new Date().getHours(), n = me();
  return h < 11 ? 'Guten Morgen, ' + n + '!' : h < 17 ? 'Moin ' + n + '!' : h < 22 ? 'Schönen Abend, ' + n + '!' : 'Gute Nacht, ' + n + '!';
}

function frameHTML() {
  const pl = photoList();
  return keepHTML('frame', '<button class="frame" data-a="photo" aria-label="Fotos verwalten"><span class="inner">' + (pl.length ? pl.map((p, i) => '<img class="sl" src="' + p.data + '" alt="Foto" decoding="async" style="' + photoStyle(p) + '">').join('') :
    ICON.photo + '<span style="font-size:14px;font-weight:700;color:#4A3D39">Unsere Fotos</span><span style="font-size:11px;color:#6B5A55">Tippen zum Hochladen</span>') + '</span><img class="f" src="' + A('rahmen.png') + '" alt=""></button>');
}
function viewStart() {
  const d = today(), th = computeTheme();
  // Normale Tage: Fotos oben, Gemälde unten. Feste, Advent und Feiertage: Festbild oben, Fotos unten.
  const special = !!th || !!L.dayImageKey(d);
  let h = '<div class="stack">';
  if (th) {
    h += keepHTML('fest', '<div class="festcard"><img src="' + A(th.img + '.jpg') + '" alt="" style="object-position:' + (th.pos || 'center') + '"><div class="particles">' + particlesHTML(th.parts) + '</div></div>');
    h += '<div style="padding:2px 4px 0"><div class="kicker">' + esc(th.kicker) + '</div><div class="ftitle">' + esc(th.title) + '</div><div class="fsub">' + esc(th.sub) + '</div>' +
      (th.extra ? '<div class="pill">' + esc(th.extra) + '</div>' : '') +
      (th.gift ? '<div><button class="chip" style="margin-top:12px" data-a="sub" data-v="notes">Zur Wunschliste ›</button></div>' : '') + '</div>';
    if (th.door) h += viewAdvent(th);
  } else {
    const key = L.dayImageKey(d), di = key ? DAYIMG[key] : null, img = di ? di[0] : S.topImg;
    if (special) h += '<div class="hero" style="height:' + (di && di[2] ? di[2] : 380) + 'px"><img src="' + A(img + '.jpg') + '" alt="" style="object-position:' + (TOPPOS[img] || 'center') + '">' + (di ? '<span class="tag">' + di[1] + '</span>' : '') + '</div>';
    else h += frameHTML();
    h += '<div style="padding:0 4px"><div class="small muted">' + L.fmtLong(d) + '</div><div style="font-size:26px;font-weight:800;letter-spacing:-.5px">' + esc(greeting()) + '</div></div>';
  }
  h += viewBoard();
  // Countdowns
  const trip = nextTrip();
  h += '<div class="grid2"><button class="cd" data-a="sub" data-v="trips"><span class="small muted">Nächster Urlaub</span>' +
    (trip ? '<span class="big">' + L.dayDiff(d, L.parseISO(trip.start)) + ' Tage</span><span class="t15" style="font-weight:700">' + esc(trip.name) + '</span>' : '<span class="big">–</span><span class="t15" style="font-weight:700">Noch nichts geplant</span>') +
    '<span style="font-size:12px" class="muted">' + (trip ? 'Infos ansehen ›' : 'Urlaub anlegen ›') + '</span></button>' +
    goalTile() + '</div>';
  h += '<div class="grid4">' + [['cook', 'tile-koch', 'Kochbuch'], ['dates', 'tile-date', 'Date-Ideen'], ['notes', 'tile-notiz', 'Notizen'], ['remind', 'tile-erinn', 'Countdowns']]
    .map(t => '<button class="tile" data-a="sub" data-v="' + t[0] + '"><img src="' + A(t[1] + '.jpg') + '" alt="">' + t[2] + '</button>').join('') + '</div>';
  // Als Nächstes
  const nx = nextUp();
  h += '<div class="card"><div style="font-size:15px;font-weight:700;margin-bottom:4px">Als Nächstes</div>' +
    (nx.length ? nx.map(e => '<div class="row" style="padding:8px 0"><div class="bar" style="background:' + e.bar + '"></div><div style="flex:1"><div class="t15">' + esc(e.t) + '</div><div class="small muted">' + esc(e.when) + '</div></div></div>').join('') : '<div class="empty">Nichts geplant – genießt den Tag.</div>') + '</div>';
  // unten: Fotos an Festtagen, sonst das Gemälde
  if (special) h += frameHTML();
  else h += '<div class="hero" style="height:320px"><img src="' + A(S.topImg + '.jpg') + '" alt="" style="object-position:' + (TOPPOS[S.topImg] || 'center') + '"></div>';
  h += '<div class="since">' + esc(L.sinceText(S.settings.together, d)) + '</div></div>';
  return h;
}

function viewAdvent(th) {
  const lit = th.lit || 0, door = th.door, open = S.ui.doorOpen;
  let h = '<div class="adventrow"><div class="candles" aria-label="' + lit + ' von 4 Adventskerzen brennen">' +
    [1, 2, 3, 4].map(n => '<div class="candle"><img src="' + A(n <= lit ? 'kerze-an.jpg' : 'kerze-aus.jpg') + '" alt="" class="' + (n <= lit ? 'lit' : '') + '"><span class="num">' + n + '.</span></div>').join('') + '</div>' +
    keepHTML('door', '<button class="door" data-a="door" aria-label="Türchen ' + door + ' öffnen oder schließen"><span class="box"><img src="' + A('tuer-innen.jpg') + '" alt=""><img class="front" src="' + A('tuer' + ((door - 1) % 3 + 1) + '.jpg') + '" alt=""><span class="snow">' + particlesHTML('snow', 8) + '</span></span><span class="dnum">' + door + '</span></button>') + '</div>';
  // Das Gedicht erscheint in einem Buch, das sich über der Seite öffnet (openBook)
  return h;
}

function viewBoard() {
  const t = tISO(), tm = L.iso(L.addDays(today(), 1));
  const inc = S.d.messages.find(m => m.from === other() && m.forDate === t);
  const mine = S.d.messages.find(m => m.from === S.who && m.forDate === t);
  const next = S.d.messages.find(m => m.from === S.who && m.forDate === tm);
  const RN = { heart: 'Herz', smile: 'Lachen', star: 'Stern' };
  let h = '<div class="tafel"><div class="chalk-label">Nachricht des Tages · von ' + them() + '</div>';
  h += inc ? '<div class="chalk-msg">' + esc(inc.text) + '</div>' : '<div class="chalk-msg" style="font-size:20px;opacity:.75">Heute noch keine Nachricht von ' + them() + '.</div>';
  if (inc) h += '<div class="row" style="gap:8px;margin-top:12px">' + ['heart', 'smile', 'star'].map(k => '<button class="react ' + (inc.reaction === k ? 'on' : '') + '" data-a="react" data-id="' + inc.id + '" data-v="' + k + '" aria-label="Mit ' + RN[k] + ' reagieren">' + ICON[k] + '</button>').join('') +
    '<span class="chalk-label" style="margin-left:4px">' + (inc.reaction ? them() + ' sieht deine Reaktion' : 'Reagieren') + '</span></div>';
  if (mine && mine.reaction) h += '<div class="chalk-label" style="margin-top:10px">' + them() + ' hat auf deine Nachricht mit ' + RN[mine.reaction] + ' reagiert</div>';
  if (!S.ui.msgOpen) h += '<button class="chalk-btn" data-a="msgOpen">' + (next ? 'Nachricht für morgen angeheftet · ändern' : '+ Nachricht für morgen schreiben') + '</button>';
  else h += '<form data-form="msg" style="margin-top:12px"><label class="chalk-label">Nachricht für ' + them() + ' – erscheint morgen<textarea class="chalk-area" name="text" data-keep="msg" maxlength="120" rows="3" placeholder="Schreib etwas Nettes …">' + esc(next ? next.text : '') + '</textarea></label>' +
    '<div class="row" style="justify-content:space-between;margin-top:8px"><span class="chalk-label" id="msgCount">' + (next ? next.text.length : 0) + ' / 120 Zeichen</span><span class="row" style="gap:8px"><button type="button" class="chalk-save" style="background:transparent;color:#F4F1EA;border:1.5px solid rgba(244,241,234,.5)" data-a="msgClose">Abbrechen</button><button class="chalk-save" type="submit">Anheften</button></span></div></form>';
  return h + '</div>';
}

function nextTrip() {
  const t = tISO();
  return S.d.trips.filter(x => x.start && x.start >= t).sort((a, b) => a.start < b.start ? -1 : 1)[0] || null;
}
function nextUp() {
  const t = tISO(), d = today(), res = [];
  instRange(S.d.events, t, 120).sort((a, b) => (a.date + (a.time || '')) < (b.date + (b.time || '')) ? -1 : 1).slice(0, 3)
    .forEach(e => res.push({ t: e.title, when: (e.date === t ? 'Heute' : L.fmtShort(L.parseISO(e.date))) + (e.time ? ' · ' + e.time : e.bday ? ' · Geburtstag' : ''), bar: evBar(e), k: e.date + (e.time || '') }));
  S.d.todos.filter(x => !x.done && x.due && (x.who === S.who || x.who === 'b')).sort((a, b) => a.due < b.due ? -1 : 1).slice(0, 2)
    .forEach(x => res.push({ t: x.title, when: 'To-Do · ' + (x.due === t ? 'heute' : x.due < t ? 'überfällig' : L.fmtShort(L.parseISO(x.due))), bar: COL[x.who], k: x.due }));
  return res.sort((a, b) => a.k < b.k ? -1 : 1).slice(0, 4);
}

async function cleanupMessages() {
  const t = tISO();
  for (const m of S.d.messages) if (m.from === S.who && m.forDate < t) { try { await store.remove('messages', m.id); } catch (e) {} }
}


// ---------------------------------------------------------------- Ziele
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.classList.add('show'), 20); setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 2600); }
const goalPct = (g) => Math.max(0, Math.min(100, Math.round(100 * (Number(g.current) || 0) / Math.max(1, Number(g.target) || 1))));
const fmtN = (v) => (Number(v) || 0).toLocaleString('de-DE', { maximumFractionDigits: 2 });
function goalTile() {
  const open = S.d.goals.filter(g => goalPct(g) < 100).sort((a, b) => goalPct(b) - goalPct(a)), g = open[0];
  return '<button class="cd" data-a="sub" data-v="goals"><span class="small muted">Unsere Ziele</span>' +
    (g ? '<span class="t15" style="font-weight:800;margin-top:4px;line-height:1.25">' + esc(g.title) + '</span><span class="gbar" style="margin:8px 0 4px"><i style="width:' + goalPct(g) + '%"></i></span><span style="font-size:12px" class="muted">' + fmtN(g.current) + ' von ' + fmtN(g.target) + ' ' + esc(g.unit || '') + (open.length > 1 ? ' · +' + (open.length - 1) + ' weitere' : '') + '</span>'
      : '<span class="big">🎯</span><span class="t15" style="font-weight:700">' + (S.d.goals.length ? 'Alles geschafft!' : 'Noch keine Ziele') + '</span><span style="font-size:12px" class="muted">Ziel anlegen ›</span>') + '</button>';
}
function viewGoals() {
  const gs = S.d.goals.slice().sort((a, b) => (goalPct(a) === 100) - (goalPct(b) === 100) || (a.at || 0) - (b.at || 0));
  let h = '<div class="h1">Unsere Ziele</div><div class="small muted">Was ihr gemeinsam schaffen wollt</div>';
  h += gs.length ? gs.map(g => { const pc = goalPct(g), done = pc >= 100, step = Number(g.step) || 1;
    return '<div class="card" style="' + (done ? 'background:#EEF5EF;border-color:#BFD9C6' : '') + '"><button style="width:100%;background:none;border:none;padding:0;text-align:left" data-a="editGoal" data-id="' + g.id + '"><div class="row" style="justify-content:space-between;gap:10px"><span style="font-size:17px;font-weight:800">' + (done ? '🏆 ' : '') + esc(g.title) + '</span><span style="font-size:15px;font-weight:800;color:var(--acc-txt)">' + pc + ' %</span></div>' +
      (g.note ? '<div class="small muted" style="margin-top:2px">' + esc(g.note) + '</div>' : '') +
      '<span class="gbar" style="margin:10px 0 6px"><i style="width:' + pc + '%' + (done ? ';background:#2E5E45' : '') + '"></i></span><div class="small muted">' + fmtN(g.current) + ' von ' + fmtN(g.target) + ' ' + esc(g.unit || '') + (g.until ? ' · bis ' + L.fmtShort(L.parseISO(g.until)) : '') + '</div></button>' +
      (done ? '' : '<div class="row" style="gap:8px;margin-top:10px"><button class="chip" data-a="goalStep" data-id="' + g.id + '" data-v="-1">− ' + fmtN(step) + '</button><button class="btn small" style="flex:1" data-a="goalStep" data-id="' + g.id + '" data-v="1">+ ' + fmtN(step) + ((g.unit || '').length <= 3 ? ' ' + esc(g.unit || '') : '') + '</button></div>') + '</div>'; }).join('')
    : '<div class="empty">Noch keine Ziele. Zum Beispiel „10 neue Restaurants testen“ oder „1.500 € für den Urlaub sparen“.</div>';
  return h + '<button class="btn-add" data-a="editGoal">+ Ziel</button>';
}

// ---------------------------------------------------------------- Einkauf: Gänge
const AISLES = [
  ['obst', '🥦 Obst & Gemüse', 'apfel äpfel banane birne orange zitrone limette beere erdbeer himbeer heidelbeer traube kiwi mango ananas melone avocado tomate gurke paprika salat rucola spinat karotte möhre zwiebel knoblauch kartoffel süßkartoffel zucchini aubergine brokkoli blumenkohl kohl lauch porree pilz champignon ingwer kräuter petersilie basilikum koriander schnittlauch minze mais radieschen sellerie fenchel kürbis obst gemüse frühlingszwiebel lauchzwiebel chili'],
  ['brot', '🥖 Brot & Backwaren', 'brot brötchen toast baguette croissant brezel laugen wrap tortilla knäcke kuchen fladenbrot ciabatta'],
  ['kuehl', '🧀 Kühlregal', 'milch käse joghurt quark butter sahne schmand frischkäse mozzarella feta parmesan gouda halloumi ei eier wurst schinken salami aufschnitt tofu hummus pesto skyr margarine creme crème mascarpone ricotta kefir hafermilch sojamilch'],
  ['fleisch', '🥩 Fleisch & Fisch', 'fleisch hähnchen hühnchen huhn pute rind hack hackfleisch schwein steak schnitzel lachs fisch thunfisch garnele shrimp bacon speck würstchen bratwurst chorizo'],
  ['tk', '❄️ Tiefkühl', 'tk tiefkühl pizza eis pommes erbsen spinat-tk gefroren frozen'],
  ['vorrat', '🥫 Vorrat & Gewürze', 'nudeln pasta spaghetti penne reis mehl zucker salz pfeffer öl olivenöl essig gewürz paprikapulver curry dose konserve passata tomatenmark brühe linsen bohnen kichererbsen haferflocken müsli cornflakes honig marmelade nutella senf ketchup mayo sojasoße sojasauce backpulver hefe vanille kokosmilch nüsse mandeln couscous bulgur quinoa tee kaffee'],
  ['snacks', '🍫 Süßes & Snacks', 'schokolade chips kekse gummibärchen süßigkeit snack popcorn riegel cracker salzstangen'],
  ['getraenke', '🥤 Getränke', 'wasser saft cola limo bier wein sekt sprudel mate eistee getränk'],
  ['drogerie', '🧴 Drogerie & Haushalt', 'shampoo duschgel seife zahnpasta zahnbürste deo klopapier toilettenpapier küchenrolle taschentuch spülmittel waschmittel müllbeutel schwamm creme tampon binde rasier watte pflaster putzmittel reiniger alufolie frischhaltefolie backpapier batterie'],
  ['sonst', '🛒 Sonstiges', '']
];
const aisleName = (k) => (AISLES.find(a => a[0] === k) || AISLES[AISLES.length - 1])[1];
function guessAisle(title) {
  const t = (title || '').toLowerCase().replace(/^[\d.,\s]*(g|kg|ml|l|stk|stück|pck|packung|bund|dose|el|tl|prise)?\.?\s+/i, '').trim();
  const learned = (S.settings.shopCats || {})[t]; if (learned) return learned;
  for (const a of AISLES) { if (!a[2]) continue; for (const w of a[2].split(' ')) if (w && (t === w || t.includes(w))) return a[0]; }
  return 'sonst';
}
const shopKey = (title) => (title || '').toLowerCase().replace(/^[\d.,\s]*(g|kg|ml|l|stk|stück|pck|packung|bund|dose|el|tl|prise)?\.?\s+/i, '').trim();


// ---------------------------------------------------------------- Date-Lostrommel
const DCOL = { draussen: '#C4243B', drinnen: '#3C5577', kreativ: '#4E7A4F', jahreszeit: '#7A4E8C', zuhause: '#E2B53A' };
function initDrum(cv) {
  if (cv.__drum) return cv.__drum;
  const ids = (cv.dataset.ids || '').split(',').filter(Boolean), dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = Math.min(cv.parentNode.clientWidth || 320, 340), H = Math.round(W * 0.98);
  cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
  const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
  const cx = W * 0.42, cy = H * 0.42, R = W * 0.36, n = ids.length;
  const r = Math.max(7, Math.min(15, Math.sqrt(Math.PI * R * R * 0.34 / n)));
  const balls = ids.map((id, i) => { const x = S.d.dates.find(d => d.id === id) || {}, a = i * 2.4, rr = (R - r) * Math.sqrt((i + .5) / n); return { id, col: DCOL[x.io] || DCOL.drinnen, free: !!x.free, x: cx + rr * Math.cos(a), y: cy + rr * Math.sin(a), vx: 0, vy: 0, rot: Math.random() * 6 }; });
  const D = { cv, ctx, W, H, cx, cy, R, r, balls, th: 0, om: 0, run: false, out: null, raf: 0 };
  // Ausgang unten, Rinne nach rechts unten
  const ex = cx, ey = cy + R, chute = (t) => { const x0 = ex, y0 = ey + r, x1 = cx + R * 0.55, y1 = H - r - 6, x2 = W * 0.8, y2 = H - r - 6; return [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * x1 + t * t * x2, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * y1 + t * t * y2]; };
  function ball(b, x, y, rad, open) {
    const g = ctx.createRadialGradient(x - rad * .35, y - rad * .4, rad * .15, x, y, rad);
    g.addColorStop(0, '#fff'); g.addColorStop(.25, b.col); g.addColorStop(1, shade(b.col, -.35));
    if (open) { const o = open * rad * 1.4; ctx.globalAlpha = 1 - open * .7;
      [-1, 1].forEach(sd => { ctx.save(); ctx.translate(x + sd * o, y - open * rad * .3); ctx.rotate(sd * open * .9); ctx.beginPath(); ctx.arc(0, 0, rad, sd < 0 ? Math.PI / 2 : -Math.PI / 2, sd < 0 ? Math.PI * 1.5 : Math.PI / 2); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.restore(); });
      ctx.globalAlpha = 1; return; }
    ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fillStyle = g; ctx.fill();
    if (b.free) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.clip(); ctx.translate(x, y); ctx.rotate(b.rot); ctx.fillStyle = '#1E1A18'; ctx.fillRect(-rad, -rad * .28, rad * 2, rad * .56); ctx.restore();
      ctx.beginPath(); ctx.arc(x - rad * .35, y - rad * .4, rad * .28, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill(); }
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    // Rinne
    ctx.lineCap = 'round'; ctx.lineWidth = r * 2 + 8; ctx.strokeStyle = '#E9DFD0'; ctx.beginPath(); for (let t = 0; t <= 1.001; t += .05) { const p = chute(t); t ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = '#C9A24A'; ctx.stroke();
    // Ständer
    ctx.fillStyle = '#B8923F'; ctx.fillRect(cx - 5, cy, 10, R + 4);
    // Trommel-Hintergrund
    const bg = ctx.createRadialGradient(cx, cy - R * .3, R * .1, cx, cy, R); bg.addColorStop(0, '#FFFDF8'); bg.addColorStop(1, '#EFE6D8');
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = bg; ctx.fill();
    balls.forEach(b => { if (b !== D.out) ball(b, b.x, b.y, r); });
    // Gitter: Speichen + Ringe, drehend
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip(); ctx.strokeStyle = 'rgba(160,120,50,.55)'; ctx.lineWidth = 1.6;
    for (let k = 0; k < 8; k++) { const a = D.th + k * Math.PI / 4; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + R * Math.cos(a), cy + R * Math.sin(a)); ctx.stroke(); }
    [.4, .72].forEach(f => { ctx.beginPath(); ctx.arc(cx, cy, R * f, 0, 7); ctx.stroke(); });
    ctx.restore();
    // Glanz + goldener Rand
    ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI * 1.1, Math.PI * 1.45); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 4; ctx.stroke();
    const rim = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R); rim.addColorStop(0, '#F3D98A'); rim.addColorStop(.5, '#B8923F'); rim.addColorStop(1, '#E8C468');
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.strokeStyle = rim; ctx.lineWidth = 7; ctx.stroke();
    // Achse
    ctx.beginPath(); ctx.arc(cx, cy, 9, 0, 7); ctx.fillStyle = rim; ctx.fill();
    if (D.out) { const o = D.out; ball(o, o.x, o.y, r * (o.grow || 1), o.open || 0); }
  }
  function phys(swirl) {
    const g = 0.35;
    balls.forEach(b => {
      if (b === D.out) return;
      b.vy += g; if (swirl) { b.vx += (Math.random() - .5) * swirl; b.vy += (Math.random() - .5) * swirl; }
      b.x += b.vx; b.y += b.vy; b.vx *= .985; b.vy *= .985; b.rot += b.vx * .05;
      const dx = b.x - cx, dy = b.y - cy, d = Math.hypot(dx, dy), lim = R - r - 4;
      if (d > lim) { const nx = dx / d, ny = dy / d; b.x = cx + nx * lim; b.y = cy + ny * lim; const vn = b.vx * nx + b.vy * ny; if (vn > 0) { b.vx -= 1.5 * vn * nx; b.vy -= 1.5 * vn * ny; }
        // Mitnahme durch die drehende Trommel (tangential)
        const tv = D.om * R; b.vx += (-ny * tv - b.vx) * .25 * (swirl ? 1 : .2); b.vy += (nx * tv - b.vy) * .25 * (swirl ? 1 : .2); }
    });
    for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
      const a = balls[i], b = balls[j]; if (a === D.out || b === D.out) continue;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, m = 2 * r - d;
      if (m > 0) { const nx = dx / d, ny = dy / d; a.x -= nx * m / 2; a.y -= ny * m / 2; b.x += nx * m / 2; b.y += ny * m / 2; const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (rv < 0) { const k = -rv * .9; a.vx -= k * nx / 2; a.vy -= k * ny / 2; b.vx += k * nx / 2; b.vy += k * ny / 2; } }
    }
  }
  for (let k = 0; k < 220; k++) phys(0);
  balls.forEach(b => { b.vx = 0; b.vy = 0; });
  draw();
  D.spin = (pickId, done) => {
    if (D.run) return; D.run = true; D.out = null;
    const t0 = performance.now(), T = 2600, sel = balls.find(b => b.id === pickId);
    const step = (now) => {
      const t = now - t0;
      if (t < T) { const e = t / T; D.om = 0.11 * Math.sin(Math.PI * Math.min(1, e * 1.15)); D.th += D.om; phys(1.2 * Math.sin(Math.PI * e)); draw(); D.raf = requestAnimationFrame(step); return; }
      D.om = 0;
      if (!D.out) { D.out = sel; sel.sx = sel.x; sel.sy = sel.y; sel.t1 = now; }
      const u = (now - sel.t1) / 1000;
      if (u < 0.35) { const k = u / .35; sel.x = sel.sx + (ex - sel.sx) * k; sel.y = sel.sy + (ey - sel.sy) * k * k; }
      else if (u < 1.25) { const k = (u - .35) / .9, e2 = 1 - (1 - k) * (1 - k), p = chute(e2); sel.x = p[0]; sel.y = p[1]; sel.rot += .25; }
      else if (u < 1.55) { sel.grow = 1 + (u - 1.25) / .3 * .5; }
      else if (u < 2.1) { sel.open = Math.min(1, (u - 1.55) / .55); }
      else { draw(); D.run = false; return done && done(); }
      for (let k = 0; k < 2; k++) phys(0);
      draw(); D.raf = requestAnimationFrame(step);
    };
    D.raf = requestAnimationFrame(step);
  };
  D.reset = () => { D.out = null; balls.forEach(b => { b.grow = 1; b.open = 0; }); };
  cv.__drum = D; return D;
}
function shade(hex, p) { const n = parseInt(hex.slice(1), 16), f = (c) => Math.max(0, Math.min(255, Math.round(c + c * p))); return 'rgb(' + f(n >> 16) + ',' + f((n >> 8) & 255) + ',' + f(n & 255) + ')'; }


// ---------------------------------------------------------------- Date-Roulette
// Kessel (Foto) bleibt stehen, das Rad dreht sich, die Kugel läuft gegenläufig und fällt in ein Fach.
const R_POCKETS = 37;
function spinRoulette() {
  const box = document.querySelector('.roul'); if (!box || box.__run) return;
  const pool = S.d.dates.filter(x => !x.done && dateMatch(x)); if (!pool.length) return;
  const pick = pool[Math.floor(Math.random() * pool.length)], col = DCOL[pick.io] || DCOL.drinnen;
  const rad = box.querySelector('.rad'), ball = box.querySelector('.rball'), glow = box.querySelector('.glow');
  const size = box.clientWidth, k = size / 490; // Maße beziehen sich auf das Originalbild (Ausschnitt 490 px um die Radmitte)
  const rTrack = 188 * k, rPocket = 124 * k, c0 = size / 2;
  box.__run = true; glow.classList.remove('on');
  if (S.ui.dateIdea) { S.ui.dateIdea = null; const dc = document.querySelector('.datecard'); if (dc) dc.remove(); }
  const T = 5200, td = 3900, w0 = box.__w || 0, W = w0 + 360 * 3 + Math.random() * 360;
  const pk = Math.floor(Math.random() * R_POCKETS), phi = pk * 360 / R_POCKETS; // Winkel des Fachs relativ zum Rad (0 = oben)
  const ew = (t) => 1 - Math.pow(1 - Math.min(1, t / T), 3), wAt = (t) => w0 + (W - w0) * ew(t);
  const b0 = box.__b == null ? 90 : box.__b, bTarget = wAt(td) + phi - 360 * 6; // gegen den Uhrzeigersinn, landet genau im Fach
  const eb = (u) => 1 - Math.pow(1 - u, 2.2);
  glow.style.background = 'conic-gradient(from ' + (phi - 360 / R_POCKETS / 2) + 'deg, ' + col + ' 0deg ' + (360 / R_POCKETS) + 'deg, transparent ' + (360 / R_POCKETS) + 'deg)';
  const place = (ang, r) => { const a = (ang - 90) * Math.PI / 180; ball.style.transform = 'translate(' + (c0 + r * Math.cos(a)).toFixed(1) + 'px,' + (c0 + r * Math.sin(a)).toFixed(1) + 'px)'; };
  const t0 = performance.now();
  const step = (now) => {
    const t = now - t0, w = wAt(t); rad.style.transform = 'rotate(' + w.toFixed(2) + 'deg)';
    let ba, br;
    if (t < td) { const u = t / td; ba = b0 + (bTarget - b0) * eb(u); const drop = Math.max(0, (u - 0.72) / 0.28); br = rTrack - (rTrack - rPocket) * drop + Math.abs(Math.sin(drop * Math.PI * 3)) * 7 * k * (1 - drop); }
    else { ba = w + phi; br = rPocket; }
    place(ba, br); box.__b = ba;
    if (t < T) return requestAnimationFrame(step);
    box.__w = W % 360; box.__b = (W + phi) % 360; rad.style.transform = 'rotate(' + box.__w + 'deg)'; place(box.__b, rPocket);
    glow.classList.add('on'); box.__run = false;
    setTimeout(() => { set('dateIdea', pick.id); setTimeout(() => { const c = document.querySelector('.datecard'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80); }, 500);
  };
  requestAnimationFrame(step);
}

// ---------------------------------------------------------------- Date-Glücksrad
const WHEEL_COL = ['#C4243B', '#F2B8C2', '#2A2422', '#E2B53A', '#2E5E45', '#E8687A', '#3C5577', '#FBF7F1'];
function wheelSVG(ds) {
  const n = ds.length, R = 140, cx = 150, cy = 150, a = 2 * Math.PI / n;
  let g = '';
  ds.forEach((x, i) => {
    const a0 = i * a - Math.PI / 2, a1 = a0 + a, col = WHEEL_COL[(i % (WHEEL_COL.length - (n % WHEEL_COL.length === 1 ? 1 : 0)))];
    const p = (an) => (cx + R * Math.cos(an)).toFixed(2) + ' ' + (cy + R * Math.sin(an)).toFixed(2);
    g += n === 1 ? '<circle cx="150" cy="150" r="140" fill="' + col + '"/>' : '<path d="M150 150 L' + p(a0) + ' A' + R + ' ' + R + ' 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + p(a1) + ' Z" fill="' + col + '" stroke="#fff" stroke-width="2"/>';
    const am = (a0 + a / 2) * 180 / Math.PI, light = ['#F2B8C2', '#E2B53A', '#FBF7F1'].includes(col), lab = x.title.length > 16 ? x.title.slice(0, 15) + '…' : x.title;
    const flip = ((am % 360) + 360) % 360 > 90 && ((am % 360) + 360) % 360 < 270;
    g += '<text x="' + (flip ? cx - 34 : cx + 34) + '" y="' + cy + '" text-anchor="' + (flip ? 'end' : 'start') + '" transform="rotate(' + (flip ? am + 180 : am).toFixed(2) + ' 150 150)" dominant-baseline="middle" font-size="' + (n > 10 ? 11 : 13) + '" font-weight="700" fill="' + (light ? '#2A2422' : '#fff') + '" font-family="Inter,system-ui,sans-serif">' + esc(lab) + '</text>';
  });
  return '<svg viewBox="0 0 300 300" width="100%" style="display:block">' + g + '<circle cx="150" cy="150" r="22" fill="#fff" stroke="#DCCFBF" stroke-width="2"/><text x="150" y="151" text-anchor="middle" dominant-baseline="middle" font-size="16">❤️</text></svg>';
}

// ---------------------------------------------------------------- Unterseiten
function viewSub() {
  const back = '<button class="back" data-a="sub" data-v="">‹ Start</button>';
  const s = S.sub;
  if (s === 'cook') return '<div class="stack">' + back + viewCook() + '</div>';
  if (s === 'dates') return '<div class="stack">' + back + viewDates() + '</div>';
  if (s === 'notes') return '<div class="stack">' + back + viewNotes() + '</div>';
  if (s === 'remind') return '<div class="stack">' + back + viewRemind() + '</div>';
  if (s === 'trips') return '<div class="stack">' + back + viewTrips() + '</div>';
  if (s === 'goals') return '<div class="stack">' + back + viewGoals() + '</div>';
  return viewStart();
}

const RCAT = { veggie: 'vegetarisch', fleisch: 'mit Fleisch' };
const rInfo = (r) => [r.min ? r.min + ' Min' : '', RCAT[r.cat] || '', r.info || ''].filter(Boolean).join(' · ');
const R_FILTERS = [['all', 'Alle'], ['fav', 'Nur Favoriten ❤️'], ['veggie', 'Vegetarisch'], ['fleisch', 'Mit Fleisch'], ['quick', 'Schnell (≤ 20 Min)']];
const rMatch = (r, f) => f === 'fav' ? !!r.fav : f === 'veggie' ? r.cat === 'veggie' : f === 'fleisch' ? r.cat === 'fleisch' : f === 'quick' ? (Number(r.min) || 99) <= 20 : true;
function viewCook() {
  const rs = S.d.recipes.slice().sort((a, b) => (b.fav ? 1 : 0) - (a.fav ? 1 : 0) || (a.title || '').localeCompare(b.title || ''));
  const pick = rs.find(r => r.id === S.ui.recipe), rf = S.ui.rFilter || 'all';
  let h = '<div class="h1">Kochbuch</div>';
  if (!S.settings.seedR) h += '<div class="card" style="background:var(--acc-soft);border-color:var(--acc)"><div style="font-size:16px;font-weight:800">Startpaket: 30 Alltagsrezepte</div><div class="small" style="margin:4px 0 10px">Schnell, gemischt vegetarisch und mit Fleisch, für 2 Personen. Danach ganz normal bearbeitbar.</div><button class="btn small" data-a="seedRecipes">Rezepte laden</button></div>';
  if (rs.length) {
    h += '<div class="card" style="padding:14px"><div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:12px">' + R_FILTERS.map(f => '<button class="chip' + (rf === f[0] ? ' on' : '') + '" data-a="rFilter" data-v="' + f[0] + '">' + f[1] + '</button>').join('') + '</div><button class="btn" data-a="randRecipe">Zufälliges Gericht</button></div>';
  }
  if (pick) h += '<div style="background:var(--acc-soft);border:2px solid var(--acc);border-radius:18px;padding:16px"><div class="kicker" style="color:var(--ink)">Heute gibt es</div><div style="font-size:22px;font-weight:800;margin-top:4px">' + (pick.fav ? '❤️ ' : '') + esc(pick.title) + '</div><div style="font-size:14px;margin-top:2px">' + esc(rInfo(pick)) + '</div>' +
    '<div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap">' + ((pick.ingredients || '').trim() ? '<button class="btn small" style="width:auto;padding:0 14px" data-a="toShop" data-id="' + pick.id + '">🛒 Zutaten auswählen</button>' : '') + '<button class="chip" data-a="editRecipe" data-id="' + pick.id + '">Rezept ansehen</button></div></div>';
  h += rs.length ? rs.map(r => '<div class="card rcard"><div class="row" style="gap:10px;align-items:flex-start"><button class="rmain" data-a="editRecipe" data-id="' + r.id + '"><span style="display:block;font-size:16px;font-weight:700">' + esc(r.title) + '</span><span class="small muted">' + esc(rInfo(r)) + '</span></button><button class="heart' + (r.fav ? ' on' : '') + '" data-a="rFav" data-id="' + r.id + '" aria-label="' + (r.fav ? 'Aus Favoriten entfernen' : 'Zu Favoriten') + '">' + (r.fav ? '❤️' : '♡') + '</button></div>' +
    ((r.ingredients || '').trim() ? '<button class="chip" style="margin-top:10px" data-a="toShop" data-id="' + r.id + '">🛒 Zutaten auf die Einkaufsliste</button>' : '') + '</div>').join('')
    : '<div class="empty">Noch keine Rezepte. Legt euer erstes an!</div>';
  return h + '<button class="btn-add" data-a="editRecipe">+ Rezept</button>';
}
const DCATS = [['draussen', 'Draußen'], ['drinnen', 'Drinnen'], ['kreativ', 'Kreativ'], ['jahreszeit', 'Jahreszeit'], ['zuhause', 'Zuhause']];
const D_FILTERS = DCATS.concat([['free', 'Kostenlos'], ['spontan', 'Ohne Buchen'], ['saison', 'Passt gerade']]);
const seasonNow = () => { const m = today().getMonth() + 1; return m === 12 || m <= 2 ? 'winter' : m <= 5 ? 'fruehling' : m <= 8 ? 'sommer' : 'herbst'; };
function dateMatch(x) {
  const f = S.ui.dFilter || {}, io = DCATS.map(c => c[0]).filter(k => f[k]);
  if (io.length && !io.includes(x.io || 'drinnen')) return false;
  if (f.free && !x.free) return false;
  if (f.spontan && x.book) return false;
  if (f.saison && x.season && x.season !== seasonNow()) return false;
  return true;
}
function wheelIdeas() {
  const pool = S.d.dates.filter(x => !x.done && dateMatch(x));
  let ids = (S.ui.wheelIds || []).filter(id => pool.some(x => x.id === id));
  if (!S.ui.wheelIds || ids.length < Math.min(12, pool.length)) { const sh = pool.slice().sort(() => Math.random() - 0.5); ids = sh.slice(0, 12).map(x => x.id); S.ui.wheelIds = ids; }
  return ids.map(id => pool.find(x => x.id === id)).filter(Boolean);
}
const dTags = (x) => [(DCATS.find(c => c[0] === (x.io || 'drinnen')) || DCATS[1])[1], x.free ? 'kostenlos' : '', x.book ? 'vorher buchen' : '', { winter: 'Winter', fruehling: 'Frühling', sommer: 'Sommer' }[x.season] || ''].filter(Boolean).join(' · ');
function viewDates() {
  const ds = S.d.dates, pick = ds.find(x => x.id === S.ui.dateIdea), f = S.ui.dFilter || {};
  let h = '<div class="h1">Date-Ideen</div>';
  if (!S.settings.seedD) h += '<div class="card" style="background:var(--acc-soft);border-color:var(--acc)"><div style="font-size:16px;font-weight:800">Startpaket: 56 Date-Ideen in Hamburg</div><div class="small" style="margin:4px 0 10px">Draußen, drinnen, zuhause und je nach Jahreszeit – danach ganz normal bearbeitbar.</div><button class="btn small" data-a="seedDates">Ideen laden</button></div>';
  if (ds.length) {
    const wds = S.d.dates.filter(x => !x.done && dateMatch(x));
    const dot = (k) => DCOL[k] ? '<i class="cdot" style="background:' + DCOL[k] + '"></i>' : k === 'free' ? '<i class="cdot free"></i>' : '';
    h += '<div class="card" style="padding:16px"><div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:6px">' + D_FILTERS.map(d => '<button class="chip' + (f[d[0]] ? ' on' : '') + '" data-a="dFilter" data-v="' + d[0] + '">' + dot(d[0]) + d[1] + '</button>').join('') + '</div>';
    if (wds.length >= 2) h += keepHTML('roul', '<div class="roul"><img class="kessel" src="' + A('roulette-kessel.jpg') + '" alt=""><div class="rad"><img src="' + A('roulette-rad.jpg') + '" alt=""><span class="glow"></span></div><span class="rball"></span></div>') + '<button class="btn" style="margin-top:12px" data-a="spinRoulette">Drehen</button><div class="small muted" style="text-align:center;margin-top:8px">' + wds.length + ' passende Ideen · Grafik: Freepik</div>';
    else if (wds.length === 1) h += '<div class="small muted">Nur eine Idee passt zu den Filtern: <b>' + esc(wds[0].title) + '</b></div>';
    else h += '<div class="small muted">Keine Idee passt zu diesen Filtern.</div>';
    h += '</div>';
  }
  if (pick) h += '<div class="datecard" style="border-color:' + (DCOL[pick.io] || DCOL.drinnen) + '"><div class="kicker" style="color:var(--ink)">Wie wär\'s mit</div><div style="font-size:22px;font-weight:800;margin-top:4px">' + esc(pick.title) + '</div><div style="font-size:14px;margin-top:2px">' + esc(pick.desc || '') + '</div><div class="small muted" style="margin-top:4px">' + esc(dTags(pick)) + '</div><button class="btn small" style="margin-top:12px" data-a="dateDone" data-id="' + pick.id + '">Haben wir gemacht ✓</button></div>';
  if (ds.length) {
    const open = S.ui.dList;
    h += '<button class="chip" data-a="dList">' + (open ? 'Liste ausblenden' : 'Alle Ideen anzeigen (' + ds.length + ')') + '</button>';
    if (open) h += ds.slice().sort((a, b) => (a.done ? 1 : 0) - (b.done ? 1 : 0) || (a.title || '').localeCompare(b.title || '')).map(x => '<button class="card" style="width:100%;text-align:left' + (x.done ? ';opacity:.6' : '') + '" data-a="editDate" data-id="' + x.id + '"><span style="display:block;font-size:16px;font-weight:700">' + (x.done ? '✓ ' : '') + esc(x.title) + '</span><span class="small muted">' + esc(x.desc || '') + '</span><span style="display:block;font-size:12px;margin-top:3px;color:var(--acc-txt)">' + esc(dTags(x)) + '</span></button>').join('');
  } else h += '<div class="empty">Noch keine Ideen gesammelt.</div>';
  return h + '<button class="btn-add" data-a="editDate">+ Idee</button>';
}
function viewNotes() {
  let h = '<div class="h1">Persönliche Notizen</div><div class="row small muted" style="gap:8px">' + ICON.lock + 'Nur du siehst diese Seite</div>';
  h += S.d.notes.length ? S.d.notes.map(n => '<button class="card" style="width:100%;text-align:left" data-a="editNote" data-id="' + n.id + '"><span style="display:block;font-size:16px;font-weight:700">' + esc(n.title) + '</span><span style="display:block;font-size:14px;color:#5E544D;margin-top:2px;line-height:1.45;white-space:pre-line">' + esc(n.text || '') + '</span></button>').join('') : '<div class="empty">Noch keine Notizen.</div>';
  h += '<button class="btn-add" data-a="editNote">+ Notiz</button>';
  h += '<div style="font-size:18px;font-weight:800;margin-top:22px">Wunschliste für ' + them() + '</div>';
  h += S.d.wishes.length ? S.d.wishes.map(n => '<button class="card" style="width:100%;text-align:left" data-a="editWish" data-id="' + n.id + '"><span style="display:block;font-size:16px;font-weight:700">' + esc(n.title) + '</span><span class="small muted">' + esc(n.note || '') + '</span></button>').join('') : '<div class="empty">Noch keine Geschenkideen.</div>';
  return h + '<button class="btn-add" data-a="editWish">+ Geschenkidee</button>';
}
function viewRemind() {
  const d = today(), st = S.settings, items = [];
  const tr = nextTrip(); if (tr) items.push({ t: 'Urlaub ' + tr.name, d: L.parseISO(tr.start), sub: 'trips' });
  if (st.together) { const n = L.nextOccurrence(st.together, d); items.push({ t: 'Jahrestag', d: n, note: (n.getFullYear() - L.parseISO(st.together).getFullYear()) + ' Jahre' }); }
  if (st.bdayF) items.push({ t: 'Geburtstag Fabian', d: L.nextOccurrence(st.bdayF, d) });
  if (st.bdayP) items.push({ t: 'Geburtstag Lena', d: L.nextOccurrence(st.bdayP, d) });
  S.d.reminders.forEach(r => { const x = L.parseISO(r.date); if (x && L.dayDiff(d, x) >= 0) items.push({ t: r.title, d: x, id: r.id }); });
  items.sort((a, b) => a.d - b.d);
  let h = '<div class="h1">Countdowns</div><div class="small muted">Besondere Tage, auf die ihr hinfiebert</div>';
  h += items.length ? items.map(i => '<button class="card row" style="width:100%;text-align:left;gap:14px" ' + (i.id ? 'data-a="editReminder" data-id="' + i.id + '"' : i.sub ? 'data-a="sub" data-v="' + i.sub + '"' : 'data-a="noop"') + '><span style="width:58px;height:58px;flex:none;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--acc);color:var(--acc-on)"><span style="font-size:22px;font-weight:800;line-height:1">' + L.dayDiff(d, i.d) + '</span><span style="font-size:11px;font-weight:700">Tage</span></span><span style="flex:1"><span style="display:block;font-size:16px;font-weight:700">' + esc(i.t) + '</span><span class="small muted">' + i.d.getDate() + '. ' + L.MON[i.d.getMonth()] + ' ' + i.d.getFullYear() + (i.note ? ' · ' + i.note : '') + '</span></span></button>').join('') : '<div class="empty">Noch keine Countdowns.</div>';
  h += '<button class="btn-add" data-a="editReminder">+ Countdown</button>';
  h += '<div style="font-size:18px;font-weight:800;margin-top:22px">Besondere Tage</div><div class="small muted">Könnt ihr jederzeit ändern</div><div class="card">' +
    [['together', 'Zusammen seit'], ['bdayF', 'Geburtstag Fabian'], ['bdayP', 'Geburtstag Lena']].map(([k, l]) => '<label class="row" style="justify-content:space-between;padding:8px 0;font-size:15px;font-weight:600">' + l + '<input type="date" data-setting="' + k + '" value="' + esc(st[k] || '') + '" style="font-size:16px;border:1px solid #DCCFBF;border-radius:10px;padding:8px 10px;min-height:40px;background:#FBF7F1"></label>').join('') + '</div>';
  h += '<div style="font-size:18px;font-weight:800;margin-top:22px">Zum Testen</div><div class="card stack"><div class="small muted">Tut so, als wäre heute ein anderer Tag – nur auf diesem Gerät. Praktisch, um Advent, Ostern oder Geburtstage vorab anzuschauen.</div>' +
    '<label class="field">Datum simulieren<input type="date" data-a="noop" id="simDate" value="' + esc(localStorage.getItem('tandem:simDate') || '') + '"></label><div class="row"><button class="btn small" data-a="simSet">Übernehmen</button><button class="btn small ghost" data-a="simReset">Zurück zu heute</button></div></div>';
  if (!isDemo) h += '<button class="btn ghost" style="margin-top:22px" data-a="logout">Abmelden</button>';
  return h;
}
function viewTrips() {
  const t = tISO(), all = S.d.trips.slice();
  const up = all.filter(x => (x.end || x.start || '') >= t).sort((a, b) => a.start < b.start ? -1 : 1);
  const past = all.filter(x => (x.end || x.start || '') < t).sort((a, b) => a.start > b.start ? -1 : 1);
  const cur = all.find(x => x.id === S.ui.trip) || up[0] || past[0];
  let h = '<div class="h1">Urlaube</div>';
  if (cur) {
    const isPast = (cur.end || cur.start) < t, days = L.dayDiff(today(), L.parseISO(cur.start));
    h += '<button style="width:100%;text-align:left;border:none;border-radius:20px;padding:18px;' + (isPast ? 'background:#EFE8DE;color:var(--ink)' : 'background:var(--acc);color:var(--acc-on)') + '" data-a="editTrip" data-id="' + cur.id + '"><span style="display:block;font-size:13px;opacity:.85">' + (isPast ? 'Im Archiv' : 'Geplanter Urlaub') + '</span><span style="display:block;font-size:30px;font-weight:800">' + esc(cur.name) + '</span><span style="display:block;font-size:14px;margin-top:2px">' + L.fmtDM(cur.start) + (cur.end ? ' – ' + L.fmtDM(cur.end) + cur.end.slice(0, 4) : '') + (!isPast && days >= 0 ? ' · noch ' + days + ' Tage' : '') + '</span><span style="display:block;font-size:12px;margin-top:6px;opacity:.8">Bearbeiten ›</span></button>';
    const info = (cur.info || '').split('\n').filter(x => x.trim());
    h += '<div class="card">' + (info.length ? info.map(l => { const i = l.indexOf(':'); return '<div class="row" style="justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--soft-line);font-size:15px"><span class="muted">' + esc(i > 0 ? l.slice(0, i) : '') + '</span><span style="font-weight:600;text-align:right">' + esc(i > 0 ? l.slice(i + 1).trim() : l) + '</span></div>'; }).join('') : '<div class="empty">Noch keine Infos – über „Bearbeiten“ eintragen.</div>') + '</div>';
    const pack = cur.pack || [];
    h += '<div style="font-size:18px;font-weight:800">Packliste</div><div class="notepad">' + pack.map((p, i) => '<button class="item" data-a="packToggle" data-id="' + cur.id + '" data-v="' + i + '"><span class="pbox" style="color:#3C5577">' + (p.done ? ICON.check : '') + '</span><span class="ptext ' + (p.done ? 'done' : '') + '">' + esc(p.t) + '</span></button>').join('') +
      '<form class="padd" data-form="packAdd" data-id="' + cur.id + '"><input name="t" data-keep="pack" placeholder="+ einpacken …" enterkeyhint="done"></form></div>';
  } else h += '<div class="empty">Noch kein Urlaub angelegt.</div>';
  if (up.length) h += '<div style="font-size:18px;font-weight:800;margin-top:10px">Geplante Urlaube</div>' + up.map(x => tripBtn(x, cur)).join('');
  h += '<button class="btn-add" data-a="editTrip">+ Urlaub hinzufügen</button>';
  if (past.length) h += '<div style="font-size:18px;font-weight:800;margin-top:10px">Archiv</div>' + past.map(x => tripBtn(x, cur)).join('');
  return h;
}
const tripBtn = (x, cur) => '<button data-a="pickTrip" data-id="' + x.id + '" style="width:100%;display:flex;justify-content:space-between;align-items:center;min-height:52px;padding:0 16px;border-radius:14px;font-size:16px;font-weight:700;' + (cur && x.id === cur.id ? 'border:none;background:var(--acc);color:var(--acc-on)' : 'border:1px solid var(--line);background:#fff;color:var(--ink)') + '"><span>' + esc(x.name) + '</span><span style="font-size:13px;opacity:.8">' + L.MS[L.parseISO(x.start).getMonth()] + ' ' + x.start.slice(0, 4) + '</span></button>';


// ---------------------------------------------------------------- Wiederholungen & Geburtstage
const BDAY = '#E2B53A', BDAY_BG = '#FCEFC2';
const nthOf = (d) => Math.ceil(d.getDate() / 7); // 1..5 (5 = letzter)
const nthTxt = (d) => { const n = nthOf(d); return 'Jeden ' + (n === 5 ? 'letzten' : n + '.') + ' ' + L.WDL[d.getDay()] + ' im Monat'; };
function occurs(e, d) {
  const b = L.parseISO(e.date); if (!b) return false;
  const k = L.iso(d), r = e.bday ? 'y' : (e.rep || '');
  if (k < e.date) return false;
  if (!r) return k === e.date;
  if (e.until && k > e.until) return false;
  if (r === 'w1' || r === 'w2') { const diff = L.dayDiff(b, d); return diff % (r === 'w2' ? 14 : 7) === 0; }
  if (r === 'm') return d.getDate() === b.getDate();
  if (r === 'nth') { if (d.getDay() !== b.getDay()) return false; const n = nthOf(b); return n === 5 ? L.addDays(d, 7).getMonth() !== d.getMonth() : nthOf(d) === n; }
  if (r === 'y') return d.getDate() === b.getDate() && d.getMonth() === b.getMonth();
  if (r === 'c') {
    const n = Math.max(1, Number(e.every) || 1), u = e.unit || 'w';
    if (u === 'd') return L.dayDiff(b, d) % n === 0;
    if (u === 'w') { const wd = (e.wdays && e.wdays.length) ? e.wdays : [b.getDay()]; if (!wd.includes(d.getDay())) return false; const mon = (x) => L.addDays(x, -((x.getDay() + 6) % 7)); return (L.dayDiff(mon(b), mon(d)) / 7) % n === 0; }
    if (u === 'm') { const md = (d.getFullYear() * 12 + d.getMonth()) - (b.getFullYear() * 12 + b.getMonth()); if (md % n) return false; if (e.mmode !== 'nth') return d.getDate() === b.getDate(); if (d.getDay() !== b.getDay()) return false; const k5 = nthOf(b); return k5 === 5 ? L.addDays(d, 7).getMonth() !== d.getMonth() : nthOf(d) === k5; }
    if (u === 'y') return (d.getFullYear() - b.getFullYear()) % n === 0 && d.getDate() === b.getDate() && d.getMonth() === b.getMonth();
  }
  return false;
}
const WDO = [1, 2, 3, 4, 5, 6, 0];
function repLabel(e) {
  if (e.bday) return '';
  const b = L.parseISO(e.date);
  if (e.rep === 'c' && b) {
    const n = Math.max(1, Number(e.every) || 1), u = e.unit || 'w';
    const name = { d: ['jeden Tag', 'alle ' + n + ' Tage'], w: ['jede Woche', 'alle ' + n + ' Wochen'], m: ['jeden Monat', 'alle ' + n + ' Monate'], y: ['jedes Jahr', 'alle ' + n + ' Jahre'] }[u][n === 1 ? 0 : 1];
    if (u === 'w') { const wd = (e.wdays && e.wdays.length) ? e.wdays : [b.getDay()]; return name + ' · ' + WDO.filter(x => wd.includes(x)).map(x => L.WD[x]).join(', '); }
    if (u === 'm') return name + (e.mmode === 'nth' ? ' · ' + nthTxt(b).replace('Jeden ', 'am ').replace(' im Monat', '') : ' · am ' + b.getDate() + '.');
    return name;
  }
  return { w1: 'jede Woche', w2: 'alle 2 Wochen', m: 'monatlich', nth: b ? nthTxt(b).replace('Jeden', 'jeden').replace(' im Monat', '') : '', y: 'jährlich' }[e.rep] || '';
}
function evInst(e, k) {
  const d = L.parseISO(k), b = L.parseISO(e.date);
  let sub = e.time || (e.bday ? '' : 'ganztägig');
  if (e.bday) { const age = d.getFullYear() - b.getFullYear(); sub = 'Geburtstag' + (age > 0 && b.getFullYear() > 1900 ? ' · wird ' + age : ''); }
  else { const r = repLabel(e); if (r) sub += ' · ' + r; }
  const dur = evDur(e), endK = dur ? L.iso(L.addDays(d, dur)) : k;
  if (dur) sub = 'bis ' + L.fmtShort(L.parseISO(endK)) + (e.time ? ' · ab ' + e.time : '') + (repLabel(e) ? ' · ' + repLabel(e) : '');
  return Object.assign({}, e, { date: k, endK, dur, sub, title: (e.bday ? '🎂 ' : '') + e.title });
}
const evDur = (e) => (!e.bday && e.end && e.end > e.date) ? L.dayDiff(L.parseISO(e.date), L.parseISO(e.end)) : 0;
function instOn(list, k) { const d = L.parseISO(k); return list.filter(e => occurs(e, d)).map(e => evInst(e, k)); }
// alle Termine, die an Tag k stattfinden (auch mehrtägige, die vorher angefangen haben)
function instCover(list, k) {
  const d = L.parseISO(k), out = [];
  list.forEach(e => { const dur = evDur(e); for (let i = 0; i <= dur; i++) { const st = L.addDays(d, -i); if (occurs(e, st)) { out.push(evInst(e, L.iso(st))); break; } } });
  return out;
}
function instRange(list, fromK, days) { const out = []; let d = L.parseISO(fromK); for (let i = 0; i < days; i++) { const k = L.iso(d); instOn(list, k).forEach(x => out.push(x)); d = L.addDays(d, 1); } return out; }
const evBar = (e) => e.bday ? BDAY : (COL[e.who] || COL.b);

// ---------------------------------------------------------------- Kalender
function viewCal() {
  const d0 = today(), t = tISO(), u = S.ui, flt = u.filter;
  const years = [d0.getFullYear() - 1, d0.getFullYear(), d0.getFullYear() + 1, d0.getFullYear() + 2];
  const hol = L.holidayMap(years);
  const keep = (e) => e.who === 'b' || flt === 'all' || (flt === 'me' ? e.who === S.who : e.who !== S.who);
  const evs = S.d.events.filter(keep);
  const evOn = (k) => instCover(evs, k).sort((a, b) => (b.bday ? 1 : 0) - (a.bday ? 1 : 0) || ((a.time || '') < (b.time || '') ? -1 : 1));
  const holRow = (k) => hol[k] ? [{ title: hol[k].name, time: hol[k].kind, hol: true }] : [];
  const evRow = (e) => '<button class="row" style="width:100%;border:none;padding:10px ' + (e.bday ? '10px;margin:4px 0;border-radius:12px;background:' + BDAY_BG : '0;background:none;border-bottom:1px solid var(--soft-line)') + ';text-align:left" ' + (e.hol ? 'data-a="noop"' : 'data-a="editEvent" data-id="' + e.id + '"') + '><span class="bar" style="background:' + (e.hol ? COL.h : evBar(e)) + '"></span><span style="flex:1"><span class="t15" style="display:block">' + esc(e.title) + '</span><span class="small muted">' + esc(e.when || '') + '</span></span></button>';
  let title, body = '';
  if (u.calView === 'week') {
    const mon = L.addDays(d0, -((d0.getDay() + 6) % 7) + u.calOff * 7), sun = L.addDays(mon, 6);
    title = mon.getDate() + '. ' + (mon.getMonth() === sun.getMonth() ? '' : L.MS[mon.getMonth()] + ' ') + '– ' + sun.getDate() + '. ' + L.MS[sun.getMonth()];
    body = '<div class="card" style="padding:4px 16px">' + Array.from({ length: 7 }, (_, i) => {
      const dt = L.addDays(mon, i), k = L.iso(dt), items = holRow(k).concat(evOn(k)), cls = k === t ? 'today' : hol[k] ? 'hol' : '';
      return '<div class="row" style="gap:14px;padding:12px 0;border-bottom:1px solid var(--soft-line);align-items:flex-start"><button class="wdlabel ' + cls + '" style="border:none" data-a="newEvent" data-v="' + k + '"><div style="font-size:12px;font-weight:700">' + L.WD[dt.getDay()] + '</div><div style="font-size:20px;font-weight:800">' + dt.getDate() + '</div></button><div style="flex:1;display:flex;flex-direction:column;gap:8px;justify-content:center;min-height:48px">' +
        (items.length ? items.map(e => '<button class="row" style="gap:10px;border:none;text-align:left;' + (e.bday ? 'background:' + BDAY_BG + ';padding:6px 10px;border-radius:12px' : 'background:none;padding:0') + '" ' + (e.hol ? 'data-a="noop"' : 'data-a="editEvent" data-id="' + e.id + '"') + '><span class="bar" style="height:30px;background:' + (e.hol ? COL.h : evBar(e)) + '"></span><span><span class="t15" style="display:block">' + esc(e.title) + '</span><span class="small muted">' + esc(e.hol ? e.time : e.sub) + '</span></span></button>').join('') : '<div style="font-size:14px;color:#9A8F87">Nichts geplant</div>') + '</div></div>';
    }).join('') + '</div>';
  } else {
    const first = new Date(d0.getFullYear(), d0.getMonth() + u.calOff, 1), y = first.getFullYear(), mo = first.getMonth();
    title = L.MON[mo] + ' ' + y;
    const lead = (first.getDay() + 6) % 7, dim = new Date(y, mo + 1, 0).getDate();
    const gStart = L.addDays(first, -lead), weeks = Math.ceil((lead + dim) / 7), LANES = 4;
    let grid = '';
    for (let w = 0; w < weeks; w++) {
      const ws = L.addDays(gStart, w * 7), wk = [];
      // Abschnitte dieser Woche sammeln
      const segs = [];
      for (let c = 0; c < 7; c++) { const k = L.iso(L.addDays(ws, c)); if (hol[k]) segs.push({ c0: c, c1: c, title: hol[k].name, hol: true }); }
      const seen = {};
      for (let c = 0; c < 7; c++) {
        const k = L.iso(L.addDays(ws, c));
        evOn(k).forEach(e => { const key = e.id + '|' + e.date; if (seen[key]) return; seen[key] = 1; const s0 = Math.max(0, L.dayDiff(ws, L.parseISO(e.date))), s1 = Math.min(6, L.dayDiff(ws, L.parseISO(e.endK))); segs.push({ c0: s0, c1: s1, e }); });
      }
      segs.sort((a, b) => a.c0 - b.c0 || (b.c1 - b.c0) - (a.c1 - a.c0) || ((a.e && a.e.bday) ? -1 : 0));
      const lanes = [], more = [0, 0, 0, 0, 0, 0, 0];
      let bars = '';
      segs.forEach(sg => {
        let l = 0; while (l < LANES && lanes[l] && lanes[l].some(x => !(sg.c1 < x[0] || sg.c0 > x[1]))) l++;
        if (l >= LANES) { for (let c = sg.c0; c <= sg.c1; c++) more[c]++; return; }
        (lanes[l] = lanes[l] || []).push([sg.c0, sg.c1]);
        const e = sg.e, bg = sg.hol ? COL.h : e.bday ? BDAY : evBar(e), fg = sg.hol ? '#fff' : (e.bday || e.who === 'p') ? '#2A2422' : '#fff';
        const contL = e && L.parseISO(e.date) < ws, contR = e && L.parseISO(e.endK) > L.addDays(ws, 6);
        bars += '<' + (sg.hol ? 'span' : 'button data-a="editEvent" data-id="' + e.id + '"') + ' class="mbar" style="grid-row:' + (l + 2) + ';grid-column:' + (sg.c0 + 1) + ' / ' + (sg.c1 + 2) + ';background:' + bg + ';color:' + fg + ';border-radius:' + (contL ? '0' : '4px') + ' ' + (contR ? '0 0' : '4px 4px') + ' ' + (contL ? '0' : '4px') + '">' + esc(sg.hol ? sg.title : e.title) + '</' + (sg.hol ? 'span' : 'button') + '>';
      });
      let days = '';
      for (let c = 0; c < 7; c++) {
        const dt = L.addDays(ws, c), k = L.iso(dt), inM = dt.getMonth() === mo, cls = k === t ? 'today' : hol[k] ? 'hol' : '';
        const bd = inM && evOn(k).some(e => e.bday);
        days += '<button class="mday' + (inM ? '' : ' out') + '" data-a="newEvent" data-v="' + k + '" style="grid-column:' + (c + 1) + (bd ? ';background:' + BDAY_BG : '') + '"><span class="n ' + (inM ? cls : '') + '">' + dt.getDate() + '</span>' + (more[c] ? '<span class="more">+' + more[c] + '</span>' : '') + '</button>';
      }
      grid += '<div class="mweek" style="grid-template-rows:28px repeat(' + Math.max(2, lanes.length) + ',17px)">' + days + bars + '</div>';
    }
    body = '<div class="card" style="padding:12px"><div class="calhead"><div>Mo</div><div>Di</div><div>Mi</div><div>Do</div><div>Fr</div><div>Sa</div><div>So</div></div><div class="mgrid">' + grid + '</div></div>' +
      '<div class="legend"><span><i style="background:#C4243B"></i>Fabian</span><span><i style="background:#F2B8C2"></i>Lena</span><span><i style="background:#2A2422"></i>Gemeinsam</span><span><i style="background:#2E5E45"></i>Feiertag</span><span><i style="background:' + BDAY + '"></i>Geburtstag</span></div>';
    const from = u.calOff === 0 ? t : L.iso(first), mk = y + '-' + L.pad(mo + 1);
    const list = [];
    Object.keys(hol).filter(k => k.slice(0, 7) === mk && k >= from).forEach(k => list.push({ k, title: hol[k].name, when: L.fmtShort(L.parseISO(k)) + ' · ' + hol[k].kind, hol: true }));
    const endK = L.iso(new Date(y, mo + 1, 0));
    instRange(evs, from, L.dayDiff(L.parseISO(from), L.parseISO(endK)) + 1).filter(e => !e.bday).forEach(e => list.push(Object.assign({ k: e.date + (e.bday ? '' : (e.time || '~')) }, e, { when: (e.date === t ? 'Heute' : L.fmtShort(L.parseISO(e.date))) + (e.sub && e.sub !== 'ganztägig' ? ' · ' + e.sub : '') })));
    list.sort((a, b) => a.k < b.k ? -1 : 1);
    body += '<div class="card" style="padding:4px 16px">' + (list.length ? list.map(evRow).join('') : '<div class="empty" style="padding:12px 0">Noch keine Termine in diesem Monat</div>') + '</div>';
    const bds = instRange(evs.filter(e => e.bday), L.iso(first), new Date(y, mo + 1, 0).getDate());
    body += '<div class="card" style="padding:14px 16px;background:' + BDAY_BG + '"><div style="font-size:16px;font-weight:800;margin-bottom:6px">🎂 Geburtstage im ' + L.MON[mo] + '</div>' +
      (bds.length ? bds.map(e => '<button class="row" data-a="editEvent" data-id="' + e.id + '" style="width:100%;background:none;border:none;padding:8px 0;text-align:left;gap:12px' + (e.date < t ? ';opacity:.55' : '') + '"><span style="min-width:44px;font-weight:800;font-size:15px">' + L.parseISO(e.date).getDate() + '. ' + L.MS[mo] + '</span><span style="flex:1"><span class="t15" style="display:block">' + esc(e.title.replace('🎂 ', '')) + '</span><span class="small muted">' + (e.date === t ? 'Heute! · ' : '') + esc(e.sub.replace('Geburtstag · ', '').replace('Geburtstag', '')) + '</span></span></button>').join('')
        : '<div class="small muted">Keine Geburtstage in diesem Monat.</div>') + '</div>';
  }
  const fl = [['all', 'Alle'], ['me', 'Meine'], ['other', them() + 's']];
  return '<div class="stack"><div class="row" style="justify-content:space-between"><button class="circle-btn" data-a="calNav" data-v="-1" aria-label="Zurück">‹</button><div class="fell" style="font-size:24px;text-align:center">' + title + '</div><button class="circle-btn" data-a="calNav" data-v="1" aria-label="Weiter">›</button></div>' +
    '<div class="row" style="gap:10px"><div class="seg" style="flex:1"><button class="' + (u.calView !== 'week' ? 'on' : '') + '" data-a="calView" data-v="month">Monat</button><button class="' + (u.calView === 'week' ? 'on' : '') + '" data-a="calView" data-v="week">Woche</button></div><button class="btn small" data-a="newEvent" data-v="' + t + '">+ Termin</button></div>' +
    '<div class="row" style="gap:8px;flex-wrap:wrap"><span class="small muted" style="font-weight:600">Zeigen:</span>' + fl.map(f => '<button class="chip ' + (flt === f[0] ? 'on' : '') + '" data-a="calFilter" data-v="' + f[0] + '">' + f[1] + '</button>').join('') +
    (u.calOff ? '<button class="chip" style="margin-left:auto;background:none;color:var(--acc-txt)" data-a="calToday">Heute</button>' : '') + '</div>' + body + '</div>';
}

// ---------------------------------------------------------------- Listen
function viewList() {
  const u = S.ui, t = tISO();
  let h = '<div class="stack"><div class="seg"><button class="' + (u.listTab === 'todo' ? 'on' : '') + '" data-a="listTab" data-v="todo">To-Dos und Erinnerungen</button><button class="' + (u.listTab === 'shop' ? 'on' : '') + '" data-a="listTab" data-v="shop">Einkauf</button></div>';
  if (u.listTab === 'todo') {
    const todos = S.d.todos.slice().sort((a, b) => (a.done - b.done) || ((a.due || '9') < (b.due || '9') ? -1 : 1));
    const lbl = (w) => w === 'b' ? 'Gemeinsam' : w === S.who ? 'Für dich' : 'Für ' + NAME[w];
    const ring = (w) => w === 'f' ? '#E8687A' : w === 'p' ? '#F2B8C2' : 'rgba(244,241,234,.7)';
    h += '<div class="board">' + (todos.length ? todos.map(x => '<div class="item"><button class="cbox ' + (x.done ? 'on' : '') + '" style="color:#F4F1EA" data-a="todoToggle" data-id="' + x.id + '" aria-label="abhaken">' + (x.done ? ICON.check : '') + '</button><button style="flex:1;display:flex;flex-direction:column;gap:2px;background:none;border:none;padding:0;text-align:left" data-a="editTodo" data-id="' + x.id + '"><span class="ctext ' + (x.done ? 'done' : '') + '">' + esc(x.title) + '</span><span class="cdue">' + (x.due ? (x.due === t ? 'Heute' : x.due < t && !x.done ? 'Überfällig · ' + L.fmtShort(L.parseISO(x.due)) : L.fmtShort(L.parseISO(x.due))) : 'ohne Datum') + '</span></button><span class="cchip" style="border-color:' + ring(x.who) + '">' + lbl(x.who) + '</span></div>').join('')
      : '<div class="ctext" style="padding:14px 0;opacity:.7">Alles erledigt!</div>') + '</div>';
    h += '<button class="btn-add" data-a="editTodo">+ To-Do oder Erinnerung</button>';
    if (todos.some(x => x.done)) h += '<button class="chip" data-a="clearTodos">Erledigte entfernen</button>';
  } else {
    const items = S.d.shop.slice().sort((a, b) => (a.done - b.done) || ((a.at || 0) - (b.at || 0)));
    const row = (x) => '<div class="item"><button class="pbtn" data-a="shopToggle" data-id="' + x.id + '"><span class="pbox" style="color:#3C5577">' + (x.done ? ICON.check : '') + '</span><span class="ptext ' + (x.done ? 'done' : '') + '">' + esc(x.title) + '</span></button><button class="pcat" data-a="shopCat" data-id="' + x.id + '" aria-label="Gang ändern">' + aisleName(x.cat || guessAisle(x.title)).split(' ')[0] + '</button><span style="width:8px;height:8px;flex:none;border-radius:4px;background:' + (COL[x.who] || COL.b) + '"></span></div>';
    const open = items.filter(x => !x.done), done = items.filter(x => x.done);
    let body = '';
    AISLES.forEach(a => { const its = open.filter(x => (x.cat || guessAisle(x.title)) === a[0]); if (its.length) body += '<div class="aisle">' + a[1].replace(/^\S+ /, '') + '</div>' + its.map(row).join(''); });
    if (done.length) body += '<div class="aisle">Erledigt</div>' + done.map(row).join('');
    h += '<div class="notepad"><div class="ttl">Einkaufszettel</div>' + body +
      '<form class="padd" data-form="shopAdd"><input name="t" data-keep="shop" placeholder="+ aufschreiben …" enterkeyhint="done" autocomplete="off"><button class="chip" type="submit">+</button></form></div>';
    if (items.some(x => x.done)) h += '<button class="chip" data-a="clearShop">Erledigte entfernen</button>';
  }
  return h + '</div>';
}

// ---------------------------------------------------------------- Geld
function viewMoney() {
  const d0 = today(), md = new Date(d0.getFullYear(), d0.getMonth() + S.ui.mOff, 1), mk = md.getFullYear() + '-' + L.pad(md.getMonth() + 1);
  const shared = S.d.expenses, fixed = S.d.fixed, res = L.settle(shared, fixed, mk);
  const priv = S.d.pexpenses.filter(e => (e.date || '').slice(0, 7) === mk);
  const privSum = priv.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const settleTxt = !res.payer || res.diff === 0 ? 'Alles ausgeglichen' : (res.payer === S.who ? 'Du überweist ' + NAME[other()] + ' ' + L.euro(res.diff) : NAME[res.payer] + ' überweist dir ' + L.euro(res.diff));
  const entries = shared.filter(e => (e.date || '').slice(0, 7) === mk).map(e => Object.assign({ kind: 'shared' }, e)).concat(priv.map(e => Object.assign({ kind: 'priv' }, e))).sort((a, b) => a.date > b.date ? -1 : 1);
  let h = '<div class="money stack"><div class="row" style="justify-content:space-between"><button class="circle-btn" data-a="mNav" data-v="-1" aria-label="Vorheriger Monat">‹</button><div style="text-align:center"><div style="font-size:13px;letter-spacing:2px;text-transform:uppercase" class="lbl">Kassenbuch</div><div style="font-size:24px">' + L.MON[md.getMonth()] + ' ' + md.getFullYear() + '</div></div><button class="circle-btn" data-a="mNav" data-v="1" aria-label="Nächster Monat">›</button></div>';
  h += '<div class="box" style="border:2px solid rgba(244,241,234,.7)"><div class="lbl">Gemeinsam ausgegeben</div><div style="font-size:34px">' + L.euro(res.total) + '</div><div class="row lbl" style="gap:16px;flex-wrap:wrap;margin-top:6px"><span>Fabian zahlte ' + L.euro(res.paidF) + '</span><span>Lena zahlte ' + L.euro(res.paidP) + '</span></div></div>';
  h += '<div class="grid2"><div class="box"><div class="lbl">Abrechnung</div><div style="font-size:16px;margin-top:4px;line-height:1.35">' + settleTxt + '</div></div><div class="box"><div class="lbl">Deine privaten Ausgaben</div><div style="font-size:22px;margin-top:4px">' + L.euro(privSum) + '</div><div class="lbl" style="font-size:12px">nur für dich sichtbar</div></div></div>';
  h += '<div class="box"><div style="font-size:16px;margin-bottom:6px">Fixkosten · automatisch jeden Monat</div>' + (fixed.length ? fixed.map(f => '<button class="row-e" data-a="editFixed" data-id="' + f.id + '"><span style="flex:1">' + esc(f.title) + '<span class="lbl" style="font-size:12px"> · ' + NAME[f.paidBy] + '</span></span><span>' + L.euro(f.amount) + '</span></button>').join('') : '<div class="lbl">Noch keine Fixkosten.</div>') +
    '<button class="chalk-add" style="margin-top:10px;min-height:44px;font-size:15px" data-a="editFixed">+ Fixkosten</button></div>';
  h += '<div class="box"><div style="font-size:16px;margin-bottom:6px">Ausgaben im ' + L.MON[md.getMonth()] + '</div>' + (entries.length ? entries.map(e => '<button class="row-e" data-a="editExpense" data-id="' + e.id + '" data-v="' + e.kind + '"><span style="width:5px;height:30px;border-radius:3px;background:' + (e.kind === 'priv' ? '#9A8F87' : COL[e.paidBy]) + '"></span><span style="flex:1"><span style="display:block">' + esc(e.desc || 'Ausgabe') + '</span><span class="lbl" style="font-size:12px">' + (e.kind === 'priv' ? 'Privat' : 'Geteilt · ' + NAME[e.paidBy]) + ' · ' + L.fmtDM(e.date) + '</span></span><span>' + L.euro(e.amount) + '</span></button>').join('') : '<div class="lbl">Noch keine Ausgaben in diesem Monat.</div>') + '</div>';
  return h + '<button class="chalk-add" data-a="editExpense">+ Ausgabe eintragen</button></div>';
}

// ---------------------------------------------------------------- Sport
function viewSport() {
  const st = S.settings, red = st.spRed || {}, conf = st.spConf || {}, names = Object.assign({ f: 'Goodie', b: 'Goodie', p: 'Goodie' }, st.goodieNames || {});
  const entries = S.d.sport, gs = L.goodieStatus(entries, red), streak = L.sportStreaks(entries, tISO()), edit = S.ui.spEdit;
  const cols = [['f', 'Fabian', '#C4243B'], ['b', 'Wir', '#2B3A55'], ['p', 'Lena', '#C76A80']];
  const total = (red.f || 0) + (red.b || 0) + (red.p || 0);
  // Goodie-Liste je Spalte (der Reihe nach, danach geht es von vorne los)
  const gl = (k) => { const l = (st.goodieList && st.goodieList[k]) || []; return l.length ? l : [names[k]]; };
  const gName = (k, i) => { const l = gl(k); return l[i % l.length]; };
  const tabs = '<div class="seg"><button class="' + (S.ui.spTab !== 'plan' ? 'on' : '') + '" data-a="spTab" data-v="list">Liste</button><button class="' + (S.ui.spTab === 'plan' ? 'on' : '') + '" data-a="spTab" data-v="plan">Trainingsplan' + (S.ui.train ? ' ●' : '') + '</button></div>';
  if (S.ui.spTab === 'plan') return '<div class="stack"><span class="fell" style="font-size:28px;margin-top:6px">Sport</span>' + tabs + (S.ui.exOpen ? viewExercise() : S.ui.train ? viewTrain() : viewPlan()) + '</div>';
  let h = '<div class="stack"><div class="row" style="justify-content:space-between;align-items:flex-start"><div style="min-width:0"><div class="row" style="gap:8px;flex-wrap:nowrap;margin-top:6px"><span class="fell" style="font-size:28px;white-space:nowrap">Sport</span><button class="chip ' + (edit ? 'on' : '') + '" data-a="spEdit">' + (edit ? 'Fertig' : 'Bearbeiten') + '</button><button class="qbtn' + (S.ui.spHelp ? ' on' : '') + '" data-a="spHelp" aria-label="Regeln anzeigen">?</button></div></div>' +
    '<div class="counter"><div style="font-size:22px;font-weight:800;line-height:1;color:#2B3A55">' + total + '</div><div style="font-size:11px;font-weight:700;margin-top:3px" class="muted">Goodies<br>eingelöst</div></div></div>' + tabs;
  if (S.ui.train) h += '<button class="card" style="width:100%;text-align:left;background:var(--acc-soft);border-color:var(--acc)" data-a="spTab" data-v="plan"><b>Training läuft</b> <span class="small">– weitermachen ›</span></button>';
  if (S.ui.spHelp) h += '<div class="card" style="font-size:14px;line-height:1.5"><div style="font-size:15px;font-weight:800;margin-bottom:6px">So funktioniert die Sport-Liste</div>' +
    '<div>🎁 <b>Goodies:</b> Alle 5 Einträge gibt es ein Goodie vom anderen. Die Punkte oben in jeder Spalte zeigen, wie weit ihr seid.</div>' +
    '<div style="margin-top:6px">✅ <b>Einlösen:</b> Nur wer das Goodie bekommt, hakt es ab. Das „Wir“-Goodie zählt erst, wenn ihr beide bestätigt habt.</div>' +
    '<div style="margin-top:6px">🔥 <b>Flamme:</b> Mindestens 2× Sport pro Woche, allein oder gemeinsam. Die „Wir“-Flamme gibt es, wenn ihr beide es geschafft habt.</div>' +
    '<div style="margin-top:6px">📝 <b>Bearbeiten:</b> Goodies festlegen (auch mehrere hintereinander) und Einträge löschen.</div>' +
    '<button class="chip" style="margin-top:10px" data-a="spHelp">Schließen</button></div>';
  h += '<button class="btn" data-a="addSport">+ Training eintragen</button>';
  if (edit) h += '<div class="card stack"><div style="font-size:15px;font-weight:700">Goodies benennen</div>' + '<div class="small muted">Eine Zeile pro Goodie, in der Reihenfolge, in der sie kommen sollen. Nach dem letzten geht es wieder von vorne los.</div>' + cols.map(c => { const l = gl(c[0]).filter(x => x !== 'Goodie'); return '<label class="field" style="color:' + c[2] + '">Goodies für ' + (c[0] === 'b' ? 'uns beide' : c[1]) + '<textarea data-goodies="' + c[0] + '" rows="3" style="min-height:84px" placeholder="Kochen für dich&#10;Massage&#10;Kino">' + esc(l.join('\n')) + '</textarea></label>'; }).join('') + '<div class="small muted">Einträge löschen: auf das × neben dem Eintrag tippen.</div></div>';
  h += '<div class="sheetp">' + cols.map(([k, n, c]) => {
    const g = gs[k], list = entries.filter(e => e.col === k).sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0), N = list.length;
    let goodie;
    if (g.open > 0) {
      let label, active;
      if (k === 'b') { const mineC = conf[S.who], otherC = conf[other()]; label = mineC ? 'warte auf ' + them() : otherC ? them() + ' hat bestätigt' : 'eingelöst? bestätigen'; active = !mineC; }
      else { active = k === S.who; label = active ? 'erhalten? abhaken' : 'du schuldest ' + NAME[k]; }
      goodie = '<div style="display:flex;flex-direction:column;align-items:stretch;width:100%"><button class="gbtn" data-a="redeem" data-v="' + k + '" style="' + (active ? 'border:none;background:' + c + ';color:#fff' : 'border:1.5px dashed ' + c + ';background:transparent;color:' + c) + '"><span style="display:block;font-size:10px;font-weight:700;line-height:1.25;opacity:.9">' + label + '</span><span style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:12px;font-weight:800;line-height:1.3;margin-top:2px;overflow-wrap:anywhere">' + esc(gName(k, red[k] || 0)) + (g.open > 1 ? ' (+' + (g.open - 1) + ')' : '') + '</span></button>' + '<div style="font-size:10px;font-weight:700;text-align:center;margin-top:4px;color:' + c + '">danach: ' + esc(gName(k, g.earned)) + '</div></div>';
    } else goodie = '<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:2px;padding:0 4px;text-align:center;color:' + c + '"><span style="font-size:11px;font-weight:700;line-height:1.3">Goodie in ' + g.until + '× Training</span><span style="font-family:Caveat,cursive;font-size:17px;font-weight:700;line-height:1.15;padding:0 4px 2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;max-width:100%;box-sizing:border-box;hyphens:auto">' + esc(gName(k, g.earned)) + '</span></div>';
    const sk = streak[k];
    return '<div class="spcol"><div class="sphead"><div class="fell" style="font-size:19px;color:' + c + '">' + n + '</div><div style="display:flex;gap:4px">' + [0, 1, 2, 3, 4].map(i => '<span style="width:9px;height:9px;border-radius:5px;border:1.5px solid ' + c + ';background:' + (i < g.prog ? c : 'transparent') + '"></span>').join('') + '</div></div>' +
      '<div class="spgoodie">' + goodie + '</div><div class="spstreak" style="color:' + (sk ? '#C9661A' : '#9A8F87') + '">' + ICON.flame(sk ? '#F5B83D' : 'none') + (sk ? sk + (sk === 1 ? ' Woche' : ' Wochen') : 'noch kein Streak') + '</div>' +
      (N ? list.map((e, j) => '<div class="spentry"><span class="p">' + esc(e.place) + '</span><span style="font-size:11px" class="muted">' + L.fmtDM(e.date) + ((N - j) % 5 === 0 ? ' · Goodie' : '') + '</span>' + (edit ? '<button class="spdel" data-a="delSport" data-id="' + e.id + '" aria-label="Eintrag löschen">×</button>' : '') + '</div>').join('') : '<div class="spentry"><span style="font-family:Caveat,cursive;font-size:18px;color:#9A8F87">noch leer</span></div>') + '</div>';
  }).join('') + '</div></div>';
  return h;
}

// ---------------------------------------------------------------- Trainingsplan
const exKey = (n) => (n || '').toLowerCase().replace(/\s+/g, ' ').trim();
const planOf = (w) => S.d.plans.find(p => p.id === w) || { id: w, owner: w, days: [] };
const exFind = (w, exId) => { for (const d of planOf(w).days) for (const x of (d.ex || [])) if (x.id === exId) return { day: d, ex: x }; return null; };
const fmtSet = (o) => { if (!o) return ''; const a = []; if (o.sets || o.reps) a.push((o.sets || '?') + '×' + (o.reps || '?')); if (o.weight !== '' && o.weight != null && Number(o.weight) > 0) a.push(fmtN(o.weight) + ' kg'); return a.join(' · '); };
const logsOf = (who, key) => S.d.trainlog.filter(l => l.who === who && l.key === key).sort((a, b) => (a.date + (a.at || 0)) < (b.date + (b.at || 0)) ? -1 : 1);
const lastLog = (who, key) => { const l = logsOf(who, key); return l[l.length - 1] || null; };
const rid = () => Math.random().toString(36).slice(2, 9);
function savePlan(days) { const w = S.who; return store.set('plans', w, { owner: w, days, updated: Date.now() }); }
function cloneDays() { return JSON.parse(JSON.stringify(planOf(S.who).days || [])); }

// Text aus der Notizen-App in Trainingstage und Übungen zerlegen
function parsePlan(text) {
  const days = []; let cur = null;
  const newDay = (name) => { cur = { id: rid(), name: name || 'Tag ' + String.fromCharCode(65 + days.length), ex: [] }; days.push(cur); };
  (text || '').split(/\r?\n/).forEach(raw => {
    let s = raw.replace(/^\s*(?:[-•*–·▪︎◦]|\d+[.)])\s*/, '').trim();
    if (!s) return;
    const sr = s.match(/(\d+)\s*[x×*]\s*(\d+(?:\s*[-–]\s*\d+)?)/i), kg = s.match(/(\d+(?:[.,]\d+)?)\s*(?:kg|kilo)\b/i);
    const isHead = /^#+\s*/.test(s) || (/:$/.test(s) && !sr && !kg) || (/^(tag|day|training|einheit)\s*[\w\d]{0,3}\b/i.test(s) && !sr && !kg);
    if (isHead) { newDay(s.replace(/^#+\s*/, '').replace(/:$/, '').trim()); return; }
    if (!cur) newDay('Tag A');
    let note = ''; const pm = s.match(/\(([^)]*)\)/); if (pm) { note = pm[1].trim(); s = s.replace(pm[0], ' '); }
    let name = s; if (sr) name = name.replace(sr[0], ' '); if (kg) name = name.replace(kg[0], ' ');
    name = name.replace(/\b(sätze|saetze|sets|wdh|wiederholungen|reps)\b/gi, ' ').replace(/[|:,;–-]+\s*$/g, '').replace(/^\s*[|:,;–-]+/, '').replace(/\s{2,}/g, ' ').trim();
    if (!name) return;
    cur.ex.push({ id: rid(), name, sets: sr ? Number(sr[1]) : '', reps: sr ? sr[2].replace(/\s/g, '') : '', weight: kg ? num(kg[1]) : '', note, link: '' });
  });
  return days.filter(d => d.ex.length || days.length === 1);
}

function sparkline(logs) {
  const pts = logs.filter(l => Number(l.weight) > 0); if (pts.length < 2) return '';
  const W = 300, H = 90, P = 8, ws = pts.map(l => Number(l.weight)), mn = Math.min(...ws), mx = Math.max(...ws), rg = mx - mn || 1;
  const xy = pts.map((l, i) => [P + i * (W - 2 * P) / (pts.length - 1), H - P - (Number(l.weight) - mn) / rg * (H - 2 * P)]);
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" style="display:block;margin-top:6px"><polyline fill="none" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="' + xy.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '"/>' +
    xy.map((p, i) => '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (ws[i] === mx ? 5 : 3) + '" fill="' + (ws[i] === mx ? '#E2B53A' : 'var(--acc)') + '"/>').join('') + '</svg>' +
    '<div class="row small muted" style="justify-content:space-between"><span>' + L.fmtDM(pts[0].date) + ' · ' + fmtN(ws[0]) + ' kg</span><span>🏆 ' + fmtN(mx) + ' kg</span></div>';
}

function viewPlan() {
  const ow = S.ui.planOwner || S.who, mine = ow === S.who, plan = planOf(ow), ed = mine && S.ui.planEdit;
  let h = '<div class="seg"><button class="' + (ow === 'f' ? 'on' : '') + '" data-a="planOwner" data-v="f">Plan Fabian</button><button class="' + (ow === 'p' ? 'on' : '') + '" data-a="planOwner" data-v="p">Plan Lena</button></div>';
  if (!mine) h += '<div class="small muted" style="text-align:center">Nur ansehen – bearbeiten kann nur ' + NAME[ow] + '.</div>';
  if (mine) h += '<div class="row" style="gap:8px;flex-wrap:wrap"><button class="chip ' + (ed ? 'on' : '') + '" data-a="planEdit">' + (ed ? 'Fertig' : 'Plan bearbeiten') + '</button><button class="chip" data-a="planImport">Aus Notiz einfügen</button></div>';
  if (!plan.days.length) return h + '<div class="empty">' + (mine ? 'Noch kein Plan. Kopier deine Notiz und tippe auf „Aus Notiz einfügen“ – oder leg einen Trainingstag an.' : NAME[ow] + ' hat noch keinen Plan angelegt.') + '</div>' + (mine ? '<button class="btn-add" data-a="dayEdit">+ Trainingstag</button>' : '');
  const thumbs = (exId) => S.d.exphotos.filter(p => p.ex === exId);
  plan.days.forEach((d, di) => {
    h += '<div class="card" style="padding:14px 16px"><div class="row" style="justify-content:space-between;gap:8px"><span style="font-size:18px;font-weight:800">' + esc(d.name) + '</span>' +
      (ed ? '<span class="row" style="gap:6px"><button class="mini" data-a="dayMove" data-id="' + d.id + '" data-v="-1"' + (di ? '' : ' disabled') + '>↑</button><button class="mini" data-a="dayMove" data-id="' + d.id + '" data-v="1"' + (di < plan.days.length - 1 ? '' : ' disabled') + '>↓</button><button class="mini" data-a="dayEdit" data-id="' + d.id + '">✎</button></span>'
        : mine && (d.ex || []).length ? '<button class="btn small" style="width:auto;padding:0 14px" data-a="trainStart" data-id="' + d.id + '">▶ Starten</button>' : '') + '</div>';
    h += (d.ex || []).map((x, xi) => { const ph = thumbs(x.id); return '<div class="exrow"><button class="exmain" data-a="exOpen" data-id="' + x.id + '">' + (ph.length ? '<img src="' + ph[0].data + '" alt="">' : '<span class="exnum">' + (xi + 1) + '</span>') + '<span style="flex:1;min-width:0"><span style="display:block;font-size:15px;font-weight:700">' + esc(x.name) + '</span><span class="small muted">' + esc(fmtSet(x) || 'ohne Vorgabe') + '</span></span><span class="muted">›</span></button>' +
      (ed ? '<span class="row" style="gap:4px"><button class="mini" data-a="exMove" data-id="' + x.id + '" data-v="-1">↑</button><button class="mini" data-a="exMove" data-id="' + x.id + '" data-v="1">↓</button></span>' : '') + '</div>'; }).join('');
    if (ed) h += '<button class="chip" style="margin-top:10px" data-a="exEdit" data-v="' + d.id + '">+ Übung</button>';
    h += '</div>';
  });
  if (ed) h += '<button class="btn-add" data-a="dayEdit">+ Trainingstag</button>';
  return h;
}

function viewExercise() {
  const ow = S.ui.planOwner || S.who, f = exFind(ow, S.ui.exOpen); if (!f) { S.ui.exOpen = null; return viewPlan(); }
  const x = f.ex, mine = ow === S.who, ph = S.d.exphotos.filter(p => p.ex === x.id).sort((a, b) => (a.at || 0) - (b.at || 0)), key = exKey(x.name);
  let h = '<button class="back" data-a="exClose">‹ ' + esc(f.day.name) + '</button><div class="h1" style="margin-top:-4px">' + esc(x.name) + '</div>';
  h += '<div class="card"><div class="row" style="gap:18px;flex-wrap:wrap"><span><span class="small muted" style="display:block">Vorgabe</span><b style="font-size:17px">' + esc(fmtSet(x) || '–') + '</b></span>' + (x.link ? '<a class="chip" href="' + esc(x.link) + '" target="_blank" rel="noopener">▶ Video ansehen</a>' : '') + '</div>' + (x.note ? '<div style="margin-top:10px;font-size:15px;line-height:1.45;white-space:pre-line">' + esc(x.note) + '</div>' : '') + '</div>';
  h += '<div style="font-size:16px;font-weight:800;margin-top:4px">Ausführung</div>';
  h += ph.length ? '<div class="exgal">' + ph.map(p => '<span class="exph"><button data-a="lightbox" data-id="' + p.id + '"><img src="' + p.data + '" alt="Ausführung"></button>' + (mine ? '<button class="exdel" data-a="exPhotoDel" data-id="' + p.id + '" aria-label="Foto löschen">×</button>' : '') + '</span>').join('') + '</div>' : '<div class="small muted">' + (mine ? 'Noch keine Fotos. Lade Bilder hoch, die zeigen, wie die Übung geht.' : 'Noch keine Fotos.') + '</div>';
  if (mine) h += '<button class="chip" data-a="exPhotoAdd" data-id="' + x.id + '">+ Fotos hinzufügen</button>';
  ['f', 'p'].forEach(w => {
    const lg = logsOf(w, key); if (!lg.length) return;
    const last = lg.slice(-6).reverse();
    h += '<div class="card"><div style="font-size:16px;font-weight:800;color:' + (w === 'p' ? '#C76A80' : COL[w]) + '">Verlauf ' + NAME[w] + '</div>' + sparkline(lg) +
      '<div style="margin-top:8px">' + last.map(l => '<div class="row" style="justify-content:space-between;padding:6px 0;border-top:1px solid var(--soft-line);font-size:14px"><span class="muted">' + L.fmtDM(l.date) + (l.together ? ' · zusammen' : '') + '</span><b>' + esc(fmtSet(l)) + '</b></div>').join('') + '</div></div>';
  });
  if (mine) h += '<button class="btn ghost" data-a="exEdit" data-id="' + x.id + '">Übung bearbeiten</button>';
  return h;
}

function viewTrain() {
  const T = S.ui.train, plan = planOf(S.who), d = plan.days.find(x => x.id === T.day); if (!d) { S.ui.train = null; return viewPlan(); }
  const pa = other();
  let h = '<div class="row" style="justify-content:space-between"><div><div class="kicker">Training läuft</div><div class="h1" style="margin:2px 0 0">' + esc(d.name) + '</div></div><button class="chip" data-a="trainCancel">Abbrechen</button></div>';
  h += '<div class="small muted">Hak ab, was du gemacht hast. Mit „+ ' + NAME[pa] + '“ trägst du ' + NAME[pa] + 's Werte dazu ein – dann zählt es als gemeinsames Training.</div>';
  const inp = (exId, w, f, v, ph) => '<label class="tin"><span>' + ph + '</span><input inputmode="decimal" data-tr="' + exId + '|' + w + '|' + f + '" value="' + esc(v == null ? '' : String(v)) + '"></label>';
  (d.ex || []).forEach(x => {
    const r = T.rows[x.id], key = exKey(x.name), lm = lastLog(S.who, key), lp = lastLog(pa, key);
    h += '<div class="card tcard' + (r.done ? ' done' : '') + '"><div class="row" style="gap:12px"><button class="cbig' + (r.done ? ' on' : '') + '" data-a="trainDone" data-id="' + x.id + '" aria-label="erledigt">' + (r.done ? ICON.check : '') + '</button><button style="flex:1;text-align:left;background:none;border:none;padding:0" data-a="exOpen" data-id="' + x.id + '"><span style="display:block;font-size:16px;font-weight:800">' + esc(x.name) + '</span><span class="small muted">' + (lm ? 'Letztes Mal: ' + esc(fmtSet(lm)) : 'Vorgabe: ' + esc(fmtSet(x) || '–')) + '</span></button></div>' +
      '<div class="trow"><span class="tw" style="color:' + (S.who === 'p' ? '#C76A80' : COL[S.who]) + '">' + me() + '</span>' + inp(x.id, 'me', 'sets', r.me.sets, 'Sätze') + inp(x.id, 'me', 'reps', r.me.reps, 'Wdh') + inp(x.id, 'me', 'weight', r.me.weight, 'kg') + '</div>' +
      (r.pa ? '<div class="trow"><span class="tw" style="color:' + (pa === 'p' ? '#C76A80' : COL[pa]) + '">' + NAME[pa] + '</span>' + inp(x.id, 'pa', 'sets', r.pa.sets, 'Sätze') + inp(x.id, 'pa', 'reps', r.pa.reps, 'Wdh') + inp(x.id, 'pa', 'weight', r.pa.weight, 'kg') + '<button class="mini" data-a="trainPa" data-id="' + x.id + '" aria-label="entfernen">×</button></div>' + (lp ? '<div class="small muted" style="margin-left:56px">' + NAME[pa] + ' letztes Mal: ' + esc(fmtSet(lp)) + '</div>' : '')
        : '<button class="chip" style="margin-top:8px" data-a="trainPa" data-id="' + x.id + '">+ ' + NAME[pa] + '</button>') + '</div>';
  });
  return h + '<button class="btn" data-a="trainFinish">Training beenden und speichern</button>';
}

// ---------------------------------------------------------------- Gedicht-Buch
function openBook(nr, onClosed) {
  const lines = (L.POEMS[nr - 1] || '').split('\n'), half = Math.ceil(lines.length / 2);
  const P = Math.min(Math.floor((window.innerWidth - 28) / 2), 230), Hh = Math.round(P * 1.42);
  const ln = (arr, d0) => arr.map((t, i) => '<span class="ink" style="animation-delay:' + (d0 + i * 0.9).toFixed(2) + 's">' + esc(t) + '</span>').join('');
  const ov = document.createElement('div'); ov.className = 'bookov';
  ov.innerHTML = '<div class="bk-stage"><div class="bk" style="--P:' + P + 'px;--H:' + Hh + 'px">' +
    '<div class="pg pr"><div class="pgtxt">' + ln(lines.slice(half), 2.3 + half * 0.9) + '<span class="ink orn" style="animation-delay:' + (2.5 + lines.length * 0.9).toFixed(2) + 's">❦</span></div></div>' +
    '<div class="cover"><div class="cf"></div><div class="cb"><div class="pgtxt"><span class="ink ttl" style="animation-delay:1.7s">Türchen ' + nr + '</span>' + ln(lines.slice(0, half), 2.3) + '</div></div></div>' +
    '</div></div><div class="bk-hint">Zum Schließen tippen</div>';
  document.body.appendChild(ov);
  const stage = ov.querySelector('.bk-stage'), bk = ov.querySelector('.bk'), door = document.querySelector('.door .box');
  const from = () => { if (!door) return 'translate(0,40vh) scale(.2)'; const r = door.getBoundingClientRect(), cx = window.innerWidth / 2, cy = window.innerHeight / 2; return 'translate(' + (r.left + r.width / 2 - cx ) + 'px,' + (r.top + r.height / 2 - cy) + 'px) scale(' + (r.width / P).toFixed(3) + ')'; };
  stage.style.transform = from(); stage.style.opacity = '0';
  void stage.offsetWidth;
  requestAnimationFrame(() => { ov.classList.add('show'); stage.style.transform = ''; stage.style.opacity = '1'; });
  const tOpen = setTimeout(() => bk.classList.add('open'), 800);
  let closing = false;
  ov.addEventListener('click', () => {
    if (closing) return; closing = true; clearTimeout(tOpen);
    bk.classList.remove('open'); ov.classList.add('closing');
    setTimeout(() => { ov.classList.remove('show'); stage.style.transform = from(); stage.style.opacity = '0'; }, 850);
    setTimeout(() => { ov.remove(); if (onClosed) onClosed(); }, 1550);
  });
}

// ---------------------------------------------------------------- Tagebuch
function viewDiary() {
  const t = tISO(), todayE = S.d.diary.find(e => e.id === t), past = S.d.diary.filter(e => e.id !== t).sort((a, b) => a.id < b.id ? 1 : -1);
  let h = '<div class="stack"><div class="leather"><div><div class="fell" style="font-size:30px">Tagebuch</div><div class="fell" style="font-style:italic;font-size:15px;opacity:.85;margin-top:2px">von ' + me() + ' · nur du kannst es lesen</div></div></div>';
  if (!todayE || S.ui.diaryEdit) {
    const v = todayE || {};
    h += '<form class="paper stack" data-form="diary"><div style="font-size:16px">Heute, ' + today().getDate() + '. ' + L.MON[today().getMonth()] + '</div>' +
      '<label style="display:block;font-size:15px">Dafür bin ich dankbar<textarea class="lined" name="g" data-keep="dg" rows="3" placeholder="Der Kaffee heute Morgen">' + esc(v.g || '') + '</textarea></label>' +
      '<label style="display:block;font-size:15px;color:#2E7D4F">Highlight des Tages<textarea class="lined" name="h" data-keep="dh" rows="3" placeholder="Was war heute richtig gut?">' + esc(v.h || '') + '</textarea></label>' +
      '<label style="display:block;font-size:15px;color:#8A5A2B">Lowlight des Tages<textarea class="lined" name="l" data-keep="dl" rows="3" placeholder="Was war heute schwierig?">' + esc(v.l || '') + '</textarea></label>' +
      '<button class="btn" type="submit" style="font-family:Manrope,sans-serif">Eintrag speichern</button></form>';
  } else {
    h += '<div style="background:var(--acc-soft);border:2px solid var(--acc);border-radius:18px;padding:16px"><div class="kicker" style="color:var(--ink)">Heute erledigt</div>' + diaryLines(todayE) + '<div class="row" style="justify-content:space-between;margin-top:8px"><span class="small muted">Morgen kannst du wieder schreiben.</span><button class="chip" data-a="diaryEdit">Ändern</button></div></div>';
  }
  h += '<div style="font-size:18px;font-weight:800;margin-top:8px">Frühere Tage</div>';
  h += past.length ? past.map(e => '<div class="paper"><div style="font-size:13px;color:var(--acc-txt);font-family:Manrope,sans-serif;font-weight:700">' + L.fmtLong(L.parseISO(e.id)) + '</div>' + diaryLines(e) + '</div>').join('') : '<div class="empty">Hier erscheinen deine früheren Einträge.</div>';
  return h + '</div>';
}
const diaryLines = (e) => [['Dankbar', e.g], ['Highlight', e.h], ['Lowlight', e.l]].map(([k, v]) => '<div style="font-size:15px;line-height:1.5;margin-top:4px"><b>' + k + ':</b> ' + esc(v || '–') + '</div>').join('');

// ---------------------------------------------------------------- Sheet (Formulare)
let sheetSave = null, sheetDel = null;
function photoList() {
  const l = (S.d.photos || []).filter(p => p.data).sort((a, b) => (a.at || 0) - (b.at || 0));
  if (!l.length && S.photo && S.photo.data) return [Object.assign({ id: '__legacy' }, S.photo)];
  return l;
}
function photoStyle(p) {
  const z = Math.max(1, Math.min(3, +p.zoom || 1)), x = isFinite(+p.x) ? +p.x : 50, y = isFinite(+p.y) ? +p.y : 50;
  return 'object-position:' + x + '% ' + y + '%;transform:scale(' + z + ');transform-origin:' + x + '% ' + y + '%';
}
S.slide = 0;
setInterval(() => {
  const imgs = document.querySelectorAll('.frame .inner img.sl'); if (imgs.length < 2) return;
  S.slide = (S.slide + 1) % imgs.length; imgs.forEach((im, i) => im.classList.toggle('on', i === S.slide));
}, 6000);
function openPhotos() {
  const pl = photoList().filter(p => p.id !== '__legacy');
  const rows = pl.map(p => '<div class="card stack" data-pid="' + p.id + '"><div class="ph-prev"><img src="' + p.data + '" alt="" style="' + photoStyle(p) + '"></div>' +
    '<label class="field">Zoom<input type="range" min="1" max="3" step="0.05" name="zoom_' + p.id + '" value="' + (p.zoom || 1) + '"></label>' +
    '<label class="field">Links ↔ Rechts<input type="range" min="0" max="100" step="1" name="x_' + p.id + '" value="' + (isFinite(+p.x) ? p.x : 50) + '"></label>' +
    '<label class="field">Oben ↕ Unten<input type="range" min="0" max="100" step="1" name="y_' + p.id + '" value="' + (isFinite(+p.y) ? p.y : 50) + '"></label>' +
    '<button type="button" class="btn ghost small" style="color:#A32D2D" data-a="photoDel" data-id="' + p.id + '">Foto entfernen</button></div>').join('');
  openSheet('Fotos der Woche', '<div class="small muted">Mehrere Fotos laufen als Diashow (alle 6 Sekunden). Mit Zoom und den Reglern legst du den Ausschnitt fest.</div>' +
    '<button type="button" class="btn" data-a="photoAdd">+ Fotos hinzufügen</button>' + (rows || '<div class="small muted">Noch keine Fotos.</div>'),
    async (f) => { for (const p of pl) { const z = +f['zoom_' + p.id], x = +f['x_' + p.id], y = +f['y_' + p.id]; if (z !== (+p.zoom || 1) || x !== (isFinite(+p.x) ? +p.x : 50) || y !== (isFinite(+p.y) ? +p.y : 50)) await store.update('photos', p.id, { zoom: z, x, y }); } });
  document.querySelectorAll('#sheet [data-pid]').forEach(card => {
    const img = card.querySelector('.ph-prev img'), id = card.dataset.pid;
    const upd = () => { img.setAttribute('style', photoStyle({ zoom: card.querySelector('[name=zoom_' + id + ']').value, x: card.querySelector('[name=x_' + id + ']').value, y: card.querySelector('[name=y_' + id + ']').value })); };
    card.querySelectorAll('input[type=range]').forEach(r => r.addEventListener('input', upd));
  });
}
function openSheet(title, fields, onSave, onDel) {
  sheetSave = onSave; sheetDel = onDel || null;
  const el = $('#sheet'); el.className = 'show';
  el.innerHTML = '<div class="bg" data-a="sheetClose"></div><div class="panel" role="dialog" aria-label="' + esc(title) + '"><form id="sheetForm"><div class="row" style="justify-content:space-between"><div style="font-size:20px;font-weight:800">' + esc(title) + '</div><button type="button" class="chip" data-a="sheetClose">Schließen</button></div>' + fields +
    '<button class="btn" type="submit">Speichern</button>' + (onDel ? '<button type="button" class="btn ghost" style="color:#A32D2D" data-a="sheetDel">Löschen</button>' : '') + '</form></div>';
  $('#sheetForm').onsubmit = async (e) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target).entries()); try { const r = await sheetSave(f); if (r !== false) closeSheet(); } catch (x) { alert('Speichern hat nicht geklappt: ' + x.message); } };
  const first = el.querySelector('input,textarea'); if (first && !first.value && first.type !== 'date') setTimeout(() => first.focus(), 250);
}
function closeSheet() { const el = $('#sheet'); el.className = ''; el.innerHTML = ''; sheetSave = sheetDel = null; }
const fText = (name, label, val, ph, extra) => '<label class="field">' + label + '<input name="' + name + '" value="' + esc(val || '') + '" placeholder="' + esc(ph || '') + '" ' + (extra || '') + '></label>';
const fArea = (name, label, val, ph) => '<label class="field">' + label + '<textarea name="' + name + '" placeholder="' + esc(ph || '') + '">' + esc(val || '') + '</textarea></label>';
const fDate = (name, label, val, extra) => '<label class="field">' + label + '<input type="date" name="' + name + '" value="' + esc(val || '') + '" ' + (extra || '') + '></label>';
const fSel = (name, label, val, opts) => '<label class="field">' + label + '<select name="' + name + '">' + opts.map(o => '<option value="' + o[0] + '"' + (o[0] === val ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></label>';
const whoOpts = () => [[S.who, 'Für mich (' + me() + ')'], [other(), 'Für ' + them()], ['b', 'Gemeinsam']];
const num = (v) => Number(String(v || '').replace(/\./g, '').replace(',', '.')) || 0;

// ---------------------------------------------------------------- Aktionen
const ACT = {
  noop() {},
  tab(v) { S.tab = v; S.sub = null; closeSheet(); render(); $('#main').scrollTop = 0; },
  sub(v) { S.sub = v || null; S.tab = 'start'; render(); $('#main').scrollTop = 0; },
  demoWho(v) { store.setWho(v); S.who = v; applyAccent(); S.ui.msgOpen = false; render(); },
  logout() { if (confirm('Wirklich abmelden?')) store.logout().then(() => location.reload()); },
  door() {
    // Ohne komplettes Neuzeichnen: nur Klassen umschalten, damit die Animation flüssig läuft
    if (document.querySelector('.bookov')) return;
    const flip = (o) => { S.ui.doorOpen = o; const d = document.querySelector('.door'); if (d) d.classList.toggle('open', o); };
    flip(true);
    const th = computeTheme(); if (!th || !th.door) return;
    setTimeout(() => openBook(th.door, () => flip(false)), 650);
  },
  react(v, el) { store.update('messages', el.dataset.id, { reaction: v }); },
  msgOpen() { set('msgOpen', true); setTimeout(() => { const t = document.querySelector('[data-keep="msg"]'); if (t) t.focus(); }, 50); },
  msgClose() { set('msgOpen', false); },
  photo() { openPhotos(); },
  photoAdd() { $('#photoInput').click(); },
  async photoDel(id) { if (!confirm('Dieses Foto entfernen?')) return; await store.remove('photos', id); closeSheet(); setTimeout(openPhotos, 300); },
  calNav(v) { set('calOff', S.ui.calOff + Number(v)); },
  calView(v) { set({ calView: v, calOff: 0 }); },
  calFilter(v) { set('filter', v); },
  calToday() { set('calOff', 0); },
  newEvent(v) { eventSheet(null, v); },
  editEvent(id) { eventSheet(S.d.events.find(e => e.id === id)); },
  listTab(v) { set('listTab', v); },
  todoToggle(id) { const x = S.d.todos.find(t => t.id === id); if (x) store.update('todos', id, { done: !x.done }); },
  editTodo(id) {
    const x = id ? S.d.todos.find(t => t.id === id) : null;
    openSheet(x ? 'To-Do bearbeiten' : 'Neues To-Do', fText('title', 'Was ist zu tun?', x && x.title, 'Müll rausbringen', 'required') + fDate('due', 'Fällig am (optional)', x && x.due) + fSel('who', 'Für wen?', x ? x.who : S.who, whoOpts()),
      (f) => { if (!f.title.trim()) return false; const d = { title: f.title.trim(), due: f.due || '', who: f.who }; return x ? store.update('todos', x.id, d) : store.add('todos', Object.assign(d, { done: false, by: S.who, at: Date.now() })); },
      x ? () => store.remove('todos', x.id) : null);
  },
  clearTodos() { S.d.todos.filter(x => x.done).forEach(x => store.remove('todos', x.id)); },
  shopToggle(id) { const x = S.d.shop.find(t => t.id === id); if (x) store.update('shop', id, { done: !x.done }); },
  clearShop() { S.d.shop.filter(x => x.done).forEach(x => store.remove('shop', x.id)); },
  mNav(v) { set('mOff', S.ui.mOff + Number(v)); },
  editFixed(id) {
    const x = id ? S.d.fixed.find(t => t.id === id) : null;
    openSheet(x ? 'Fixkosten bearbeiten' : 'Neue Fixkosten', fText('title', 'Wofür?', x && x.title, 'Miete', 'required') + fText('amount', 'Betrag pro Monat (€)', x ? String(x.amount).replace('.', ',') : '', '820,00', 'inputmode="decimal" required') + fSel('paidBy', 'Wer zahlt?', x ? x.paidBy : S.who, [['f', 'Fabian'], ['p', 'Lena']]),
      (f) => { const d = { title: f.title.trim(), amount: num(f.amount), paidBy: f.paidBy }; return x ? store.update('fixed', x.id, d) : store.add('fixed', d); },
      x ? () => store.remove('fixed', x.id) : null);
  },
  editExpense(_, el) {
    const id = el && el.dataset.id, kind = el && el.dataset.v, x = id ? (kind === 'priv' ? S.d.pexpenses : S.d.expenses).find(t => t.id === id) : null;
    openSheet(x ? 'Ausgabe bearbeiten' : 'Neue Ausgabe', fText('amount', 'Betrag (€)', x ? String(x.amount).replace('.', ',') : '', '24,90', 'inputmode="decimal" required') + fText('desc', 'Wofür?', x && x.desc, 'Rewe') + fDate('date', 'Datum', x ? x.date : tISO(), 'required') +
      (x ? '<input type="hidden" name="kind" value="' + kind + '">' : fSel('kind', 'Art', 'shared', [['shared', 'Geteilt (für uns beide)'], ['priv', 'Privat (nur für mich sichtbar)']])) +
      (kind === 'priv' ? '' : fSel('paidBy', 'Wer hat bezahlt? (nur bei geteilt)', x ? x.paidBy : S.who, [['f', 'Fabian'], ['p', 'Lena']])),
      (f) => { const d = { amount: num(f.amount), desc: (f.desc || '').trim(), date: f.date };
        if (f.kind === 'priv') return x ? store.update('pexpenses', x.id, d, { priv: true }) : store.add('pexpenses', d, { priv: true });
        d.paidBy = f.paidBy || S.who; return x ? store.update('expenses', x.id, d) : store.add('expenses', d); },
      x ? () => store.remove(kind === 'priv' ? 'pexpenses' : 'expenses', x.id, { priv: kind === 'priv' }) : null);
  },
  spTab(v) { S.ui.exOpen = null; set('spTab', v); },
  planOwner(v) { S.ui.exOpen = null; S.ui.planEdit = false; set('planOwner', v); },
  planEdit() { set('planEdit', !S.ui.planEdit); },
  planImport() {
    const has = planOf(S.who).days.length;
    openSheet('Plan aus Notiz einfügen', '<div class="small muted">Kopier deine Notiz aus der Notizen-App und füg sie hier ein. Tandem erkennt Zeilen wie „Bankdrücken 3x10 40 kg“. Überschriften wie „Tag A:“ oder „Push:“ werden zu Trainingstagen. Alles lässt sich danach noch ändern.</div>' +
      fArea('txt', 'Dein Plan', '', 'Tag A – Oberkörper:\nBankdrücken 3x10 40 kg\nRudern 3x12 30 kg (Rücken gerade)\n\nTag B – Beine:\nKniebeugen 4x8 50 kg') +
      (has ? fSel('mode', 'Was soll passieren?', 'add', [['add', 'An meinen Plan anhängen'], ['replace', 'Meinen Plan ersetzen']]) : ''),
      (f) => { const days = parsePlan(f.txt); if (!days.length || !days.some(d => d.ex.length)) { alert('Ich habe keine Übungen erkannt. Steht pro Zeile eine Übung?'); return false; }
        const n = days.reduce((a, d) => a + d.ex.length, 0); const out = f.mode === 'add' ? cloneDays().concat(days) : days;
        return savePlan(out).then(() => toast(days.length + (days.length === 1 ? ' Tag' : ' Tage') + ' mit ' + n + ' Übungen übernommen')); });
  },
  dayEdit(id) {
    const days = cloneDays(), d = id ? days.find(x => x.id === id) : null;
    openSheet(d ? 'Trainingstag' : 'Neuer Trainingstag', fText('name', 'Name', d && d.name, 'Tag A – Oberkörper', 'required'),
      (f) => { if (!f.name.trim()) return false; if (d) d.name = f.name.trim(); else days.push({ id: rid(), name: f.name.trim(), ex: [] }); return savePlan(days); },
      d ? () => { if (!confirm('Trainingstag „' + d.name + '“ mit allen Übungen löschen?')) return false; return savePlan(days.filter(x => x.id !== id)); } : null);
  },
  dayMove(id, el) { const days = cloneDays(), i = days.findIndex(x => x.id === el.dataset.id), j = i + Number(el.dataset.v); if (i < 0 || j < 0 || j >= days.length) return; [days[i], days[j]] = [days[j], days[i]]; savePlan(days); },
  exMove(_, el) { const days = cloneDays(); for (const d of days) { const i = d.ex.findIndex(x => x.id === el.dataset.id); if (i < 0) continue; const j = i + Number(el.dataset.v); if (j < 0 || j >= d.ex.length) return; [d.ex[i], d.ex[j]] = [d.ex[j], d.ex[i]]; return savePlan(days); } },
  exEdit(v, el) {
    const days = cloneDays(), exId = el.dataset.id; let day = null, x = null;
    if (exId) days.forEach(d => d.ex.forEach(e => { if (e.id === exId) { day = d; x = e; } })); else day = days.find(d => d.id === el.dataset.v);
    if (!day) return;
    openSheet(x ? 'Übung bearbeiten' : 'Neue Übung', fText('name', 'Übung', x && x.name, 'Bankdrücken', 'required') +
      '<div class="row" style="gap:10px"><label class="field" style="flex:1">Sätze<input name="sets" inputmode="numeric" value="' + esc(x ? x.sets : '') + '" placeholder="3"></label><label class="field" style="flex:1">Wdh.<input name="reps" value="' + esc(x ? x.reps : '') + '" placeholder="10"></label><label class="field" style="flex:1">kg<input name="weight" inputmode="decimal" value="' + esc(x && x.weight !== '' ? fmtN(x.weight) : '') + '" placeholder="40"></label></div>' +
      fSel('day', 'Trainingstag', day.id, days.map(d => [d.id, d.name])) + fArea('note', 'Hinweise zur Ausführung', x && x.note, 'z. B. Ellbogen eng, langsam ablassen') + fText('link', 'Videolink (optional)', x && x.link, 'https://…'),
      (f) => { if (!f.name.trim()) return false; const d = { id: x ? x.id : rid(), name: f.name.trim(), sets: f.sets ? Number(f.sets) || f.sets : '', reps: (f.reps || '').trim(), weight: f.weight ? num(f.weight) : '', note: (f.note || '').trim(), link: (f.link || '').trim() };
        days.forEach(dd => { dd.ex = dd.ex.filter(e => e.id !== d.id); }); const target = days.find(dd => dd.id === f.day) || day;
        target.ex.push(d);
        if (x && target === day) { const orig = planOf(S.who).days.find(dd => dd.id === day.id).ex.map(e => e.id); target.ex.sort((a, b) => orig.indexOf(a.id) - orig.indexOf(b.id)); }
        return savePlan(days); },
      x ? () => { if (!confirm('Übung „' + x.name + '“ löschen?')) return false; days.forEach(dd => { dd.ex = dd.ex.filter(e => e.id !== x.id); }); S.ui.exOpen = null; return savePlan(days); } : null);
  },
  exOpen(id) { S.ui.exFrom = S.ui.train ? 'train' : 'plan'; if (S.ui.train) S.ui.planOwner = S.who; set('exOpen', id); $('#main').scrollTop = 0; },
  exClose() { set('exOpen', null); },
  exPhotoAdd(id) { S.ui.exPhotoFor = id; $('#exPhotoInput').click(); },
  async exPhotoDel(id) { if (confirm('Foto löschen?')) await store.remove('exphotos', id); },
  lightbox(id) { const p = S.d.exphotos.find(x => x.id === id); if (!p) return; const lb = document.createElement('div'); lb.className = 'lightbox'; lb.innerHTML = '<img src="' + p.data + '" alt="">'; lb.onclick = () => lb.remove(); document.body.appendChild(lb); },
  trainStart(id) {
    const d = planOf(S.who).days.find(x => x.id === id); if (!d) return;
    const rows = {}; d.ex.forEach(x => { const l = lastLog(S.who, exKey(x.name)); rows[x.id] = { done: false, me: { sets: l ? l.sets : x.sets, reps: l ? l.reps : x.reps, weight: l ? l.weight : x.weight }, pa: null }; });
    S.ui.planOwner = S.who; S.ui.exOpen = null; set('train', { day: id, rows, started: Date.now() }); $('#main').scrollTop = 0;
  },
  trainCancel() { if (confirm('Training abbrechen? Die Eingaben gehen verloren.')) set('train', null); },
  trainDone(id) { const r = S.ui.train.rows[id]; r.done = !r.done; render(); },
  trainPa(id) {
    const r = S.ui.train.rows[id]; if (r.pa) { r.pa = null; return render(); }
    const x = exFind(S.who, id).ex, l = lastLog(other(), exKey(x.name)); r.pa = { sets: l ? l.sets : x.sets, reps: l ? l.reps : x.reps, weight: l ? l.weight : '' }; render();
  },
  trainFinish() {
    const T = S.ui.train, d = planOf(S.who).days.find(x => x.id === T.day), done = d.ex.filter(x => T.rows[x.id].done);
    if (!done.length) return alert('Hak erst die Übungen ab, die du gemacht hast.');
    const together = done.some(x => T.rows[x.id].pa), places = Array.from(new Set(S.d.sport.slice().sort((a, b) => a.date < b.date ? 1 : -1).map(e => e.place))).slice(0, 6);
    openSheet('Training speichern', '<div class="small muted">' + done.length + ' von ' + d.ex.length + ' Übungen erledigt' + (together ? ' – zusammen mit ' + them() + ', zählt als „Wir“' : '') + '.</div>' +
      fDate('date', 'Datum', tISO(), 'required') + fText('place', 'Wo wart ihr?', places[0] || '', 'Evo', 'required id="spPlace"') +
      (places.length ? '<div class="row" style="gap:8px;flex-wrap:wrap">' + places.map(p => '<button type="button" class="chip" data-a="fillPlace" data-v="' + esc(p) + '">' + esc(p) + '</button>').join('') + '</div>' : ''),
      async (f) => {
        if (!f.place.trim()) return false;
        const at = Date.now(), prs = [];
        for (const x of done) {
          const r = T.rows[x.id], key = exKey(x.name);
          for (const [w, v] of [[S.who, r.me], [other(), r.pa]]) {
            if (!v) continue;
            const wt = v.weight === '' || v.weight == null ? '' : num(v.weight), prev = Math.max(0, ...logsOf(w, key).map(l => Number(l.weight) || 0));
            if (wt && prev && wt > prev) prs.push(NAME[w] + ': ' + x.name);
            await store.add('trainlog', { who: w, key, name: x.name, date: f.date, sets: v.sets === '' ? '' : Number(v.sets) || v.sets, reps: String(v.reps || ''), weight: wt, together, at, by: S.who });
          }
        }
        await store.add('sport', { col: together ? 'b' : S.who, date: f.date, place: f.place.trim(), by: S.who });
        S.ui.train = null; render();
        toast(prs.length ? '🏆 Neuer Bestwert – ' + prs.join(', ') : 'Training gespeichert 💪');
      });
  },
  spHelp() { S.ui.spHelp = !S.ui.spHelp; render(); },
  spEdit() { set('spEdit', !S.ui.spEdit); },
  addSport() {
    const places = Array.from(new Set(S.d.sport.slice().sort((a, b) => a.date < b.date ? 1 : -1).map(e => e.place))).slice(0, 6);
    openSheet('Training eintragen', fSel('col', 'Wer?', S.who, [['f', 'Fabian'], ['b', 'Wir (gemeinsam)'], ['p', 'Lena']]) + fDate('date', 'Datum', tISO(), 'required') + fText('place', 'Wo wart ihr?', '', 'Evo', 'required id="spPlace"') +
      (places.length ? '<div class="row" style="gap:8px;flex-wrap:wrap">' + places.map(p => '<button type="button" class="chip" data-a="fillPlace" data-v="' + esc(p) + '">' + esc(p) + '</button>').join('') + '</div>' : ''),
      (f) => { if (!f.place.trim()) return false; return store.add('sport', { col: f.col, date: f.date, place: f.place.trim(), by: S.who }); });
  },
  fillPlace(v) { const i = $('#spPlace'); if (i) i.value = v; },
  delSport(id) { if (confirm('Eintrag löschen?')) store.remove('sport', id); },
  redeem(k) {
    const st = S.settings, red = Object.assign({ f: 0, b: 0, p: 0 }, st.spRed || {});
    if (k !== 'b') { if (k !== S.who) return; red[k] = (red[k] || 0) + 1; store.setDoc('settings', { spRed: red }); return; }
    const conf = Object.assign({}, st.spConf || {}); conf[S.who] = true;
    if (conf.f && conf.p) { red.b = (red.b || 0) + 1; store.setDoc('settings', { spRed: red, spConf: { f: false, p: false } }); }
    else store.setDoc('settings', { spConf: conf });
  },
  diaryEdit() { set('diaryEdit', true); },
  randRecipe() { const rf = S.ui.rFilter || 'all', r = S.d.recipes.filter(x => rMatch(x, rf)); if (!r.length) return toast(rf === 'fav' ? 'Noch keine Favoriten – tipp auf das Herz bei einem Rezept' : 'Kein Rezept passt zu diesem Filter'); let p = r[Math.floor(Math.random() * r.length)]; if (r.length > 1 && p.id === S.ui.recipe) p = r.find(x => x.id !== S.ui.recipe); set('recipe', p.id); },
  rFilter(v) { set('rFilter', v); },
  rFav(id) { const r = S.d.recipes.find(x => x.id === id); if (r) store.update('recipes', id, { fav: !r.fav }); },
  async seedRecipes() { const { RECIPES } = await import('./seed.js'); const have = new Set(S.d.recipes.map(r => (r.title || '').toLowerCase())); let n = 0; for (const r of RECIPES) { if (have.has(r.title.toLowerCase())) continue; await store.add('recipes', Object.assign({ by: S.who, fav: false, portions: 2 }, r)); n++; } await store.setDoc('settings', { seedR: true }); toast(n + ' Rezepte geladen'); },
  async seedDates() { const { DATES } = await import('./seed.js'); const have = new Set(S.d.dates.map(r => (r.title || '').toLowerCase())); let n = 0; for (const d of DATES) { if (have.has(d.title.toLowerCase())) continue; await store.add('dates', Object.assign({ io: 'drinnen', free: false, book: false, season: '' }, d)); n++; } await store.setDoc('settings', { seedD: true }); S.ui.wheelIds = null; toast(n + ' Date-Ideen geladen'); },
  dFilter(v) { const f = Object.assign({}, S.ui.dFilter || {}); f[v] = !f[v]; S.ui.wheelIds = null; S.ui.dateIdea = null; set('dFilter', f); },
  wheelShuffle() { S.ui.wheelIds = null; render(); },
  dList() { set('dList', !S.ui.dList); },
  toShop(id) {
    const r = S.d.recipes.find(x => x.id === id); if (!r) return;
    const lines = (r.ingredients || '').split('\n').map(x => x.trim()).filter(Boolean);
    const have = new Set(S.d.shop.filter(x => !x.done).map(x => shopKey(x.title)));
    openSheet('Zutaten für ' + r.title, '<div class="small muted">Hak an, was auf den Einkaufszettel soll. Was schon draufsteht, ist ausgegraut.</div><div class="stack" style="gap:2px">' +
      lines.map((l, i) => { const dup = have.has(shopKey(l)); return '<label class="ingr' + (dup ? ' dup' : '') + '"><input type="checkbox" name="ing' + i + '" value="' + esc(l) + '"' + (dup ? '' : ' checked') + '><span>' + esc(l) + (dup ? ' <em>(steht schon drauf)</em>' : '') + '</span></label>'; }).join('') + '</div>',
      (f) => { const pick = Object.keys(f).filter(k => k.startsWith('ing')).map(k => f[k]); pick.forEach((l, i) => store.add('shop', { title: l, who: S.who, done: false, at: Date.now() + i, cat: guessAisle(l) })); if (pick.length) toast(pick.length + (pick.length === 1 ? ' Zutat' : ' Zutaten') + ' auf dem Einkaufszettel'); });
  },
  shopCat(id) {
    const x = S.d.shop.find(t => t.id === id); if (!x) return;
    openSheet('In welchen Gang?', '<div class="small muted">' + esc(x.title) + ' – merkt sich Tandem fürs nächste Mal.</div><div class="stack" style="gap:6px">' + AISLES.map(a => '<label class="ingr"><input type="radio" name="cat" value="' + a[0] + '"' + ((x.cat || guessAisle(x.title)) === a[0] ? ' checked' : '') + '><span>' + a[1] + '</span></label>').join('') + '</div>',
      (f) => { if (!f.cat) return false; store.update('shop', id, { cat: f.cat }); const m = Object.assign({}, S.settings.shopCats || {}); m[shopKey(x.title)] = f.cat; store.setDoc('settings', { shopCats: m }); },
      () => store.remove('shop', id));
  },
  spinRoulette() { spinRoulette(); },
  spinDrum() {
    const cv = document.querySelector('canvas.drum'); if (!cv) return; const D = initDrum(cv); if (D.run) return;
    const ids = D.balls.map(b => b.id); if (D.out) { const o = D.out; D.balls.splice(D.balls.indexOf(o), 1); D.reset(); }
    const pool = D.balls.map(b => b.id); if (!pool.length) return;
    let id = pool[Math.floor(Math.random() * pool.length)];
    if (S.ui.dateIdea) set('dateIdea', null);
    D.spin(id, () => { set('dateIdea', id); setTimeout(() => { const c = document.querySelector('.datecard'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80); });
  },
  spinWheel() {
    const wds = wheelIdeas(), n = wds.length; if (n < 2 || S.ui.spinning) return;
    const i = Math.floor(Math.random() * n), seg = 360 / n;
    // Segment i liegt (von oben im Uhrzeigersinn) bei i*seg … (i+1)*seg; Mitte nach oben drehen
    const target = 360 - (i * seg + seg / 2) + (Math.random() - 0.5) * seg * 0.6;
    const cur = S.ui.wheelRot || 0, base = cur - (cur % 360);
    const rot = base + 360 * 5 + target;
    S.ui.wheelRot = rot; S.ui.spinning = true; S.ui.dateIdea = null;
    const w = $('#wheel'); if (w) { w.style.transition = 'transform 4.2s cubic-bezier(.17,.67,.21,1)'; w.style.transform = 'rotate(' + rot + 'deg)'; }
    setTimeout(() => { S.ui.spinning = false; set('dateIdea', wds[i].id); }, 4400);
  },
  dateDone(id) { store.update('dates', id, { done: true, doneAt: tISO() }); S.ui.wheelIds = null; set('dateIdea', null); },
  goalStep(_, el) {
    const id = el.dataset.id, g = S.d.goals.find(x => x.id === id); if (!g) return;
    const dir = Number(el.dataset.v) || 1, step = Number(g.step) || 1, v = Math.max(0, Math.round(((Number(g.current) || 0) + dir * step) * 100) / 100);
    store.update('goals', id, { current: v });
    if (dir > 0 && v >= (Number(g.target) || 0) && (Number(g.current) || 0) < (Number(g.target) || 0)) toast('🏆 Ziel geschafft: ' + g.title);
  },
  editGoal(id) {
    const x = id ? S.d.goals.find(t => t.id === id) : null;
    openSheet(x ? 'Ziel bearbeiten' : 'Neues Ziel', fText('title', 'Was wollt ihr schaffen?', x && x.title, '10 neue Restaurants testen', 'required') +
      '<div class="row" style="gap:10px"><label class="field" style="flex:1">Ziel<input name="target" inputmode="decimal" value="' + esc(x ? fmtN(x.target) : '') + '" placeholder="10" required></label><label class="field" style="flex:1">Einheit<input name="unit" value="' + esc(x ? x.unit || '' : '') + '" placeholder="Restaurants"></label></div>' +
      '<div class="row" style="gap:10px"><label class="field" style="flex:1">Schon geschafft<input name="current" inputmode="decimal" value="' + esc(x ? fmtN(x.current) : '0') + '"></label><label class="field" style="flex:1">Schritt pro Tipp<input name="step" inputmode="decimal" value="' + esc(x ? fmtN(x.step || 1) : '1') + '" placeholder="1"></label></div>' +
      fDate('until', 'Bis wann? (optional)', x && x.until) + fText('note', 'Notiz (optional)', x && x.note, 'z. B. jeden Monat eins'),
      (f) => { const d = { title: f.title.trim(), target: num(f.target), unit: f.unit.trim(), current: num(f.current), step: num(f.step) || 1, until: f.until || '', note: f.note.trim() }; if (!d.title || !d.target) return false; return x ? store.update('goals', x.id, d) : store.add('goals', Object.assign(d, { by: S.who, at: Date.now() })); },
      x ? () => store.remove('goals', x.id) : null);
  },
  editRecipe(id) {
    const x = id ? S.d.recipes.find(t => t.id === id) : null;
    openSheet(x ? 'Rezept' : 'Neues Rezept', fText('title', 'Name', x && x.title, 'Pasta mit Tomatensoße', 'required') +
      '<div class="row" style="gap:10px"><div style="flex:1.4">' + fSel('cat', 'Art', x ? x.cat || '' : '', [['', '–'], ['veggie', 'Vegetarisch'], ['fleisch', 'Mit Fleisch']]) + '</div><label class="field" style="flex:1">Minuten<input name="min" inputmode="numeric" value="' + esc(x && x.min ? x.min : '') + '" placeholder="20"></label></div>' +
      '<label class="row" style="gap:10px;font-size:15px;font-weight:600"><input type="checkbox" name="fav" style="width:22px;height:22px;accent-color:var(--acc)"' + (x && x.fav ? ' checked' : '') + '> Favorit ❤️</label>' +
      fText('info', 'Notiz (optional)', x && x.info, 'z. B. mit Feta noch besser') + fArea('ingredients', 'Zutaten für 2 (eine pro Zeile)', x && x.ingredients, 'Nudeln\nTomaten\nKnoblauch') + fArea('steps', 'Zubereitung', x && x.steps, ''),
      (f) => { const d = { title: f.title.trim(), cat: f.cat || '', min: parseInt(f.min, 10) || '', fav: !!f.fav, info: f.info.trim(), ingredients: f.ingredients, steps: f.steps }; return x ? store.update('recipes', x.id, d) : store.add('recipes', Object.assign(d, { by: S.who })); },
      x ? () => store.remove('recipes', x.id) : null);
  },
  randDate() { const r = S.d.dates; if (r.length) set('dateIdea', r[Math.floor(Math.random() * r.length)].id); },
  editDate(id) {
    const x = id ? S.d.dates.find(t => t.id === id) : null;
    const ck = (n, l, on) => '<label class="row" style="gap:10px;font-size:15px;font-weight:600"><input type="checkbox" name="' + n + '" style="width:22px;height:22px;accent-color:var(--acc)"' + (on ? ' checked' : '') + '> ' + l + '</label>';
    openSheet(x ? 'Date-Idee' : 'Neue Date-Idee', fText('title', 'Idee', x && x.title, 'Picknick im Park', 'required') + fText('desc', 'Details', x && x.desc, 'Decke, Snacks, Musik') +
      '<div class="row" style="gap:10px"><div style="flex:1">' + fSel('io', 'Wo?', x ? x.io || 'drinnen' : 'draussen', DCATS) + '</div><div style="flex:1">' + fSel('season', 'Jahreszeit', x ? x.season || '' : '', [['', 'Immer'], ['winter', 'Winter'], ['fruehling', 'Frühling'], ['sommer', 'Sommer']]) + '</div></div>' +
      ck('free', 'Kostenlos', x && x.free) + ck('book', 'Vorher buchen', x && x.book) + (x && x.done ? ck('done', 'Schon gemacht', true) : ''),
      (f) => { const d = { title: f.title.trim(), desc: f.desc.trim(), io: f.io, season: f.season, free: !!f.free, book: !!f.book }; if (x && x.done) d.done = !!f.done; S.ui.wheelIds = null; return x ? store.update('dates', x.id, d) : store.add('dates', d); }, x ? () => store.remove('dates', x.id) : null);
  },
  editNote(id) {
    const x = id ? S.d.notes.find(t => t.id === id) : null;
    openSheet(x ? 'Notiz' : 'Neue Notiz', fText('title', 'Titel', x && x.title, 'Ideen für den Jahrestag', 'required') + fArea('text', 'Notiz', x && x.text, ''),
      (f) => { const d = { title: f.title.trim(), text: f.text }; return x ? store.update('notes', x.id, d, { priv: true }) : store.add('notes', d, { priv: true }); }, x ? () => store.remove('notes', x.id, { priv: true }) : null);
  },
  editWish(id) {
    const x = id ? S.d.wishes.find(t => t.id === id) : null;
    openSheet(x ? 'Geschenkidee' : 'Neue Geschenkidee', fText('title', 'Idee', x && x.title, 'Konzertkarten', 'required') + fText('note', 'Notiz / Preis', x && x.note, ''),
      (f) => { const d = { title: f.title.trim(), note: f.note.trim() }; return x ? store.update('wishes', x.id, d, { priv: true }) : store.add('wishes', d, { priv: true }); }, x ? () => store.remove('wishes', x.id, { priv: true }) : null);
  },
  editReminder(id) {
    const x = id ? S.d.reminders.find(t => t.id === id) : null;
    openSheet(x ? 'Erinnerung' : 'Neue Erinnerung', fText('title', 'Was?', x && x.title, 'Konzert', 'required') + fDate('date', 'Datum', x && x.date, 'required'),
      (f) => { const d = { title: f.title.trim(), date: f.date }; return x ? store.update('reminders', x.id, d) : store.add('reminders', d); }, x ? () => store.remove('reminders', x.id) : null);
  },
  simSet() { const v = $('#simDate').value; if (v) { localStorage.setItem('tandem:simDate', v); location.reload(); } },
  simReset() { localStorage.removeItem('tandem:simDate'); location.reload(); },
  pickTrip(id) { set('trip', id); $('#main').scrollTop = 0; },
  editTrip(id) {
    const x = id ? S.d.trips.find(t => t.id === id) : null;
    openSheet(x ? 'Urlaub bearbeiten' : 'Neuer Urlaub', fText('name', 'Wohin?', x && x.name, 'Ostsee', 'required') + fDate('start', 'Von', x && x.start, 'required') + fDate('end', 'Bis', x && x.end) + fArea('info', 'Infos (eine pro Zeile, z. B. „Unterkunft: …“)', x ? x.info : 'Unterkunft: \nAnreise: \nBudget: \nGebucht von: ', ''),
      async (f) => { const d = { name: f.name.trim(), start: f.start, end: f.end || f.start, info: f.info }; if (x) return store.update('trips', x.id, d); const nid = await store.add('trips', Object.assign(d, { pack: [] })); S.ui.trip = nid; },
      x ? () => store.remove('trips', x.id) : null);
  },
  packToggle(_, el) { const id = el.dataset.id; const tr = S.d.trips.find(t => t.id === id); if (!tr) return; const p = (tr.pack || []).slice(), i = Number(el.dataset.v); p[i] = Object.assign({}, p[i], { done: !p[i].done }); store.update('trips', id, { pack: p }); },
  sheetClose() { closeSheet(); },
  async sheetDel() { if (sheetDel && confirm('Wirklich löschen?')) { await sheetDel(); closeSheet(); } }
};

function eventSheet(x, date) {
  const bd = !!(x && x.bday), d0 = L.parseISO(x ? x.date : date) || today(), r = x ? (x.rep || '') : '';
  const whoBd = [[S.who, 'Für mich (' + me() + ')'], ['b', 'Gemeinsam']];
  openSheet(x ? (bd ? 'Geburtstag bearbeiten' : 'Termin bearbeiten') : 'Neuer Termin',
    fSel('evkind', 'Art', bd ? 'bday' : 'ev', [['ev', 'Termin'], ['bday', 'Geburtstag 🎂 (jedes Jahr, gelb)']]) +
    fText('title', '<span class="ev-l">' + (bd ? 'Wessen Geburtstag?' : 'Was?') + '</span>', x && x.title, bd ? 'Oma Ingrid' : 'Zahnarzt', 'required') +
    fDate('date', '<span class="ev-d">' + (bd ? 'Geburtsdatum (mit Jahr, dann steht das Alter dabei)' : 'Datum') + '</span>', x ? x.date : date, 'required') +
    '<div class="ev-only stack" style="gap:14px' + (bd ? ';display:none' : '') + '">' + fDate('end', 'Bis (optional, für mehrere Tage)', x && x.end) + '<label class="field">Uhrzeit (optional)<input type="time" name="time" value="' + esc(x ? x.time || '' : '') + '"></label>' +
    fSel('rep', 'Wiederholen', r, [['', 'Nicht wiederholen'], ['w1', 'Jede Woche'], ['w2', 'Alle 2 Wochen'], ['m', 'Jeden Monat am ' + d0.getDate() + '.'], ['nth', nthTxt(d0)], ['y', 'Jedes Jahr'], ['c', 'Individuell …']]) +
    customRepHTML(x, d0) +
    '<div class="ev-until"' + (r ? '' : ' style="display:none"') + '>' + fDate('until', 'Wiederholen bis (optional)', x && x.until) + '</div></div>' +
    fSel('who', 'Für wen?', x ? x.who : S.who, bd ? whoBd : whoOpts()),
    (f) => {
      if (!f.title.trim()) return false;
      const isB = f.evkind === 'bday';
      const d = { title: f.title.trim(), date: f.date, who: isB && f.who !== 'b' ? S.who : f.who, bday: isB, time: isB ? '' : (f.time || ''), rep: isB ? 'y' : (f.rep || ''), until: isB || !f.rep ? '' : (f.until || '') };
      d.end = (!isB && f.end && f.end > f.date) ? f.end : '';
      if (d.rep === 'c') { d.every = Math.max(1, Math.min(99, parseInt(f.every, 10) || 1)); d.unit = f.unit || 'w'; d.mmode = f.mmode || 'date'; d.wdays = Array.from(document.querySelectorAll('#sheetForm [name=wd]:checked')).map(c => Number(c.value)); if (d.unit === 'w' && !d.wdays.length) d.wdays = [L.parseISO(f.date).getDay()]; }
      return x ? store.update('events', x.id, d) : store.add('events', Object.assign(d, { by: S.who }));
    },
    x ? () => store.remove('events', x.id) : null);
}
function customRepHTML(x, d0) {
  const on = x && x.rep === 'c', u = (on && x.unit) || 'w', wd = (on && x.wdays && x.wdays.length) ? x.wdays : [d0.getDay()];
  return '<div class="ev-custom stack" style="gap:12px;padding:12px;border:1px solid #DCCFBF;border-radius:12px;background:#fff' + (on ? '' : ';display:none') + '">' +
    '<div class="row" style="gap:10px;align-items:flex-end"><span style="font-size:15px;font-weight:700;padding-bottom:12px">Alle</span>' +
    '<label class="field" style="width:76px">&nbsp;<input type="number" name="every" min="1" max="99" inputmode="numeric" value="' + ((on && x.every) || 1) + '"></label>' +
    '<label class="field" style="flex:1">&nbsp;<select name="unit">' + [['d', 'Tage'], ['w', 'Wochen'], ['m', 'Monate'], ['y', 'Jahre']].map(o => '<option value="' + o[0] + '"' + (o[0] === u ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></label></div>' +
    '<div class="cr-w" style="' + (u === 'w' ? '' : 'display:none') + '"><div class="small muted" style="font-weight:700;margin-bottom:6px">An diesen Tagen</div><div class="row" style="gap:6px;flex-wrap:wrap">' +
    WDO.map(i => '<label class="wdchip"><input type="checkbox" name="wd" value="' + i + '"' + (wd.includes(i) ? ' checked' : '') + '><span>' + L.WD[i] + '</span></label>').join('') + '</div></div>' +
    '<div class="cr-m" style="' + (u === 'm' ? '' : 'display:none') + '">' + fSel('mmode', 'Wann im Monat?', (on && x.mmode) || 'date', [['date', 'Am ' + d0.getDate() + '. des Monats'], ['nth', nthTxt(d0).replace('Jeden ', 'Am ').replace(' im Monat', '')]]) + '</div>' +
    '</div>';
}
function eventSheetSync(form, el) {
  const isB = form.evkind.value === 'bday';
  if (el.name === 'evkind') {
    form.querySelector('.ev-only').style.display = isB ? 'none' : '';
    form.querySelector('.ev-l').textContent = isB ? 'Wessen Geburtstag?' : 'Was?';
    form.querySelector('.ev-d').textContent = isB ? 'Geburtsdatum (mit Jahr, dann steht das Alter dabei)' : 'Datum';
    form.elements.title.placeholder = isB ? 'Oma Ingrid' : 'Zahnarzt';
    const opts = isB ? [[S.who, 'Für mich (' + me() + ')'], ['b', 'Gemeinsam']] : whoOpts(), cur = form.elements.who.value;
    form.elements.who.innerHTML = opts.map(o => '<option value="' + o[0] + '"' + (o[0] === cur ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('');
  }
  const rp = form.elements.rep;
  if (el.name === 'date' && rp) { const d = L.parseISO(form.elements.date.value); if (d) { rp.querySelector('[value=m]').textContent = 'Jeden Monat am ' + d.getDate() + '.'; rp.querySelector('[value=nth]').textContent = nthTxt(d); } }
  if (el.name === 'rep') { form.querySelector('.ev-until').style.display = rp.value ? '' : 'none'; form.querySelector('.ev-custom').style.display = rp.value === 'c' ? '' : 'none'; }
  if (el.name === 'unit') { const u = form.elements.unit.value; form.querySelector('.cr-w').style.display = u === 'w' ? '' : 'none'; form.querySelector('.cr-m').style.display = u === 'm' ? '' : 'none'; }
  if (el.name === 'date' && form.elements.mmode) { const d = L.parseISO(form.elements.date.value); if (d) { form.elements.mmode.querySelector('[value=date]').textContent = 'Am ' + d.getDate() + '. des Monats'; form.elements.mmode.querySelector('[value=nth]').textContent = nthTxt(d).replace('Jeden ', 'Am ').replace(' im Monat', ''); } }
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-a]'); if (!t) return;
  const fn = ACT[t.dataset.a]; if (!fn) return;
  if (t.tagName === 'BUTTON' && t.type !== 'submit') e.preventDefault();
  fn(t.dataset.v != null ? t.dataset.v : t.dataset.id, t, e);
});
document.addEventListener('submit', async (e) => {
  const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
  const data = Object.fromEntries(new FormData(f).entries()), k = f.dataset.form;
  if (k === 'shopAdd') { const v = (data.t || '').trim(); if (!v) return; f.querySelector('input').value = ''; await store.add('shop', { title: v, who: S.who, done: false, at: Date.now(), cat: guessAisle(v) }); f.querySelector('input').focus(); }
  if (k === 'packAdd') { const v = (data.t || '').trim(); if (!v) return; const tr = S.d.trips.find(x => x.id === f.dataset.id); f.querySelector('input').value = ''; await store.update('trips', tr.id, { pack: (tr.pack || []).concat([{ t: v, done: false }]) }); }
  if (k === 'msg') { const v = (data.text || '').trim().slice(0, 120); const tm = L.iso(L.addDays(today(), 1)); if (v) await store.set('messages', S.who + '_' + tm, { from: S.who, forDate: tm, text: v, reaction: null }); else await store.remove('messages', S.who + '_' + tm).catch(() => {}); S.ui.msgOpen = false; render(); }
  if (k === 'diary') { await store.set('diary', tISO(), { g: data.g || '', h: data.h || '', l: data.l || '', at: Date.now() }, { priv: true }); S.ui.diaryEdit = false; render(); }
});
document.addEventListener('input', (e) => {
  if (e.target.dataset && e.target.dataset.tr && S.ui.train) { const [id, w, f] = e.target.dataset.tr.split('|'); const r = S.ui.train.rows[id]; if (r && r[w]) r[w][f] = e.target.value; }
  if (e.target.dataset && e.target.dataset.keep === 'msg') { const c = $('#msgCount'); if (c) c.textContent = e.target.value.length + ' / 120 Zeichen'; }
});
document.addEventListener('change', (e) => {
  const el = e.target;
  if (el.form && el.form.id === 'sheetForm' && el.form.elements.evkind) eventSheetSync(el.form, el);
  if (el.dataset && el.dataset.setting) store.setDoc('settings', { [el.dataset.setting]: el.value });
  if (el.dataset && el.dataset.goodies) { const all = Object.assign({}, S.settings.goodieList || {}); all[el.dataset.goodies] = el.value.split('\n').map(x => x.trim().slice(0, 40)).filter(Boolean); store.setDoc('settings', { goodieList: all }); }
  if (el.dataset && el.dataset.goodie) { const n = Object.assign({}, S.settings.goodieNames || {}); n[el.dataset.goodie] = el.value.trim() || 'Goodie'; store.setDoc('settings', { goodieNames: n }); }
});

// Fotos zur Übungs-Ausführung (≤ 500 KB pro Bild)
async function shrinkImage(file, maxPx, maxLen) {
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); });
  let max = maxPx, q = 0.8, data = '';
  for (let k = 0; k < 8; k++) {
    const sc = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
    c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    data = c.toDataURL('image/jpeg', q); if (data.length <= maxLen) break;
    q = Math.max(0.5, q - 0.1); if (q === 0.5) max = Math.round(max * 0.8);
  }
  return data;
}
$('#exPhotoInput').addEventListener('change', async (e) => {
  const files = Array.from(e.target.files || []); e.target.value = ''; const ex = S.ui.exPhotoFor; if (!files.length || !ex) return;
  let ok = 0;
  for (const f of files) { try { await store.add('exphotos', { ex, owner: S.who, data: await shrinkImage(f, 1000, 500000), at: Date.now() + ok }); ok++; } catch (x) { console.warn(x); } }
  toast(ok ? ok + (ok === 1 ? ' Foto' : ' Fotos') + ' hinzugefügt' : 'Fotos konnten nicht geladen werden');
});

// Foto der Woche: verkleinern und als JPEG-Text speichern (≤ 900 KB)
$('#photoInput').addEventListener('change', async (e) => {
  const files = Array.from(e.target.files || []); e.target.value = ''; if (!files.length) return;
  let ok = 0;
  for (const file of files) {
    try {
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); });
      let max = 1200, q = 0.8, data = '';
      for (let k = 0; k < 8; k++) {
        const sc = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        data = c.toDataURL('image/jpeg', q); if (data.length <= 900000) break;
        q = Math.max(0.5, q - 0.1); if (q === 0.5) max = Math.round(max * 0.8);
      }
      await store.add('photos', { data, by: S.who, at: Date.now(), zoom: 1, x: 50, y: 50 }); ok++;
    } catch (x) { console.warn(x); }
  }
  if (!ok) alert('Die Fotos konnten nicht geladen werden.');
  closeSheet(); setTimeout(openPhotos, 400);
});

document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });
boot();
