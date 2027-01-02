const CIM = 'https://script.google.com/macros/s/AKfycbyT4xJsHIVqBd8ny01I02X6ocWbuNyF28ZFhUIrOfgCD-WVT0oaGFj2XCE6sgRMdFOSIA/exec';
const oldal = document.getElementById('oldal');
const tar = {
  be(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } },
  ki(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
};
let kulcs = tar.be('desKulcs'), A = null, elozo = '';

/* ---------- segédek ---------- */
const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const perc = s => { const m = String(s).match(/^(\d+):(\d\d)/); return m ? +m[1] * 60 + +m[2] : null; };
const op = v => { v = Math.round(v); return Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0'); };
const oraki = v => op(((v % 1440) + 1440) % 1440);
const iso = s => { const m = String(s).match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/); return m ? m[1] + '-' + m[2].padStart(2, '0') + '-' + m[3].padStart(2, '0') : ''; };
const nap = s => new Date(s + 'T12:00:00Z');
const HO = ['jan', 'feb', 'már', 'ápr', 'máj', 'jún', 'júl', 'aug', 'szep', 'okt', 'nov', 'dec'];
const HOSSZU = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
const HET = ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'];
const rovid = s => HO[nap(s).getUTCMonth()] + ' ' + nap(s).getUTCDate() + '.';
const ma = () => new Intl.DateTimeFormat('sv-SE', {timeZone: 'Europe/Budapest'}).format(new Date());
const elottnap = (s, n = 1) => new Date(nap(s) - n * 864e5).toISOString().slice(0, 10);
const kul = (a, b) => Math.round((nap(b) - nap(a)) / 864e5);
const atl = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
const kvant = (a, q) => { const b = a.slice().sort((x, y) => x - y), h = (b.length + 1) * q, i = szor(Math.floor(h), 1, b.length - 1); return b.length < 2 ? b[0] : b[i - 1] + szor(h - i, 0, 1) * (b[i] - b[i - 1]); };
const szoras = a => { const m = atl(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / Math.max(1, a.length - 1)); };
const kozep = a => { const b = a.slice().sort((x, y) => x - y), n = b.length; return n ? (b[(n - 1) >> 1] + b[n >> 1]) / 2 : 0; };
const szor = (v, a, b) => Math.max(a, Math.min(b, v));
const $ = (s, e) => (e || document).querySelector(s);
const $$ = (s, e) => [...(e || document).querySelectorAll(s)];
const jel = (n, x) => document.dispatchEvent(new CustomEvent('des', {detail: {n, x}}));
function szolj(s) { $$('.toast').forEach(t => t.remove()); const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = s; document.body.append(t); setTimeout(() => t.remove(), 3500); }

