/* ---------- amit a Des magától észrevesz. Mindegyiknek helye van az oldalon, és képe a napi pörgetésben ---------- */
/* mikor láttad először: aznap még újnak számít, hogy a helyén is megtaláld */
const latott = () => { try { const x = JSON.parse(tar.be('desLatta') || '{}'); return x && typeof x === 'object' ? x : {}; } catch (x) { return {}; } };
const lattam = j => { const l = latott(); if (!j || l[j]) return; l[j] = ma(); const k = Object.keys(l); k.slice(0, Math.max(0, k.length - 200)).forEach(x => delete l[x]); tar.ki('desLatta', JSON.stringify(l)); };
const ujE = x => { const d = x.jegy && latott()[x.jegy]; return !!x.jegy && (!d || d === ma()); };
const ujak = () => felfedez().filter(ujE).sort((a, b) => (b.suly || 0) - (a.suly || 0));
const ESZR = 'Ezt a te adataidból vettem észre, de más oka is lehet.';
const nagyk = s => s[0].toUpperCase() + s.slice(1), varhato = n => { const d = masnap(ma(), n); return HOSSZU[+d.slice(5, 7) - 1] + ' ' + +d.slice(8) + '.'; };
const BAN = ['ban', 'ban', 'ban', 'ban', 'ban', 'ban', 'ban', 'ban', 'ben', 'ben', 'ben', 'ben'], hoban = k => HOSSZU[+k.slice(5, 7) - 1] + BAN[+k.slice(5, 7) - 1];

/* rajzok */
const rOszl = (l, cel) => { const m = Math.max(...l.map(x => x.v), cel || 0); return `<div class="foszl" style="--res:${l.length > 40 ? 1 : 4}px" aria-hidden="true">${cel ? `<em style="bottom:${cel / m * 100}%"></em>` : ''}${l.map(x => `<i class="${x.jo ? 'jo' : ''}" style="height:${Math.max(2, x.v / m * 100)}%"></i>`).join('')}</div>`; };
const rCsik = l => { const m = Math.max(...l.map(x => x.v)); return `<div class="fcsik">${l.map(x => `<div><span class="h">${h(x.n)}</span><b>${h(x.sz)}</b><em class="${x.jo ? 'jo' : ''}" style="--w:${x.v / m * 100}%"></em></div>`).join('')}</div>`; };
const rVonal = (v, ut, hatar) => { /* a vége sárga, a határ szaggatott */
  const H = hatar == null ? v : v.concat(hatar), a = Math.min(...H), m = Math.max(...H), x = i => 5 + i / (v.length - 1) * 340, y = q => 8 + (m - q) / (m - a || 1) * 74, d = (i, j) => 'M' + v.slice(i, j).map((q, k) => x(i + k).toFixed(1) + ' ' + y(q).toFixed(1)).join('L');
  return `<svg class="fvon" viewBox="0 0 350 90" aria-hidden="true">${hatar == null ? '' : `<path d="M5 ${y(hatar)}H345" stroke="#ffffff66" stroke-dasharray="2 4"/>`}<path pathLength="1" d="${d(0, v.length - ut + 1)}" fill="none" stroke="#757575" stroke-width="2" stroke-linejoin="round"/><path pathLength="1" data-k="1000" data-ms="1000" d="${d(v.length - ut, v.length)}" fill="none" stroke="var(--b)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(v.length - 1)}" cy="${y(v[v.length - 1])}" r="4" fill="#fff"/></svg>`;
};
const alatt = (a, b) => `<div class="h csikd"><span>${a}</span><span>${b}</span></div>`;
const simit = (l, n) => l.map((_, i) => atl(l.slice(Math.max(0, i - n + 1), i + 1)));

