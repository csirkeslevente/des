/* ---------- Lépések, Energia, Hosszú táv. Az adat az "Oldal Napok" lapról jön, naponta egy sor ---------- */
const kmf = m => { const v = m / 1000; return v >= 99.95 ? ezres(Math.round(v)) : v.toFixed(1).replace('.', ','); };
const hetfo = s => elottnap(s, (nap(s).getUTCDay() + 6) % 7);
const HETN = ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'];
const ig = s => rovid(s).replace('.', '-ig');
/* a felugró a megbökött elem mellé kerül, nem a rész közepére */
function kozel(e, g) {
  const p = nyitva.p, t = g.getBoundingClientRect().top - e.getBoundingClientRect().top, fel = t - p.offsetHeight - 12;
  p.style.top = szor(fel > 50 ? fel : t + g.offsetHeight + 12, 8, Math.max(8, e.offsetHeight - p.offsetHeight - 8)) + 'px';
  if (!document.body.classList.contains('jatek')) { const magas = p.offsetHeight > innerHeight - 112; if (magas) p.style.scrollMargin = '14px'; p.scrollIntoView({block: magas ? 'start' : 'nearest', behavior: lassu() ? 'auto' : 'smooth'}); }
}
function hetek() {
  if (A.hetek) return A.hetek;
  const M = new Map(); A.nn.forEach(x => { const k = hetfo(x.nap); if (!M.has(k)) M.set(k, {nap: k, l: [], m: 0}); const w = M.get(k); w.l.push(x); w.m += x.m; });
  return A.hetek = [...M.values()];
}

/* légvonalban Budapestről Santiago de Compostelába, oda és vissza. A városok az út mentén vannak, a távolság Budapesttől, km */
const VAROS = [['Veszprém', 96], ['Maribor', 278], ['Ljubljana', 381], ['Verona', 657], ['Milánó', 787], ['Torino', 912], ['Grenoble', 1052], ['Avignon', 1171], ['Toulouse', 1433], ['Bayonne', 1654], ['Bilbao', 1773], ['Oviedo', 1987], ['Santiago', 2209]], UTH = 2209;
function utam() {
  if (A.utam) return A.utam;
  const o = A.nn.reduce((s, x) => s + x.m, 0) / 1000, kor = Math.floor(o / UTH), V = kor % 2 ? VAROS.slice(0, -1).reverse().map(([n, d]) => [n, UTH - d]).concat([['Budapest', UTH]]) : VAROS, p = o - kor * UTH, mikor = {};
  let s = 0; A.nn.forEach(x => { const e = s; s += x.m / 1000; V.forEach(([n, d]) => { const h0 = kor * UTH + d; if (e < h0 && s >= h0) mikor[n] = x.nap; }); });
  const tempo = atl(A.nn.slice(-28).map(x => x.m / 1000)), v = A.nn.length ? A.nn[A.nn.length - 1].nap : ma();
  return A.utam = {o, p, V, mikor, volt: V.filter(x => x[1] <= p).pop(), jon: V.find(x => x[1] > p), honnan: kor % 2 ? 'Santiago' : 'Budapest', hova: V[V.length - 1][0], varhato: d => tempo > .3 ? elottnap(v, -Math.ceil((d - p) / tempo)) : ''};
}
const rUt = u => {
  const x = d => 8 + d / UTH * 334, q = x(u.p), cim = u.volt ? u.volt[0] : u.honnan, an = q < 60 ? 'start' : q > 290 ? 'end' : 'middle';
  return `<svg class="utv" viewBox="0 0 350 62" role="img" aria-label="${cim}, ${ezres(Math.round(u.p))} km"><path d="M8 32H342" stroke="#ffffff2b" stroke-width="1.4"/><path pathLength="1" data-ms="1800" data-k="150" d="M8 32H${q.toFixed(1)}" fill="none" stroke="var(--b)" stroke-width="2.4" stroke-linecap="round"/>${[[u.honnan, 0]].concat(u.V).map(([n, d]) => `<circle cx="${x(d).toFixed(1)}" cy="32" r="2.6" fill="${d <= u.p ? 'var(--konnyu)' : '#555555'}"/>`).join('')}<circle class="hi" cx="${q.toFixed(1)}" cy="32" r="4.6" fill="#fff" stroke="#171717" stroke-width="2"/><text class="hi" x="${an === 'middle' ? q.toFixed(1) : an === 'start' ? 8 : 342}" y="16" text-anchor="${an}" fill="#f4f1ea" font-size="13" font-weight="600">${cim}</text><text x="8" y="56" fill="#9c9c9c" font-size="12">${u.honnan}</text><text x="342" y="56" text-anchor="end" fill="#9c9c9c" font-size="12">${u.hova}</text></svg>`;
};

