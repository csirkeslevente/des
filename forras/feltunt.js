/* ---------- ami feltűnt: egy dolog nagyban, a többi alatta. Ami új, az addig marad elöl, amíg meg nem nyitod ---------- */
const latott = () => { try { return JSON.parse(tar.be('desLatott') || '[]'); } catch (x) { return []; } };
const lattam = j => tar.ki('desLatott', JSON.stringify([...new Set(latott().concat(j))].slice(-200)));
const ujak = () => { const l = latott(); return felfedez().filter(x => x.jegy && !l.includes(x.jegy)).sort((a, b) => b.suly - a.suly); };
const nagyk = s => s[0].toUpperCase() + s.slice(1), varhato = n => { const d = masnap(ma(), n); return HOSSZU[+d.slice(5, 7) - 1] + ' ' + +d.slice(8) + '.'; };
const BAN = ['ban', 'ban', 'ban', 'ban', 'ban', 'ban', 'ban', 'ban', 'ben', 'ben', 'ben', 'ben'], hoban = k => HOSSZU[+k.slice(5, 7) - 1] + BAN[+k.slice(5, 7) - 1];

/* rajzok */
const rOszl = (l, cel) => { const m = Math.max(...l.map(x => x.v), cel || 0); return `<div class="foszl" style="--res:${l.length > 40 ? 1 : 4}px" aria-hidden="true">${cel ? `<em style="bottom:${cel / m * 100}%"></em>` : ''}${l.map(x => `<i class="${x.jo ? 'jo' : ''}" style="height:${Math.max(2, x.v / m * 100)}%"></i>`).join('')}</div>`; };
const rCsik = l => { const m = Math.max(...l.map(x => x.v)); return `<div class="fcsik">${l.map(x => `<div><span class="h">${h(x.n)}</span><b>${h(x.sz)}</b><em class="${x.jo ? 'jo' : ''}" style="--w:${x.v / m * 100}%"></em></div>`).join('')}</div>`; };
const rVonal = (v, ut, hatar) => { /* a vége sárga, a határ szaggatott */
  const H = hatar == null ? v : v.concat(hatar), a = Math.min(...H), m = Math.max(...H), x = i => 5 + i / (v.length - 1) * 340, y = q => 8 + (m - q) / (m - a || 1) * 74, d = (i, j) => 'M' + v.slice(i, j).map((q, k) => x(i + k).toFixed(1) + ' ' + y(q).toFixed(1)).join('L');
  return `<svg class="fvon" viewBox="0 0 350 90" aria-hidden="true">${hatar == null ? '' : `<path d="M5 ${y(hatar)}H345" stroke="#ffffff66" stroke-dasharray="2 4"/>`}<path d="${d(0, v.length - ut + 1)}" fill="none" stroke="#757575" stroke-width="2" stroke-linejoin="round"/><path d="${d(v.length - ut, v.length)}" fill="none" stroke="#e8a010" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(v.length - 1)}" cy="${y(v[v.length - 1])}" r="4" fill="#fff"/></svg>`;
};
const alatt = (a, b) => `<div class="h csikd"><span>${a}</span><span>${b}</span></div>`;
const simit = (l, n) => l.map((_, i) => atl(l.slice(Math.max(0, i - n + 1), i + 1)));

