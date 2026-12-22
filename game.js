// Tebak Jidat: game logic.
// Decks come from words.js (window.DECKS). Every deck there gets a card automatically,
// plus "Campur Semua", which mixes all of them.
{
const D = {};
for (const [k, d] of Object.entries(window.DECKS || {})) {
  const w = [...new Set((d.kata || []).map(s => String(s).trim()).filter(Boolean))];
  if (w.length) D[k] = { n: d.nama || k, s: d.deskripsi || '', w, meja: d.cara === 'meja' };   // cara: "meja" = phone on the table, swipe to answer
}
const K = Object.keys(D);
D.campur = { n: 'Campur Semua', s: 'Semua deck diaduk jadi satu', w: [...new Set(K.flatMap(k => D[k].w))] };

// Card icons. A new deck without its own icon gets the generic card icon.
const IC = {
makanan:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M17 4c-3 4 3 6 0 10M25 3c-3 4 3 6 0 10M33 4c-3 4 3 6 0 10" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/><path d="M38 9L28 24" stroke="#f2b45a" stroke-width="2.5" stroke-linecap="round"/><circle cx="18" cy="23" r="6" fill="#8a5a3c"/><circle cx="29" cy="22" r="6" fill="#7a4c30"/><path d="M5 24h38a19 17 0 0 1-38 0z" fill="#fff"/><path d="M24 24h19a19 17 0 0 1-19 17z" fill="#dde7e6"/><rect x="16" y="40" width="16" height="4" rx="2" fill="#fff"/></svg>`,
kota:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2c4 3 5 7 0 10c-5-3-4-7 0-10z" fill="#f2b45a"/><rect x="20" y="11" width="8" height="3" rx="1" fill="#f2b45a"/><path d="M21.5 14h5L28 34h-8z" fill="#fff"/><path d="M24 14h2.5L28 34h-4z" fill="#dde7e6"/><path d="M8 44l5-10h22l5 10z" fill="#fff"/><path d="M24 34h11l5 10H24z" fill="#dde7e6"/></svg>`,
merek:`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="19" y="2" width="10" height="5" rx="1.5" fill="#f2b45a"/><path d="M20 7h8v6c5 3 6 7 6 11v18a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V24c0-4 1-8 6-11z" fill="#5c2c14"/><path d="M24 7h4v6c5 3 6 7 6 11v18a3 3 0 0 1-3 3h-7z" fill="#4a2210"/><rect x="14" y="24" width="20" height="12" fill="#fff"/><rect x="14" y="28" width="20" height="4" fill="#f2b45a"/></svg>`,
politik:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M15 4h18v22H15z" fill="#fff"/><path d="M19 13l4 4 7-8" fill="none" stroke="#1f5560" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="20" width="36" height="24" rx="3" fill="#1d0b0b"/><rect x="24" y="20" width="18" height="24" rx="3" fill="#2f1515"/><rect x="12" y="20" width="24" height="4" fill="#f2b45a"/><rect x="18" y="31" width="12" height="5" rx="2.5" fill="#f2b45a"/></svg>`,
pop:`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="14" r="11" fill="#1d0b0b"/><path d="M24 3a11 11 0 0 1 0 22z" fill="#2f1515"/><path d="M15 11h18M14 15h20M15 19h18" stroke="#6b5050" stroke-width="1.5"/><rect x="20" y="24" width="8" height="12" rx="3" fill="#f2b45a"/><path d="M24 36v6M16 44h16" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
legenda:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 37V15l10 9 8-15 8 15 10-9v22z" fill="#f2b45a"/><path d="M24 9l8 15 10-9v22H24z" fill="#e09f45"/><rect x="6" y="35" width="36" height="7" rx="2" fill="#fff"/><circle cx="24" cy="28" r="3.5" fill="#1f5560"/></svg>`,
kartun:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 5l8 9 8-9" fill="none" stroke="#f2b45a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="5" y="13" width="38" height="28" rx="6" fill="#fff"/><path d="M24 13h13a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H24z" fill="#dde7e6"/><rect x="10" y="18" width="28" height="18" rx="3" fill="#1f5560"/><path d="M24 19.5l2.3 5 5.400.6-4 3.700 1.100 5.3-4.800-2.700-4.800 2.700 1.100-5.3-4-3.700 5.400-.6z" fill="#f2b45a"/></svg>`,
film:`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="19" width="36" height="23" rx="3" fill="#fff"/><path d="M24 19h15a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H24z" fill="#dde7e6"/><g transform="rotate(-10 6 18)"><rect x="6" y="9" width="36" height="9" rx="2" fill="#1d0b0b"/><path d="M12 9h6l-4 9H8zM24 9h6l-4 9h-6zM36 9h5l-3 9h-6z" fill="#fff"/></g><path d="M20 25l10 5.5-10 5.5z" fill="#f2b45a"/></svg>`,
hewan:`<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="32" rx="11" ry="9" fill="#fff"/><path d="M24 23a11 9 0 0 1 0 18z" fill="#dde7e6"/><ellipse cx="11" cy="20" rx="4.5" ry="6" fill="#f2b45a" transform="rotate(-20 11 20)"/><ellipse cx="19" cy="11" rx="4.5" ry="6.5" fill="#f2b45a"/><ellipse cx="29" cy="11" rx="4.5" ry="6.5" fill="#f2b45a"/><ellipse cx="37" cy="20" rx="4.5" ry="6" fill="#f2b45a" transform="rotate(20 37 20)"/></svg>`,
profesi:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M17 15v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4" fill="none" stroke="#f2b45a" stroke-width="3"/><rect x="5" y="15" width="38" height="27" rx="4" fill="#fff"/><path d="M24 15h15a4 4 0 0 1 4 4v19a4 4 0 0 1-4 4H24z" fill="#dde7e6"/><path d="M5 26h38" stroke="#1f5560" stroke-width="2.5"/><rect x="20" y="22" width="8" height="8" rx="2" fill="#f2b45a"/></svg>`,
gerakan:`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 8q17 7 34 0v15c0 11-7 19-17 21C14 42 7 34 7 23z" fill="#fff"/><path d="M24 11.5q9 0 17-3.5v15c0 11-7 19-17 21z" fill="#dde7e6"/><path d="M13 21q4-5 8 0M27 21q4-5 8 0" fill="none" stroke="#1f5560" stroke-width="3" stroke-linecap="round"/><path d="M14 28h20c-1 6-5 9-10 9s-9-3-10-9z" fill="#f2b45a"/></svg>`,
campur:`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="10" width="22" height="30" rx="4" fill="#f2b45a" transform="rotate(-12 16 25)"/><rect x="20" y="8" width="22" height="30" rx="4" fill="#fff" transform="rotate(10 31 23)"/><text x="31" y="31" text-anchor="middle" font-size="18" font-weight="800" fill="#1f5560" transform="rotate(10 31 23)">?</text></svg>`,
generic:`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="6" width="28" height="36" rx="5" fill="#fff"/><rect x="24" y="6" width="14" height="36" rx="5" fill="#dde7e6"/><rect x="16" y="18" width="16" height="4" rx="2" fill="#1f5560"/><rect x="16" y="26" width="10" height="4" rx="2" fill="#f2b45a"/></svg>`
};

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v } catch (e) { return d } }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }

const S = Object.assign({ dur: 60, ctl: 'auto' }, load('tj-set', {}));
let G = null, last = K[0] || 'campur', rot = 0, manual = false, listening = false, steady = 0, xTap = 0, tmr = 0, actx = null, wl = null;
const sen = { ok: false, z: 0, x: 0 };

$('decks').innerHTML = [...K, 'campur'].map(k =>
  `<button class="deck" data-k="${esc(k)}">${IC[k] || IC.generic}<b>${esc(D[k].n)}</b><small>${D[k].w.length} kata · ${esc(D[k].s)}</small></button>`
).join('');

function opts() { document.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', String(String(S[b.parentNode.dataset.k]) === b.dataset.v))) }
function show(id) { for (const s of ['home', 'game', 'res']) $(s).classList.toggle('on', s === id); scrollTo(0, 0) }
function view(id) { for (const v of document.querySelectorAll('.v')) v.classList.toggle('on', v.id === id) }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }

// Words seen in earlier rounds are skipped until fewer than 25 are left, then the deck starts over.
function deal(k) {
  const all = D[k].w; let seen = new Set(load('tj-seen-' + k, []));
  let pool = all.filter(w => !seen.has(w));
  if (pool.length < 25) { seen = new Set(); pool = all.slice() }
  return { pool: shuffle(pool), seen };
}