B['Lépések'] = function (e) {
  const H = hetek(); if (A.nn.length < 7) { e.innerHTML = fejlec('Lépések') + ures('Egy hét adat kell hozzá.'); return; }
  const W = H[H.length - 1], E = H[H.length - 2], cel = A.hetiKm, km = W.m / 1000, v = W.l[W.l.length - 1].nap, hatra = kul(v, elottnap(W.nap, -6)), hi = cel - km, K = H.filter(w => w.l.length === 7), jo = K.filter(w => w.m / 1000 >= cel).length, u = utam(), csucs = A.nn.reduce((a, b) => b.m > a.m ? b : a), fel = A.nn.reduce((s, x) => s + (x.fel || 0), 0);
  const jobb = hi <= 0 ? ['+' + kmf(-hi * 1000), 'km ráadás'] : hatra ? [kmf(hi * 1000 / hatra), 'km kell még naponta'] : [kmf(hi * 1000), 'km hiányzott'];
  const gy = w => { let s = 0; return w.l.map(x => [kul(w.nap, x.nap), s += x.m / 1000]); }, max = Math.max(cel, km, E ? E.m / 1000 : 0) * 1.04, X = i => 12 + i / 6 * 326, Y = q => 122 - q / max * 108, vo = P => 'M' + P.map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('L'), G = gy(W), vg = G[G.length - 1];
  const het = [0, 1, 2, 3, 4, 5, 6].map(i => A.nn.filter(x => (nap(x.nap).getUTCDay() + 6) % 7 === i)).map((l, i) => ({i, m: atl(l.map(x => x.m))})), eros = het.reduce((a, b) => b.m > a.m ? b : a), bar = H.slice(-32), bm = Math.max(...bar.map(w => w.m / 1000), cel);
  e.innerHTML = fejlec('Lépések', `<span class="h">${hatra ? 'ez a hét, ' + ig(v) : 'lezárt hét'}</span>`) +
    `<div class="ket"><div><div class="nagy">${kmf(W.m)}</div><div class="h">km, a heti cél ${cel}</div></div><div style="text-align:right"><div class="nagy sarga">${jobb[0]}</div><div class="h">${jobb[1]}</div></div></div>
    <div class="hetv"><svg viewBox="0 0 350 146" role="img" aria-label="A hét km összege naponként"><path class="hi" d="M${X(0)} ${Y(cel / 7).toFixed(1)}L${X(6)} ${Y(cel).toFixed(1)}" stroke="#ffffff59" stroke-dasharray="2 4" fill="none"/><text class="hi" x="${X(6)}" y="${(Y(cel) - 7).toFixed(1)}" text-anchor="end" fill="#b3b3b3" font-size="12">${cel} km</text>${E ? `<path pathLength="1" data-ms="900" d="${vo(gy(E))}" fill="none" stroke="#6a6a6a" stroke-width="1.4" stroke-linejoin="round"/>` : ''}<path class="vez" pathLength="1" data-ms="1400" data-k="450" d="${vo(G.length > 1 ? G : [G[0], G[0]])}" fill="none" stroke="var(--b)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>${G.map((p, i) => `<circle class="hi np" cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="${i === G.length - 1 ? 4.2 : 2.4}" fill="#fff"/>`).join('')}${[1, 2, 3, 4, 5, 6, 0].map((d, i) => `<text x="${X(i)}" y="142" text-anchor="${i === 0 ? 'start' : i === 6 ? 'end' : 'middle'}" fill="${i === vg[0] ? '#f4f1ea' : '#9c9c9c'}" font-size="12">${HET[d]}</text>`).join('')}</svg></div>
    <div class="jel h"><span style="--c:var(--b)">ez a hét</span>${E ? `<span style="--c:#6a6a6a">előző hét, ${kmf(E.m)} km</span>` : ''}<span class="von sz">egyenletes tempó</span></div>
    <div class="csik hetek" aria-hidden="true"><em class="cv" style="bottom:${cel / bm * 100}%"></em>${bar.map(w => `<i class="${w.m / 1000 >= cel ? 'most' : ''}" style="height:${Math.max(2, w.m / 10 / bm)}%"></i>`).join('')}</div><div class="h csikd"><span>${rovid(bar[0].nap)}</span><span class="jelk">megvolt a cél: ${jo}/${K.length} hét</span><span>most</span></div>
    <button class="utg"><span class="h">Légvonalban ${u.honnan === 'Budapest' ? 'Santiagóig' : 'vissza Budapestig'}, ${HOSSZU[nap(A.nn[0].nap).getUTCMonth()]} óta</span>${rUt(u)}<span class="utsz"><b>${ezres(Math.round(u.o))} km</b><span class="h">még ${ezres(Math.round(UTH - u.p))} km</span></span></button>
    <div class="fazisok teny"><button data-t="0"><b>${kmf(csucs.m)} km</b><span class="h">a leghosszabb napod</span></button><button data-t="1"><b>${(fel / 8849).toFixed(1).replace('.', ',')}×</b><span class="h">az Everest, felfelé</span></button><button data-t="2"><b>${kmf(eros.m)} km</b><span class="h">${HETN[(eros.i + 1) % 7]}, a legtöbb</span></button></div>`;
  const sz = $$('.ket .nagy', e), al = $$('.ket .h', e), cimke = $('header .h', e), S = [sz[0].textContent, sz[1].textContent, al[0].textContent, al[1].textContent, cimke.textContent], T = $('.hetv', e), cs = $('.hetek', e);
  const ki = (c, a, b, x, y) => { cimke.textContent = c; sz[0].textContent = a; sz[1].textContent = b; al[0].textContent = x; al[1].textContent = y; }, vissza = () => { ki(S[4], S[0], S[1], S[2], S[3]); jelol(cs, -1); $$('.np', T).forEach((c, i) => c.setAttribute('r', i === G.length - 1 ? 4.2 : 2.4)); };
  huzos(T, cx => { const r = T.getBoundingClientRect(), q = ((cx - r.left) / r.width * 350 - 12) / 326 * 6; let j = 0; G.forEach((p, i) => { if (Math.abs(p[0] - q) < Math.abs(G[j][0] - q)) j = i; }); return j; }, j => { const x = W.l[j]; kijelol(T, vissza); ki(HET[nap(x.nap).getUTCDay()] + ', ' + rovid(x.nap), kmf(x.m), ezres(x.lepes), 'km aznap', 'lépés'); $$('.np', T).forEach((c, i) => c.setAttribute('r', i === j ? 5.4 : 2.4)); }, j => jel('lepes', 'n' + j));
  huzos(cs, holvan(cs, bar.length), i => { const w = bar[i]; kijelol(cs, vissza); ki(rovid(w.nap) + ' hete', kmf(w.m), kmf(w.m / w.l.length), 'km a héten', 'km naponta'); jelol(cs, i); }, i => jel('lepes', 'h' + i));
  bokes(e, '.utg', g => {
    const i = u.V.findIndex(x => x[1] > u.p), l = u.V.slice(Math.max(0, i - 6), i + 2);
    felugro(e, `<div class="h">Ha mindig egy irányba mentél volna</div><div class="kozep sarga" style="margin-top:6px">${u.volt ? u.volt[0] : u.honnan}</div>${l.map(([n, d]) => `<div class="erk${d <= u.p ? '' : ' jon'}"><span>${n}<br><span class="h">${ezres(d)} km</span></span><b>${d <= u.p ? rovid(u.mikor[n] || A.nn[0].nap) : u.varhato(d) ? 'kb. ' + rovid(u.varhato(d)) : ''}</b></div>`).join('')}<p class="h">A várható nap az utolsó négy heted tempójából jön. A táv légvonalban van, úton hosszabb.</p>`); kozel(e, g); jel('lepes', 'u');
  });
  bokes(e, '[data-t]', (g, i) => {
    if (i === 0) { const l = A.nn.slice().sort((a, b) => b.m - a.m).slice(0, 5); felugro(e, `<div class="h">Az öt leghosszabb napod</div>${rCsik(l.map((x, k) => ({n: rovid(x.nap) + ', ' + HETN[nap(x.nap).getUTCDay()], sz: kmf(x.m) + ' km', v: x.m, jo: !k})))}`); }
    else if (i === 1) { const M = {}; A.nn.forEach(x => { const k = x.nap.slice(0, 7); M[k] = (M[k] || 0) + (x.fel || 0); }); const l = Object.keys(M).sort().slice(-12).map(k => ({n: HO[+k.slice(5) - 1], v: M[k], jo: M[k] >= 8849 / 2})); felugro(e, `<div class="h">Ennyit másztál felfelé</div><div class="kozep sarga" style="margin-top:6px">${ezres(Math.round(fel))} m</div>${rOszl(l)}<div class="tengely">${l.map(x => `<span>${x.n}</span>`).join('')}</div><p class="h">Az Everest 8849 méter. Az óra a légnyomásból méri az emelkedést, lépcsőn és túrán is.</p>`); }
    else felugro(e, `<div class="h">Átlagos napi táv a hét napjain</div>${rOszl(het.map(x => ({v: x.m, jo: x.i === eros.i})))}<div class="tengely egyen">${het.map(x => `<span>${HET[(x.i + 1) % 7]}<br>${kmf(x.m)}</span>`).join('')}</div>`);
    kozel(e, g); jel('lepes', 't' + i);
  });
};