/* új irány: az utolsó 14 nap az előtte lévő 8 héthez képest. 3,5 fölött szólal meg, 2,2 alatt hallgat el, így ritkán és biztosan jelez */
const IRANY = [
  ['el', 'később alszol el', 'korábban alszol el', oraki, '', x => x.el, 'ej', 'Elalvás'], ['fel', 'később kelsz', 'korábban kelsz', oraki, ' körül', x => x.fel, 'ej', 'Kelés'],
  ['alvas', 'többet alszol', 'kevesebbet alszol', op, '', x => x.alvas, 'ej', 'Alvás'], ['mely', 'több a mély alvásod', 'kevesebb a mély alvásod', op, '', x => x.Mély, 'ej', 'Mély alvás'],
  ['rem', 'több a REM alvásod', 'kevesebb a REM alvásod', op, '', x => x.REM, 'ej', 'REM alvás'], ['hrv', 'magasabb a HRV-d', 'alacsonyabb a HRV-d', v => Math.round(v), '', x => x.HRV, 'ej', 'HRV'],
  ['st', 'feszültebbek a napjaid', 'nyugodtabbak a napjaid', v => Math.round(v), ' a stressz', x => x.stressz, 'napi', 'Napi stressz'], ['lep', 'többet mozogsz', 'kevesebbet mozogsz', v => ezres(Math.round(v / 100) * 100), ' lépés naponta', x => x.lepes, 'napi', 'Lépés'],
  ['tel', 'többet telefonozol', 'kevesebbet telefonozol', op, ' naponta', x => x.szabad, 'tel', 'Telefon'], ['koz', 'több a közösségi appod', 'kevesebb a közösségi appod', op, ' naponta', x => x.kozossegi, 'tel', 'Közösségi']
];
const kulonb = (X, Y) => { const s = Math.sqrt(szoras(X) ** 2 / X.length + szoras(Y) ** 2 / Y.length); return s ? (atl(X) - atl(Y)) / s : 0; };
function iranyok() {
  return IRANY.map(t => {
    const l = A[t[6]].map(x => ({nap: x.nap, v: t[5](x)})).filter(x => x.v != null); if (l.length < 40) return null;
    const v = l[l.length - 1].nap; l.forEach(x => x.k = kul(x.nap, v)); let be = 0, tol = '', q = null;
    for (let k = 60; k >= 0; k--) {
      const X = l.filter(x => x.k >= k && x.k < k + 14).map(x => x.v), Y = l.filter(x => x.k >= k + 14 && x.k < k + 70).map(x => x.v);
      if (X.length < 10 || Y.length < 30) { be = 0; continue; }
      const z = kulonb(X, Y), ir = Math.sign(z); q = {z, uj: atl(X), regi: atl(Y)};
      if (be && (ir !== be || Math.abs(z) < 2.2)) be = 0;
      if (!be && Math.abs(z) >= 3.5) { be = ir; tol = elottnap(v, k); }
    }
    return q && Object.assign(q, {t, be, tol, l, mondat: `${q.z > 0 ? t[1] : t[2]}: ${t[3](q.regi)} helyett ${t[3](q.uj)}${t[4]}`});
  }).filter(Boolean).sort((a, b) => Math.abs(b.z) - Math.abs(a.z));
}

/* heti kísérlet: a Des tábla Üzenetek lapjára kerül, 7 éjszaka után a Des összeveti az előtte lévő 28-cal */
const KIS = ['Lefekvés előtt fél óráig nincs telefon', 'Minden este ugyanakkor fekszem, fél órán belül', 'Hétvégén is 9 előtt kelek', 'Minden nap megvan a lépés'];
function kiserlet() {
  const m = A.msg.filter(x => x.tema === 'kísérlet' && !x.kesz).pop();
  if (!m) return {id: 'kis', nev: 'Heti kísérlet', ertek: 'indíts egyet', mondat: 'Egy dolog, hét nap. A végén kiderül, látszott-e bármi.', mind: 1, valaszt: 1, rajz: ''};
  const n = kul(m.nap, ma()), ab = (t, a, b) => A[t[6]].filter(x => kul(m.nap, x.nap) >= a && kul(m.nap, x.nap) < b).map(t[5]).filter(v => v != null), alap = {id: 'kis', nev: 'Heti kísérlet', cim: m.szoveg, fut: m};
  const megvan = A.ej.filter(x => kul(m.nap, x.nap) >= 1 && kul(m.nap, x.nap) <= 7).length;
  if (n < 8 && megvan < 7) return Object.assign(alap, {ertek: `${szor(n, 0, 7)}/7 nap`, mondat: m.szoveg + '.', rajz: `<div class="hal"><i style="width:${szor(n, 0, 7) / 7 * 100}%"></i></div>`, resz: [`${szor(n, 0, 7)}. nap a hétből. Az eredmény a hetedik éjszaka után jelenik meg itt.`]});
  const e = IRANY.map(t => { const eltol = t[6] === 'ej' ? 1 : 0, X = ab(t, eltol, 7 + eltol), Y = ab(t, -28 + eltol, eltol); return X.length > 4 && Y.length > 13 ? {t, z: kulonb(X, Y), uj: atl(X), regi: atl(Y)} : null; }).filter(x => x && Math.abs(x.z) >= 2.5).sort((a, b) => Math.abs(b.z) - Math.abs(a.z));
  const sz = e.slice(0, 3).map(x => `${x.z > 0 ? x.t[1] : x.t[2]}: ${x.t[3](x.regi)} helyett ${x.t[3](x.uj)}${x.t[4]}`);
  return Object.assign(alap, {ertek: e.length ? 'látszott' : 'nem látszott', mondat: e.length ? `Közben ${sz[0]}.` : 'Nem látszott különbség. Ez is eredmény.', resz: sz.slice(1).map(s => s[0].toUpperCase() + s.slice(1) + '.').concat('A hét napot az előtte lévő 28 naphoz mértem. Együttjárás, nem bizonyíték.'), jegy: 'kis:' + m.nap, suly: 97, rajz: '', veg: 1});
}

