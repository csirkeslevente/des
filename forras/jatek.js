/* ---------- bemutató, tizenkét lépés ---------- */
const ALL = [
  {ossz: 1, c: 'Napi pörgetés', s: 'Naponta egyszer magától lepörög, képenként egy dolog.', h: 'Jobbra bökve a következő, balra az előző, nyomva tartva megáll. A fejlécre bökve újranézheted.', f: 'Bökj kétszer a képre', j: 'sor', db: 2},
  {kiem: 1, c: 'Kiemelt mondat', s: 'Ami a pörgetésben volt, a helyén is ott van.', h: 'Ha pont van előtte, akkor új. Zöldből mindig csak egy van: az aznapi legfontosabb.', f: 'Bökj a csíkos mondatra', j: 'feltunt'},
  {n: 'Heti összesítő', c: 'Heti összesítő', s: 'Öt dolog, amin te tudsz alakítani.', h: 'Minél messzebbre ér, annál több nap sikerült. A szürke vonal a múlt heted, a kipihentség az eredmény.', f: 'Bökj két pontra', j: 'forma', db: 2},
  {n: 'Alvás', c: 'Alvás', s: 'Az utolsó 7 éjszakád átlaga.', h: 'Alul az utolsó 30 éjszakád. Húzd végig rajtuk az ujjad, és a gyűrű mutatja.', f: 'Bökj két fázisra', j: 'fazis', db: 2},
  {n: 'Lépések', c: 'Lépések', s: 'Hol tartasz a heti távhoz képest.', h: 'A szaggatott vonal az egyenletes tempó. Ha fölötte vagy, jól állsz.', f: 'Bökj egy napra és egy hétre', j: 'lepes', db: 2},
  {n: 'Energia', c: 'Energia', s: 'Mennyivel ébredsz, és mennyire merülsz le.', h: 'Alatta az látszik, mi tölt fel a legjobban.', f: 'Bökj két sorra vagy napra', j: 'energia', db: 2},
  {n: 'Képernyőidő', c: 'Képernyőidő', s: 'Minden oszlop egy nap, színekre bontva.', h: 'Az eszközök, például a Waze, külön vannak. A szaggatott vonal a közösségi kereted.', f: 'Bökj két napra', j: 'nap', db: 2},
  {n: 'Alvástérkép', c: 'Alvástérkép', s: 'Egy vonal egy éjszaka, a színe mutatja, milyen volt.', h: 'A pontozott rész fölötte: ennyivel előbb kellett volna lefeküdni.', f: 'Húzd végig rajta az ujjad', j: 'terkep'},
  {raktar: 1, c: 'Raktár', s: 'Öt további rész vár kikapcsolva.', h: 'Csak akkor kerülnek az oldalra, ha bekapcsolod őket.', f: 'Nézz meg hármat', j: 'raktar', db: 3},
  {rend: 1, c: 'Rendezés', s: 'Az oldal a tiéd: húzd, kapcsold, bővítsd.', h: 'Mellette a Célok gomb: mi mennyi, és miért ennyi.', f: 'Nyisd meg, és próbálj ki egy kapcsolót vagy húzást', j: 'rend'},
  {ert: 1, c: 'Értesítés', s: 'Hétfőn 11 órakor szól a telefonod.', h: 'A Parancsok app hozza, amint az időzítést beállítottad. A Claude app nem zavar.', f: 'Bökj az értesítésre', j: 'ert'},
  {ut: 1, c: 'A gépház', s: 'Az adat magától jön. A te dolgod: ránézni.', h: 'Minden szám magyarázata az Útmutatóban van, az oldal legalján.', f: 'Bökj meg három pontot', j: 'ut', db: 3}
];
const PT = [[6, 40], [36, 14], [74, 26], [108, 8], [146, 20], [182, 10], [214, 34], [196, 50], [160, 44], [124, 54], [84, 46], [42, 54]];
const vonal = (p, zar) => p.map((q, i) => (i ? 'L' : 'M') + q[0] + ' ' + q[1]).join('') + (zar ? 'Z' : '');
let J = null;