/* energia mérce: mi mennyit számít a reggeli töltésben. A napok alsó és felső harmada közti távolság, úgy, hogy az alvás hosszát és az előző nap nyugalmát kiszűri.
   [kulcs, név, érték, kevesebb a jobb, jó, rossz, jó harmad, rossz harmad, "ha" mondat, mi mellett számolja] */
const TOLT = [
  ['st', 'Nyugodt előző nap', x => x.st, 1, 'nyugodt nap után', 'feszült nap után', 'legnyugodtabb nap utáni reggel', 'legfeszültebb nap utánié', 'nyugodt volt az előző napod', ['alvas']],
  ['alvas', 'Hosszú alvás', x => x.alvas, 0, 'hosszú éjszaka után', 'rövid éjszaka után', 'leghosszabb éjszaka utáni reggel', 'legrövidebb utánié', 'hosszan alszol', ['st']],
  ['rem', 'Sok REM alvás', x => x.REM, 0, 'sok REM alvás után', 'kevés REM alvás után', 'legtöbb REM alvás utáni reggel', 'legkevesebb utánié', 'sok a REM alvásod', ['st', 'alvas']],
  ['mely', 'Sok mély alvás', x => x.Mély, 0, 'sok mély alvás után', 'kevés mély alvás után', 'legtöbb mély alvás utáni reggel', 'legkevesebb utánié', 'sok a mély alvásod', ['st', 'alvas']],
  ['kezd', 'Későbbi munkakezdés', x => x.kezd, 0, 'későbbi munkakezdésnél', 'korai munkakezdésnél', 'legkésőbb kezdődő munkanap reggelének', 'legkorábban kezdődőé', 'később kezdesz dolgozni', ['st']],
  ['ebren', 'Kevés ébrenlét', x => x.Ébrenlét, 1, 'kevés ébrenlét után', 'sok ébrenlét után', 'legnyugodtabb éjszaka utáni reggel', 'legtöbbször megszakított utánié', 'keveset vagy ébren éjjel', ['st', 'alvas']],
  ['elt', 'az elalvás ideje', x => x.elt, 1, '', '', '', '', '', ['st', 'alvas']], ['km', 'a séta', x => x.km, 1, '', '', '', '', '', ['st', 'alvas']]
];
/* legkisebb négyzetek módszere: az első oszlop együtthatója, és hányszorosa a saját bizonytalanságának */
function regr(y, X) {
  const n = y.length, P = [y.map(() => 1)].concat(X), k = P.length, sz = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), M = P.map((a, i) => P.map(b => sz(a, b)).concat(P.map((_, j) => +(i === j))));
  for (let c = 0; c < k; c++) {
    let p = c; for (let r = c + 1; r < k; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]]; const d = M[c][c]; if (Math.abs(d) < 1e-9) return null; M[c] = M[c].map(v => v / d);
    for (let r = 0; r < k; r++) if (r !== c) { const f = M[r][c]; M[r] = M[r].map((v, j) => v - f * M[c][j]); }
  }
  const I = M.map(r => r.slice(k)), xy = P.map(a => sz(a, y)), b = I.map(r => sz(r, xy)), e = y.map((v, i) => v - P.reduce((s, a, j) => s + a[i] * b[j], 0));
  return {b: b[1], z: b[1] / Math.sqrt(sz(e, e) / (n - k) * I[1][1])};
}
function mercek() {
  if (A.mercek) return A.mercek;
  const N = new Map(A.nn.map(x => [x.nap, x])), S = new Map(A.napi.map(x => [x.nap, x.stressz])), W = new Map(((A.nyers.lapok || {}).Munka || []).map(r => [iso(r[0]), perc(r[3])])), med = kozep(A.ej.map(x => x.el).filter(x => x != null));
  const l = A.ej.map(x => { const t = elottnap(x.nap), n = N.get(x.nap), y = N.get(t); return Object.assign({}, x, {r: n && n.reg != null ? n.reg : y && y.holnap != null ? y.holnap : null, st: S.get(t), km: y ? y.m : null, kezd: W.get(x.nap), elt: x.el == null ? null : Math.abs(x.el - med)}); }).filter(x => x.r != null && x.st != null), szab = v => { const m = atl(v), s = szoras(v) || 1; return v.map(q => (q - m) / s); };
  return A.mercek = l.length < 60 ? [] : TOLT.map(t => {
    const Q = l.filter(x => t[2](x) != null), n = Math.floor(Q.length / 3); if (n < 15) return null;
    const v = szab(Q.map(x => t[3] ? -t[2](x) : t[2](x))), g = regr(Q.map(x => x.r), [v].concat(t[9].map(k => szab(Q.map(TOLT.find(q => q[0] === k)[2]))))); if (!g) return null;
    const R = v.map((q, i) => [q, Q[i].r]).sort((a, b) => b[0] - a[0]), jo = R.slice(0, n), ro = R.slice(-n), kul = Math.round(g.b * (atl(jo.map(q => q[0])) - atl(ro.map(q => q[0])))), biztos = !!t[4] && kul >= 5 && g.z >= 3;
    return {t, id: t[0], nev: t[1], jo: atl(jo.map(q => q[1])), ro: atl(ro.map(q => q[1])), kul, biztos, fok: !biztos ? 0 : kul >= 20 ? 3 : kul >= 12 ? 2 : 1, db: Q.length, n};
  }).filter(Boolean).sort((a, b) => b.kul - a.kul);
}
const toltok = () => mercek().filter(x => x.biztos), merc = id => toltok().find(x => x.id === id);
/* ugyanaz a magyarázat mindenhol: hány reggel, mit mivel vetett össze */
const toltMi = x => `${x.db} reggelt néztem meg. ${nagyk(aza(x.n))} ${x.n} ${x.t[6]} átlaga ${Math.round(x.jo)}, ${aza(x.n)} ${x.n} ${x.t[7]} ${Math.round(x.ro)}.`;
const toltTiszta = x => `Ha ${{st: 'az alvásod ugyanolyan hosszú', alvas: 'az előző napod ugyanolyan nyugodt', kezd: 'az előző napod ugyanolyan nyugodt'}[x.id] || 'az alvásod ugyanolyan hosszú, és az előző napod ugyanolyan nyugodt'}, ez magában ${x.kul} pontot számít.`;
/* a jel: három kis oszlop. Egy: keveset, kettő: közepesen, három: sokat számít. Ami nem biztos, azon nincs jel */
const mer = n => n ? `<span class="mer" role="img" aria-label="${['', 'keveset', 'közepesen', 'sokat'][n]} számít a reggeli energiádban">${[1, 2, 3].map(i => `<s${i <= n ? ' class="v"' : ''}></s>`).join('')}</span>` : '';
const merSor = id => { const x = merc(id); return x ? `<p class="mersor">${mer(x.fok)}<span>Úgy tűnik, ${x.kul} ponttal több energiával ébredsz, ha ${x.t[8]}.</span></p>` : ''; };
function merLista(e, g) {
  const F = toltok(), nem = mercek().filter(x => !x.biztos && !x.t[4]).map(x => x.nev); if (!F.length) return;
  felugro(e, `<div class="h">Ennyit számít a reggeli energiádban</div><p class="fmond" style="margin-top:6px">Legtöbbet a ${F[0].nev[0].toLowerCase() + F[0].nev.slice(1)} számít.</p><div class="merl">${F.map(x => `<div class="sor app"><span>${x.nev}</span>${mer(x.fok)}<em style="--w:${x.kul / F[0].kul * 100}%"></em><span class="n">+${x.kul}</span></div>`).join('')}</div><p class="h">Ennyi ponttal ébredsz többel a 100-ból, ha ez jól alakul, és a többi ugyanaz. ${Math.max(...F.map(x => x.db))} reggeledből számoltam.</p>${nem.length ? `<p class="h">Nem láttam biztos hatást: ${nem.join(', ')}. A telefonhoz még gyűjtöm a napokat.</p>` : ''}<p class="h">A Garmin az alvást és a stresszt bele is számolja az energiába, ezért ezek eleve erősebbnek látszanak.</p>`);
  kozel(e, g); jel('merce');
}
const merJel = () => toltok().length ? `<button class="merj">${mer(3)}ennyit számít az energiádban</button>` : '';
/* a jelek a helyükre, amikor a rész már kész */
function mercez(e, nev) {
  const tesz = (x, id) => { const m = merc(id); if (x && m) x.insertAdjacentHTML('beforeend', mer(m.fok)); };
  if (nev === 'Alvás') { tesz($('h2', e), 'alvas'); $$('.fazisok button', e).forEach((b, i) => tesz($('.h', b), ['mely', '', 'rem', 'ebren'][i])); const m = $('h2 .mer', e); if (m) m.onclick = ev => { ev.stopPropagation(); merLista(e, m); }; }
  if (nev === 'Heti összesítő') requestAnimationFrame(() => $$('g[data-i]', e).forEach(g => { /* a szám mellé, mert a felirat mellett kilógna */
    const m = merc({'Elég alvás': 'alvas', 'Nyugodt nap': 'st'}[$('text', g).textContent]), t = $('.szam', g); if (!m || !t || !t.isConnected || $('.merv', g)) return; const q = t.getBBox(), x = q.x + q.width + 8, y = +t.getAttribute('y');
    t.insertAdjacentHTML('afterend', `<g class="merv">${[5, 8, 11].map((v, i) => `<rect x="${(x + i * 5).toFixed(1)}" y="${y - v}" width="3" height="${v}" rx="1" fill="${i < m.fok ? 'var(--b)' : '#4a4a4a'}"/>`).join('')}</g>`);
  }));
  bokes(e, '.merj', g => merLista(e, g));
}
B['Energia'] = function (e) {
  const L = A.nn.filter(x => x.reg != null && x.este != null).slice(-30); if (L.length < 7) { e.innerHTML = fejlec('Energia') + ures('Egy hét adat kell hozzá.'); return; }
  const u = L[L.length - 1], reg = u.holnap != null ? u.holnap : u.reg, rn = u.holnap != null ? elottnap(u.nap, -1) : u.nap, F = toltok(), n = L.length + (u.holnap != null ? 1 : 0), w = 322 / n, X = i => 28 + (i + .5) * w, Y = q => 124 - q * 1.12, mi = rn === ma() ? 'ma reggel' : rovid(rn) + ' reggel', leg = F.length ? F[0].kul : 1;
  e.innerHTML = fejlec('Energia', `<span class="h">${mi}</span>`) +
    `<div class="ket"><div><div class="nagy">${reg}</div><div class="h">ébredéskor, 100-ból</div></div><div style="text-align:right"><div class="nagy sarga">${u.este}</div><div class="h">${u.holnap != null ? 'előző nap mélypontja' : 'aznapi mélypont'}</div></div></div>
    <div class="tolt"><svg viewBox="0 0 350 132" role="img" aria-label="Reggeli töltés és a nap mélypontja, ${L.length} nap">${[0, 50, 100].map(q => `<path d="M28 ${Y(q)}H350" stroke="#ffffff14"/><text x="20" y="${Y(q) + 4}" text-anchor="end" fill="#9c9c9c" font-size="12">${q}</text>`).join('')}<g stroke-width="${Math.min(7, w * .62).toFixed(1)}" stroke-linecap="round">${L.map((x, i) => `<path class="e" pathLength="1" data-ms="700" data-k="${Math.round(i / L.length * 700)}" d="M${X(i).toFixed(1)} ${(Y(x.este) - 3).toFixed(1)}V${(Y(x.reg) + 3).toFixed(1)}" stroke="${i >= L.length - 7 ? 'var(--b)' : '#4a4a4a'}"/>`).join('')}</g>${u.holnap != null ? `<circle class="hi" cx="${X(n - 1).toFixed(1)}" cy="${Y(reg)}" r="4" fill="#fff"/>` : ''}</svg></div>
    <div class="h csikd"><span>${rovid(L[0].nap)}</span><span class="jelk">teteje: ébredéskor, alja: a mélypont</span><span>${rovid(rn)}</span></div>
    ${F.length ? `<p class="h fejl">Ennyivel többel ébredsz, ha a többi ugyanaz</p><div class="toltl">${F.map((x, i) => `<button class="sor app" data-i="${i}"><span>${x.nev}</span><em style="--w:${x.kul / leg * 100}%"></em><span class="n">+${x.kul}</span></button>`).join('')}</div>` : ''}`;
  const sz = $$('.ket .nagy', e), al = $$('.ket .h', e), cimke = $('header .h', e), S = [sz[0].textContent, sz[1].textContent, al[1].textContent], T = $('.tolt', e);
  const vissza = () => { sz[0].textContent = S[0]; sz[1].textContent = S[1]; al[1].textContent = S[2]; cimke.textContent = mi; $$('.e', T).forEach(z => z.setAttribute('opacity', 1)); };
  huzos(T, cx => { const r = T.getBoundingClientRect(); return szor(Math.floor(((cx - r.left) / r.width * 350 - 28) / w), 0, L.length - 1); }, j => { const x = L[j]; kijelol(T, vissza); sz[0].textContent = x.reg; sz[1].textContent = x.este; al[1].textContent = 'aznapi mélypont'; cimke.textContent = HET[nap(x.nap).getUTCDay()] + ', ' + rovid(x.nap); $$('.e', T).forEach((z, i) => z.setAttribute('opacity', i === j ? 1 : .35)); }, j => jel('energia', 'n' + j));
  bokes(e, '.toltl button', (g, i) => {
    const x = F[i], t = x.t; felugro(e, `<div class="h">${x.nev}</div>${rCsik([{n: t[4], sz: String(Math.round(x.jo)), v: x.jo, jo: 1}, {n: t[5], sz: String(Math.round(x.ro)), v: x.ro}])}<p>${toltTiszta(x)}</p><p class="h">${toltMi(x)}</p><p class="h">${ESZR}</p>`); kozel(e, g); jel('energia', 'f' + i);
  });
};