// Sound, vibration, keeping the screen awake, fullscreen (each fails quietly where unsupported).
function unlock() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume() } catch (e) { actx = null } }
function beep(f, d, t, v) { if (!actx) return; try { const o = actx.createOscillator(), g = actx.createGain(), n = actx.currentTime; o.type = t || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(v || .18, n); g.gain.exponentialRampToValueAtTime(.0001, n + d); o.connect(g); g.connect(actx.destination); o.start(n); o.stop(n + d + .03) } catch (e) {} }
function buzz(p) { try { navigator.vibrate && navigator.vibrate(p) } catch (e) {} }
async function awake() { try { wl = await navigator.wakeLock.request('screen') } catch (e) { wl = null } }
function sleep() { try { wl && wl.release() } catch (e) {} wl = null }
function fs(free) { try { const d = document.documentElement, r = d.requestFullscreen && d.requestFullscreen(); r && r.then(() => { if (free) return; try { screen.orientation.lock('landscape').catch(() => {}) } catch (e) {} }).catch(() => {}) } catch (e) {} }
function unfs() { try { document.fullscreenElement && document.exitFullscreen().catch(() => {}) } catch (e) {} }

// Tilt sensor. From beta/gamma we take where the screen points:
//   z = up-component of the screen's normal (+1 facing the ceiling, -1 facing the floor, 0 upright)
//   x = up-component of the phone's right edge (used to tell which way it is held sideways)
// Works whichever way the phone is turned and avoids the gamma flip near vertical.
function ori(e) {
  if (e.beta == null || e.gamma == null) return;
  const b = e.beta * Math.PI / 180, g = e.gamma * Math.PI / 180;
  sen.z = Math.cos(b) * Math.cos(g); sen.x = -(Math.cos(b) * Math.sin(g)); sen.ok = true;
  if (!G || G.mode !== 'tilt') return;
  if ($('vReady').classList.contains('on')) {
    if (!manual && innerHeight > innerWidth && Math.abs(sen.x) > .6) { const r = sen.x < 0 ? -90 : 90; if (r !== rot) { rot = r; layout() } }
    if (Math.abs(sen.z) < .35) { steady = steady || performance.now(); if (performance.now() - steady > 700) countdown() } else steady = 0;
  } else if ($('vPlay').classList.contains('on') && !G.busy) {
    if (!G.armed) { if (Math.abs(sen.z) < .35) G.armed = true }   // must come back upright between answers
    else if (sen.z < -.6) answer(true);                            // screen tipped to the floor
    else if (sen.z > .6) answer(false);                            // screen tipped to the ceiling
  }
}

// When the browser stays portrait (rotation lock on) but the phone is held sideways,
// the game screen is rotated in CSS instead.
function layout() {
  const st = $('stage'), W = innerWidth, H = innerHeight, port = H > W, r = G && port && G.mode !== 'swipe' ? rot : 0;
  st.dataset.rot = r;
  if (r) { st.style.width = H + 'px'; st.style.height = W + 'px' } else { st.style.width = ''; st.style.height = '' }
  $('bRot').hidden = !port || !!(G && G.mode === 'swipe');
  if (G && G.cur) fit();
}
function fit() {
  const el = $('word'), st = $('stage'), w = st.clientWidth * .9, h = st.clientHeight * .6;
  el.style.width = w + 'px';
  let f = Math.min(h * .8, 190); el.style.fontSize = f + 'px';
  while (f > 20 && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > h)) { f -= 4; el.style.fontSize = f + 'px' }
}