function felfedez() {
  if (A.felf) return A.felf;
  const E = A.ej, F = [], cel = A.alvasCel, ut = E[E.length - 1], add = (o, ok = true) => ok && F.push(o), biztos = f => { try { f(); } catch (x) { console.error(x); } };
  if (!ut) return A.felf = F;
  const ora = x => x.fel % 1440, med = (l, f) => kozep(l.map(f)), nv = x => HET[nap(x.nap).getUTCDay()], het = x => nap(x.nap).getUTCDay(), t = ma();

  biztos(() => { /* lejáratok: a havi figyelő a teljes listát írja, "Mi | ÉÉÉÉ-HH-NN | teendő". A legfrissebb lista számít */
    const M = A.msg.filter(m => m.tema === 'lejárat'), u = M.map(m => m.nap).sort().pop(), L = M.filter(m => m.nap === u && !m.kesz).map(m => { const r = m.szoveg.split('|').map(q => q.trim()); return {m, mi: r[0], nap: iso(r[1] || ''), mit: r[2] || ''}; }).filter(x => x.nap && kul(t, x.nap) >= -30 && kul(t, x.nap) <= 60).sort((a, b) => a.nap < b.nap ? -1 : 1); if (!L.length) return;
    const e = L[0], mikor = x => { const n = kul(t, x.nap); return n < 0 ? 'lejárt' : n ? `még ${n} nap` : 'ma jár le'; }, dat = x => HOSSZU[nap(x.nap).getUTCMonth()] + ' ' + nap(x.nap).getUTCDate() + '.';
    add({id: 'lejar', nev: 'Hamarosan lejár', sor: L.length > 1 ? `Hamarosan lejár, ${L.length} dolog` : `Lejár: ${e.mi}`, ertek: mikor(e), mondat: `${e.mi}: ${dat(e)}, ${mikor(e)}.`, rajz: '', html: L.map((x, i) => `<div class="erk"><span>${h(x.mi)}<br><span class="h">${dat(x)}${x.mit ? ', ' + h(x.mit) : ''}</span></span><b class="${kul(t, x.nap) < 15 ? 'sarga' : ''}">${mikor(x)}</b><button class="pipal" data-l="${i}" aria-label="${h(x.mi)} elintézve"></button></div>`).join(''), resz: ['A körre bökve elintézettnek jelölöd. Minden hónap elején frissül.'], lej: L, jegy: 'lej:' + L.map(x => x.mi + x.nap + (kul(t, x.nap) < 15 ? '!' : '')).join(), suly: 99});
  });
  biztos(() => { /* új irány */
    const I = iranyok(), be = I.filter(x => x.be); if (!be.length) return;
    const e = be[0], l = e.l.slice(-70), s = simit(l.map(x => x.v), 7).slice(6), tobbi = I.filter(x => x !== e && (x.be || Math.abs(x.z) >= 2.5));
    add({id: 'irany', nev: 'Új irány', sor: nagyk(e.be > 0 ? e.t[1] : e.t[2]), ertek: e.t[3](e.uj), mondat: `Két hete ${e.mondat}.`, rajz: rVonal(s, Math.min(14, s.length - 2)) + alatt(rovid(l[6].nap), 'az utolsó két hét'), jegy: 'ir:' + be.map(x => x.t[0] + x.be + x.tol).join(), suly: 90,
      resz: (tobbi.length ? [`Közben ${tobbi.slice(0, 2).map(x => x.mondat).join(', és ')}.`] : []).concat('Az utolsó 14 napot veti össze az előtte lévő 8 héttel. Csak akkor jelenik meg, ha a különbség jóval nagyobb, mint a szokásos ingadozásod.')});
  });
  biztos(() => { /* sorozat */
    const S = []; let c = null; E.forEach((x, i) => { if (x.alvas < cel) { c = null; return; } if (!c || kul(E[i - 1].nap, x.nap) !== 1) S.push(c = {n: 0, tol: x.nap}); c.n++; });
    const most = c ? c.n : 0, m = Math.max(0, ...S.filter(s => s !== c).map(s => s.n)), cs = c && most > m && most > 4; if (Math.max(m, most) < 2) return;
    add({id: 'sor', nev: 'Sorozat', sor: `Sorozat, legalább ${orak(cel)}`, ertek: most > 1 ? most + ' éjszaka' : `csúcs: ${Math.max(m, most)}`, mondat: most > 1 ? `${most} éjszaka óta mindig megvan a ${orak(cel)}.` + (cs ? (m ? ` Új csúcs, eddig ${m} volt.` : ' Ez az eddigi leghosszabb.') : ` A csúcsod ${m}.`) : `Az utolsó éjszakán nem volt meg a ${orak(cel)}. A csúcsod ${m} egymás után.`, rajz: rOszl(E.slice(-21).map(x => ({v: x.alvas, jo: x.alvas >= cel})), cel) + alatt(rovid(E.slice(-21)[0].nap), rovid(ut.nap)), jegy: cs ? 'sor:' + c.tol : '', suly: 80, resz: [`Egymást követő éjszakák, amikor megvolt a ${orak(cel)}. A szaggatott vonal a célod.`]});
  });
  biztos(() => { /* visszapattanás: a saját sáv alatti éjszaka után mikor ér vissza az átlagra */
    const H = E.map((x, i) => { const l = E.slice(Math.max(0, i - A.hrvNap), i).map(z => z.HRV).filter(Boolean); return {nap: x.nap, v: x.HRV, also: x.also, a: l.length > 10 ? atl(l) : null}; }).filter(x => x.v && x.also != null), V = [];
    H.forEach((x, i) => { if (x.v >= x.also) return; const j = H.slice(i + 1, i + 15).find(z => z.v >= z.a); if (j) V.push(kul(x.nap, j.nap)); }); if (V.length < 10) return;
    let i = H.length - 1; while (i >= 0 && H[i].v < H[i].a && H.length - i < 15) i--; const g = H.slice(i + 1).findIndex(x => x.v < x.also), n = g < 0 ? 0 : H.length - i - 1 - g, u = H[H.length - 1], sz = kozep(V);
    add({id: 'vissza', nev: 'Regeneráció', ertek: n ? `${n} gyenge éjszaka` : 'rendben', mondat: n ? (n === 1 ? 'Az utolsó éjszakán a szokásos alatt volt a regenerációd.' : `${n} éjszakája a szokásos alatt van a regenerációd.`) + ` Általában ${sz} éjszaka alatt áll vissza.` : `A regenerációd a szokásos szinten van. Gyenge éjszaka után általában ${sz} éjszaka alatt áll vissza.`, rajz: rVonal(H.slice(-28).map(x => x.v), Math.max(2, n + 1), u.also) + alatt('28 éjszaka', `HRV most ${u.v}`), resz: [`A szaggatott vonal a saját sávod alja, most ${Math.round(u.also)}. ${nagyk(HOSSZU[nap(E[0].nap).getUTCMonth()])} óta ${V.length} gyenge éjszakából számolva.`]});
  });
  biztos(() => { /* korai kelés */
    const k = E.filter(x => x.fel != null && ora(x) >= 120 && ora(x) <= 360), m = E.filter(x => !k.includes(x)); if (k.length < 8) return;
    const a = atl(k.map(x => x.alvas)), jo = k.filter(x => x.alvas >= cel).length, kel = med(k, ora), kell = kel - cel - 6, volt = med(k.filter(x => x.el != null), x => x.el);
    add({id: 'korai', nev: 'Korai kelés', sor: 'Alvás 6 előtti kelésnél', ertek: op(a), mondat: `6 előtti kelésnél átlag ${op(a)} az alvásod. ${k.length} ilyen napból ${jo ? jo + ' alkalommal' : 'egyszer sem'} volt meg a ${orak(cel)}.`, rajz: rCsik([{n: '6 előtti kelés', v: a, sz: op(a), jo: 1}, {n: 'minden más nap', v: atl(m.map(x => x.alvas)), sz: op(atl(m.map(x => x.alvas)))}]), resz: [`Ezeken a napokon jellemzően ${oraki(kel)}-kor keltél és ${oraki(volt)}-kor aludtál el. A ${orahoz(cel)} ${oraki(kell)} körül kellett volna.`]});
  });
  biztos(() => { /* hétvégi csúszás, 8 hét */
    const ab = (a, b) => { const X = E.filter(x => x.fel != null && kul(x.nap, ut.nap) >= a && kul(x.nap, ut.nap) < b), h1 = X.filter(x => het(x) > 0 && het(x) < 5), h2 = X.filter(x => [0, 6].includes(het(x))); return h1.length > 15 && h2.length > 7 ? {X, a: med(h1, ora), b: med(h2, ora)} : null; }, m = ab(0, 56), r = ab(56, 112); if (!m) return;
    const l = [1, 2, 3, 4, 5, 6, 0].map(d => med(m.X.filter(x => het(x) === d), ora)), a = Math.min(...l), z = Math.max(...l), d = m.b - m.a, y = v => 24 + (z - v) / (z - a || 1) * 46;
    add({id: 'hetv', nev: 'Hétvégi csúszás', ertek: op(Math.abs(d)), mondat: Math.abs(d) < 15 ? 'Hétvégén is ugyanakkor kelsz, mint hétköznap.' : `Hétvégén ${d >= 0 ? 'később' : 'korábban'} kelsz, mint hétköznap. A különbség ${op(Math.abs(d))}.`, rajz: `<svg class="fvon" viewBox="0 0 350 104" aria-hidden="true"><path d="M${l.map((v, i) => 25 + i * 50 + ' ' + y(v).toFixed(1)).join('L')}" fill="none" stroke="#757575" stroke-width="2"/>${l.map((v, i) => `<circle cx="${25 + i * 50}" cy="${y(v)}" r="5" fill="${i > 4 ? '#e8a010' : '#fff'}"/><text x="${25 + i * 50}" y="${y(v) - 11}" text-anchor="middle" fill="${i > 4 ? '#e8a010' : '#c4c4c4'}" font-size="12">${oraki(v)}</text><text x="${25 + i * 50}" y="99" text-anchor="middle" fill="#9c9c9c" font-size="12">${['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'][i]}</text>`).join('')}</svg>`,
      resz: [`Az utolsó 8 hétben hétfőtől csütörtökig ${oraki(m.a)}, hétvégén ${oraki(m.b)} volt a jellemző kelésed.` + (r ? ` Az előtte lévő 8 hétben ${op(Math.abs(r.b - r.a))} volt a különbség.` : ''), 'Minél kisebb, annál kevésbé kell a testednek hétfőn átállnia.']});
  });
  biztos(() => { /* nyugodt nap után */
    const D = {}; E.forEach(x => D[x.nap] = x); const X = A.napi.map(x => ({s: x.stressz, l: x.lepes, v: (D[masnap(x.nap, 1)] || {}).HRV})).filter(x => x.s && x.v && x.l != null), g = (ny, mo) => X.filter(x => (x.s <= A.stresszHatar) === ny && (mo == null || (x.l >= A.lepesCel) === mo)).map(x => x.v), a = g(true), b = g(false); if (a.length < 15 || b.length < 15) return;
    const p = [g(true, true), g(true, false), g(false, true), g(false, false)], el = Math.max(...[[0, 1], [2, 3]].map(q => p[q[0]].length > 9 && p[q[1]].length > 9 ? Math.abs(atl(p[q[0]]) - atl(p[q[1]])) : 0));
    add({id: 'nyug', nev: 'Nyugodt nap', sor: 'HRV nyugodt és feszült nap után', ertek: `${Math.round(atl(a))} és ${Math.round(atl(b))}`, mondat: Math.abs(kulonb(a, b)) < 2 ? 'A nyugodt és a feszült napok után egyforma a HRV-d.' : `Nyugodt nap után ${Math.round(atl(a))} a HRV-d, feszült nap után ${Math.round(atl(b))}.` + (el < 2 ? ' A lépések ezen nem változtatnak.' : ''), rajz: rCsik([{n: 'nyugodt nap után', v: atl(a), sz: Math.round(atl(a)), jo: 1}, {n: 'feszült nap után', v: atl(b), sz: Math.round(atl(b))}]), resz: [`Nyugodt a nap, ha a stressz ${A.stresszHatar} vagy kevesebb. ${nagyk(HOSSZU[nap(E[0].nap).getUTCMonth()])} óta ${a.length} nyugodt és ${b.length} feszült napod volt.`, 'Együttjárás, nem bizonyíték.']});
  });
  biztos(() => { /* hónap */
    const [e, hh, n] = t.split('-').map(Number), zart = n < 8, kulcsa = zart ? elottnap(t, n) : t, H = {}; const M = [['alvas', 'alvás', op, x => x.alvas, E], ['HRV', 'HRV', v => Math.round(v), x => x.HRV, E], ['lepes', 'lépés', v => ezres(Math.round(v / 100) * 100), x => x.lepes, A.napi], ['stressz', 'stressz', v => Math.round(v), x => x.stressz, A.napi]];
    const havi = m => { const o = {}; m[4].forEach(x => { const v = m[3](x); if (v != null) (o[x.nap.slice(0, 7)] = o[x.nap.slice(0, 7)] || []).push(v); }); return Object.keys(o).sort().filter(k => o[k].length > 6 && k <= kulcsa.slice(0, 7)).map(k => [k, o[k]]); };
    const R = M.map(m => { const l = havi(m), a = l[l.length - 1], b = l[l.length - 2]; return a && b && a[0] === kulcsa.slice(0, 7) ? {m, l, a: a[1], b: b[1], bn: b[0], z: kulonb(a[1], b[1])} : null; }).filter(Boolean); if (!R.length) return;
    const leg = R.slice().sort((x, y) => Math.abs(y.z) - Math.abs(x.z))[0], nevh = HOSSZU[+kulcsa.slice(5, 7) - 1], regi = HOSSZU[+leg.bn.slice(5, 7) - 1], N = nevh[0].toUpperCase() + nevh.slice(1), sor = r => `<div class="erk"><span>${r.m[1][0].toUpperCase() + r.m[1].slice(1)}<br><span class="h">${regi}: ${r.m[2](atl(r.b))}</span></span><span style="flex:1;max-width:120px">${rVonal(r.l.map(x => atl(x[1])), 1)}</span><b>${r.m[2](atl(r.a))}</b></div>`;
    add({id: 'honap', nev: N, sor: `${leg.m[4] === E ? 'Átlagos' : 'Napi'} ${leg.m[1]} ${hoban(kulcsa)}`, ertek: leg.m[2](atl(leg.a)), mondat: `${leg.m[4] === E ? 'Átlagos' : 'Napi'} ${leg.m[1]} ${hoban(kulcsa)} ${leg.m[2](atl(leg.a))}, ${hoban(leg.bn)} ${leg.m[2](atl(leg.b))}.`, rajz: rOszl(leg.l.map((x, i) => ({v: atl(x[1]), jo: i === leg.l.length - 1}))) + alatt(HOSSZU[+leg.l[0][0].slice(5) - 1], nevh), html: R.map(sor).join(''), resz: [Math.abs(leg.z) < 2.5 ? 'Napi átlagok. Az egész a szokásos ingadozásodon belül van.' : 'Napi átlagok, hónapról hónapra.'], jegy: zart ? 'ho:' + kulcsa.slice(0, 7) : '', suly: 70});
  });
  biztos(() => { /* az év, december 28. és január 14. között */
    const e = +t.slice(0, 4), v = t.slice(5) >= '12-28' ? e : t.slice(5) <= '01-14' ? e - 1 : 0, X = E.filter(x => x.nap.startsWith(v + '-')); if (!v || X.length < 60) return;
    const L = A.napi.filter(x => x.lepes != null && x.nap.startsWith(v + '-')), n = Math.round(X.reduce((s, x) => s + x.alvas, 0) / 1440), lep = L.reduce((s, x) => s + x.lepes, 0), leg = (l, f) => l.reduce((a, b) => f(b) > f(a) ? b : a), hosszu = leg(X, x => x.alvas), sok = leg(L, x => x.lepes), hr = leg(X.filter(x => x.HRV), x => x.HRV), ny = L.filter(x => x.stressz).reduce((a, b) => b.stressz < a.stressz ? b : a), cs = [['Leghosszabb alvás', op(hosszu.alvas), hosszu], ['Legtöbb lépés', ezres(sok.lepes), sok], ['Legjobb HRV', hr.HRV, hr], ['Legnyugodtabb nap', 'stressz ' + ny.stressz, ny]];
    add({id: 'ev', nev: 'A ' + v + '-os éved', ertek: n + ' nap alvás', mondat: `${n} teljes napot aludtál át, és ${(lep / 1e6).toFixed(1).replace('.0', '').replace('.', ',')} millió lépést tettél meg ${HOSSZU[nap(X[0].nap).getUTCMonth()]} óta.`, rajz: rOszl(X.map(x => ({v: x.alvas, jo: x.min >= 2}))) + alatt(rovid(X[0].nap), `${X.length} éjszaka, sárga a jó`), html: cs.map(c => `<div class="erk"><span>${c[0]}<br><span class="h">${rovid(c[2].nap)}</span></span><b>${c[1]}</b></div>`).join(''), jegy: 'ev:' + v, suly: 100});
  });
  biztos(() => { /* telefon és alvás */
    const D = {}; E.forEach(x => D[x.nap] = x); const X = A.tel.map(x => ({t: x.szabad, e: D[masnap(x.nap, 1)]})).filter(x => x.e && x.e.el != null), n = X.length;
    if (n < 60) return add({id: 'tel', nev: 'Telefon és alvás', gyul: n, kell: 60, mikor: varhato(60 - n)});
    const s = X.slice().sort((a, b) => a.t - b.t), k = Math.floor(n / 3), a = s.slice(0, k), b = s.slice(-k), P = [['el', x => x.e.el, 'elalvás', oraki], ['alvas', x => x.e.alvas, 'alvás', op], ['hrv', x => x.e.HRV, 'HRV', v => Math.round(v)]].map(p => { const u = a.map(p[1]).filter(v => v != null), w = b.map(p[1]).filter(v => v != null); return {p, u: atl(u), w: atl(w), z: kulonb(w, u)}; }).sort((x, y) => Math.abs(y.z) - Math.abs(x.z)), e = P[0], van = Math.abs(e.z) >= 2.5;
    add({id: 'tel', nev: 'Telefon és alvás', ertek: van ? `${e.p[3](e.w)} és ${e.p[3](e.u)}` : 'nem látszik', mondat: van ? `Sok telefon után ${IRANY.find(q => q[0] === e.p[0])[e.z > 0 ? 1 : 2]}: ${e.p[3](e.u)} helyett ${e.p[3](e.w)}.` : 'Eddig nem látszik, hogy a sok telefon rontaná az éjszakádat.', rajz: van && e.p[0] !== 'el' ? rCsik([{n: 'sok telefon után', v: e.w, sz: e.p[3](e.w), jo: 1}, {n: 'kevés telefon után', v: e.u, sz: e.p[3](e.u)}]) : '', html: P.map(x => `<div class="erk"><span>${x.p[2][0].toUpperCase() + x.p[2].slice(1)}<br><span class="h">kevés telefon után ${x.p[3](x.u)}</span></span><b>${x.p[3](x.w)}</b></div>`).join(''), resz: [`${n} napból a legtöbb és a legkevesebb telefonos harmad utáni éjszakák. Együttjárás, nem bizonyíték.`], jegy: 'tel:' + (van ? e.p[0] + Math.sign(e.z) : 'nem'), suly: 95});
  });
  biztos(() => A.msg.filter(m => m.tema === 'észrevétel' && !m.kesz && kul(m.nap, t) < 90).slice(-4).reverse().forEach(m => { /* amit Claude vett észre: "Cím: Fő mondat. Részletek. {címke érték | címke érték}" */
    const r = m.szoveg.match(/\{([^}]*)\}/), sz = m.szoveg.replace(/\s*\{[^}]*\}\s*/, ' ').trim(), c = sz.match(/^([^:.]{2,30}):\s*(.*)$/s), torzs = c ? c[2] : sz, i = torzs.search(/\. (?=[A-ZÁÉÍÓÖŐÚÜŰ0-9])/), l = r ? r[1].split('|').map(q => q.trim().match(/^(.*?)\s+(\S+)$/)).filter(Boolean).map((q, j) => ({n: q[1], sz: q[2], v: ert(q[2].replace(',', '.')) || 0, jo: !j})) : [];
    add({id: 'eszr:' + m.mikor + m.szoveg.slice(0, 20), nev: c ? c[1] : 'Észrevétel', sor: (i > 0 ? torzs.slice(0, i) : torzs.replace(/\.$/, '')), ertek: '', mondat: i > 0 ? torzs.slice(0, i + 1) : torzs, rajz: l.length > 1 ? rCsik(l) : '', resz: (i > 0 ? [torzs.slice(i + 2)] : []).concat(`Claude vette észre, ${rovid(m.nap)} Együttjárás, nem bizonyíték.`), jegy: 'eszr:' + m.mikor + m.szoveg.slice(0, 20), suly: 85});
  }));
  biztos(() => add(kiserlet()));
  return A.felf = F;
}