/* lassú változások: 28 napos átlag végig. [név, forrás, érték, formátum, magyarázat] */
const TAVL = [
  ['Alvás', 'ej', x => x.alvas, op, 'Ennyit alszol egy éjszaka.'], ['HRV', 'ej', x => x.HRV, v => Math.round(v), 'Nálad a magasabb általában pihentebbet jelent.'], ['Reggeli töltés', 'nn', x => x.reg, v => Math.round(v), 'Ennyivel ébredsz 100-ból.'],
  ['Nyugalmi pulzus', 'nn', x => x.pulz, v => Math.round(v), 'A pihenés közbeni pulzusod. Az alacsonyabb általában pihentebb.'], ['Napi stressz', 'napi', x => x.stressz, v => Math.round(v), 'Az alacsonyabb nyugodtabb napot jelent.'], ['Séta naponta', 'nn', x => x.m, v => kmf(v) + ' km', 'Az átlagos napi távod.', 'km']
];
const csak = s => String(s).replace(' km', '');
B['Hosszú táv'] = function (e) {
  const R = TAVL.map(t => { const l = A[t[1]].map(x => ({nap: x.nap, v: t[2](x)})).filter(x => x.v != null).slice(-365); return l.length < 56 ? null : {t, l, g: simit(l.map(x => x.v), 28).slice(27)}; }).filter(Boolean);
  if (!R.length) { e.innerHTML = fejlec('Hosszú táv') + ures('Két hónap adat kell hozzá.'); return; }
  const el = R[0].l[0].nap;
  e.innerHTML = fejlec('Hosszú táv', `<span class="h">${HOSSZU[nap(el).getUTCMonth()]} óta, 28 napos átlag</span>`) + `<div class="tavl"><div class="tfej h"><span></span><span></span><span>elején</span><span>most</span></div>${R.map((r, i) => { const a = Math.min(...r.g), m = Math.max(...r.g), x = k => 3 + k / (r.g.length - 1) * 124, y = q => 4 + (m - q) / (m - a || 1) * 22; return `<button data-i="${i}"><span>${r.t[0]}${r.t[5] ? `<span class="h"> ${r.t[5]}</span>` : ''}</span><svg viewBox="0 0 132 30" aria-hidden="true"><path pathLength="1" data-ms="1500" data-k="${i * 90}" d="M${r.g.filter((_, k) => k % 3 === (r.g.length - 1) % 3).map((q, k, t) => x(k * 3 + (r.g.length - 1) % 3).toFixed(1) + ' ' + y(q).toFixed(1)).join('L')}" fill="none" stroke="var(--konnyu)" stroke-width="1.5" stroke-linejoin="round"/><circle class="hi" cx="${x(r.g.length - 1)}" cy="${y(r.g[r.g.length - 1]).toFixed(1)}" r="2.8" fill="#fff"/></svg><span class="h">${csak(r.t[3](r.g[0]))}</span><b>${csak(r.t[3](r.g[r.g.length - 1]))}</b></button>`; }).join('')}</div>`;
  bokes(e, '.tavl button', (g, i) => {
    const r = R[i], M = {}; r.l.forEach(x => { const k = x.nap.slice(0, 7); (M[k] = M[k] || []).push(x.v); }); const k = Object.keys(M).filter(q => M[q].length > 6).slice(-12), l = k.map((q, j) => ({n: HO[+q.slice(5) - 1], v: atl(M[q]), jo: j === k.length - 1}));
    felugro(e, `<div class="h">${r.t[0]}, havi átlag</div><div class="kozep sarga" style="margin-top:6px">${r.t[3](l[l.length - 1].v)}</div>${rOszl(l)}<div class="tengely egyen">${l.map(x => `<span>${x.n}<br>${csak(r.t[3](x.v))}</span>`).join('')}</div><p class="h">${r.t[4]}</p>`); kozel(e, g); jel('tavl', i);
  });
};