/* új irány: az utolsó 14 nap az előtte lévő 8 héthez képest. 3,5 fölött szólal meg, 2,2 alatt hallgat el, így ritkán és biztosan jelez */
const IRANY = [
  ['el', 'később alszol el', 'korábban alszol el', oraki, '', x => x.el, 'ej', 'körül alszol el két hete', 'Alvástérkép'], ['fel', 'később kelsz', 'korábban kelsz', oraki, ' körül', x => x.fel, 'ej', 'körül kelsz két hete', 'Alvástérkép'],
  ['alvas', 'többet alszol', 'kevesebbet alszol', op, '', x => x.alvas, 'ej', 'alvás jut egy éjszakára két hete', 'Alvás'], ['mely', 'több a mély alvásod', 'kevesebb a mély alvásod', op, '', x => x.Mély, 'ej', 'mély alvás jut egy éjszakára két hete', 'Alvás'],
  ['rem', 'több a REM alvásod', 'kevesebb a REM alvásod', op, '', x => x.REM, 'ej', 'REM alvás jut egy éjszakára két hete', 'Alvás'], ['hrv', 'magasabb a HRV-d', 'alacsonyabb a HRV-d', v => Math.round(v), '', x => x.HRV, 'ej', 'a HRV-d két hete', 'Alvás'],
  ['st', 'feszültebbek a napjaid', 'nyugodtabbak a napjaid', v => Math.round(v), ' a stressz', x => x.stressz, 'napi', 'a napi stresszed két hete', 'Heti összesítő'], ['lep', 'többet mozogsz', 'kevesebbet mozogsz', v => ezres(Math.round(v / 100) * 100), ' lépés naponta', x => x.lepes, 'napi', 'lépésed van naponta két hete', 'Lépések'],
  ['tel', 'többet telefonozol', 'kevesebbet telefonozol', op, ' naponta', x => x.szabad, 'tel', 'telefon jut egy napra két hete', 'Képernyőidő'], ['koz', 'több a közösségi appod', 'kevesebb a közösségi appod', op, ' naponta', x => x.kozossegi, 'tel', 'közösségi app jut egy napra két hete', 'Képernyőidő'],
  ['en', 'feltöltöttebben ébredsz', 'fáradtabban ébredsz', v => Math.round(v), ' a töltés', x => x.reg, 'nn', 'a reggeli töltésed két hete', 'Energia'], ['pu', 'magasabb a nyugalmi pulzusod', 'alacsonyabb a nyugalmi pulzusod', v => Math.round(v), '', x => x.pulz, 'nn', 'a nyugalmi pulzusod két hete', 'Hosszú táv']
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

/* heti kísérlet: egy sor a Des tábla Üzenetek lapján, több vállalás között " | ". Hét éjszaka után csak a sikerült napokat veti össze az előtte lévő 28-cal.
   Amit az óra lát, azt az adatból nézi meg. Amit nem, arra a végén rákérdez, a válasz "kísérlet napok" témával kerül a táblába: "a kísérlet mikor oszlopa | nap, nap" */
const KIS = ['Lefekvés előtt fél óráig nincs telefon', 'Minden este ugyanakkor fekszem, fél órán belül', 'Hétvégén is 9 előtt kelek', 'Minden nap megvan a lépés'];
const KUSZOB = 3.3; /* ennél kisebb különbséget nem mond ki: a korábbi, kísérlet nélküli hetekre lefuttatva kb. 15 hétből egyszer jelzett tévesen */
/* jo(éjszaka, a hét elalvásainak közepe): igen, nem, vagy null, ha nem tudja. nem: amit maga a vállalás változtat meg, az nem eredmény. este: a vállalás az éjszaka előtti napé */
const KISM = {
  [KIS[1]]: {este: 1, nem: ['el'], jo: (x, k) => x.el == null ? null : Math.abs(x.el - k) <= 30},
  [KIS[2]]: {mind: 1, nem: ['fel'], jo: x => x.fel == null ? null : x.fel % 1440 < 540, napja: d => [0, 6].includes(nap(d).getUTCDay())},
  [KIS[3]]: {este: 1, nem: ['lep'], jo: x => { const q = A.napi.find(z => z.nap === elottnap(x.nap)); return q && q.lepes != null ? q.lepes >= A.lepesCel : null; }}
};
const felsorol = l => l.map((x, i) => i ? x[0].toLowerCase() + x.slice(1) : x).join(', ').replace(/, ([^,]*)$/, l.length > 1 && !l[l.length - 1].includes(',') ? ' és $1' : ', $1');
const kisSav = x => `<div class="hal"><i style="width:${Math.max(x.n / 7 * 100, 2)}%"></i></div>`;
/* egy vállalás hét napja: [az éjszaka napja, a kiírt nap, sikerült] */
function betart(m, v) {
  const t = KISM[v] || {este: 1, kerd: 1, nem: []}, E = [1, 2, 3, 4, 5, 6, 7].map(i => masnap(m.nap, i)).filter(d => !t.napja || t.napja(d)), S = new Map(A.ej.map(x => [x.nap, x])), k = kozep(E.map(d => (S.get(d) || {}).el).filter(x => x != null));
  const val = t.kerd && A.msg.filter(x => x.tema === 'kísérlet napok' && x.szoveg.startsWith(m.mikor + ' | ')).pop(), L = E.map(d => [d, t.este ? elottnap(d) : d, t.kerd ? val ? val.szoveg.includes(d) : null : S.has(d) ? t.jo(S.get(d), k) : null]);
  return {v, t, L, kerd: !!t.kerd, valasz: !!val, jo: L.filter(x => x[2]).length, ossz: L.filter(x => x[2] != null).length};
}
const kisNapok = (b, i, l) => `<div class="kisb"><div class="h"><span>${l.length > 1 ? h(b.v) : 'Ezeken a napokon sikerült'}</span><b>${b.kerd && !b.valasz ? '' : `${b.jo}/${b.L.length}`}</b></div><div class="hetnap">${b.L.map(x => `<div class="${x[2] ? 'jo' : x[2] == null ? 'nincs' : ''}"><i></i><span class="h">${HET[nap(x[1]).getUTCDay()]}</span></div>`).join('')}</div></div>`;
function kiserletek() {
  const M = A.msg.filter(x => x.tema === 'kísérlet' && !x.kesz);
  return M.map(m => {
    const n = szor(kul(m.nap, ma()), 0, 7), V = m.szoveg.split(' | '), BT = V.map(v => betart(m, v)), kerd = BT.find(b => b.kerd), alap = {id: 'kis:' + m.mikor, kis: 1, nev: 'Heti kísérlet', cim: felsorol(V), vall: V, fut: m, n, BT, rajz: BT.map((b, i) => kisNapok(b, i, BT)).join('')};
    const megvan = A.ej.filter(x => kul(m.nap, x.nap) >= 1 && kul(m.nap, x.nap) <= 7).length;
    if (kul(m.nap, ma()) < 8 && megvan < 7) return Object.assign(alap, {ertek: n ? `${n}/7 nap` : 'ma indult', mondat: felsorol(V) + '.', resz: ['Sárga, amelyik nap sikerült.' + (kerd ? ' A telefont az órádból nem látom, arra a végén rákérdezek.' : ''), 'A hetedik éjszaka után írom ki az eredményt, a fejléc alá.']});
    if (kerd && !kerd.valasz) return Object.assign(alap, {kerd: 1, veg: 1, ertek: '', mondat: 'Egy kérdésem van hozzá.', rajz: '', kep: ['', 'Lejárt a heti kísérleted. Egy kérdésem van hozzá, a fejléc alatt találod.'], resz: [], jegy: 'kk:' + m.mikor, suly: 97});
    const napi = BT.filter(b => !b.t.mind), mind = BT.filter(b => b.t.mind), mindJo = mind.every(b => b.ossz && b.jo === b.ossz), J = [1, 2, 3, 4, 5, 6, 7].map(i => masnap(m.nap, i)).filter(d => napi.every(b => b.L.some(x => x[0] === d && x[2])));
    const db = napi.length ? J.length : 0, mi = napi.length ? (napi.length > 1 ? `Hét napból ${db || 'egyszer sem'}${db ? ' olyan volt, amikor' : ' jött össze'} ${['', '', 'mindkettő', 'mind a három', 'mind a négy'][napi.length] || 'mind'}${db ? ' sikerült' : ''}.` : db ? `Hét napból ${db} sikerült.` : 'Hét napból egyszer sem sikerült.') : mindJo ? 'Mindkét hétvégi nap sikerült.' : mind[0].jo ? 'Csak az egyik hétvégi nap sikerült.' : 'Egyik hétvégi nap sem sikerült.', keves = J.length < 4 || (!napi.length && !mindJo);
    if (keves) return Object.assign(alap, {veg: 1, keves: 1, ertek: '', mondat: `${mi} Ennyiből nem tudok tanulságot levonni.`, kep: ['', `${mi} Ennyiből nem tudok tanulságot levonni.`], resz: [napi.length ? 'Legalább négy sikerült nap kell hozzá. Ha érdekel, indítsd újra.' : 'Ehhez mindkét hétvégi nap kell. Ha érdekel, indítsd újra.'], jegy: 'kis:' + m.mikor, suly: 97});
    /* az éjszaka után: aznapi alvás, reggel, stressz. A telefon az előtte lévő napé */
    const nem = BT.flatMap(b => b.t.nem), F = new Set(J), e = IRANY.filter(t => !nem.includes(t[0])).map(t => {
      const el = t[6] === 'tel' ? 1 : 0, l = A[t[6]].map(x => [masnap(x.nap, el), t[5](x)]).filter(x => x[1] != null), X = l.filter(x => F.has(x[0])).map(x => x[1]), Y = l.filter(x => { const k = kul(x[0], m.nap); return k >= 0 && k < 28; }).map(x => x[1]), s = Y.length > 13 ? szoras(Y) : 0;
      return X.length > 3 && s ? {t, z: (atl(X) - atl(Y)) / (s * Math.sqrt(1 / X.length + 1 / Y.length)), uj: atl(X), regi: atl(Y)} : null;
    }).filter(x => x && Math.abs(x.z) >= KUSZOB).sort((a, b) => Math.abs(b.z) - Math.abs(a.z));
    const sz = e.slice(0, 3).map(x => `${x.z > 0 ? x.t[1] : x.t[2]}: ${x.t[3](x.regi)} helyett ${x.t[3](x.uj)}${x.t[4]}`), tobb = V.length > 1 || M.some(q => q !== m && Math.abs(kul(q.nap, m.nap)) < 7), er = e.length ? `Közben ${sz[0]}.` : 'Nem láttam nagy különbséget. Ez is eredmény.';
    return Object.assign(alap, {ertek: '', mondat: `${mi} ${er}`, kep: ['', `${mi} ${er}`], resz: sz.slice(1).map(s => nagyk(s) + '.').concat(e.length && tobb ? ['Több dolgot csináltál egyszerre, ezért nem tudom, melyik mennyit számított.'] : [], `${napi.length ? 'Csak a sikerült napokat mértem' : 'A hét napot mértem'} az előtte lévő 28 naphoz, és csak a nagy különbségnél szólok. ` + ESZR), jegy: 'kis:' + m.mikor, suly: 97, veg: 1});
  });
}
/* rákérdezés: melyik napokon sikerült. A válasz a táblába kerül, utána számol */
function kisKerdez(g, x, utana) {
  const b = x.BT.find(q => q.kerd), m = x.fut;
  g.innerHTML = `<p class="h">${x.vall.length > 1 ? h(b.v) + '. ' : ''}Ezt az órádból nem látom. Melyik estéken sikerült?</p><div class="kisnap">${b.L.map(q => `<button role="checkbox" aria-checked="${!!q[2]}" aria-label="${HETN[nap(q[1]).getUTCDay()]}"><span class="h">${HET[nap(q[1]).getUTCDay()]}</span><i></i></button>`).join('')}</div><p class="h kist" aria-live="polite"></p><button class="gomb fo kismehet">Mehet</button>`;
  const L = $$('.kisnap button', g), gomb = $('.kismehet', g), ki = () => b.L.filter((_, i) => L[i].getAttribute('aria-checked') === 'true').map(q => q[0]), all = () => { const n = ki().length; $('.kist', g).textContent = n > 3 ? `Csak ezt ${aza(n)} ${n} napot vetem össze a korábbiakkal.` : 'Legalább négy nap kell hozzá, hogy mondani tudjak valamit. Ha kevesebb volt, azt is jelöld úgy.'; };
  L.forEach(q => q.onclick = ev => { ev.stopPropagation(); q.setAttribute('aria-checked', q.getAttribute('aria-checked') !== 'true'); all(); }); all();
  gomb.onclick = async ev => { ev.stopPropagation(); if (document.body.classList.contains('jatek')) return; gomb.disabled = true; gomb.textContent = 'Számolok'; if (await kuld({mit: 'jegyzet', tema: 'kísérlet napok', szoveg: `${m.mikor} | ${ki().join(', ') || 'egyik sem'}`})) utana(); else { gomb.disabled = false; gomb.textContent = 'Mehet'; } };
}
/* a választó: pipálás, utána Mehet. Ugyanez nyílik a menüből és a pörgetés végén */
function kisValaszt(g, kesz) {
  const fut = kiserletek().filter(x => !x.veg).flatMap(x => x.vall);
  g.innerHTML = `<p class="h kisle">Pipáld ki, amit hét napig vállalsz. A végén megnézem, melyik nap sikerült, és csak azokat vetem össze az előtte lévő 28 nappal.</p><div class="kisl">${KIS.map(k => { const f = fut.includes(k); return `<button class="kisg" role="checkbox" aria-checked="${f}"${f ? ' disabled' : ''}><i></i><span>${h(k)}${f ? '<span class="h">már fut</span>' : KISM[k] ? '' : '<span class="h">ezt nem látom, a végén megkérdezem</span>'}</span></button>`; }).join('')}</div><p class="h kist" aria-live="polite"></p><button class="gomb fo kismehet" disabled>Mehet</button>`;
  const L = $$('.kisg', g), gomb = $('.kismehet', g), ki = () => L.filter(b => !b.disabled && b.getAttribute('aria-checked') === 'true').map(b => KIS[L.indexOf(b)]);
  const allapot = () => { const n = ki().length; gomb.disabled = !n; $('.kist', g).textContent = n && n + fut.length > 1 ? 'Ha egyszerre többet csinálsz, nem fogom tudni, melyik mennyit számított.' : ''; };
  L.forEach(b => b.onclick = ev => { ev.stopPropagation(); b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'); allapot(); });
  gomb.onclick = async ev => {
    ev.stopPropagation(); const V = ki(); if (!V.length || document.body.classList.contains('jatek')) return; gomb.disabled = true; gomb.textContent = 'Indítás'; L.forEach(b => { b.style.pointerEvents = 'none'; });
    if (await kuld({mit: 'jegyzet', tema: 'kísérlet', szoveg: V.join(' | ')})) { szolj('Elindítottam. Hét éjszaka múlva kiírom az eredményt.'); if (kesz) kesz(); } else { gomb.textContent = 'Mehet'; L.forEach(b => { b.style.pointerEvents = ''; }); allapot(); }
  };
}

function felfedez() {
  if (A.felf) return A.felf;
  const E = A.ej, F = [], cel = A.alvasCel, ut = E[E.length - 1], add = (o, ok = true) => ok && F.push(o), biztos = f => { try { f(); } catch (x) { console.error(x); } };
  if (!ut) return A.felf = F;
  const ora = x => x.fel % 1440, med = (l, f) => kozep(l.map(f)), nv = x => HET[nap(x.nap).getUTCDay()], het = x => nap(x.nap).getUTCDay(), t = ma();

  biztos(() => { /* lejáratok: a havi figyelő a teljes listát írja, "Mi | ÉÉÉÉ-HH-NN | teendő". A legfrissebb lista számít */
    const M = A.msg.filter(m => m.tema === 'lejárat'), u = M.map(m => m.nap).sort().pop(), L = M.filter(m => m.nap === u && !m.kesz).map(m => { const r = m.szoveg.split('|').map(q => q.trim()); return {m, mi: r[0], nap: iso(r[1] || ''), mit: r[2] || ''}; }).filter(x => x.nap && kul(t, x.nap) >= -30 && kul(t, x.nap) <= 60).sort((a, b) => a.nap < b.nap ? -1 : 1); if (!L.length) return;
    const e = L[0], mikor = x => { const n = kul(t, x.nap); return n < 0 ? 'lejárt' : n ? `még ${n} nap` : 'ma jár le'; }, dat = x => HOSSZU[nap(x.nap).getUTCMonth()] + ' ' + nap(x.nap).getUTCDate() + '.';
    add({id: 'lejar', nev: 'Hamarosan lejár', sor: L.length > 1 ? `Hamarosan lejár, ${L.length} dolog` : `Lejár: ${e.mi}`, ertek: mikor(e), mondat: `${e.mi}: ${dat(e)}, ${mikor(e)}.`, rajz: '', kep: kul(t, e.nap) > 0 ? [String(kul(t, e.nap)), `nap múlva lejár: ${e.mi}.`] : ['', `${e.mi} ${kul(t, e.nap) ? 'lejárt' : 'ma jár le'}.`], html: L.map((x, i) => `<div class="erk"><span>${h(x.mi)}<br><span class="h">${dat(x)}${x.mit ? ', ' + h(x.mit) : ''}</span></span><b class="${kul(t, x.nap) < 15 ? 'sarga' : ''}">${mikor(x)}</b><button class="pipal" data-l="${i}" aria-label="${h(x.mi)} elintézve"></button></div>`).join(''), resz: ['A körre bökve elintézettnek jelölöd. Minden hónap elején átnézem.'], lej: L, jegy: 'lej:' + L.map(x => x.mi + x.nap + (kul(t, x.nap) < 15 ? '!' : '')).join(), suly: 99});
  });
  biztos(() => { /* új irány */
    const I = iranyok(), be = I.filter(x => x.be); if (!be.length) return;
    const e = be[0], l = e.l.slice(-70), s = simit(l.map(x => x.v), 7).slice(6), tobbi = I.filter(x => x !== e && (x.be || Math.abs(x.z) >= 2.5));
    add({id: 'irany', nev: 'Új irány', hely: e.t[8], mutato: e.t[0], ertek: e.t[3](e.uj), kep: [String(e.t[3](e.uj)), `${e.t[7]}. Előtte ${e.t[3](e.regi)} volt.`], mondat: `Két hete ${e.mondat}.`, rajz: rVonal(s, Math.min(14, s.length - 2)) + alatt(rovid(l[6].nap), 'az utolsó két hét'), jegy: 'ir:' + be.map(x => x.t[0] + x.be + x.tol).join(), suly: 90,
      resz: (tobbi.length ? [`Közben ${tobbi.slice(0, 2).map(x => x.mondat).join(', és ')}.`] : []).concat('Az utolsó két hetet hasonlítottam az előtte lévő nyolchoz. Csak akkor szólok, ha a változás tényleg nagy.')});
  });
  biztos(() => { /* sorozat */
    const S = []; let c = null; E.forEach((x, i) => { if (x.alvas < cel) { c = null; return; } if (!c || kul(E[i - 1].nap, x.nap) !== 1) S.push(c = {n: 0, tol: x.nap}); c.n++; });
    const most = c ? c.n : 0, m = Math.max(0, ...S.filter(s => s !== c).map(s => s.n)), cs = c && most > m && most > 4; if (Math.max(m, most) < 2) return;
    add({id: 'sor', nev: 'Sorozat', hely: 'Alvás', db: most, kep: most > 1 ? [String(most), `éjszaka egymás után megvolt a ${orak(cel)}.` + (cs ? (m ? ` Új csúcs, eddig ${m} volt.` : '') : ` A csúcsod ${m}.`)] : ['', `Megszakadt a sorozat. A csúcsod ${m} éjszaka egymás után.`], ertek: most > 1 ? most + ' éjszaka' : `csúcs: ${Math.max(m, most)}`, mondat: most > 1 ? `${most} éjszaka óta mindig megvan a ${orak(cel)}.` + (cs ? (m ? ` Új csúcs, eddig ${m} volt.` : ' Ez az eddigi leghosszabb.') : ` A csúcsod ${m}.`) : `Az utolsó éjszakán nem volt meg a ${orak(cel)}. A csúcsod ${m} egymás után.`, rajz: rOszl(E.slice(-21).map(x => ({v: x.alvas, jo: x.alvas >= cel})), cel) + alatt(rovid(E.slice(-21)[0].nap), rovid(ut.nap)), jegy: cs ? 'sor:' + c.tol : '', suly: 80, resz: [`Sárga, amikor megvolt a ${orak(cel)}. A szaggatott vonal a célod.`]});
  });
  biztos(() => { /* visszapattanás: a saját sáv alatti éjszaka után mikor ér vissza az átlagra */
    const H = E.map((x, i) => { const l = E.slice(Math.max(0, i - A.hrvNap), i).map(z => z.HRV).filter(Boolean); return {nap: x.nap, v: x.HRV, also: x.also, a: l.length > 10 ? atl(l) : null}; }).filter(x => x.v && x.also != null), V = [];
    H.forEach((x, i) => { if (x.v >= x.also) return; const j = H.slice(i + 1, i + 15).find(z => z.v >= z.a); if (j) V.push(kul(x.nap, j.nap)); }); if (V.length < 10) return;
    let i = H.length - 1; while (i >= 0 && H[i].v < H[i].a && H.length - i < 15) i--; const g = H.slice(i + 1).findIndex(x => x.v < x.also), n = g < 0 ? 0 : H.length - i - 1 - g, u = H[H.length - 1], sz = kozep(V);
    add({id: 'vissza', nev: 'Regeneráció', hely: 'Heti összesítő', gyenge: n, kep: [String(u.v), n ? `a HRV-d, ez nálad alacsonyabb a szokásosnál. Általában ${sz} éjszaka alatt áll helyre.` : 'a HRV-d, ez nálad a szokásos.'], ertek: n ? `${n} gyenge éjszaka` : 'rendben', mondat: n ? (n === 1 ? 'Úgy tűnik, az utolsó éjszakán kevésbé pihented ki magad, mint szoktad.' : `Úgy tűnik, ${n} éjszakája kevésbé pihened ki magad, mint szoktad.`) + ` Általában ${sz} éjszaka alatt áll helyre.` : `Úgy tűnik, mostanában kipihened magad. Gyenge éjszaka után általában ${sz} éjszaka kell hozzá.`, rajz: rVonal(H.slice(-28).map(x => x.v), Math.max(2, n + 1), u.also) + alatt('28 éjszaka', `HRV most ${u.v}`), resz: [`Ezt a HRV-dből nézem. Ami a szaggatott vonal (most ${Math.round(u.also)}) alatt van, az gyengébb éjszaka. ${nagyk(HOSSZU[nap(E[0].nap).getUTCMonth()])} óta ${V.length} ilyen volt.`, ESZR]});
  });
  biztos(() => { /* korai kelés */
    const k = E.filter(x => x.fel != null && ora(x) >= 120 && ora(x) <= 360), m = E.filter(x => !k.includes(x)); if (k.length < 8) return;
    const a = atl(k.map(x => x.alvas)), jo = k.filter(x => x.alvas >= cel).length, kel = med(k, ora), kell = kel - cel - 6, volt = med(k.filter(x => x.el != null), x => x.el);
    add({id: 'korai', nev: 'Korai kelés', hely: 'Alvástérkép', kep: [op(a), `alvás jut egy 6 előtti kelésre. ${k.length} ilyen napból ${jo ? jo + ' alkalommal' : 'egyszer sem'} volt meg a ${orak(cel)}.`], ertek: op(a), mondat: `Ha 6 előtt kelsz, átlag ${op(a)} az alvásod. A ${orak(cel)} ${k.length} ilyen napból ${jo ? jo + ' alkalommal' : 'egyszer sem'} lett meg.`, rajz: rCsik([{n: '6 előtti kelés', v: a, sz: op(a), jo: 1}, {n: 'minden más nap', v: atl(m.map(x => x.alvas)), sz: op(atl(m.map(x => x.alvas)))}]), resz: [`Ezeken a napokon jellemzően ${oraki(kel)}-kor keltél és ${oraki(volt)}-kor aludtál el. A ${orahoz(cel)} ${oraki(kell)} körül kellett volna.`]});
  });
  biztos(() => { /* hétvégi csúszás, 8 hét */
    const ab = (a, b) => { const X = E.filter(x => x.fel != null && kul(x.nap, ut.nap) >= a && kul(x.nap, ut.nap) < b), h1 = X.filter(x => het(x) > 0 && het(x) < 5), h2 = X.filter(x => [0, 6].includes(het(x))); return h1.length > 15 && h2.length > 7 ? {X, a: med(h1, ora), b: med(h2, ora)} : null; }, m = ab(0, 56), r = ab(56, 112); if (!m) return;
    const l = [1, 2, 3, 4, 5, 6, 0].map(d => med(m.X.filter(x => het(x) === d), ora)), a = Math.min(...l), z = Math.max(...l), d = m.b - m.a, y = v => 24 + (z - v) / (z - a || 1) * 46;
    add({id: 'hetv', nev: 'Hétvégi csúszás', hely: 'Alvástérkép', kep: Math.abs(d) < 15 ? ['', 'Hétvégén is ugyanakkor kelsz, mint hétköznap.'] : [op(Math.abs(d)), `ennyivel ${d >= 0 ? 'később' : 'korábban'} kelsz hétvégén, mint hétköznap.`], ertek: op(Math.abs(d)), mondat: Math.abs(d) < 15 ? 'Hétvégén is ugyanakkor kelsz, mint hétköznap.' : `Hétvégén ${d >= 0 ? 'később' : 'korábban'} kelsz, mint hétköznap. A különbség ${op(Math.abs(d))}.`, rajz: `<svg class="fvon" viewBox="0 0 350 104" aria-hidden="true"><path d="M${l.map((v, i) => 25 + i * 50 + ' ' + y(v).toFixed(1)).join('L')}" fill="none" stroke="#757575" stroke-width="2"/>${l.map((v, i) => `<circle cx="${25 + i * 50}" cy="${y(v)}" r="5" fill="${i > 4 ? 'var(--b)' : '#fff'}"/><text x="${25 + i * 50}" y="${y(v) - 11}" text-anchor="middle" fill="${i > 4 ? 'var(--b)' : '#c4c4c4'}" font-size="12">${oraki(v)}</text><text x="${25 + i * 50}" y="99" text-anchor="middle" fill="#9c9c9c" font-size="12">${['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'][i]}</text>`).join('')}</svg>`,
      resz: [`Az utolsó 8 hétben hétfőtől csütörtökig ${oraki(m.a)}, hétvégén ${oraki(m.b)} volt a jellemző kelésed.` + (r ? ` Az előtte lévő 8 hétben ${op(Math.abs(r.b - r.a))} volt a különbség.` : ''), 'Minél kisebb a különbség, annál kisebb az átállás hétfőn.']});
  });
  biztos(() => { /* nyugodt nap után */
    const D = {}; E.forEach(x => D[x.nap] = x); const X = A.napi.map(x => ({s: x.stressz, l: x.lepes, v: (D[masnap(x.nap, 1)] || {}).HRV})).filter(x => x.s && x.v && x.l != null), g = (ny, mo) => X.filter(x => (x.s <= A.stresszHatar) === ny && (mo == null || (x.l >= A.lepesCel) === mo)).map(x => x.v), a = g(true), b = g(false); if (a.length < 15 || b.length < 15) return;
    const p = [g(true, true), g(true, false), g(false, true), g(false, false)], el = Math.max(...[[0, 1], [2, 3]].map(q => p[q[0]].length > 9 && p[q[1]].length > 9 ? Math.abs(atl(p[q[0]]) - atl(p[q[1]])) : 0));
    add({id: 'nyug', nev: 'Nyugodt nap', hely: 'Heti összesítő', kep: Math.abs(kulonb(a, b)) < 2 ? ['', 'A nyugodt és a feszült napok után egyforma a HRV-d.'] : [String(Math.round(atl(a))), `a HRV-d egy nyugodt nap után, feszült nap után ${Math.round(atl(b))}. Ezt az adataidból vettem észre.`], ertek: `${Math.round(atl(a))} és ${Math.round(atl(b))}`, mondat: Math.abs(kulonb(a, b)) < 2 ? 'A nyugodt és a feszült napok után egyforma a HRV-d.' : `Úgy tűnik, nyugodt nap után ${atl(a) > atl(b) ? 'jobban' : 'kevésbé'} kipihened magad: a HRV-d ${Math.round(atl(a))}, feszült nap után ${Math.round(atl(b))}.`, rajz: rCsik([{n: 'nyugodt nap után', v: atl(a), sz: Math.round(atl(a)), jo: 1}, {n: 'feszült nap után', v: atl(b), sz: Math.round(atl(b))}]), resz: [`Nyugodtnak az a nap számít, amikor az órád stressze legfeljebb ${A.stresszHatar}. ${nagyk(HOSSZU[nap(E[0].nap).getUTCMonth()])} óta ${a.length} nyugodt és ${b.length} feszült napod volt.` + (el < 2 ? ' Az, hogy mennyit léptél, ezen nem változtatott.' : ''), ESZR]});
  });
  biztos(() => { /* hónap */
    const [e, hh, n] = t.split('-').map(Number), zart = n < 8, kulcsa = zart ? elottnap(t, n) : t, H = {}; const M = [['alvas', 'alvás', op, x => x.alvas, E], ['HRV', 'HRV', v => Math.round(v), x => x.HRV, E], ['lepes', 'lépés', v => ezres(Math.round(v / 100) * 100), x => x.lepes, A.napi], ['stressz', 'stressz', v => Math.round(v), x => x.stressz, A.napi]];
    const havi = m => { const o = {}; m[4].forEach(x => { const v = m[3](x); if (v != null) (o[x.nap.slice(0, 7)] = o[x.nap.slice(0, 7)] || []).push(v); }); return Object.keys(o).sort().filter(k => o[k].length > 6 && k <= kulcsa.slice(0, 7)).map(k => [k, o[k]]); };
    const R = M.map(m => { const l = havi(m), a = l[l.length - 1], b = l[l.length - 2]; return a && b && a[0] === kulcsa.slice(0, 7) ? {m, l, a: a[1], b: b[1], bn: b[0], z: kulonb(a[1], b[1])} : null; }).filter(Boolean); if (!R.length) return;
    const leg = R.slice().sort((x, y) => Math.abs(y.z) - Math.abs(x.z))[0], nevh = HOSSZU[+kulcsa.slice(5, 7) - 1], regi = HOSSZU[+leg.bn.slice(5, 7) - 1], N = nevh[0].toUpperCase() + nevh.slice(1), sor = r => `<div class="tsor"><span>${r.m[1] === 'HRV' ? 'HRV' : nagyk(r.m[1])}</span>${rVonal(r.l.map(x => atl(x[1])), 1)}<span class="h">${r.m[2](atl(r.b))}</span><b>${r.m[2](atl(r.a))}</b></div>`;
    add({id: 'honap', nev: N, hely: leg.m[4] === E ? 'Alvás' : leg.m[0] === 'lepes' ? 'Lépések' : 'Heti összesítő', kep: [String(leg.m[2](atl(leg.a))), `volt ${hoban(kulcsa)} ${leg.m[0] === 'lepes' ? 'a napi lépésed' : leg.m[0] === 'stressz' ? 'a napi stresszed' : leg.m[0] === 'HRV' ? 'az átlagos HRV-d' : 'az átlagos alvásod'}. ${nagyk(hoban(leg.bn))} ${leg.m[2](atl(leg.b))}.`], ertek: leg.m[2](atl(leg.a)), mondat: leg.m[0] === 'lepes' ? `${nagyk(hoban(kulcsa))} napi ${leg.m[2](atl(leg.a))} lépést tettél meg, ${hoban(leg.bn)} ${leg.m[2](atl(leg.b))} volt.` : `${nagyk(hoban(kulcsa))} átlag ${leg.m[2](atl(leg.a))} volt ${leg.m[0] === 'stressz' ? 'a napi stresszed' : leg.m[0] === 'HRV' ? 'a HRV-d' : 'az alvásod'}, ${hoban(leg.bn)} ${leg.m[2](atl(leg.b))}.`, rajz: rOszl(leg.l.map((x, i) => ({v: atl(x[1]), jo: i === leg.l.length - 1}))) + alatt(HOSSZU[+leg.l[0][0].slice(5) - 1], nevh), html: `<div class="tavl"><div class="tfej h"><span></span><span></span><span>${HO[+leg.bn.slice(5) - 1]}</span><span>${HO[+kulcsa.slice(5, 7) - 1]}</span></div>${R.map(sor).join('')}</div>`, resz: [Math.abs(leg.z) < 2.5 ? 'Napi átlagok. A különbség kicsi, nálad ennyi ingadozás megszokott.' : 'Napi átlagok, hónapról hónapra.'], jegy: zart ? 'ho:' + kulcsa.slice(0, 7) : '', suly: 70});
  });
  biztos(() => { /* az év, december 28. és január 14. között */
    const e = +t.slice(0, 4), v = t.slice(5) >= '12-28' ? e : t.slice(5) <= '01-14' ? e - 1 : 0, X = E.filter(x => x.nap.startsWith(v + '-')); if (!v || X.length < 60) return;
    const L = A.napi.filter(x => x.lepes != null && x.nap.startsWith(v + '-')), n = Math.round(X.reduce((s, x) => s + x.alvas, 0) / 1440), lep = L.reduce((s, x) => s + x.lepes, 0), leg = (l, f) => l.reduce((a, b) => f(b) > f(a) ? b : a), hosszu = leg(X, x => x.alvas), sok = leg(L, x => x.lepes), hr = leg(X.filter(x => x.HRV), x => x.HRV), ny = L.filter(x => x.stressz).reduce((a, b) => b.stressz < a.stressz ? b : a), cs = [['Leghosszabb alvás', op(hosszu.alvas), hosszu], ['Legtöbb lépés', ezres(sok.lepes), sok], ['Legjobb HRV', hr.HRV, hr], ['Legnyugodtabb nap', 'stressz ' + ny.stressz, ny]];
    add({id: 'ev', nev: 'A ' + v + '-os éved', kep: [String(n), `teljes napot aludtál át, és ${(lep / 1e6).toFixed(1).replace('.0', '').replace('.', ',')} millió lépést tettél meg ${HOSSZU[nap(X[0].nap).getUTCMonth()]} óta.`], ertek: n + ' nap alvás', mondat: `${n} teljes napot aludtál át, és ${(lep / 1e6).toFixed(1).replace('.0', '').replace('.', ',')} millió lépést tettél meg ${HOSSZU[nap(X[0].nap).getUTCMonth()]} óta.`, rajz: rOszl(X.map(x => ({v: x.alvas, jo: x.min >= 2}))) + alatt(rovid(X[0].nap), `${X.length} éjszaka, sárga a jó`), html: cs.map(c => `<div class="erk"><span>${c[0]}<br><span class="h">${rovid(c[2].nap)}</span></span><b>${c[1]}</b></div>`).join(''), jegy: 'ev:' + v, suly: 100});
  });
  napFelfedez(add, biztos);
  biztos(() => { /* telefon és alvás */
    const D = {}; E.forEach(x => D[x.nap] = x); const X = A.tel.map(x => ({t: x.szabad, e: D[masnap(x.nap, 1)]})).filter(x => x.e && x.e.el != null), n = X.length;
    if (n < 60) return add({id: 'tel', nev: 'Telefon és alvás', gyul: n, kell: 60, mikor: varhato(60 - n)});
    const s = X.slice().sort((a, b) => a.t - b.t), k = Math.floor(n / 3), a = s.slice(0, k), b = s.slice(-k), P = [['el', x => x.e.el, 'elalvás', oraki], ['alvas', x => x.e.alvas, 'alvás', op], ['hrv', x => x.e.HRV, 'HRV', v => Math.round(v)]].map(p => { const u = a.map(p[1]).filter(v => v != null), w = b.map(p[1]).filter(v => v != null); return {p, u: atl(u), w: atl(w), z: kulonb(w, u)}; }).sort((x, y) => Math.abs(y.z) - Math.abs(x.z)), e = P[0], van = Math.abs(e.z) >= 2.5;
    add({id: 'tel', nev: 'Telefon és alvás', hely: 'Képernyőidő', kep: van ? [String(e.p[3](e.w)), `${e.p[2]} egy sok telefonos nap után. Kevés telefon után ${e.p[3](e.u)}.`] : ['', 'Eddig nem látom, hogy a sok telefon rontaná az éjszakádat.'], ertek: van ? `${e.p[3](e.w)} és ${e.p[3](e.u)}` : 'nem látszik', mondat: van ? `Úgy tűnik, sok telefon után ${IRANY.find(q => q[0] === e.p[0])[e.z > 0 ? 1 : 2]}: ${e.p[3](e.u)} helyett ${e.p[3](e.w)}.` : 'Eddig nem látom, hogy a sok telefon rontaná az éjszakádat.', rajz: van && e.p[0] !== 'el' ? rCsik([{n: 'sok telefon után', v: e.w, sz: e.p[3](e.w), jo: 1}, {n: 'kevés telefon után', v: e.u, sz: e.p[3](e.u)}]) : '', html: P.map(x => `<div class="erk"><span>${x.p[2][0].toUpperCase() + x.p[2].slice(1)}<br><span class="h">kevés telefon után ${x.p[3](x.u)}</span></span><b>${x.p[3](x.w)}</b></div>`).join(''), resz: [`${n} napot néztem meg: a ${k} legtöbb és a ${k} legkevesebb telefonos nap utáni éjszakákat hasonlítottam össze. ` + ESZR], jegy: 'tel:' + (van ? e.p[0] + Math.sign(e.z) : 'nem'), suly: 95});
  });
  biztos(() => A.msg.filter(m => m.tema === 'észrevétel' && !m.kesz && kul(m.nap, t) < 90).slice(-4).reverse().forEach(m => { /* amit Claude vett észre: "Cím: Fő mondat. Részletek. {címke érték | címke érték}" */
    const r = m.szoveg.match(/\{([^}]*)\}/), sz = m.szoveg.replace(/\s*\{[^}]*\}\s*/, ' ').trim(), c = sz.match(/^([^:.]{2,30}):\s*(.*)$/s), torzs = c ? c[2] : sz, i = torzs.search(/\. (?=[A-ZÁÉÍÓÖŐÚÜŰ0-9])/), l = r ? r[1].split('|').map(q => q.trim().match(/^(.*?)\s+(\S+)$/)).filter(Boolean).map((q, j) => ({n: q[1], sz: q[2], v: ert(q[2].replace(',', '.')) || 0, jo: !j})) : [], fo = i > 0 ? torzs.slice(0, i + 1) : torzs, lat = /^úgy (tűnik|látszik)/i.test(fo) ? fo : 'Úgy tűnik, ' + (/^.[A-ZÁÉÍÓÖŐÚÜŰ]/.test(fo) ? fo : fo[0].toLowerCase() + fo.slice(1));
    add({id: 'eszr:' + m.mikor + m.szoveg.slice(0, 20), nev: c ? c[1] : 'Észrevétel', claude: 1, hely: /mély|REM|álom/i.test(sz) ? 'Alvás' : /energi|töltés|fáradt/i.test(sz) ? 'Energia' : /gyalog|séta|lépés|táv/i.test(sz) ? 'Lépések' : /telefon|app|képerny/i.test(sz) ? 'Képernyőidő' : /stressz|nyug|feszült|lépés|mozg|regener/i.test(sz) ? 'Heti összesítő' : /kel(és|sz)|ébred|elalv|hétvég|fekv/i.test(sz) ? 'Alvástérkép' : 'Alvás', kep: ['', lat], ertek: '', mondat: lat, rajz: l.length > 1 ? rCsik(l) : '', resz: (i > 0 ? [torzs.slice(i + 2)] : []).concat(`${ESZR} (${rovid(m.nap)})`), jegy: 'eszr:' + m.mikor + m.szoveg.slice(0, 20), suly: 85});
  }));
  biztos(() => kiserletek().forEach(x => add(x)));
  return A.felf = F;
}

/* egy résznél egy mondat: előbb az új, különben naponta más */
function kiemelt(nev) {
  const l = felfedez().filter(x => x.gyul == null && x.hely === nev && x.mondat); if (!l.length) return null;
  return l.filter(ujE).sort((a, b) => (b.suly || 0) - (a.suly || 0))[0] || l[kul('2026-01-01', ma()) % l.length];
}
/* a nap egyetlen zöld dolga: ami hamarosan lejár, különben a legfontosabb új, ha nincs új, a legfontosabb kiemelt mondat */
function fontos() {
  const F = felfedez(), lej = F.find(x => x.id === 'lejar'); if (lej && kul(ma(), lej.lej[0].nap) < 15) return lej.id;
  const l = (A.blokkok || []).filter(b => b.be).map(b => kiemelt(b.nev)).concat(F.filter(x => x.kis && x.veg && ujE(x))).filter(Boolean).sort((a, b) => ujE(b) - ujE(a) || (b.suly || 0) - (a.suly || 0));
  return l.length ? l[0].id : '';
}
const kiszam = x => { const m = h(x.mondat), k = (String(x.ertek).match(/\d[\d:\/,\u00a0]*/) || [''])[0].replace(/\u00a0+$/, ''), i = k ? m.lastIndexOf(k) : -1; return i < 0 ? m : m.slice(0, i) + `<b>${k}</b>` + m.slice(i + k.length); };
const kiemGomb = x => `<button class="kiem${x.id === fontos() ? ' egy' : ''}" data-id="${h(x.id)}"><span class="${ujE(x) ? 'uj' : ''}">${kiszam(x)}</span><i></i></button>`;
function reszlet(e, x, g) {
  felugro(e, `<div class="h">${h(x.nev)}</div><p class="fmond" style="margin-top:6px">${h(x.cim ? x.cim + '.' : x.mondat)}</p>${x.cim && x.veg ? `<p>${h(x.mondat)}</p>` : ''}${x.rajz}${x.html || ''}${(x.resz || []).map((r, i, a) => `<p class="${i || a.length === 1 ? 'h' : ''}">${h(r)}</p>`).join('')}` +
    (x.kerd ? '<div class="kisq"></div>' : '') + (x.keves ? '<button class="gomb fo kisu">Újra hét nap</button>' : '') + (x.fut ? `<div class="kisa"><button class="link kisv">${x.kerd ? 'Nem érdekel, lezárom' : x.veg ? 'Lezárom, jöhet új' : 'Abbahagyom'}</button>${x.veg && !x.kerd && x.BT.some(b => b.kerd) ? '<button class="link kisj">Átírom a napokat</button>' : ''}</div>` : ''));
  const p = nyitva.p, jatszik = document.body.classList.contains('jatek'), lent = g.offsetTop + g.offsetHeight + 8;
  p.style.top = (e.classList.contains('felso') ? lent : e.classList.contains('fej') ? e.offsetHeight + 12 : szor(g.offsetTop - p.offsetHeight + g.offsetHeight + 20, 8, Math.max(8, e.offsetHeight - p.offsetHeight - 8))) + 'px';
  const magas = p.offsetHeight > innerHeight - 112; if (magas) p.style.scrollMargin = '14px'; if (!jatszik) p.scrollIntoView({block: magas ? 'start' : 'nearest', behavior: lassu() ? 'auto' : 'smooth'});
  $$('.pipal', p).forEach(b => b.onclick = async () => { const m = x.lej[+b.dataset.l].m; if (jatszik) return; b.disabled = true; if (!await kuld({mit: 'kesz', mikor: m.mikor, tema: 'lejárat', szoveg: m.szoveg})) b.disabled = false; });
  const utana = () => { szolj('Megvan, kiszámoltam.'); const y = felfedez().find(q => q.id === x.id), k = $$('.felso .kiem', oldal).find(q => q.dataset.id === x.id); if (y && k) reszlet($('.felso', oldal), y, k); };
  if (x.kerd) kisKerdez($('.kisq', p), x, utana);
  const j = $('.kisj', p); if (j) j.onclick = () => { const q = document.createElement('div'); [...p.children].slice(1).forEach(z => { if (!z.matches('.h:nth-child(2),.fmond')) z.remove(); }); p.append(q); kisKerdez(q, x, utana); };
  const u = $('.kisu', p); if (u) u.onclick = async () => { if (jatszik) return; u.disabled = true; if (await kuld({mit: 'kesz', mikor: x.fut.mikor, tema: 'kísérlet', szoveg: x.fut.szoveg}) && await kuld({mit: 'jegyzet', tema: 'kísérlet', szoveg: x.fut.szoveg})) { csuk(); szolj('Újraindítottam. Hét éjszaka múlva kiírom az eredményt.'); } else u.disabled = false; };
  const v = $('.kisv', p); if (v) v.onclick = async () => { if (jatszik) return; v.disabled = true; if (await kuld({mit: 'kesz', mikor: x.fut.mikor, tema: 'kísérlet', szoveg: x.fut.szoveg})) szolj(x.veg ? 'Lezártam.' : 'Leállítottam.'); else v.disabled = false; };
  jel('feltunt', x.id);
}
function kiemel(e, nev) {
  const x = kiemelt(nev); if (!x || $('.ures', e)) return;
  const ide = $('.appok', e); if (ide) ide.insertAdjacentHTML('beforebegin', kiemGomb(x)); else e.insertAdjacentHTML('beforeend', kiemGomb(x));
  bokes(e, '.kiem', g => reszlet(e, x, g));
}
/* a fejléc alatt csak az, ami teendőt kér: lejárat, kész eredmény. A futó kísérlet a menüben van */
function felso(e) {
  const l = felfedez().filter(x => x.id === 'lejar' || x.kis && x.veg); if (!l.length) { e.remove(); return; }
  e.innerHTML = l.map(x => kiemGomb(x.kis ? Object.assign({}, x, {ertek: '', mondat: 'Kész a heti kísérleted. ' + x.mondat}) : x)).join(''); bokes(e, '.kiem', (g, i) => reszlet(e, l[i], g));
}
const gyulo = () => { const x = felfedez().find(q => q.gyul != null); return x ? `<div class="fgy"><span>${h(x.nev)}</span><span class="h">${x.gyul}/${x.kell} nap, kész kb. ${h(x.mikor)}</span><div class="hal"><i style="width:${x.gyul / x.kell * 100}%"></i></div></div>` : ''; };