B['Ami feltűnt'] = function (e) {
  const F = felfedez(), kesz = F.filter(x => x.gyul == null), L = latott(), uj = x => x.jegy && !L.includes(x.jegy), U = ujak(), koros = kesz.filter(x => !x.valaszt && x.id !== 'ev');
  if (!kesz.length) { e.innerHTML = fejlec('Ami feltűnt') + ures('Még gyűlik hozzá az adat.'); return; }
  const fo = U[0] || koros[kul('2026-01-01', ma()) % (koros.length || 1)] || kesz[0], sor = kesz.filter(x => x !== fo).sort((a, b) => !!uj(b) - !!uj(a) || (b.suly || 0) * !!uj(b) - (a.suly || 0) * !!uj(a)), db = Math.max(6, U.length - 1), gy = F.filter(x => x.gyul != null);
  const sr = x => `<button class="sor fsor" data-id="${h(x.id)}"><span class="${uj(x) ? 'uj' : ''}">${h(x.sor || x.nev)}</span><b>${h(x.ertek)}</b><i></i></button>`;
  e.innerHTML = fejlec('Ami feltűnt', U.length ? `<span class="ujdb">${U.length} új</span>` : '<span class="h">naponta más</span>') +
    `<button class="fofo" data-id="${h(fo.id)}"><span class="fnev ${uj(fo) ? 'uj' : ''}">${h(fo.nev)}</span><span class="fmond">${h(fo.mondat)}</span>${fo.rajz}</button>` +
    `<div class="fsorok">${sor.slice(0, db).map(sr).join('')}</div>` + (sor.length > db ? `<details class="ftobb"><summary class="h">Még ${sor.length - db}</summary>${sor.slice(db).map(sr).join('')}</details>` : '') +
    gy.map(x => `<div class="fgy"><span>${h(x.nev)}</span><span class="h">${x.gyul}/${x.kell} nap, kész kb. ${h(x.mikor)}</span><div class="hal"><i style="width:${x.gyul / x.kell * 100}%"></i></div></div>`).join('') +
    '<p class="h fkes">Később jön: munkaidő és vezetés az első exporttal, esti lefekvési idő a januári beosztással.</p>';
  bokes(e, '[data-id]', g => {
    const x = F.find(q => q.id === g.dataset.id); if (!x) return;
    if (x.jegy && !document.body.classList.contains('jatek')) { lattam(x.jegy); const n = $('.uj', g); if (n) n.classList.remove('uj'); const m = ujak().length, d = $('.ujdb', e); if (d) d.textContent = m ? m + ' új' : ''; }
    felugro(e, `<div class="h">${h(x.nev)}</div><p class="fmond" style="margin-top:6px">${h(x.cim ? x.cim + '.' : x.mondat)}</p>${x.cim && x.veg ? `<p>${h(x.mondat)}</p>` : ''}${x.rajz}${x.html || ''}${(x.resz || []).map((r, i, a) => `<p class="${i || a.length === 1 ? 'h' : ''}">${h(r)}</p>`).join('')}` +
      (x.valaszt ? KIS.map(k => `<button class="gomb kisg">${h(k)}</button>`).join('') + '<p class="h">Ma indul, és hét éjszaka múlva itt lesz az eredmény.</p>' : x.fut ? `<button class="link kisv">${x.veg ? 'Lezárom, jöhet új' : 'Abbahagyom'}</button>` : ''));
    const p = $('.felugro', e); p.style.top = szor(document.body.classList.contains('jatek') ? 50 : g.offsetTop - 60, 8, Math.max(8, e.offsetHeight - p.offsetHeight - 8)) + 'px'; const magas = p.offsetHeight > innerHeight - 112; if (magas) p.style.scrollMargin = '14px'; p.scrollIntoView({block: magas ? 'start' : 'nearest', behavior: lassu() ? 'auto' : 'smooth'});
    $$('.kisg', p).forEach(b => b.onclick = async () => { if (document.body.classList.contains('jatek')) return; $$('.kisg', p).forEach(z => z.disabled = true); if (await kuld({mit: 'jegyzet', tema: 'kísérlet', szoveg: b.textContent})) szolj('Elindult. Hét éjszaka múlva itt az eredmény.'); else $$('.kisg', p).forEach(z => z.disabled = false); });
    $$('.pipal', p).forEach(b => b.onclick = async () => { const m = x.lej[+b.dataset.l].m; if (document.body.classList.contains('jatek')) return; b.disabled = true; if (!await kuld({mit: 'kesz', mikor: m.mikor, tema: 'lejárat', szoveg: m.szoveg})) b.disabled = false; });
    const v = $('.kisv', p); if (v) v.onclick = async () => { v.disabled = true; if (!await kuld({mit: 'kesz', mikor: x.fut.mikor, tema: 'kísérlet', szoveg: x.fut.szoveg})) v.disabled = false; };
    jel('feltunt', x.id);
  });
  $$('.ftobb', e).forEach(d => d.onclick = ev => ev.stopPropagation());
};
