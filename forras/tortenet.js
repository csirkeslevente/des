/* ---------- napi pörgetés: naponta egyszer magától, a fejlécre bökve bármikor ---------- */
let O = null;
const HAT = ['Gyenge', 'Közepes', 'Jó', 'Nagyon jó'];
/* az e heti teendő a tanácsokból, naponta váltva a kettőt */
function teendo() {
  const t = ma(), l = A.utolso('tanács').map(m => {
    const x = m.szoveg.replace(/^[^:.]{2,18}:\s*/, '').split(/\. (?=[A-ZÁÉÍÓÖŐÚÜŰ])/)[0].replace(/\.$/, ''), q = x.match(/^(\S+) (\d{1,2})-ig (.*)$/s), i = q ? HOSSZU.indexOf(q[1].toLowerCase()) : -1;
    if (i < 0) return {ig: '', sz: x};
    let ig = `${t.slice(0, 4)}-${String(i + 1).padStart(2, '0')}-${q[2].padStart(2, '0')}`; if (kul(m.nap, ig) < 0) ig = +ig.slice(0, 4) + 1 + ig.slice(4);
    return {ig, sz: nagyk(q[3])};
  }).filter(x => !x.ig || x.ig >= t);
  return l.length ? l[kul('2026-01-01', t) % l.length] : null;
}
const ertek7 = p => p[3].map(d => ({n: d[0], jo: d[2], v: /^\d+:\d\d$/.test(d[1]) ? perc(d[1]) : +String(d[1]).replace(',', '.') || 0}));
function gondKep(p) {
  const s = siker(p), n = p[3].length, M = {'Elég alvás': [`éjszakán volt meg a ${orak(A.alvasCel)}.`, A.alvasCel], 'Nyugodt nap': ['napod volt nyugodt.', A.stresszHatar], 'Időben alvás': ['alkalommal aludtál el a szokott időben.', 0], 'Mozgás': [`napon volt meg a ${ezres(A.lepesCel)} lépés.`, A.lepesCel / 1000], 'Közösségi keret': [`napon maradt a közösségi idő ${op(keret())} alatt.`, keret()]}[p[0]], l = ertek7(p);
  return {c: p[0], n: `${s}/${n}`, m: M[0], g: (p[0] === 'Időben alvás' ? `<div class="hetnap">${l.map(x => `<div class="${x.jo ? 'jo' : ''}"><i></i></div>`).join('')}</div>` : rOszl(l, M[1])) + `<div class="tengely">${l.map(x => `<span>${x.n}</span>`).join('')}</div>`};
}
/* legfeljebb hat kép: lejárat, éjszaka, ami új, a hét gyenge pontja, a végén egy teendő */
function kepek() {
  const t = ma(), F = felfedez(), K = [], ej = A.ej[A.ej.length - 1], P = szempontok(), kep = x => ({c: x.claude ? 'Claude vette észre' : x.nev, n: x.kep[0], m: x.kep[1], g: x.id === 'lejar' ? (x.lej.length > 1 ? x.html.replace(/<button class="pipal".*?<\/button>/g, '') : '') : x.rajz + (x.id === 'ev' ? '' : ''), jegy: x.jegy, x});
  const lej = F.find(x => x.id === 'lejar'); if (lej && (ujE(lej) || kul(t, lej.lej[0].nap) < 15)) K.push(kep(lej));
  if (ej) {
    const v = F.find(x => x.id === 'vissza'), hi = A.alvasCel - ej.alvas, C = 2 * Math.PI * 68, o = FAZ.reduce((s, z) => s + ej[z[0]], 0) || 1; let el = 0;
    K.push({c: kul(ej.nap, t) === 0 ? 'Az éjszakád' : 'Utolsó éjszakád, ' + rovid(ej.nap), n: op(ej.alvas), m: (ej.min == null ? 'Ennyit aludtál.' : HAT[ej.min] + ' éjszaka volt.') + (hi > 0 ? ` ${op(hi)} hiányzott a ${orahoz(A.alvasCel)}.` : v && v.gyenge ? ` A regenerációd ${v.gyenge > 1 ? v.gyenge + ' éjszakája' : 'most'} a szokásos alatt van.` : ej.min != null && !ej.jok[3] ? ' A szokottól eltérő időben aludtál el.' : ' A regenerációd rendben van.'),
      g: `<svg class="tgy" viewBox="0 0 180 180" aria-hidden="true"><g class="osztas" stroke="#ffffff38">${Array.from({length: 60}, (_, k) => `<path d="M90 ${k % 15 ? 6 : 3}V9" transform="rotate(${k * 6} 90 90)"/>`).join('')}</g><g class="iv">${FAZ.map(z => { const d = ej[z[0]] / o * C, r = `<circle cx="90" cy="90" r="68" fill="none" stroke-width="11" stroke-dasharray="${Math.max(d - 2.5, 1)} ${C}" stroke-dashoffset="${-el}" stroke="var(${z[1]})"/>`; el += d; return r; }).join('')}</g></svg><div class="jel h tjel">${FAZ.map(z => `<span style="--c:var(${z[1]})">${z[0] === 'Ébrenlét' ? 'ébren' : z[0] === 'REM' ? 'REM' : z[0].toLowerCase()} ${op(ej[z[0]])}</span>`).join('')}</div>`});
  }
  const fo = fontos(); let cl = 0;
  const koz = ujak().sort((a, b) => (b.id === fo) - (a.id === fo)).filter(x => x.kep && x.id !== 'lejar' && x.id !== 'vissza' && (!x.claude || !cl++)).slice(0, 5 - K.length).map(kep), gy = P ? gyenge(P)[0] : null;
  if (gy && koz.length + K.length < 5) koz.push(gondKep(gy));
  if (koz.length < 2) { const r = F.filter(x => x.kep && x.hely && x.id !== 'vissza' && !koz.some(k => k.x === x)); const q = r.find(x => x.id === fo) || r[kul('2026-01-01', t) % r.length]; if (q) koz.unshift(kep(q)); }
  const f = F.find(x => x.id === 'kis'), te = teendo();
  return K.concat(koz, f && f.fut && !f.veg ? {c: 'Heti kísérlet', m: f.cim + '.', g: `<div class="hal"><i style="width:${parseInt(f.ertek) / 7 * 100}%"></i></div><p class="h" style="margin:12px 0 22px">${f.ertek}</p>`, veg: 1} :
    te ? {c: 'Egy dolog a hétre', m: te.sz + '.', g: te.ig ? `<p class="h" style="margin:0 0 22px">${te.ig === t ? 'Ma jár le.' : `${nagyk(HOSSZU[nap(te.ig).getUTCMonth()])} ${nap(te.ig).getUTCDate()}-ig, még ${kul(t, te.ig)} nap.`}</p>` : '', veg: 1, kis: 1} : {c: 'Ennyi a mai', m: mondat(), g: '', veg: 1, kis: 1});
}
const ossz_jegy = () => '3' + (A.ej.length ? A.ej[A.ej.length - 1].nap : ma()) + ((A.utolso('lényeg')[0] || {}).nap || '');
function kepre(i, ir = 1) {
  if (!O) return; const k = O.k[i], regi = $('.kep:not(.megy)', O), e = document.createElement('div'); if (!k) return; O.i = i;
  e.className = 'kep' + (k.n ? '' : ' nagyszov') + (k.x && k.x.id === O.fo ? ' egy' : ''); e.innerHTML = `<div class="kc">${h(k.c)}</div>${k.n ? `<div class="kn${k.n.length > 5 ? ' hosszu' : ''}"><span>${h(k.n)}</span></div>` : ''}<p class="km">${h(k.m)}</p><div class="kg">${k.g || ''}${k.veg ? `<button class="gomb fo tovabb">Irány a Des</button>${k.kis ? '<button class="link kezd">Heti kísérlet indítása</button>' : ''}` : ''}</div>`;
  if (regi) { regi.classList.add('megy'); if (lassu()) regi.remove(); else regi.animate([{opacity: 1, transform: 'none'}, {opacity: 0, transform: `translateX(${-36 * ir}px) scale(.985)`}], {duration: 360, easing: 'cubic-bezier(.4,0,.7,.2)', fill: 'forwards'}).onfinish = () => regi.remove(); }
  $('.kepek', O).append(e);
  if (!lassu()) {
    const k0 = regi ? 320 : 260; [...e.children].forEach((x, j) => mozdit(x, {opacity: 0, transform: `translate(${regi ? 30 * ir : 0}px,${regi ? 0 : 26}px)`}, {opacity: 1, transform: 'none'}, 1000, k0 + j * 120, {}));
    const n = $('.kn span', e); if (n) porog(n, 1700, k0 + 120); szavak($('.km', e), k0 + 380); rajzok($('.kg', e), k0 + 620);
  }
  $$('.tcs i', O).forEach((x, j) => { x.className = j < i ? 'volt' : j === i ? 'most' : ''; });
  if (O.ora) O.ora.cancel(); O.ora = null;
  const b = $('.tcs .most b', O);
  if (!lassu() && !k.veg) { O.ora = b.animate([{transform: 'scaleX(0)'}, {transform: 'none'}], {duration: Math.min(12500, 7600 + k.m.length * 32), fill: 'both'}); O.ora.onfinish = () => lepj(1); if (O.all || document.hidden) O.ora.pause(); }
  if (k.jegy) lattam(k.jegy);
  const v = $('.tovabb', e); if (v) v.onclick = ev => { ev.stopPropagation(); osszZar(); };
  const q = $('.kezd', e); if (q) q.onclick = ev => { ev.stopPropagation(); valaszt(e); };
  jel('kep', i);
}
function valaszt(e) {
  const g = $('.kg', e); $('.kc', e).textContent = 'Heti kísérlet'; $('.km', e).textContent = 'Egy dolog, hét nap. A végén kiderül, látszott-e bármi.'; e.classList.add('valasztas');
  g.innerHTML = KIS.map(k => `<button class="gomb kisg">${h(k)}</button>`).join(''); if (!lassu()) $$('.kisg', g).forEach((x, i) => mozdit(x, {opacity: 0, transform: 'translateY(18px)'}, {opacity: 1, transform: 'none'}, 700, i * 70, {}));
  $$('.kisg', g).forEach(b => b.onclick = async ev => { ev.stopPropagation(); $$('.kisg', g).forEach(z => z.disabled = true); if (await kuld({mit: 'jegyzet', tema: 'kísérlet', szoveg: b.textContent})) { szolj('Elindult. Hét éjszaka múlva itt az eredmény.'); osszZar(); } else $$('.kisg', g).forEach(z => z.disabled = false); });
}
const lepj = d => { if (!O || O.megy) return; const j = O.i + d; if (j >= 0 && j < O.k.length) kepre(j, d); };
const allj = a => { if (!O) return; O.all = a; O.classList.toggle('all', a); if (O.ora && O.ora.playState !== 'finished') a ? O.ora.pause() : O.ora.play(); };
/* új adat jött, miközben nyitva van: csak akkor kezdi elölről, ha új éjszaka vagy új heti üzenet érkezett */
function osszTolt() { if (O && O.jegy !== ossz_jegy()) { O.jegy = ossz_jegy(); tar.ki('desOssz', O.jegy); O.k = kepek(); O.fo = fontos(); csikok(); kepre(0); } }
const csikok = () => { $('.tcs', O).innerHTML = O.k.map(() => '<i><b></b></i>').join(''); };
function osszNyit(kezzel) {
  if (O || !A || document.body.classList.contains('jatek') || $('.lap') || (!kezzel && tar.be('desOssz') === ossz_jegy())) return;
  const K = kepek(); if (K.length < 2) return;
  csuk(); tar.ki('desOssz', ossz_jegy()); scrollTo(0, 0);
  O = document.createElement('div'); O.className = 'tort'; O.setAttribute('role', 'dialog'); O.setAttribute('aria-modal', 'true'); O.setAttribute('aria-label', 'Napi pörgetés'); O.tabIndex = -1;
  O.innerHTML = '<div class="tcs"></div><button class="zar" aria-label="Bezárás">×</button><div class="kepek" aria-live="polite"></div>'; O.k = K; O.fo = fontos(); O.jegy = ossz_jegy(); document.body.append(O); document.documentElement.classList.add('zarva'); csikok(); O.focus({preventScroll: true});
  varat(); if (!lassu() && kezzel) O.animate([{opacity: 0, transform: 'scale(1.03)'}, {opacity: 1, transform: 'none'}], {duration: 420, easing: KIFUT});
  let x0 = 0, y0 = 0, t0 = 0, id = null;
  O.addEventListener('pointerdown', ev => { if (ev.target.closest('button')) return; id = ev.pointerId; x0 = ev.clientX; y0 = ev.clientY; t0 = performance.now(); allj(true); });
  const fel = ev => {
    if (ev.pointerId !== id) return; id = null; allj(false); if (ev.type !== 'pointerup') return; const dx = ev.clientX - x0, dy = ev.clientY - y0, r = O.getBoundingClientRect();
    if (dy > 90 && dy > Math.abs(dx)) return osszZar(); if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) return lepj(dx < 0 ? 1 : -1);
    if (performance.now() - t0 < 320 && Math.abs(dx) < 12 && Math.abs(dy) < 12) lepj(ev.clientX - r.left < r.width * .3 ? -1 : 1);
  };
  O.addEventListener('pointerup', fel); O.addEventListener('pointercancel', fel); O.addEventListener('contextmenu', ev => ev.preventDefault()); O.addEventListener('click', ev => ev.stopPropagation());
  $('.zar', O).onclick = () => osszZar(); kepre(0);
}
async function osszZar() {
  if (!O || O.megy) return; const o = O; o.megy = true; if (o.ora) o.ora.pause(); o.style.pointerEvents = 'none'; document.documentElement.classList.remove('zarva');
  if (!lassu()) { oldal.classList.add('varfej'); oldal.animate([{transform: 'scale(.955)', opacity: .3}, {transform: 'none', opacity: 1}], {duration: 700, easing: KIFUT}); await o.animate([{opacity: 1, transform: 'none'}, {opacity: 0, transform: 'scale(1.045)'}], {duration: 420, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards'}).finished; }
  o.remove(); O = null; oldal.classList.remove('varfej'); fejMozog(); indit();
}
document.addEventListener('keydown', ev => { if (!O) return; if (ev.key === 'Escape') osszZar(); if (ev.key === 'ArrowRight') lepj(1); if (ev.key === 'ArrowLeft') lepj(-1); });
document.addEventListener('visibilitychange', () => { if (O) allj(document.hidden); });