/* ---------- adat ---------- */
function rendez(a) {
  const k = {nyers: a};
  /* Beállítások lap: név, érték, saját indok, kutatás, forrás, dátum. Személyes adat csak ott van, a kódban nincs. */
  k.beall = (a.beallitasok || []).map(r => ({nev: r[0].trim(), ertek: (r[1] || '').trim(), sajat: r[2] || '', kut: r[3] || '', forras: /^https:\/\//.test(r[4] || '') ? r[4] : '', mikor: r[5] || ''})).filter(b => b.nev);
  k.b = nev => k.beall.find(b => b.nev === nev) || {ertek: '', sajat: '', kut: '', forras: ''};
  const bp = (nev, alap) => { const v = perc(k.b(nev).ertek); return v == null ? alap : v; }, bn = (nev, alap) => +k.b(nev).ertek.replace(/\D/g, '') || alap;
  k.alvasCel = bp('Alvás, legalább', 420); k.elteres = bp('Elalvás eltérése, legfeljebb', 60); k.lepesCel = bn('Lépés, legalább', 10000); k.hrvNap = bn('HRV összehasonlítás, nap', 60);
  k.joNap = bn('Jó hét, sikeres nap', 4); k.joLepes = bn('Jó hét lépésnél, sikeres nap', 3); k.ebrenHatar = bn('Ébrenlét, perc legfeljebb', 20); k.kozKeret = bp('Közösségi keret', 60);
  k.blokkok = a.blokkok.map(b => ({nev: b[0], be: /^be$/i.test(b[1].trim()), sor: +b[2] || 99, tipus: b[3].trim()})).filter(b => b.nev && b.nev !== 'Ami feltűnt').sort((x, y) => x.sor - y.sor);
  k.ej = a.ejszakak.map(r => {
    const e = perc(r[7]), f = perc(r[8]);
    return {nap: iso(r[0]), jott: r[11] || '', alvas: perc(r[1]), Mély: perc(r[2]) || 0, Könnyű: perc(r[3]) || 0, REM: perc(r[4]) || 0, Ébrenlét: perc(r[5]) || 0, HRV: +r[6] || null,
      el: e == null ? null : e < 720 ? e + 1440 : e, fel: f == null ? null : f + (e != null && f + 1440 <= (e < 720 ? e + 1440 : e) ? 2880 : 1440)};
  }).filter(r => r.nap && r.alvas).sort((x, y) => x.nap < y.nap ? -1 : 1);
  /* a sor az ébredés napja, a stressz és a lépés az előtte lévő napé */
  k.napi = a.ejszakak.filter(r => iso(r[0]) && (r[9] || r[10])).map(r => ({nap: elottnap(iso(r[0])), stressz: +r[9] || null, lepes: r[10] === '' || r[10] == null ? null : +String(r[10]).replace(/\D/g, '')})).sort((x, y) => x.nap < y.nap ? -1 : 1);
  /* Oldal Napok lap: nap, lépés, méter, mászás méter, energia reggel, energia mélypont, nyugalmi pulzus, másnap reggeli energia */
  const szamm = v => { const q = String(v == null ? '' : v).replace(/\D/g, ''); return q === '' ? null : +q; }, nl = new Map(); ((a.lapok || {}).Napok || []).forEach(r => { const d = iso(r[0]); if (d && szamm(r[2]) != null) nl.set(d, {nap: d, lepes: szamm(r[1]) || 0, m: szamm(r[2]), fel: szamm(r[3]), reg: szamm(r[4]), este: szamm(r[5]), pulz: szamm(r[6]), holnap: szamm(r[7])}); });
  k.nn = [...nl.values()].sort((x, y) => x.nap < y.nap ? -1 : 1); k.hetiKm = bn('Heti táv, legalább', 50);
  k.stresszHatar = bn('Nyugodt nap, stressz legfeljebb', k.napi.length > 20 ? Math.round(kvant(k.napi.map(x => x.stressz).filter(Boolean), 2 / 3)) : 40);
  k.ej.forEach((x, i) => {
    const e = k.ej.slice(Math.max(0, i - k.hrvNap), i).map(z => z.HRV).filter(Boolean), t = k.ej.slice(Math.max(0, i - 14), i).map(z => z.el).filter(z => z != null);
    if (e.length > 10) { const m = atl(e); x.also = m - .75 * Math.sqrt(atl(e.map(z => (z - m) ** 2))); }
    x.jok = [x.alvas >= k.alvasCel, x.Ébrenlét <= k.ebrenHatar, x.also != null && x.HRV != null && x.HRV >= x.also, t.length > 0 && x.el != null && Math.abs(x.el - kozep(t)) <= k.elteres];
    x.min = x.also == null ? null : Math.min(x.jok[0] ? 3 : 1, Math.max(0, x.jok.filter(Boolean).length - 1)); /* rövid éjszaka legfeljebb közepes */
  });
  /* utolsó 7 éjszaka és a szokásos sáv, ugyanúgy számolva, mint az alvasprogramban */
  const ut = k.ej.length ? k.ej[k.ej.length - 1].nap : '', ab = (f, a, b) => k.ej.filter(x => x.nap >= a && x.nap <= b).map(f).filter(v => v != null);
  k.het = f => {
    if (!ut) return null;
    const tol = elottnap(ut, 6), w = ab(f, tol, ut), t = [];
    if (!w.length) return null;
    for (let m = elottnap(tol, 7); m > k.ej[0].nap; m = elottnap(m, 7)) { const a = ab(f, m, elottnap(m, -6)), b = ab(f, elottnap(m, 28), elottnap(m)); if (a.length >= 5 && b.length >= 20) t.push(atl(a) - atl(b)); }
    const b = ab(f, elottnap(tol, 28), elottnap(tol)), x = {ertek: atl(w)};
    if (t.length >= 8 && b.length >= 14) x.sav = [Math.max(0, atl(b) + kvant(t, .1)), atl(b) + kvant(t, .9)];
    return x;
  };
  k.tel = (a.kepernyo || []).map(x => { const y = Object.assign({eszkoz: 0}, x); y.szabad = Math.max(0, y.ossz - y.eszkoz); y.egyeb = Math.max(0, y.szabad - y.kozossegi - y.video - y.jatek); return y; });
  k.msg = a.uzenetek.map(r => ({mikor: r[0], nap: iso(r[0]), tema: r[1].toLowerCase(), szoveg: r[2], kesz: !!r[3]}));
  k.cel = (a.celok || []).map(r => ({mi: r[0], hatar: perc(r[1]), tol: iso(r[2]), ig: iso(r[3])})).filter(c => c.hatar && c.tol && c.ig);
  k.friss = blokk => {
    const s = a.adatok.filter(r => r[1] === blokk).map(r => ({nap: iso(r[0]), sor: r[2], ertek: r[3], megj: r[4] || ''}));
    const u = s.map(r => r.nap).sort().pop();
    return s.filter(r => r.nap === u);
  };
  k.utolso = tema => { const s = k.msg.filter(m => m.tema === tema.toLowerCase() && !m.kesz), u = s.map(m => m.nap).sort().pop(); return s.filter(m => m.nap === u); };
  return k;
}
const savja = s => { const m = String(s).match(/([\d:]+) és ([\d:]+) között/); return m && [m[1], m[2]].map(x => x.includes(':') ? perc(x) : +x); };
const ert = s => String(s).includes(':') ? perc(s) : +s;

/* ---------- blokkok ---------- */
const FAZ = [['Mély', '--mely'], ['Könnyű', '--konnyu'], ['REM', '--rem'], ['Ébrenlét', '--ebren']];
const TKAT = [['kozossegi', 'közösségi', 'var(--b)'], ['video', 'videó', '#c2c2c2'], ['jatek', 'játék', '#8c8c8c'], ['egyeb', 'egyéb', '#606060'], ['eszkoz', 'eszköz', '#383838']];
const MIN = [['Gyenge', '#a85c3a'], ['Közepes', '#c98030'], ['Jó', '#e0b440'], ['Nagyon jó', '#c0c268']];
const ivelt = (a, zar, k) => { const n = a.length, g = i => zar ? a[(i + n) % n] : a[szor(i, 0, n - 1)], f = v => v.toFixed(1); let s = 'M' + a[0].map(f).join(' '); for (let i = 0; i < (zar ? n : n - 1); i++) { const A0 = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); s += `C${f(b[0] + (c[0] - A0[0]) / k)} ${f(b[1] + (c[1] - A0[1]) / k)} ${f(c[0] - (d[0] - b[0]) / k)} ${f(c[1] - (d[1] - b[1]) / k)} ${f(c[0])} ${f(c[1])}`; } return s + (zar ? 'Z' : ''); };
let nyitva = null;
function csuk() { if (nyitva) { const n = nyitva; nyitva = null; n.p.remove(); if (n.zar) n.zar(); } }
function felugro(e, html, zar) {
  csuk(); const p = document.createElement('div'); p.className = 'felugro'; p.setAttribute('role', 'dialog'); p.innerHTML = '<button aria-label="Bezár">×</button>' + html;
  p.onclick = ev => ev.stopPropagation(); p.firstChild.onclick = csuk; e.append(p); nyitva = {p, zar};
  p.style.top = Math.max(66, (e.offsetHeight - p.offsetHeight) / 2) + 'px';
  if (!lassu()) tempoval(ABLAK, () => { mozdit(p, {transform: 'translateY(22px) scale(.96)'}, {transform: 'none'}, 520, 0, {}); [...p.children].slice(1).forEach((x, i) => mozdit(x, {opacity: 0, transform: 'translateY(10px)'}, {opacity: 1, transform: 'none'}, 500, 60 + i * 45, {})); rajzok(p, 160); });
}
/* kijelölés egy diagramon: helyben írja át a részt, mellé bökve visszaáll */
function kijelol(el, zar) { if (nyitva && nyitva.el === el) return; csuk(); nyitva = {p: {remove() {}}, zar, el}; }
const jelol = (el, i) => { el.classList.toggle('valaszt', i >= 0); [...el.children].filter(x => x.tagName !== 'EM').forEach((b, k) => b.classList.toggle('kiv', k === i)); };
/* húzható diagram: nyomva tartva vagy oldalra húzva végigválogat, függőleges mozdulatra az oldal görög */
function huzos(el, hol, mutat, vege) {
  let x0 = 0, y0 = 0, t = 0, id = null, be = false, i = -1;
  const lep = x => { const j = hol(x); if (j !== i) { i = j; mutat(j); } };
  const kezd = x => { be = true; i = -1; clearTimeout(t); try { el.setPointerCapture(id); } catch (y) {} lep(x); };
  el.classList.add('huzos');
  el.addEventListener('pointerdown', ev => { if (ev.button || id !== null) return; id = ev.pointerId; x0 = ev.clientX; y0 = ev.clientY; be = false; t = setTimeout(() => kezd(x0), 160); });
  el.addEventListener('pointermove', ev => {
    if (ev.pointerId !== id) return; if (be) return lep(ev.clientX);
    const dx = Math.abs(ev.clientX - x0), dy = Math.abs(ev.clientY - y0);
    if (dx > 7 && dx > dy) kezd(ev.clientX); else if (dy > 10) { clearTimeout(t); id = null; }
  });
  el.addEventListener('pointerup', ev => { if (ev.pointerId !== id) return; if (!be) kezd(ev.clientX); id = null; be = false; vege(i); });
  el.addEventListener('pointercancel', ev => { if (ev.pointerId !== id) return; clearTimeout(t); id = null; if (be) { be = false; vege(i); } });
  el.addEventListener('touchmove', ev => { if (be && ev.cancelable) ev.preventDefault(); }, {passive: false});
  el.addEventListener('click', ev => { ev.stopPropagation(); if (!ev.detail) { const g = ev.target.closest('button'), j = g ? [...g.parentNode.children].filter(x => x.tagName === 'BUTTON').indexOf(g) : -1; if (j >= 0) { mutat(j); vege(j); } } });
}
const cimez = x => rovid(x.nap) + (x.min == null ? '' : ' ' + MIN[x.min][0].toLowerCase() + ' éjszaka');
const holvan = (el, n) => x => { const r = el.getBoundingClientRect(); return szor(Math.floor((x - r.left) / r.width * n), 0, n - 1); };
document.addEventListener('click', csuk);
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') csuk(); });
const bokes = (e, sel, f) => $$(sel, e).forEach((g, i) => { g.addEventListener('click', ev => { ev.stopPropagation(); f(g, i); }); if (g.tagName !== 'BUTTON') g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); f(g, i); } }); });
const ures = s => '<div class="ures h">' + s + '</div>';
const fejlec = (nev, jobb) => '<header><h2>' + h(nev) + '</h2>' + (jobb || '') + '</header>';
const csik = l => { const m = Math.max(...l.map(x => x.alvas)), a = Math.min(...l.map(x => x.alvas)) - 60; return l.length < 10 ? '' : `<div class="csik" aria-hidden="true">${l.map((x, i) => `<i class="${i >= l.length - 7 ? 'most' : ''}" style="height:${Math.round((x.alvas - a) / (m - a) * 100)}%"></i>`).join('')}</div><div class="h csikd"><span>${rovid(l[0].nap)}</span><span class="jelk">sárga: utolsó 7 éjszaka</span><span>${rovid(l[l.length - 1].nap)}</span></div>`; };
const celja = () => { const t = ma(); return A.cel.filter(c => /^közösségi/i.test(c.mi) && c.tol <= t && c.ig >= t).pop() || null; };

/* a hét öt szempontja: név, kérdés, szabály, napok [nap, érték, sikerült], miért */
const orak = p => (p % 60 ? op(p) : p / 60) + '\u00a0óra';
const aza = n => /^5|^1$|^1\d{3}$/.test(n) ? 'az' : 'a'; /* névelő szám elé */
const orahoz = p => (p % 60 ? op(p) : p / 60) + '\u00a0órához';
const jokell = p => p[0] === 'Mozgás' ? A.joLepes : A.joNap;
const keret = () => { const c = celja(); return c ? c.hatar : A.kozKeret; };
const indok = b => (b.sajat ? `<p class="h">${h(b.sajat)}</p>` : '') + (b.kut ? `<p class="h">${h(b.kut)}${b.forras ? ` <a href="${h(b.forras)}" target="_blank" rel="noopener">Forrás</a>` : ''}</p>` : '');
const ezres = v => String(v).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
function szempontok(het = 0) {
  const hetb = a => a.slice(-7 * (het + 1), het ? -7 * het : undefined), W = hetb(A.ej), T = hetb(A.tel), N = A.napi.filter(x => x.stressz), L = A.napi.filter(x => x.lepes != null), S = hetb(N), M = hetb(L), kell = het ? 2 : 3;
  if (W.length < 3 || T.length < kell) return null;
  const n1 = x => HET[nap(x.nap).getUTCDay()], ker = keret(), P = [], fel = (nev, kerdes, szabaly, l, bnev, rov) => l.length >= kell && P.push([nev, kerdes, szabaly, l, A.b(bnev), rov]);
  fel('Elég alvás', 'Hány éjszaka aludtál eleget?', `Legalább ${orak(A.alvasCel)} kell hozzá.`, W.map(x => [n1(x), op(x.alvas), x.alvas >= A.alvasCel]), 'Alvás, legalább', `Ennyi éjszaka volt meg a ${orak(A.alvasCel)}.`);
  fel('Nyugodt nap', 'Hány napod volt nyugodt?', `Akkor jó, ha az órád napi stressze legfeljebb ${A.stresszHatar}.`, S.map(x => [n1(x), x.stressz, x.stressz <= A.stresszHatar]), 'Nyugodt nap, stressz legfeljebb', 'Ennyi napod volt nyugodt.');
  fel('Időben alvás', 'Hányszor aludtál el időben?', `Akkor jó, ha a szokott idődtől legfeljebb ${orak(A.elteres)} az eltérés.`, W.map(x => [n1(x), x.el == null ? '?' : oraki(x.el), !!x.jok[3]]), 'Elalvás eltérése, legfeljebb', 'Ennyiszer aludtál el a szokott időben.');
  fel('Mozgás', 'Hány napon volt meg a lépés?', `A célod napi ${ezres(A.lepesCel)} lépés. Fent ezerben látod.`, M.map(x => [n1(x), (x.lepes / 1000).toFixed(1).replace('.', ','), x.lepes >= A.lepesCel]), 'Lépés, legalább', `Ennyi napon volt meg a ${ezres(A.lepesCel)} lépés.`);
  fel('Közösségi keret', 'Hány napon fért bele a keretbe?', `TikTok, Instagram, Facebook, Reddit és Snapchat együtt legfeljebb ${op(ker)}.`, T.map(x => [n1(x), op(x.kozossegi), x.kozossegi <= ker]), 'Közösségi keret', `Ennyi nap fért bele az ${op(ker)} keretbe.`);
  return P.length > 2 ? P : null;
}
/* a kipihentség nem szempont, hanem az eredmény */
function kipihent(het = 0) { const W = A.ej.slice(-7 * (het + 1), het ? -7 * het : undefined).filter(x => x.also != null); return W.map(x => [HET[nap(x.nap).getUTCDay()], x.HRV || '?', !!x.jok[2]]); }
const aranya = p => p[3].filter(d => d[2]).length / p[3].length, osszes = X => Math.round(atl(X.map(aranya)) * 100);