function cimlap() {
  const l = document.createElement('div'); l.className = 'lap cim'; l.setAttribute('role', 'dialog'); l.setAttribute('aria-label', 'Des bemutató');
  const all = tar.be('desJatek'), i = all && all !== 'kesz' ? +all : 0, nagy = PT.map(p => [28 + p[0] * 1.54, 90 + p[1] * 5.6]);
  let szint = ''; for (let k = 0; k < 9; k++) { const r = 60 + k * 44; szint += `<path d="M${200 - r} 260C${200 - r} ${260 - r * .8} ${170 + k * 9} ${240 - r} ${205 + r * .8} ${250 - r * .55}S${230 + r} ${300 + r * .5} ${210 + r * .3} ${270 + r}S${200 - r} ${280 + r * .7} ${200 - r} 260Z"/>`; }
  l.innerHTML = `<svg class="hatter" viewBox="0 0 390 844" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><g fill="none" stroke="#313131">${szint}</g><path class="rajzol" pathLength="1" d="${vonal(nagy, 1)}" fill="none" stroke="var(--b)" stroke-width="1.5"/>${nagy.map((p, k) => `<g class="pont" style="animation-delay:${.3 + k * .27}s"><circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#171717" stroke="var(--b)" stroke-width="1.5"/><circle cx="${p[0]}" cy="${p[1]}" r="1.5" fill="var(--b)"/></g>`).join('')}</svg>
    <h1>DES</h1><div style="position:relative;font-size:17px">Nézd végig tizenkét lépésben.</div><div class="h" style="position:relative;margin-top:4px">Nagyjából négy perc. Bármikor kiszállhatsz.</div>
    <div class="gombok">${i ? `<button class="gomb fo">Folytatás, ${i + 1}. lépés</button><button class="gomb">Új játék</button>` : '<button class="gomb fo">Új játék</button>'}<button class="link" style="text-align:center">${all === 'kesz' ? 'Vissza' : 'Kihagyom'}</button>${A ? '<button class="link reszl" style="text-align:center">Részletes útmutató</button>' : ''}</div>`;
  const g = $$('.gomb', l), megy = k => { l.remove(); jatek(k); };
  if (i) { g[0].onclick = () => megy(i); g[1].onclick = () => megy(0); } else g[0].onclick = () => megy(0);
  $('.link', l).onclick = () => { l.remove(); if (!all) { tar.ki('desJatek', 'kihagyva'); szolj('Az oldal legalján, a Beállítások és súgó alatt bármikor elindíthatod.'); } };
  const rs = $('.reszl', l); if (rs) rs.onclick = () => { if (!all) tar.ki('desJatek', 'kihagyva'); utmutato('Kezdés'); };
  document.body.append(l); g[0].focus({preventScroll: true});
}

function jatek(i) {
  document.body.classList.add('jatek');
  kirajzol({minta: true, mind: ALL.map(a => a.n).filter(Boolean)});
  J = {i, kezd: Date.now(), kesz: 0};
  J.hud = document.createElement('div'); J.hud.className = 'hud';
  J.k = document.createElement('div'); J.k.className = 'kartya'; J.k.setAttribute('role', 'region'); J.k.setAttribute('aria-live', 'polite');
  document.body.append(J.hud, J.k);
  document.addEventListener('des', figyel);
  allas();
}
function kilep(vege) {
  document.removeEventListener('des', figyel); document.body.classList.remove('jatek');
  J.hud.remove(); J.k.remove(); $$('.szin').forEach(x => x.remove()); J = null;
  kirajzol(); scrollTo(0, 0); if (vege) vege();
}
function figyel(ev) {
  const a = ALL[J.i]; if (!a.j || ev.detail.n !== a.j || J.megvan) return;
  J.lat.add(ev.detail.x === undefined ? J.lat.size : ev.detail.x);
  const f = $('.feladat', J.k), db = a.db || 1;
  if (a.db) f.lastChild.textContent = J.lat.size + '/' + db;
  if (J.lat.size >= db) { J.megvan = true; J.kesz++; f.classList.add('kesz'); const g = $('.gomb', J.k); g.className = 'gomb fo'; g.textContent = J.i === ALL.length - 1 ? 'Befejezem' : 'Tovább'; }
}
function allas() {
  csuk();
  const a = ALL[J.i], utolso = J.i === ALL.length - 1; J.megvan = !a.j; J.lat = new Set(); tar.ki('desJatek', String(J.i || 0));
  $$('.cel').forEach(x => x.classList.remove('cel')); $$('.szin').forEach(x => x.remove());
  J.hud.innerHTML = `<span class="n h">${J.i + 1}/${ALL.length}</span><svg viewBox="0 0 222 60" aria-hidden="true"><path d="${vonal(PT, 1)}" fill="none" stroke="#555555" stroke-dasharray="2 4"/><path d="${vonal(PT.slice(0, J.i + 1))}" fill="none" stroke="var(--b)" stroke-width="1.5"/>${PT.map((p, k) => `<circle ${k === J.i ? 'class="pulzus"' : ''} cx="${p[0]}" cy="${p[1]}" r="${k === J.i ? 5 : 3}" fill="${k <= J.i ? 'var(--b)' : '#171717'}" stroke="${k <= J.i ? 'var(--b)' : '#9c9c9c'}"/>`).join('')}</svg><button aria-label="Kilépés a bemutatóból">×</button>`;
  $('button', J.hud).onclick = () => kilep();
  J.k.className = 'kartya'; void J.k.offsetWidth; J.k.classList.add('uj');
  J.k.innerHTML = `<div><h3>${a.c}</h3><p>${a.s}</p><p class="h">${a.h}</p>${a.f ? `<div class="feladat"><span>${a.f}</span><span class="n h" style="margin-left:auto"></span></div>` : '<div style="height:14px"></div>'}<button class="gomb${a.j ? '' : ' fo'}">${a.j ? 'Átugrom' : 'Tovább'}</button></div>`;
  $('.gomb', J.k).onclick = () => { if (utolso) return kilep(vege.bind(null, J.kesz, Date.now() - J.kezd)); J.i++; allas(); };
  if (a.n || a.kiem) {
    const e = a.kiem ? ($$('.b').find(x => $('.kiem', x) && x.dataset.nev === 'Alvás') || ($('.b .kiem') || {closest() {}}).closest('.b')) : $$('.b').find(x => x.dataset.nev === a.n);
    if (e) { e.classList.add('cel'); const cel = a.kiem ? $('.kiem', e) : e; if (a.kiem) cel.style.scrollMarginTop = '330px'; requestAnimationFrame(() => cel.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start'})); return; }
  }
  const s = document.createElement('div'); s.className = 'szin'; const d = document.createElement('div'); s.append(d); document.body.append(s);
  if (a.ossz) osszSzin(d); else if (a.raktar) raktarSzin(d); else if (a.rend) rendSzin(d); else if (a.ert) ertSzin(d); else if (a.ut) utSzin(d);
}
function osszSzin(d) {
  const K = kepek(); let i = 0; d.classList.add('mintakep');
  const fest = () => { const k = K[i % K.length]; d.innerHTML = `<button class="mkep" aria-label="Következő kép"><div class="tcs">${K.map((_, j) => `<i class="${j <= i % K.length ? 'volt' : ''}"><b></b></i>`).join('')}</div><div class="kc">${h(k.c)}</div>${k.n ? `<div class="kn"><span>${h(k.n)}</span></div>` : ''}<p class="km">${h(k.m)}</p></button>`; const n = $('.kn span', d); if (n) porog(n, 1100); szavak($('.km', d), 120); $('.mkep', d).onclick = () => { i++; fest(); jel('sor'); }; };
  fest();
}
function raktarSzin(d) {
  const t = [['Tanács', 'A hétfői két tanács külön is.', 'szöveg'], ['Napló', 'A régi hetek.', 'szöveg', 'Korábbi bejegyzések'], ['Fény', 'Meddig van világos odakint.', 'rajz'], ['Csúcsok', 'A rekordjaid, maguktól.', 'rajz'], ['Jegyzet', 'Gyors sor magadnak.', 'jegyzet']];
  d.innerHTML = `<div class="valt" style="gap:0;justify-content:space-between;margin-bottom:6px">${t.map(x => `<button aria-pressed="false" style="font:500 15px var(--sans);margin:0">${x[0]}</button>`).join('')}</div><div class="hely"><div class="ures h" style="margin-top:14px;padding:60px 16px">Válassz egyet fent.</div></div>`;
  const g = $$('.valt button', d);
  g.forEach((b, i) => b.onclick = () => {
    g.forEach(x => x.setAttribute('aria-pressed', x === b)); const e = blokkEl({nev: t[i][3] || t[i][0], tipus: t[i][2]}); e.style.pointerEvents = 'none';
    const p = document.createElement('p'); p.className = 'h'; p.textContent = t[i][1]; $('.hely', d).replaceChildren(p, e); jel('raktar', i);
  });
}
function rendSzin(d) {
  d.innerHTML = `<div style="display:grid;gap:8px;margin:10px 0 26px">${A.blokkok.slice(0, 3).map(b => `<div class="rsor" style="margin:0;opacity:.45"><span class="fog"></span><span>${h(b.nev)}</span><span class="kapcs" aria-checked="${b.be}"></span></div>`).join('')}</div><button class="gomb fo">Rendezés megnyitása</button>`;
  $('button', d).onclick = () => {
    let volt = false; const f = ev => { if (['kapcsol', 'huz'].includes(ev.detail.n)) volt = true; }; document.addEventListener('des', f);
    const l = rendezo(mentve => { document.removeEventListener('des', f); if (volt || mentve) jel('rend'); if (mentve) szolj('Mentve.'); }); l.style.zIndex = 110;
  };
}
function ertSzin(d) {
  const t = A.utolso('lényeg').concat(A.utolso('tanács')).map(m => m.szoveg).join(' ') || 'Itt lesz a heti lényeg.';
  d.innerHTML = `<div class="telo"><div class="h">hétfő</div><div class="ora">11:00</div><button class="ert2"><b>Des</b><p>${h(t)}</p></button></div>`;
  $('.ert2', d).onclick = ev => { ev.currentTarget.classList.toggle('nyit'); jel('ert'); };
}
function utSzin(d) {
  const p = [['Óra', 58, 34, 'A Garmin méri az alvást, a stresszt és a lépést. Naponta kerül át.'], ['iPhone', 172, 34, 'Naponta elküldi, melyik app mennyi ideig ment.'],
    ['Claude', 58, 138, 'Délelőtt áthozza az éjszakádat, hétfőn tanácsot ír.'], ['Des tábla', 172, 138, 'Itt találkozik minden adat, a saját Google fiókodban.'], ['Des oldal', 172, 242, 'Ez a felület. A kulcsod nélkül üres.'], ['Értesítés', 286, 242, 'Hétfőn 11 órakor a heti lényeg.']];
  const v = ['M58 52V120', 'M172 52V120', 'M104 138H126', 'M172 156V224', 'M200 156Q286 170 286 224'];
  d.innerHTML = `<svg class="ut" viewBox="0 0 344 270">${v.map((x, i) => `<path id="v${i}" d="${x}" fill="none" stroke="#555555"/><circle r="3" fill="var(--b)"><animateMotion dur="${2.2 + i * .25}s" repeatCount="indefinite" path="${x}"/></circle>`).join('')}${p.map((x, i) => `<g role="button" tabindex="0" aria-label="${x[0]}"><rect class="cs" x="${x[1] - 47}" y="${x[2] - 20}" width="94" height="40" rx="3"/><text x="${x[1]}" y="${x[2] + 5}">${x[0]}</text></g>`).join('')}</svg><p class="mond" style="min-height:46px;margin:14px 0 0;text-align:center"></p>`;
  $$('g[role=button]', d).forEach((g, i) => { const f = () => { g.classList.add('volt'); $('.mond', d).textContent = p[i][3]; jel('ut', i); }; g.onclick = f; g.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); f(); } }; });
}
function vege(kesz, ido) {
  tar.ki('desJatek', 'kesz');
  const l = document.createElement('div'); l.className = 'lap cim'; l.setAttribute('role', 'dialog'); const nagy = PT.map(p => [28 + p[0] * 1.54, 90 + p[1] * 5.6]), f = ALL.filter(a => a.j).length, mp = Math.round(ido / 1000);
  l.innerHTML = `<svg class="hatter" viewBox="0 0 390 844" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path class="pont" style="animation-delay:1.6s;animation-duration:1.2s" d="${vonal(nagy, 1)}" fill="var(--b)" fill-opacity=".08"/><path d="${vonal(nagy)}" fill="none" stroke="var(--b)" stroke-width="1.5"/><path class="rajzol" style="animation-duration:1.4s" pathLength="1" d="${vonal([nagy[nagy.length - 1], nagy[0]])}" fill="none" stroke="#fff" stroke-width="2"/>${nagy.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="var(--b)"/>`).join('')}</svg>
    <div style="position:relative;font-size:32px;font-weight:600;letter-spacing:-.02em">Végigértél.</div><div style="position:relative;display:grid;grid-template-columns:repeat(2,auto);justify-content:start;gap:36px;margin-top:22px"><div><div class="kozep">${kesz}/${f}</div><div class="h">feladat</div></div><div><div class="kozep">${op(mp)}</div><div class="h">perc</div></div></div>
    <div class="gombok"><div class="h">Bármikor újra megnézheted: az oldal legalján, a Beállítások és súgó alatt van.</div><button class="gomb fo">Irány a Des</button></div>`;
  $('.gomb', l).onclick = () => l.remove();
  kirajzol(); document.body.append(l);
}

/* ---------- önfrissítés: ha van újabb változat, egyszer újratölti magát ---------- */
async function ujabb() {
  try {
    const v = (await (await fetch('valtozat.txt?' + Date.now(), {cache: 'no-store'})).text()).trim();
    if (!/^[0-9a-f]{10}$/.test(v) || v === VALT || sessionStorage.getItem('desValt') === v || document.body.classList.contains('jatek') || $('.lap') || document.activeElement && document.activeElement.matches('input')) return;
    sessionStorage.setItem('desValt', v);
    await fetch(location.pathname, {cache: 'reload'}); location.reload();
  } catch (x) {}
}
ujabb();
document.addEventListener('visibilitychange', () => { if (!document.hidden) { ujabb(); if (A && $('main', oldal)) ujra(true); } });

/* ---------- indulás ---------- */
document.addEventListener('visibilitychange', () => { if (!document.hidden && kulcs && A && !document.body.classList.contains('jatek')) tolt(); });
const par = new URLSearchParams(location.search);
if (par.get('code')) bank(par.get('code'), par.get('state'));
else if (par.get('error')) {
  history.replaceState(null, '', location.pathname);
  varj('A bank nem hagyta jóvá: ' + (par.get('error_description') || par.get('error')).slice(0, 200)); $('p', oldal).className = 'lenyeg';
  if (kulcs) { const g = document.createElement('button'); g.className = 'gomb fo'; g.textContent = 'Tovább a Desre'; g.onclick = () => { varj('Betöltés'); tolt(); }; oldal.append(g); }
}
else if (!kulcs) kerd('Add meg a Des kulcsot.');
else {
  try { const r = JSON.parse(tar.be('desAdat')); A = rendez(r); elozo = JSON.stringify(Object.assign({}, r, {keszult: 0})); kirajzol(); indul(); } catch (e) { A = null; varj('Betöltés'); }
  tolt();
}