/* amit ezek a részek maguktól észrevesznek */
function napFelfedez(add, biztos) {
  const N = A.nn; if (N.length < 14) return;
  biztos(() => { /* a legutóbb lezárt hét */
    const K = hetek().filter(w => w.l.length === 7); if (!K.length) return; const w = K[K.length - 1], hi = A.hetiKm - w.m / 1000, l = K.slice(-10), jo = hi <= 0;
    add({id: 'hetkm', nev: 'A hét távja', hely: 'Lépések', ertek: kmf(w.m), kep: [kmf(w.m), `km lett a legutóbbi teljes heted. ${jo ? 'Megvolt a heti célod.' : `${kmf(hi * 1000)} hiányzott a célodhoz.`}`], mondat: jo ? `Megvolt a heti célod, a legutóbbi teljes heted ${kmf(w.m)} km lett.` : `A legutóbbi teljes heted ${kmf(w.m)} km lett, ${kmf(hi * 1000)} hiányzott a célodhoz.`, rajz: rOszl(l.map(q => ({v: q.m / 1000, jo: q.m / 1000 >= A.hetiKm})), A.hetiKm) + alatt(rovid(l[0].nap), rovid(w.nap) + ' hete'), resz: [`A szaggatott vonal a heti célod, ${A.hetiKm} km.`], jegy: 'hk:' + w.nap, suly: 92});
  });
  biztos(() => { /* új város az úton */
    const u = utam(); if (!u.volt || !u.mikor[u.volt[0]]) return; const friss = kul(u.mikor[u.volt[0]], ma()) < 10;
    add({id: 'ut', nev: 'Új város', hely: friss ? 'Lépések' : '', ertek: '', kep: [ezres(Math.round(u.o)), `km ${HOSSZU[nap(N[0].nap).getUTCMonth()]} óta. Légvonalban ez már ${u.volt[0]}.`], mondat: `Ha végig egy irányba mentél volna, már itt járnál: ${u.volt[0]}.`, rajz: rUt(u), resz: [`${ezres(Math.round(u.o))} km ${HOSSZU[nap(N[0].nap).getUTCMonth()]} óta, légvonalban, Budapestről Santiago felé.` + (u.jon ? ` A következő ${u.jon[0]}, még ${Math.ceil(u.jon[1] - u.p)} km.` : '')], jegy: friss ? 'ut:' + u.volt[0] + Math.floor(u.o / UTH) : '', suly: 91});
  });
  biztos(() => { /* mi tölt fel a legjobban */
    const f = toltok()[0]; if (!f) return; const t = f.t;
    add({id: 'tolt', nev: 'Ami feltölt', hely: 'Energia', ertek: '', kep: [String(Math.round(f.jo)), `a reggeli töltésed ${t[4]}, ${t[5]} ${Math.round(f.ro)}. Ezt az adataidból vettem észre.`], mondat: `Úgy tűnik, ${t[4]} jobban feltöltődsz: ${Math.round(f.jo)}, ${t[5]} ${Math.round(f.ro)}.`, rajz: rCsik([{n: t[4], sz: String(Math.round(f.jo)), v: f.jo, jo: 1}, {n: t[5], sz: String(Math.round(f.ro)), v: f.ro}]), resz: [toltMi(f) + ' ' + toltTiszta(f), ESZR], jegy: 'to:' + t[0], suly: 94});
  });
  biztos(() => { /* hányszor merült le */
    const l = N.filter(x => x.este != null).slice(-30); if (l.length < 20) return; const d = l.filter(x => x.este <= 10).length; if (d < 5) return;
    add({id: 'lemer', nev: 'Lemerülés', hely: 'Energia', ertek: '', kep: [d + '/' + l.length, 'napon szinte teljesen lemerültél, 10 vagy az alatti töltésig.'], mondat: `Az utolsó ${l.length} napból ${d} napon szinte teljesen lemerültél.`, rajz: rOszl(l.map(x => ({v: x.este, jo: x.este <= 10}))) + alatt(rovid(l[0].nap), 'sárga: 10 vagy kevesebb'), resz: ['Az oszlop a nap legalacsonyabb töltése, 100-ból. Sárga, ami 10 vagy kevesebb. A Garmin becslése, nem mérés.']});
  });
  biztos(() => { /* lassú, több hónapos változás: HRV le, nyugalmi pulzus föl */
    const a = A.ej.map(x => x.HRV).filter(Boolean), p = N.map(x => x.pulz).filter(Boolean); if (a.length < 112 || p.length < 112) return;
    const h1 = atl(a.slice(-28)), h0 = atl(a.slice(-112, -28)), p1 = atl(p.slice(-28)), p0 = atl(p.slice(-112, -28)); if (Math.round(h0) - Math.round(h1) < 2 || Math.round(p1) - Math.round(p0) < 1) return;
    add({id: 'lassu', nev: 'Lassú változás', hely: 'Hosszú táv', ertek: '', kep: [String(Math.round(h1)), `a HRV-d az utolsó 28 napban, előtte ${Math.round(h0)}. A nyugalmi pulzusod ${Math.round(p0)} helyett ${Math.round(p1)}.`], mondat: `Úgy tűnik, hónapok óta lassan csökken a HRV-d, ${Math.round(h0)} helyett ${Math.round(h1)}, és nő a nyugalmi pulzusod, ${Math.round(p0)} helyett ${Math.round(p1)}.`, rajz: rVonal(simit(a, 28).slice(27), 28) + alatt('28 napos átlag', 'HRV, most'), resz: ['Az utolsó 4 hetet hasonlítottam az előtte lévő 12-höz. Az okát ebből nem lehet tudni.', 'Ezt a te adataidból vettem észre. Ha így marad, vagy panaszod is van mellette, beszéld meg orvossal.'], jegy: 'la:' + ma().slice(0, 7), suly: 93});
  });
}