const B = {
  'Heti összesítő'(e) {
    const P = szempontok(); if (!P) { e.innerHTML = fejlec('Heti összesítő') + ures('Még gyűjtöm hozzá az adatot.'); return; }
    const E = szempontok(1), sc = P.map(p => p[3].filter(d => d[2]).length), n = P.length, pt = (i, r) => { const a = (i * 360 / n - 90) * Math.PI / 180; return [175 + Math.cos(a) * r, 146 + Math.sin(a) * r]; };
    const sug = X => X.map(p => 22 + aranya(p) * 90), ut = S => 'M' + S.map((r, i) => pt(i, r).map(v => v.toFixed(1)).join(' ')).join('L') + 'Z', most = sug(P), regi = E && E.length === n ? E : null;
    let s = `<circle cx="175" cy="146" r="112" fill="none" stroke="#ffffff33"/>${regi ? `<path class="mult" d="${ut(sug(regi))}" fill="none" stroke="#6a6a6a" stroke-width="1.2" stroke-linejoin="round"/>` : ''}<path class="alak" d="${ut(most)}" fill="none" stroke="var(--konnyu)" stroke-width="1.4" stroke-linejoin="round"/>${most.map((r, i) => { const q = pt(i, r); return `<circle class="csucs" cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="2.8" fill="#fff"/>`; }).join('')}`;
    P.forEach((p, i) => {
      const l = pt(i, 124), o = l[0] - 175, an = Math.abs(o) < 20 ? 'middle' : o > 0 ? 'start' : 'end', dy = i === 0 ? -20 : l[1] > 200 ? 8 : -4;
      s += `<g role="button" tabindex="0" data-i="${i}" aria-label="${p[0]}, ${sc[i]} nap"><rect x="${an === 'middle' ? 115 : an === 'start' ? l[0] - 8 : -20}" y="${l[1] + dy - 20}" width="${an === 'middle' ? 120 : an === 'start' ? 368 - l[0] : l[0] + 28}" height="48" fill="transparent"/><text x="${l[0]}" y="${l[1] + dy}" text-anchor="${an}" fill="#b3b3b3" font-size="13">${p[0].replace(' keret', '')}</text><text class="szam" x="${l[0]}" y="${l[1] + dy + 17}" text-anchor="${an}" fill="${sc[i] < 3 ? '#909090' : '#f4f1ea'}" font-size="15">${sc[i]} nap</text></g>`;
    });
    const K = kipihent(), kj = K.filter(d => d[2]).length;
    e.innerHTML = fejlec('Heti összesítő', '<span class="h">utolsó 7 nap</span>') + `<svg class="forma" viewBox="-20 -14 390 282">${s}</svg><div class="jel h kozepre"><span style="--c:var(--konnyu)">ez a hét, ${osszes(P)}% sikerült</span>${regi ? `<span style="--c:#757575">múlt hét, ${osszes(regi)}%</span>` : ''}</div><p class="h magy kozepre">Minél kijjebb ér egy pont, annál több napon sikerült. A kör széle: mind a 7.</p>${merJel()}` +
      (K.length ? `<button class="kip"><span>Kipihentség<br><span class="h">ennyi jó reggeled volt</span></span><span class="potty">${K.map(d => `<i class="${d[2] ? 'jo' : ''}"></i>`).join('')}</span><b class="kozep">${kj}/${K.length}</b></button>` : '');
    /* az első pont a kör közepéről indul, minden következő az előzőből válik ki, még mielőtt az megérkezne: vonal, háromszög, négyszög, ötszög, megállás nélkül */
    $('.forma', e).mozog = k => {
      const v = $('.forma', e), a = $('.alak', v), cs = $$('.csucs', v), V = most.map((r, i) => pt(i, r)), jel = {}; v.jel = jel;
      const nyul = GYORS > 2 ? 1.5 : 1, LEP = 105 * nyul, EGY = 340 * nyul, ossz = LEP * (n - 1) + EGY, kezd = k + 120, lagy = x => { x = szor(x, 0, 1); return x * x * (3 - 2 * x); };
      const m = $('.mult', v); if (m) mozdit(m, {opacity: 0}, {opacity: 1}, 400, k, {});
      $$('g[data-i]', v).forEach((x, i) => mozdit(x, {opacity: 0}, {opacity: 1}, 260 * nyul, kezd + i * LEP + EGY * .3, {}));
      futtat(ossz, t => {
        if (!v.isConnected || v.jel !== jel) return false;
        let el = [175, 146]; const L = V.map((c, i) => { const f = t >= 1 ? 1 : lagy((t * ossz - i * LEP) / EGY); return el = [el[0] + (c[0] - el[0]) * f, el[1] + (c[1] - el[1]) * f]; });
        a.setAttribute('d', 'M' + L.map(q => q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join('L') + 'Z');
        cs.forEach((x, i) => { x.setAttribute('cx', L[i][0].toFixed(2)); x.setAttribute('cy', L[i][1].toFixed(2)); x.style.opacity = t >= 1 ? '' : szor(t * ossz / 90, 0, 1); });
      }, kezd);
    };
    const napok = l => `<div class="hetnap">${l.map(d => `<div class="${d[2] ? 'jo' : ''}"><i></i><b>${d[1]}</b><span class="h">${d[0]}</span></div>`).join('')}</div>`;
    bokes(e, 'g[data-i]', (g, i) => {
      const p = P[i];
      felugro(e, `<div class="h">${p[1]}</div><div class="kozep sarga" style="margin-top:6px">${p[3].length} napból ${sc[i]}</div>${napok(p[3])}<p>${p[2]}</p>${indok(p[4])}${merSor({'Elég alvás': 'alvas', 'Nyugodt nap': 'st'}[p[0]])}`);
      jel('forma', i);
    });
    bokes(e, '.kip', () => {
      /* négyhetes átlagok, mert a heti nézet elrejti a lassú változást */
      const h4 = []; for (let v = A.ej.length; v > 14 && h4.length < 8; v -= 28) h4.unshift(atl(A.ej.slice(Math.max(0, v - 28), v).map(x => x.HRV).filter(Boolean)));
      const a = Math.min(...h4), m = Math.max(...h4), x = i => 4 + i / Math.max(1, h4.length - 1) * 292, y = v => 8 + (m - v) / (m - a || 1) * 44, lo = [...A.ej].reverse().find(z => z.also != null);
      felugro(e, `<div class="h">Hány reggel keltél kipihenten?</div><div class="kozep sarga" style="margin-top:6px">${K.length} reggelből ${kj}</div>${napok(K)}<p>Akkor jó, ha a HRV a saját sávodban van${lo ? ', most kb. ' + Math.ceil(lo.also) + ' fölött' : ''}.</p>${indok(A.b('HRV összehasonlítás, nap'))}` +
        (h4.length > 3 ? `<p class="h" style="margin-top:16px">Lassú változás, négyhetes átlagok</p><svg viewBox="0 0 300 60" style="margin-top:6px"><path d="M${h4.map((v, i) => x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join('L')}" fill="none" stroke="var(--b)" stroke-width="2" stroke-linejoin="round"/>${h4.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="${i === h4.length - 1 ? 4 : 2}" fill="#fff"/>`).join('')}</svg><div class="h" style="display:flex;justify-content:space-between"><span>${Math.round(h4[0])}</span><span>most ${Math.round(h4[h4.length - 1])}</span></div>` : ''));
      jel('forma', 9);
    });
  },

  Alvás(e) {
    const o = A.het(x => x.alvas), ph = FAZ.map(z => A.het(x => x[z[0]])), hr = A.het(x => x.HRV);
    if (!o) { e.innerHTML = fejlec('Alvás') + ures('Még nincs mérés.'); return; }
    const v = ph.map(x => x ? x.ertek : 0), K = 2 * Math.PI * 68, cim = 'utolsó 7 éjszaka';
    const l30 = A.ej.slice(-30), sk = FAZ.map((z, i) => { const l = l30.map(x => x[z[0]]).concat(v[i]), a = Math.min(...l), m = Math.max(...l, a + 1), sv = ph[i] && ph[i].sav, hely = x => szor((x - a) / (m - a) * 100, 0, 100); return {hely, sv: sv && [hely(sv[0]), hely(sv[1])]}; });
    const gyuru = v => { const ossz = v.reduce((a, b) => a + b, 0) || 1; let el = 0; return FAZ.map((z, i) => { const d = v[i] / ossz * K, r = `<circle cx="90" cy="90" r="68" fill="none" stroke-width="11" stroke-dasharray="${Math.max(d - 2.5, 1)} ${K}" stroke-dashoffset="${-el}" stroke="var(${z[1]})"/>`; el += d; return r; }).join(''); };
    e.innerHTML = fejlec('Alvás', '<span class="h">7 éjszaka átlaga</span>') + `<button class="gy" data-f="4" aria-label="Alvás átlagosan ${op(o.ertek)}"><svg viewBox="0 0 180 180" aria-hidden="true"><g class="osztas" stroke="#ffffff38">${Array.from({length: 60}, (_, k) => `<path d="M90 ${k % 15 ? 6 : 3}V9" transform="rotate(${k * 6} 90 90)"${k % 15 ? ' opacity=".55"' : ''}/>`).join('')}</g><g class="iv">${gyuru(v)}</g></svg><span class="nagy">${op(o.ertek)}</span></button>` +
      `<div class="fazisok">${FAZ.map((z, i) => `<button data-f="${i}"><b>${op(v[i])}</b><span class="h"><i style="background:var(${z[1]})"></i>${z[0] === 'Ébrenlét' ? 'Ébren' : z[0]}</span><em class="sav">${sk[i].sv ? `<s style="left:${sk[i].sv[0]}%;right:${100 - sk[i].sv[1]}%"></s>` : ''}<u style="left:${sk[i].hely(v[i])}%"></u></em></button>`).join('')}</div>${sk.some(x => x.sv) ? '<div class="jel h kozepre"><span class="pontj">most</span><span class="savj">nálad ez a szokásos</span></div>' : ''}${merJel()}${csik(l30)}`;
    const cs = $('.csik', e), kx = kiemelt('Alvás');
    if (cs && kx && kx.id === 'sor' && kx.db > 1) { const z = document.createElement('em'); z.className = 'zarojel'; z.style.left = `calc(${(1 - Math.min(kx.db, l30.length) / l30.length) * 100}% + 1px)`; cs.append(z); }
    if (cs) {
      const ki = (cim, ossz, f) => { $('header .h', e).textContent = cim; $('.gy .nagy', e).textContent = ossz; $('.iv', e).innerHTML = gyuru(f); $$('.fazisok b', e).forEach((b, i) => b.textContent = op(f[i])); $$('.sav u', e).forEach((u, i) => u.style.left = sk[i].hely(f[i]) + '%'); };
      const vissza = () => { ki('7 éjszaka átlaga', op(o.ertek), v); jelol(cs, -1); };
      huzos(cs, holvan(cs, l30.length), i => { const x = l30[i]; kijelol(cs, vissza); ki(cimez(x), op(x.alvas), FAZ.map(z => x[z[0]])); jelol(cs, i); }, i => jel('ejjel', i));
    }
    const MIT = ['Ilyenkor pihen és épül a tested.', 'Átmenet a többi szakasz között.', 'Ilyenkor álmodsz, és rendeződnek az emlékek.', 'Ennyit voltál ébren elalvás után.'], BN = ['Mély alvás', 'Könnyű alvás', 'REM alvás', 'Ébrenlét, perc legfeljebb'];
    bokes(e, '[data-f]', g => {
      const i = +g.dataset.f, r = i < 4 ? ph[i] : o, sv = r && r.sav, x = r ? r.ertek : 0, el = A.b('Alvás, neked elég');
      felugro(e, `<div class="h">${i < 4 ? FAZ[i][0] : 'Összes alvás'}, ${cim} átlaga</div><div class="kozep sarga" style="margin-top:6px">${op(x)}</div>` +
        (sv ? `<p>${Math.round(x) < Math.round(sv[0]) ? 'A szokásosnál kevesebb.' : Math.round(x) > Math.round(sv[1]) ? 'A szokásosnál több.' : 'A szokásos sávodban van.'}</p><p class="h">Nálad ${op(sv[0])} és ${op(sv[1])} között szokásos.</p>` : '') +
        (i < 4 ? `<p class="h">${MIT[i]}</p>${indok(A.b(BN[i]))}${merSor(['mely', '', 'rem', 'ebren'][i])}` : (el.ertek ? `<p>A cél legalább ${op(A.alvasCel)}, neked ${h(el.ertek)} körül elég.</p>${indok(el)}` : '') + merSor('alvas')));
      jel('fazis', i);
    });
  },

  Képernyőidő(e) {
    const t = A.tel.slice(-7); if (!t.length) { e.innerHTML = fejlec('Képernyőidő') + ures('Még nincs mérés.'); return; }
    const ker = keret(), max = Math.max(...t.map(x => x.ossz), 60), van = t.some(x => x.eszkoz > 0), KT = van ? TKAT : TKAT.slice(0, 4);
    e.innerHTML = fejlec('Képernyőidő', `<span class="h">${t.length} nap átlaga</span>`) +
      `<div class="ket"><div><div class="nagy">${op(atl(t.map(x => x.szabad)))}</div><div class="h">${van ? 'naponta, eszközök nélkül' : 'naponta összesen'}</div></div><div style="text-align:right"><div class="nagy sarga">${op(atl(t.map(x => x.kozossegi)))}</div><div class="h">ebből közösségi</div></div></div>
      <div class="osz"><em style="bottom:${ker / max * 100}%"></em>${t.map(x => `<button aria-label="${rovid(x.nap)}, ${op(x.ossz)}"><span style="height:${x.ossz / max * 100}%">${KT.slice().reverse().map(z => `<i style="flex:${x[z[0]]} 0 0;background:${z[2]}"></i>`).join('')}</span></button>`).join('')}</div>
      <div class="tengely">${t.map(x => `<span>${HET[nap(x.nap).getUTCDay()]}</span>`).join('')}</div>
      <div class="jel h">${KT.slice(0, 4).map(z => `<span style="--c:${z[2]}">${z[1]}</span>`).join('')}</div><div class="jel h">${van ? `<span style="--c:${KT[4][2]}">${KT[4][1]}</span>` : ''}<span class="von sz">közösségi keret, ${op(ker)}</span></div>${van ? '<p class="h magy">Eszköz az, ami munkához kell: Claude, ChatGPT, Gmail, Waze.</p>' : ''}<div class="appok"></div>${gyulo()}`;
    const os = $('.osz', e), sz = $$('.ket .nagy', e), alap = sz.map(x => x.textContent), cimke = $('header .h', e), ac = cimke.textContent;
    const appok = x => { const l = x.appok.slice(0, 4), m = l.length ? l[0][1] : 1; $('.appok', e).innerHTML = `<div class="h">${HET[nap(x.nap).getUTCDay()]}, ${rovid(x.nap)}</div>` + l.map(q => `<div class="sor app"><span>${h(q[0])}</span><em style="--w:${q[1] / m * 100}%"></em><span class="n">${op(q[1])}</span></div>`).join(''); };
    const vissza = () => { sz.forEach((x, k) => x.textContent = alap[k]); cimke.textContent = ac; jelol(os, -1); appok(t[t.length - 1]); };
    appok(t[t.length - 1]);
    huzos(os, holvan(os, t.length), i => { const x = t[i]; kijelol(os, vissza); sz[0].textContent = op(x.szabad); sz[1].textContent = op(x.kozossegi); cimke.textContent = rovid(x.nap); jelol(os, i); appok(x); }, i => jel('nap', i));
  },

  Tanács(e) {
    const t = A.utolso('tanács');
    e.innerHTML = fejlec('Tanács', t[0] ? `<span class="h">${rovid(t[0].nap)}</span>` : '') + (t.map(m => {
      const k = m.szoveg.match(/^([^:.]{2,18}):\s*(.*)$/s), torzs = k ? k[2] : m.szoveg, i = torzs.search(/\. (?=[A-ZÁÉÍÓÖŐÚÜŰ])/);
      const a = i > 0 ? torzs.slice(0, i + 1) : torzs, b = i > 0 ? torzs.slice(i + 2) : '';
      return `<div class="tan">${k ? `<div class="h">${h(k[1])}</div>` : ''}<p class="f">${h(a[0].toUpperCase() + a.slice(1))}</p>${b ? `<p class="h">${h(b)}</p>` : ''}</div>`;
    }).join('') || ures('Hétfőnként írok ide újat.'));
  },

  Alvástérkép(e) {
    const mind = A.ej.filter(x => x.el != null && x.fel != null); if (mind.length < 5) { e.innerHTML = fejlec('Alvástérkép') + ures('Öt éjszaka kell hozzá.'); return; }
    const ny = [30, 90, 365].filter((x, i) => i === 0 || mind.length > [0, 30, 90][i]);
    e.innerHTML = fejlec('Alvástérkép', `<div class="valt">${ny.map(x => `<button aria-pressed="false">${x === 365 ? 'mind' : x + ' nap'}</button>`).join('')}</div>`) +
      `<div class="ket"><div><div class="nagy" data-ora></div><div class="h"></div></div><div style="text-align:right"><div class="nagy" data-ora></div><div class="h"></div></div></div><div class="terkep"></div><div class="jel h">${MIN.map(m => `<span style="--c:${m[1]}">${m[0]}</span>`).join('')}</div><div class="jel h"><span class="hiany">ennyi hiányzott a ${orahoz(A.alvasCel)}</span><span class="von">7 napos átlag</span></div><p class="h magy">A szín négy dologból jön: az alvás hossza, az ébrenlét, a HRV, és hogy mennyire a szokott időben aludtál el.</p>`;
    const g = $$('.valt button', e), T = $('.terkep', e), sz = $$('.ket .nagy', e), al_ = $$('.ket .h', e), cim = $('h2', e);
    const pm = k => '<br>ingadozás ±' + op(szoras(l.map(x => x[k])));
    const jellemzo = () => { sz[0].textContent = oraki(kozep(l.map(x => x.el))); sz[1].textContent = oraki(kozep(l.map(x => x.fel))); al_[0].innerHTML = 'jellemző elalvás' + pm('el'); al_[1].innerHTML = 'jellemző ébredés' + pm('fel'); cim.textContent = 'Alvástérkép'; $$('.e', T).forEach(z => z.setAttribute('opacity', 1)); };
    let l = [], elso = 0, hossz = 0, w = 0;
    const F = 1200, L = 2200, y = v => 10 + (szor(v, F, L) - F) / (L - F) * 182, qx = x => 46 + (kul(elso, x.nap) + .5) * w;
    const rajz = i => {
      g.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      const v = mind[mind.length - 1].nap; l = mind.filter(x => kul(x.nap, v) < ny[i]); elso = l[0].nap; hossz = kul(elso, v) + 1; w = 304 / hossz;
      let o = ''; for (let m = F; m <= 2160; m += 240) o += `<path d="M44 ${y(m)}H350" stroke="#ffffff14"/><text x="34" y="${y(m) + 4}" text-anchor="end" fill="#9c9c9c" font-size="12">${oraki(m)}</text>`;
      const pk = k => l.map((x, j) => [qx(x), y(atl(l.slice(Math.max(0, j - 3), j + 4).map(z => z[k])))]), mo = k => ivelt(pk(k), 0, 6), kx = kiemelt('Alvástérkép'), ik = kx && kx.id === 'irany' && ['el', 'fel'].includes(kx.mutato) ? kx.mutato : '', db = l.filter(x => kul(x.nap, v) < 14).length;
      const kp = l[Math.floor((l.length - 1) / 2)].nap, vast = szor(w * .55, .9, 5.5);
      T.innerHTML = `<svg viewBox="0 0 350 214" role="img" aria-label="Elalvás és ébredés, ${l.length} éjszaka">${o}<g fill="none" stroke="#ffffff59" stroke-width="${Math.max(.6, vast * .28)}">${l.filter(x => x.alvas < A.alvasCel).map(x => `<path class="hi" d="M${qx(x)} ${y(x.el) - vast / 2 - 1}V${y(x.el - (A.alvasCel - x.alvas))}" stroke-dasharray="2 2"/>`).join('')}</g><g stroke-width="${vast}" stroke-linecap="${w > 3 ? 'round' : 'butt'}">${l.map(x => `<path class="e" pathLength="1" data-ms="700" data-k="${Math.round(kul(elso, x.nap) / hossz * 900)}" d="M${qx(x)} ${y(x.el)}V${y(x.fel)}" stroke="${x.min == null ? '#555555' : MIN[x.min][1]}"/>`).join('')}</g><g fill="none">${['el', 'fel'].map(k => { const d = mo(k); return `<path pathLength="1" data-k="500" d="${d}" stroke="#171717" stroke-opacity=".7" stroke-width="3.5"/><path pathLength="1" data-k="500" d="${d}" stroke="#fff" stroke-width="1.5"/>${ik === k && db > 3 ? `<path pathLength="1" data-k="1500" d="${ivelt(pk(k).slice(-db), 0, 6)}" stroke="#171717" stroke-width="6"/><path class="irany" pathLength="1" data-k="1500" d="${ivelt(pk(k).slice(-db), 0, 6)}" stroke="${kx.id === fontos() ? 'var(--egy)' : '#fff'}" stroke-width="3" stroke-linecap="round"/>` : ''}`; }).join('')}</g><g fill="#9c9c9c" font-size="12">${[[46, elso, 'start'], [szor(46 + (kul(elso, kp) + .5) * w, 130, 266), kp, 'middle'], [350, v, 'end']].map(q => `<text x="${q[0]}" y="211" text-anchor="${q[2]}">${rovid(q[1])}</text>`).join('')}</g></svg>`;
      jellemzo();
    };
    g.forEach((b, i) => b.onclick = () => { rajz(i); rajzok(T); sz.forEach(x => porog(x, 800)); jel('tav'); });
    huzos(T, cx => {
      const r = $('svg', T).getBoundingClientRect(), q = ((cx - r.left) / r.width * 350 - 46) / w - .5;
      let j = 0; l.forEach((x, i) => { if (Math.abs(kul(elso, x.nap) - q) < Math.abs(kul(elso, l[j].nap) - q)) j = i; });
      return j;
    }, j => {
      const x = l[j]; kijelol(T, jellemzo);
      sz[0].textContent = oraki(x.el); sz[1].textContent = oraki(x.fel); const hi = A.alvasCel - x.alvas; al_[0].innerHTML = 'elalvás<br>' + (hi > 0 ? `${oraki(x.el - hi)} lett volna jó` : `megvolt a ${orak(A.alvasCel)}`); al_[1].innerHTML = 'ébredés<br>alvás ' + op(x.alvas); cim.textContent = rovid(x.nap) + (x.min == null ? '' : ' ' + MIN[x.min][0].toLowerCase());
      $$('.e', T).forEach((z, i) => z.setAttribute('opacity', i === j ? 1 : .3));
    }, j => jel('terkep', j));
    rajz(0);
  },

  'Korábbi bejegyzések'(e) {
    const jt = new Set(A.blokkok.filter(b => b.tipus === 'jegyzet').map(b => b.nev.toLowerCase()));
    const s = A.msg.filter(m => !jt.has(m.tema) && m.tema !== 'kísérlet napok'), n = [...new Set(s.map(m => m.nap))].sort().reverse();
    e.innerHTML = `<details><summary><h2>Korábbi bejegyzések</h2><span class="h">${n.length} bejegyzés</span></summary>` +
      (n.map(d => `<div class="het"><div class="n h">${rovid(d)}</div>${s.filter(m => m.nap === d).sort((a, b) => (b.tema === 'lényeg') - (a.tema === 'lényeg')).map(m => `<p class="${m.tema === 'lényeg' ? '' : 'h'}">${m.tema === 'kísérlet' ? 'Kísérlet: ' : ''}${h(m.szoveg.replace(/\s*\{[^}]*\}/, '').replace(/ \| /g, ', '))}</p>`).join('')}</div>`).join('') || ures('Még üres.')) + '</details>';
    $('details', e).ontoggle = () => jel('nyit');
  },

  Fény(e) {
    const f = nap_(new Date()), t = nap_(new Date(Date.now() - 864e5)), most = new Date(), p = szor((most - f.fel) / (f.le - f.fel), 0, 1), fent = most > f.fel && most < f.le;
    const ora = d => new Intl.DateTimeFormat('hu-HU', {timeZone: 'Europe/Budapest', hour: 'numeric', minute: '2-digit'}).format(d);
    const an = Math.PI * (1 - p), x = 172 + Math.cos(an) * 150, y = 118 - Math.sin(an) * 100, hossz = (f.le - f.fel) / 6e4, v = Math.round((f.le - f.fel - (t.le - t.fel)) / 1000);
    const hold = ((most - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588853 % 1 + 1) % 1, r = 11, k = Math.cos(hold * 2 * Math.PI) * r;
    const nev = ['újhold', 'növő sarló', 'első negyed', 'növő hold', 'telihold', 'fogyó hold', 'utolsó negyed', 'fogyó sarló'][Math.round(hold * 8) % 8];
    e.innerHTML = fejlec('Fény', '<span class="h">Budapest</span>') + `<svg viewBox="0 0 344 132" style="width:100%;height:auto" role="img" aria-label="A nap útja"><path d="M22 118A150 100 0 0 1 322 118" fill="none" stroke="#555555" stroke-dasharray="2 5"/>${fent ? `<path d="M22 118A150 100 0 0 1 ${x} ${y}" fill="none" stroke="var(--b)" stroke-width="2"/><circle cx="${x}" cy="${y}" r="7" fill="var(--b)"/>` : ''}<path d="M0 118H344" stroke="#555555"/>
      <g transform="translate(172,86)"><circle r="${r}" fill="#313131" stroke="#6c6c6c"/><path d="M0 ${-r}A${r} ${r} 0 0 ${hold < .5 ? 1 : 0} 0 ${r}A${Math.abs(k)} ${r} 0 0 ${(k > 0) === (hold < .5) ? 0 : 1} 0 ${-r}" fill="#f4f1ea"/></g></svg>
      <div class="ket" style="margin-top:10px"><div><div class="kozep">${ora(f.fel)}</div><div class="h">napkelte</div></div><div style="text-align:right"><div class="kozep">${ora(f.le)}</div><div class="h">napnyugta</div></div></div>
      <div class="h" style="margin-top:14px">${fent ? 'Még ' + op((f.le - most) / 6e4) + ' óráig világos van. ' : ''}A nappal ${op(hossz)} hosszú, ${Math.abs(v) < 60 ? Math.abs(v) + ' másodperccel' : Math.round(Math.abs(v) / 60) + ' perccel'} ${v >= 0 ? 'hosszabb' : 'rövidebb'}, mint tegnap. A hold: ${nev}.</div>`;
  },

  Csúcsok(e) {
    const j = (l, f, m) => l.filter(x => f(x) != null).reduce((a, b) => a && (m ? f(a) >= f(b) : f(a) <= f(b)) ? a : b, null), s = [];
    const t = (n, x, v) => x && s.push([n, v(x), rovid(x.nap)]);
    t('Leghosszabb alvás', j(A.ej, x => x.alvas, 1), x => op(x.alvas)); t('Legtöbb mély alvás', j(A.ej, x => x.Mély, 1), x => op(x.Mély));
    t('Legmagasabb HRV', j(A.ej, x => x.HRV, 1), x => x.HRV); t('Legkorábbi elalvás', j(A.ej, x => x.el), x => oraki(x.el)); t('Legkorábbi ébredés', j(A.ej, x => x.fel), x => oraki(x.fel));
    t('Legkevesebb telefon', j(A.tel, x => x.ossz), x => op(x.ossz));
    e.innerHTML = fejlec('Csúcsok', A.ej[0] ? `<span class="h">${rovid(A.ej[0].nap)} óta</span>` : '') + (s.map(r => `<div class="sor" style="grid-template-columns:1fr auto 62px;gap:14px"><span>${r[0]}</span><span class="kozep" style="font-size:18px">${r[1]}</span><span class="h" style="text-align:right">${r[2]}</span></div>`).join('') || ures('Még nincs mérés.'));
  }
};

function jegyzetBlokk(e, nev) {
  const t = A.msg.filter(m => m.tema === nev.toLowerCase() && !m.kesz).reverse();
  e.innerHTML = fejlec(nev, t.length ? `<span class="h">${t.length}</span>` : '') + `<form><input class="mezo" enterkeyhint="done" maxlength="1000" placeholder="Írd ide" aria-label="Új jegyzet"></form>` +
    `<div style="margin-top:14px">${t.map(m => `<div class="sor jegy"><span>${h(m.szoveg)}</span><button aria-label="Kész"></button></div>`).join('')}</div>`;
  if (!t.length) e.lastChild.remove();
  $('form', e).onsubmit = async ev => { ev.preventDefault(); const i = $('input', e), s = i.value.trim(); if (!s) return; i.disabled = true; if (await kuld({mit: 'jegyzet', tema: nev.toLowerCase(), szoveg: s})) jel('jegyzet'); else i.disabled = false; };
  $$('.jegy button', e).forEach((b, i) => b.onclick = () => { b.disabled = true; kuld({mit: 'kesz', mikor: t[i].mikor, tema: A.nyers.uzenetek.find(r => r[0] === t[i].mikor && r[2] === t[i].szoveg)[1], szoveg: t[i].szoveg}).then(o => { if (!o) b.disabled = false; }); });
}
function altalanos(e, b) {
  if (b.tipus === 'jegyzet') return jegyzetBlokk(e, b.nev);
  if (b.tipus === 'számok') {
    const f = A.friss(b.nev);
    e.innerHTML = fejlec(b.nev, f[0] ? `<span class="h">${rovid(f[0].nap)}</span>` : '') + (f.map(r => `<div class="sor" style="grid-template-columns:1fr auto;gap:14px;padding:9px 0"><span>${h(r.sor)}<br><span class="h">${h(r.megj)}</span></span><span class="kozep">${h(r.ertek)}</span></div>`).join('') || ures('Még nincs adat.'));
    return;
  }
  const t = A.utolso(b.nev);
  e.innerHTML = fejlec(b.nev, t[0] ? `<span class="h">${rovid(t[0].nap)}</span>` : '') + (t.map(m => `<div class="tan"><p>${h(m.szoveg)}</p></div>`).join('') || ures('Még üres.'));
}

/* Napkelte és napnyugta, Budapest */
function nap_(d) {
  const R = Math.PI / 180, lw = -19.0402, fi = 47.4979 * R, n = Math.round(d / 864e5 + 2440587.5 - 2451545 - .0009 - lw / 360), Jx = n + .0009 + lw / 360;
  const M = (357.5291 + .98560028 * Jx) * R, C = (1.9148 * Math.sin(M) + .02 * Math.sin(2 * M) + .0003 * Math.sin(3 * M)) * R;
  const la = M + C + (102.9372 + 180) * R, tr = 2451545 + Jx + .0053 * Math.sin(M) - .0069 * Math.sin(2 * la), de = Math.asin(Math.sin(la) * Math.sin(23.4397 * R));
  const w = Math.acos((Math.sin(-.833 * R) - Math.sin(fi) * Math.sin(de)) / (Math.cos(fi) * Math.cos(de))) / R, k = j => new Date((j - 2440587.5) * 864e5);
  return {fel: k(tr - w / 360), le: k(tr + w / 360)};
}

/* ---------- beérkezés: mikor jött meg az adat, és mikor kellett volna ---------- */
const helyi = d => new Intl.DateTimeFormat('sv-SE', {timeZone: 'Europe/Budapest', dateStyle: 'short', timeStyle: 'short'}).format(d);
const masnap = (s, n) => new Date(nap(s).getTime() + n * 864e5).toISOString().slice(0, 10);
const idopont = s => { if (/T.*Z$/.test(s)) s = helyi(new Date(s)); const m = String(s).match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})\D+(\d{1,2}):(\d{2})/); return m ? {nap: iso(s), perc: +m[4] * 60 + +m[5]} : null; };
const ALV = 555, UJRA = 60, ALVIG = ALV + 5 * UJRA + 15; /* az éjszaka első nézése 9:15, utána óránként, az ötödik újrapróba 14:15 */
/* minden sor: név, az utolsó megjött nap, állapot (0 rendben, 1 késett, 2 még próbálja, 3 hiányzik), két rövid szöveg */
function erkezes() {
  const [t, o] = helyi(new Date()).split(' '), most = perc(o), ut = l => l.length ? l[l.length - 1] : null;
  const sor = (nev, x, kell, esedek, hatar, eltol, hogyan) => {
    if (!x) return {nev, nap: '', kell, a: 3, bal: hogyan, jobb: 'még nem jött'};
    if (x.nap < kell) return {nev, nap: x.nap, kell, a: hatar && most < hatar ? 2 : 3, bal: hogyan, jobb: hatar && most < hatar ? 'még próbálom' : 'hiányzik ' + rovid(kell)};
    if (x.ures) return {nev, nap: x.nap, a: 0, bal: 'aznap nem mért az órád', jobb: 'nincs mérés'};
    const j = idopont(x.jott || ''); if (!j) return {nev, nap: x.nap, a: 0, bal: hogyan, jobb: 'megvan'};
    const kes = kul(masnap(x.nap, eltol), j.nap) * 1440 + j.perc - esedek;
    return kes > (hatar ? hatar - esedek + 5 : 20) ? {nev, nap: x.nap, a: 1, bal: `${op(esedek)} helyett ${j.nap === t || kes < 1440 ? '' : rovid(j.nap) + ' '}${op(j.perc)}`, kes: kes < 1440 ? op(kes) : Math.floor(kes / 1440) + ' nap', ma: j.nap === t, jobb: 'késett ' + (kes < 1440 ? op(kes) : Math.floor(kes / 1440) + ' napot')} : {nev, nap: x.nap, a: 0, bal: 'megjött ' + op(j.perc), jobb: 'időben'};
  };
  const hn = nap(t).getUTCDay() || 7, het = masnap(t, 1 - hn - (hn === 1 && most < 630 ? 7 : 0)), he = ut(A.msg.filter(m => m.tema === 'lényeg').map(m => ({nap: m.nap})).sort((x, y) => x.nap < y.nap ? -1 : 1));
  const ejs = A.nyers.ejszakak.map(r => ({nap: iso(r[0]), jott: r[11] || '', ures: !perc(r[1])})).filter(r => r.nap).sort((x, y) => x.nap < y.nap ? -1 : 1);
  return [
    sor('Alvás', ut(ejs), masnap(t, most < ALV ? -1 : 0), ALV, ALVIG, 0, op(ALV) + '-kor nézem, ha kell, óránként újra'),
    sor('Telefon', ut(A.tel), masnap(t, most < 540 ? -2 : -1), 540, 0, 1, '9:00 után küldi a telefonod'),
    sor('Heti értékelés', he, het, 630, hn === 1 ? 810 : 0, 0, 'hétfőn 10:30-kor készítem')
  ];
}

/* az oldal alja: csak az látszik, ami most érvényes. Szint: 0 rendben, 1 folyamatban, 2 hiányzik */
function jegyzetek() {
  const [t, o] = helyi(new Date()).split(' '), most = perc(o), teg = masnap(t, -1), [a, k, he] = erkezes(), baj = [], info = [], keso = [];
  if (a.a === 2) { const n = Math.floor((most - ALV) / UJRA) + 1; baj.push([1, 'A mai éjszakád még nem jött meg. ' + (n > 5 ? 'Most megy az utolsó próba.' : `Újra megnézem kb. ${op(ALV + n * UJRA)}-kor${n === 5 ? ', ez az utolsó próba' : `, még ${6 - n} próba van`}.`)]); }
  if (a.a === 3) baj.push(a.kell === t ? [2, `A mai éjszakád nem jött meg. Nyisd meg a Garmin appot, aztán indítsd el a napi alvás futást, a feladat ott van a Todoistban. Ha kimarad, holnap ${op(ALV)}-kor pótlódik.`] : [2, `Hiányzik az éjszakád (${rovid(a.kell)}), ${most < ALV ? 'ma' : 'holnap'} ${op(ALV)}-kor pótlódik.`]);
  if (k.a === 3) baj.push([k.kell === teg && most < 720 ? 1 : 2, `A képernyőidő (${rovid(k.kell)}) még nem jött meg.` + (k.kell !== teg ? '' : most < 720 ? ' A telefonod küldi, miután feloldottad.' : ' Indítsd el kézzel a Képernyőidő parancsot.')]);
  if (he.a === 2) baj.push([1, 'A heti értékeléshez még várom az adatokat, félóránként újra megnézem.']);
  if (he.a === 3) baj.push([2, he.kell === t ? 'A heti értékelést ma nem tudtam elkészíteni.' : `A heti értékelés (${rovid(he.kell)}) elmaradt.`]);
  if (a.a < 2 && a.nap < t && most < ALV) info.push(`A mai éjszakád ${op(ALV)} után jön.`);
  if (k.a < 3 && k.nap < teg && most < 540) info.push('A tegnapi képernyőidő 9:00 után jön.');
  if (k.a === 1 && k.ma) keso.push('a telefoné ' + k.kes); if (a.a === 1 && a.ma) keso.push('az alvásé ' + a.kes);
  const jo = info.some(x => /jön\.$/.test(x)) ? 'Eddig minden adat' : 'Minden adat';
  return {szint: Math.max(0, ...baj.map(x => x[0])), sorok: (baj.length ? baj.map(x => x[1]) : [keso.length ? `${jo} megjött, ${keso.join(', ')} késéssel.` : `${jo} rendben megjött.`]).concat(info)};
}

/* ---------- sorrend az idő szerint ----------
   Ami ritkán frissül, azon a napon van legelöl, amikor új, egész nap. Máskor a naponta frissülő részek vannak elöl, utánuk a heti, a havi, a végén a hosszú távú. Ezen belül Levi sorrendje marad */
const RITKA = {'Heti összesítő': () => nap(ma()).getUTCDay() === 1};
const HOSSZAN = ['Alvástérkép', 'Hosszú táv', 'Korábbi bejegyzések'];
const idorend = l => { const r = b => RITKA[b.nev] ? RITKA[b.nev]() ? 0 : 2 : HOSSZAN.includes(b.nev) ? 3 : 1; return l.map((b, i) => [r(b), i, b]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).map(x => x[2]); };

/* ---------- oldal ---------- */
B['Heti forma'] = B['Heti összesítő']; /* régi név a mentett adatokban */
function blokkEl(b, o) { const e = document.createElement('section'); e.className = 'b'; e.dataset.nev = b.nev; try { B[b.nev] ? B[b.nev](e, o) : altalanos(e, b); } catch (x) { e.innerHTML = fejlec(b.nev) + ures('Ezt most nem tudtam kirajzolni.'); console.error(x); } kiemel(e, b.nev); try { mercez(e, b.nev); } catch (x) { console.error(x); } const c = $('h2', e); if (c && UTM[b.nev]) c.onclick = ev => { ev.stopPropagation(); utmutato(b.nev); }; return e; }
function kirajzol(o) {
  const t = ma(), d = nap(t);
  oldal.innerHTML = `<div class="fej"><h1>DES</h1><span class="h">${HOSSZU[d.getUTCMonth()]} ${d.getUTCDate()}., ${['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'][d.getUTCDay()]}</span>${menuGomb()}</div><button class="b lenyeg" aria-label="Napi pörgetés indítása"><span>${h(mondat())}</span><i></i></button><div class="felso"></div><main></main>`;
  $('.lenyeg', oldal).onclick = () => osszNyit(true); $('.menug', oldal).onclick = ev => { ev.stopPropagation(); menu(); };
  nyitva = null;
  felso($('.felso', oldal));
  const m = $('main', oldal);
  idorend(A.blokkok.filter(b => b.be || o && o.mind && o.mind.includes(b.nev))).forEach(b => m.append(blokkEl(b, o)));
  const er = erkezes();
  const f = document.createElement('footer'); f.className = 'lab';
  const jz = jegyzetek();
  f.innerHTML = `<button class="kor h" aria-label="Mikor jött meg az adat"><span class="allapot" style="--p:${MIN[[3, 1, 0][jz.szint]][1]}">${jz.sorok.map(x => `<span>${h(x)}</span>`).join('')}<span class="nap">${er.slice(0, 2).filter(x => x.nap).map(x => `${x.nev} ${rovid(x.nap)}`).join(', ')}</span></span><i></i></button>`;
  $('.kor', f).onclick = ev => {
    ev.stopPropagation();
    felugro(f, '<b>Mikor jött meg az adat</b>' + erkezes().map(x => `<div class="erk"><span>${x.nev}${x.nap ? ' ' + rovid(x.nap) : ''}<br><span class="h">${h(x.bal)}</span></span><b class="${x.a === 1 || x.a === 3 ? 'sarga' : ''}">${h(x.jobb)}</b></div>`).join(''));
    const p = $('.felugro', f); p.style.top = 'auto'; p.style.bottom = '0';
  };
  oldal.append(f);
}

/* ---------- menü a fejlécben: futó kísérletek, új kísérlet, beállítások, súgó ---------- */
const MENU = [['Rendezés', 'mi látszik, milyen sorrendben', () => rendezo()], ['Célok', 'a számaid, és hogy miért annyi', () => celok()], ['Bemutató', 'végigvisz, közben kipróbálod', () => cimlap()], ['Útmutató', 'melyik szám mit jelent', () => utmutato('Kezdés')]];
function menuGomb() { const n = felfedez().filter(x => x.kis && !x.veg).length; return `<button class="menug" aria-haspopup="dialog" aria-label="Menü${n ? `, ${n} kísérlet fut` : ''}"><svg viewBox="0 0 22 16" aria-hidden="true"><path d="M1 3H21M1 13H21"/></svg>${n ? `<b>${n}</b>` : ''}</button>`; }
function menu() {
  const f = $('.fej', oldal), K = felfedez().filter(x => x.kis); if (nyitva && nyitva.p.parentNode === f) return csuk();
  const fent = () => { nyitva.p.style.top = f.offsetHeight + 12 + 'px'; };
  felugro(f, `<div class="h">Heti kísérlet</div>${K.length ? K.map(x => `<button class="kisf"><span>${h(x.cim)}</span><span class="h">${x.kerd ? 'kérdésem van' : x.veg ? 'kész' : h(x.ertek)}</span>${kisSav(x)}</button>`).join('') : '<p class="h">Most egy sem fut.</p>'}<button class="msor ujk"><span>Új kísérlet</span><i></i></button><div class="mlista">${MENU.map(m => `<button class="msor"><span>${m[0]}<span class="h">${m[1]}</span></span><i></i></button>`).join('')}</div>`); fent();
  const p = nyitva.p; p.setAttribute('aria-label', 'Menü');
  $$('.kisf', p).forEach((b, i) => b.onclick = () => reszlet(f, K[i], b));
  $('.ujk', p).onclick = () => { felugro(f, '<div class="h">Heti kísérlet</div><p class="fmond" style="margin-top:6px">Mit próbálsz ki hét napig?</p><div class="kisv2"></div>'); kisValaszt($('.kisv2', nyitva.p), csuk); fent(); };
  $$('.mlista .msor', p).forEach((b, i) => b.onclick = () => { csuk(); MENU[i][2](); });
}

/* ---------- a fejléc ---------- */
const NAPON = ['vasárnap', 'hétfőn', 'kedden', 'szerdán', 'csütörtökön', 'pénteken', 'szombaton'];
/* a fejléc mondata: mindig a friss számokból */
const BAJ = {'Elég alvás': 'Kevés volt az alvás.', 'Nyugodt nap': 'Sok volt a feszült nap.', 'Időben alvás': 'Ugrált az elalvásod ideje.', 'Mozgás': 'Kevés volt a mozgás.', 'Közösségi keret': 'A közösségi keret csúszik.'};
const siker = p => p[3].filter(d => d[2]).length, gyenge = P => P.filter(p => siker(p) < jokell(p) * p[3].length / 7).sort((a, b) => siker(a) / jokell(a) - siker(b) / jokell(b));
/* hétfőn a hétről szól, a többi napon a mai éjszakáról. Amíg az nem jött meg, a hét marad */
function napiMondat() {
  const e = A.ej[A.ej.length - 1], t = ma(); if (!e || e.nap !== t || RITKA['Heti összesítő']()) return '';
  const n = A.nn.find(x => x.nap === t), y = A.nn.find(x => x.nap === elottnap(t)), r = n && n.reg != null ? n.reg : y && y.holnap, el = e.min == null ? `${op(e.alvas)} volt az alvásod` : ['Gyenge', 'Közepes', 'Jó', 'Nagyon jó'][e.min] + ' éjszakád volt';
  return r == null ? el + '.' : `${el}, ${e.min != null && e.min < 2 && r >= 75 ? 'mégis ' : e.min > 1 && r < 50 ? 'de csak ' : ''}${r} pont energiával ébredtél.`;
}
function mondat() {
  const ny = napiMondat(); if (ny) return ny;
  const P = szempontok(), E = szempontok(1); if (!P) return 'Összefoglaló';
  const d = E ? osszes(P) - osszes(E) : 0, gy = gyenge(P);
  return (E ? (d > 7 ? 'Jobb heted van, mint a múlt. ' : d < -7 ? 'Gyengébb heted van, mint a múlt. ' : 'Olyan heted van, mint a múlt. ') : '') + (gy.length ? BAJ[gy[0][0]] : 'Minden rendben.');
}
async function hivas(t) { const v = await (await fetch(CIM, {method: 'POST', body: t, credentials: 'omit'})).json(); return v; }
function kapott(a, eroltet) {
  const s = JSON.stringify(Object.assign({}, a, {keszult: 0})), valt = s !== elozo; elozo = s;
  tar.ki('desAdat', JSON.stringify(a)); A = rendez(a);
  const foglalt = document.body.classList.contains('jatek') || $('.lap') || (document.activeElement && document.activeElement.matches('.b input') && document.activeElement.value);
  if (eroltet || (valt && !foglalt)) { const y = scrollY; kirajzol(); scrollTo(0, y); if (O) { osszTolt(); varat(); } }
}
async function kuld(p) {
  try { const v = await hivas(['des', kulcs, JSON.stringify(p)].join('\n')); if (!v.adat) throw new Error(v.hiba || ''); kapott(v.adat, !document.body.classList.contains('jatek')); return true; }
  catch (x) { szolj(x.message && x.message.startsWith('Ilyen') ? x.message + '.' : 'Nem tudtam menteni. Próbáld újra.'); return false; }
}
function kerd(uzenet) {
  oldal.innerHTML = `<div class="fej"><h1>DES</h1></div><p class="lenyeg"></p><form><input class="mezo" type="password" autocomplete="off" placeholder="Kulcs" aria-label="Kulcs"><button class="gomb fo" style="margin-top:12px">Belépés</button></form>`;
  $('.lenyeg', oldal).textContent = uzenet;
  $('form', oldal).onsubmit = ev => { ev.preventDefault(); const k = $('input', oldal).value.trim(); if (k) { kulcs = k; varj('Betöltés'); tolt(); } };
}
const varj = s => { oldal.innerHTML = `<div class="fej"><h1>DES</h1></div><p class="h pulzus" style="margin:26px 2px"></p>`; $('p', oldal).textContent = s; };
async function tolt() {
  try {
    const v = await hivas(kulcs);
    if (v.hiba === 'kulcs') { tar.ki('desKulcs', null); tar.ki('desAdat', null); kulcs = ''; A = null; kerd('Nem jó a kulcs.'); return; }
    if (!v.adat) throw new Error(v.hiba || 'nincs adat');
    tar.ki('desKulcs', kulcs); const elso = !A || !$('main', oldal);
    kapott(v.adat, elso);
    if (elso) indul(); else osszNyit();
  } catch (x) {
    console.error(x);
    if (A) szolj('Nincs kapcsolat, a legutóbbi adatot látod.');
    else { kerd('Nem tudtam betölteni. Próbáld újra.'); $('input', oldal).value = kulcs; }
  }
}
const indul = () => { if (!tar.be('desJatek') && !$('.lap')) cimlap(); else { osszNyit(); ujra(); } };
async function bank(kod, allapot) {
  history.replaceState(null, '', location.pathname);
  varj('Bank összekötése, ez eltarthat egy percig');
  let s;
  try { const v = await hivas(['bank', kod, allapot].join('\n')); s = v.ok ? 'A bank összekötve.' : 'Nem sikerült: ' + v.hiba; }
  catch (x) { s = 'Nem kaptam választ. Nézd meg a táblámat.'; }
  varj(s); $('p', oldal).className = 'lenyeg';
  if (kulcs) { const g = document.createElement('button'); g.className = 'gomb fo'; g.textContent = 'Tovább a Desre'; g.onclick = () => { varj('Betöltés'); A = null; tolt(); }; oldal.append(g); }
}

/* ---------- célok: mi mennyi, és miért ennyi ---------- */
function celok() {
  const l = document.createElement('div'); l.className = 'lap'; l.setAttribute('role', 'dialog'); l.setAttribute('aria-label', 'Célok');
  l.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:19px">Célok</b><button class="link">Bezár</button></div><div class="h" style="margin-top:4px">Miért ennyi? A táblám Beállítások lapján átírhatod.</div><div class="cl">' +
    (A.beall.map(b => `<details><summary><span>${h(b.nev)}</span><b class="szam">${h(b.ertek)}</b></summary>${indok(b)}${b.mikor ? `<p class="h">Döntés: ${h(rovid(iso(b.mikor)))}</p>` : ''}</details>`).join('') || ures('Még nincs beállítás.')) + '</div>';
  $('.link', l).onclick = () => l.remove(); document.body.append(l);
}

/* ---------- rendezés ---------- */
function rendezo(kesz) {
  const l = document.createElement('div'); l.className = 'lap'; l.setAttribute('role', 'dialog'); l.setAttribute('aria-label', 'Rendezés');
  l.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:19px">Rendezés</b><button class="link">Mégse</button></div><div class="h" style="margin-top:4px">Húzd a bal szélénél. A kapcsoló elrejti, az adat megmarad. A Heti összesítőt hétfőn magamtól előre teszem, máskor a napi részek után jön.</div><div class="lista" style="margin-top:12px"></div><form style="display:grid;grid-template-columns:1fr auto;gap:8px;margin-top:18px"><input class="mezo" maxlength="30" placeholder="Új jegyzet blokk neve" aria-label="Új jegyzet blokk neve"><button class="gomb" style="width:auto;padding:12px 18px">Fel</button></form><button class="gomb fo" style="margin-top:22px">Mentés</button>';
  const li = $('.lista', l);
  const fel = () => {
    li.innerHTML = '';
    A.blokkok.forEach(b => {
      const s = document.createElement('div'); s.className = 'rsor'; s.dataset.nev = b.nev;
      s.innerHTML = `<button class="fog" aria-label="${h(b.nev)} mozgatása, fel és le nyíllal is"></button><span>${h(b.nev)}</span><button class="kapcs" role="switch" aria-checked="${b.be}" aria-label="${h(b.nev)}"></button>`;
      $('.kapcs', s).onclick = ev => { const k = ev.currentTarget; k.setAttribute('aria-checked', k.getAttribute('aria-checked') !== 'true'); jel('kapcsol', b.nev); };
      const f = $('.fog', s); let y0 = 0;
      f.onpointerdown = ev => { y0 = ev.clientY; f.setPointerCapture(ev.pointerId); s.classList.add('huz'); };
      f.onpointermove = ev => {
        if (!s.classList.contains('huz')) return;
        let d = ev.clientY - y0; const m = s.offsetHeight + 8;
        while (d > m / 2 && s.nextElementSibling) { s.nextElementSibling.after(s); y0 += m; d -= m; jel('huz'); f.setPointerCapture(ev.pointerId); }
        while (d < -m / 2 && s.previousElementSibling) { s.previousElementSibling.before(s); y0 -= m; d += m; jel('huz'); f.setPointerCapture(ev.pointerId); }
        s.style.transform = `translateY(${d}px)`;
      };
      f.onpointerup = f.onpointercancel = () => { s.classList.remove('huz'); s.style.transform = ''; };
      f.onkeydown = ev => { const n = ev.key === 'ArrowUp' ? s.previousElementSibling : ev.key === 'ArrowDown' ? s.nextElementSibling : null; if (n) { ev.preventDefault(); ev.key === 'ArrowUp' ? n.before(s) : n.after(s); f.focus(); jel('huz'); } };
      li.append(s);
    });
  };
  fel();
  const zar = m => { l.remove(); if (kesz) kesz(m); };
  const g = $$('.gomb', l);
  $('.link', l).onclick = () => zar(false);
  const rend = () => ({mit: 'rend', blokkok: $$('.rsor', li).map(s => [s.dataset.nev, $('.kapcs', s).getAttribute('aria-checked') === 'true'])});
  $('form', l).onsubmit = async ev => { ev.preventDefault(); const i = $('input', l), n = i.value.trim(); if (!n) return; g[0].disabled = true; const r = rend(); if (await kuld(r) && await kuld({mit: 'uj', nev: n})) { i.value = ''; fel(); } g[0].disabled = false; };
  g[1].onclick = async () => { g[1].disabled = true; g[1].textContent = 'Mentés folyamatban'; if (await kuld(rend())) zar(true); else { g[1].disabled = false; g[1].textContent = 'Mentés'; } };
  document.body.append(l); return l;
}