function pick(k) {
  unlock();
  const meja = D[k].meja;   // table deck: no motion sensor, no turning the screen sideways
  const DOE = window.DeviceOrientationEvent; let p = Promise.resolve('granted');
  // iPhone/iPad ask for motion permission, and only from a tap.
  if (meja) fs(true);
  else if (S.ctl === 'auto' && DOE && typeof DOE.requestPermission === 'function') { try { p = DOE.requestPermission().catch(() => 'denied') } catch (e) { p = Promise.resolve('denied') } }
  else fs();
  if (!meja && !listening) { addEventListener('deviceorientation', ori); listening = true }
  awake();
  clearTimeout(tmr);
  G = Object.assign({ k, i: -1, res: [], mode: null, busy: true, armed: false, cur: null }, deal(k));
  last = k; steady = 0; xTap = 0;
  $('game').classList.remove('tap');
  $('game').classList.toggle('swipe', meja);
  $('rdTitle').textContent = meja ? 'Taruh HP di meja' : 'Taruh HP di dahi';
  $('zTop').firstChild.textContent = meja ? '↑ Geser ke atas = Benar' : 'Lewati ↑';
  $('zBot').firstChild.textContent = meja ? '↓ Geser ke bawah = Lewati' : 'Benar ↓';
  if (meja) {
    G.mode = 'swipe';
    $('rdHint').textContent = 'Kamu yang memperagakan. Lihat katanya, lalu peragakan tanpa suara. Geser ke atas = Benar, ke bawah = Lewati.';
    $('rdNote').textContent = 'Jangan sampai yang menebak melihat layar.';
    $('bGo').hidden = false;
    show('game'); view('vReady'); layout();
    return;
  }
  $('rdHint').textContent = 'Pegang HP menyamping, layar menghadap teman-temanmu.';
  $('rdNote').textContent = 'Mengecek sensor…';
  $('bGo').hidden = true;
  show('game'); view('vReady'); layout();
  if (S.ctl === 'tap') decide('tap'); else p.then(r => { tmr = setTimeout(() => decide(r), 700) });
}
function decide(r) {
  if (!G || G.mode) return;
  G.mode = r === 'granted' && sen.ok ? 'tilt' : 'tap';
  $('game').classList.toggle('tap', G.mode === 'tap');
  $('bGo').hidden = false;
  $('rdHint').textContent = G.mode === 'tilt'
    ? 'Layar menghadap teman. Miring ke bawah = Benar, ke atas = Lewati. Hitungan mulai sendiri begitu HP tegak di dahi.'
    : 'Layar menghadap teman. Ketuk bagian bawah layar = Benar, bagian atas = Lewati.';
  let n = '';
  if (G.mode === 'tap' && S.ctl === 'auto') n = 'Sensor miring tidak terbaca di sini, jadi main pakai ketuk. ';
  if (G.mode === 'tap' && innerHeight > innerWidth) n += 'Tulisan ikut miring? Ketuk Putar layar.';
  $('rdNote').textContent = n;
  steady = 0; layout();
}
function countdown() {
  if (!G || G.counting) return; G.counting = true; steady = 0;
  view('vCount'); let n = 3;
  const step = () => { if (!G) return; if (n === 0) { play(); return } $('cnum').textContent = n; beep(520, .12); n--; tmr = setTimeout(step, 1000) };
  step();
}
function play() {
  view('vPlay'); G.busy = false; G.armed = G.mode !== 'tilt' || Math.abs(sen.z) < .35;
  G.end = performance.now() + S.dur * 1000; G.sec = null;
  next(); clearInterval(G.iv); G.iv = setInterval(clock, 200); clock();
}
function clock() {
  if (!G || G.over) return;
  const left = Math.max(0, Math.ceil((G.end - performance.now()) / 1000));
  if (left !== G.sec) { G.sec = left; $('timer').textContent = left; if (left <= 5 && left > 0) beep(980, .06, 'square', .08) }
  $('timer').classList.toggle('low', left <= 10);
  // Time bar: shrinks from full to empty over the round.
  const frac = Math.max(0, (G.end - performance.now()) / (S.dur * 1000));
  $('tbar').firstChild.style.transform = 'scaleX(' + frac.toFixed(4) + ')';
  $('tbar').classList.toggle('low', left <= 10);
  if (left <= 0) over();
}
function next() {
  G.i++; if (G.i >= G.pool.length) G.pool = G.pool.concat(shuffle(D[G.k].w.slice()));
  G.cur = G.pool[G.i]; G.seen.add(G.cur);
  $('word').textContent = G.cur; fit();
}
function flash(c, t) { const f = $('flash'); f.className = 'on ' + c; f.textContent = t }
function unflash() { $('flash').className = ''; $('flash').textContent = '' }
function answer(ok) {
  if (!G || G.busy || G.over) return; G.busy = true; G.armed = false;
  G.res.push({ w: G.cur, ok }); G.cur = null;
  if (ok) { flash('ok', 'Benar!'); beep(880, .1); setTimeout(() => beep(1320, .16), 90); buzz(80) }
  else { flash('pass', 'Lewati'); beep(300, .22, 'triangle'); buzz([30, 40, 30]) }
  setTimeout(() => { if (!G || G.over) return; unflash(); next(); G.busy = false }, 650);
}
function over() {
  if (!G || G.over) return; G.over = true; G.busy = true; clearInterval(G.iv);
  if (G.cur) G.res.push({ w: G.cur, ok: false, t: true }); G.cur = null;   // word on screen when time ran out
  flash('end', 'Waktu habis!'); beep(220, .7, 'sawtooth', .12); buzz(300);
  tmr = setTimeout(results, 1300);
}
function results() {
  if (!G) return;
  save('tj-seen-' + G.k, [...G.seen]);
  const ok = G.res.filter(r => r.ok).length, ol = $('rList');
  $('rDeck').textContent = D[G.k].n;
  $('rScore').textContent = ok;
  const to = G.res.filter(r => r.t).length;
  $('rSub').textContent = G.res.length + ' kata dimainkan · ' + (G.res.length - ok - to) + ' dilewati' + (to ? ' · ' + to + ' waktu habis' : '');
  ol.textContent = '';
  for (const r of G.res) { const li = document.createElement('li'), m = document.createElement('span'); li.className = r.ok ? 'y' : 'n'; m.textContent = r.ok ? '✓' : r.t ? '⏱' : '✗'; li.append(m, document.createTextNode(r.w)); if (r.t) { const e = document.createElement('em'); e.textContent = 'waktu habis'; li.append(e) } ol.append(li) }
  if (!G.res.length) { const li = document.createElement('li'); li.className = 'n'; li.textContent = 'Belum ada kata yang dimainkan.'; ol.append(li) }
  clearInterval(G.iv); G = null; sleep(); unfs(); unflash(); layout(); show('res');
}
function home() {
  clearTimeout(tmr); if (G) clearInterval(G.iv); G = null; sleep(); unfs(); unflash(); layout(); show('home');
}

$('decks').addEventListener('click', e => { const b = e.target.closest('.deck'); if (b) pick(b.dataset.k) });
document.querySelectorAll('.seg').forEach(g => g.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const k = g.dataset.k;
  S[k] = k === 'dur' ? +b.dataset.v : b.dataset.v; save('tj-set', S); opts();
}));
$('bGo').addEventListener('click', countdown);
$('bBack').addEventListener('click', home);
$('bRot').addEventListener('click', () => { manual = true; rot = rot === 0 ? 90 : rot === 90 ? -90 : 0; layout() });
$('zTop').addEventListener('pointerdown', e => { e.preventDefault(); if (G && G.mode === 'tap') answer(false) });
$('zBot').addEventListener('pointerdown', e => { e.preventDefault(); if (G && G.mode === 'tap') answer(true) });
// Table decks: swipe up = Benar, swipe down = Lewati. One swipe gives one answer,
// and swipes that start while the Benar/Lewati flash is showing are ignored.
let sw = null;
$('vPlay').addEventListener('pointerdown', e => { if (G && G.mode === 'swipe' && !G.busy && !sw && !e.target.closest('button')) sw = { id: e.pointerId, x: e.clientX, y: e.clientY, w: G.cur } });
addEventListener('pointermove', e => {
  if (!sw || e.pointerId !== sw.id) return;
  const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
  if (Math.abs(dy) < 60 || Math.abs(dy) < Math.abs(dx) * 1.2) return;
  const same = G && G.mode === 'swipe' && G.cur === sw.w; sw = null;
  if (same) answer(dy < 0);
});
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, e => { if (sw && e.pointerId === sw.id) sw = null });
$('bX').addEventListener('click', () => {
  if (!G) return;
  if (xTap && performance.now() - xTap < 2500) { xTap = 0; $('xmsg').hidden = true; G.over = true; clearInterval(G.iv); if (G.cur) G.res.push({ w: G.cur, ok: false }); G.cur = null; results() }
  else { xTap = performance.now(); $('xmsg').hidden = false; setTimeout(() => { $('xmsg').hidden = true }, 2500) }
});
$('bAgain').addEventListener('click', () => pick(last));
$('bHome').addEventListener('click', () => show('home'));
addEventListener('resize', layout);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && G) awake() });

opts(); layout();
}
