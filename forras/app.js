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
const kul = (a, b) => Math.round((nap(b) - nap(a)) / 864e5);
const atl = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
const kozep = a => { const b = a.slice().sort((x, y) => x - y), n = b.length; return n ? (b[(n - 1) >> 1] + b[n >> 1]) / 2 : 0; };
const ft = v => Math.round(v).toLocaleString('hu-HU') + ' Ft';
const szor = (v, a, b) => Math.max(a, Math.min(b, v));
const $ = (s, e) => (e || document).querySelector(s);
const $$ = (s, e) => [...(e || document).querySelectorAll(s)];
const jel = (n, x) => document.dispatchEvent(new CustomEvent('des', {detail: {n, x}}));
function szolj(s) { $$('.toast').forEach(t => t.remove()); const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = s; document.body.append(t); setTimeout(() => t.remove(), 3500); }

/* ---------- adat ---------- */
function rendez(a) {
  const k = {nyers: a};
  k.blokkok = a.blokkok.map(b => ({nev: b[0], be: /^be$/i.test(b[1].trim()), sor: +b[2] || 99, tipus: b[3].trim()})).filter(b => b.nev).sort((x, y) => x.sor - y.sor);
  k.ej = a.ejszakak.map(r => {
    const e = perc(r[7]), f = perc(r[8]);
    return {nap: iso(r[0]), alvas: perc(r[1]), Mély: perc(r[2]) || 0, Könnyű: perc(r[3]) || 0, REM: perc(r[4]) || 0, Ébrenlét: perc(r[5]) || 0, HRV: +r[6] || null,
      el: e == null ? null : e < 720 ? e + 1440 : e, fel: f == null ? null : f + 1440};
  }).filter(r => r.nap && r.alvas).sort((x, y) => x.nap < y.nap ? -1 : 1);
  k.tel = a.kepernyo || [];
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
const TKAT = [['kozossegi', 'közösségi', 'var(--b)'], ['video', 'videó', '#a4a9b3'], ['jatek', 'játék', '#666d79'], ['egyeb', 'egyéb', '#30353e']];
const ures = s => '<div class="ures h">' + s + '</div>';
const fejlec = (nev, jobb) => '<header><h2>' + h(nev) + '</h2>' + (jobb || '') + '</header>';
const celja = () => { const t = ma(); return A.cel.filter(c => /^közösségi/i.test(c.mi) && c.tol <= t && c.ig >= t).pop() || null; };

const B = {
  Libella(e) {
    const o = A.friss('Alvás').find(r => r.sor === 'Összes'), sv = o && savja(o.megj), c = celja(), t7 = A.tel.slice(-7);
    if (!o || !sv || !t7.length) { e.innerHTML = fejlec('Libella') + ures('Még gyűlik hozzá az adat.'); return; }
    const v = perc(o.ertek), koz = atl(t7.map(t => t.kozossegi));
    const elozok = A.tel.slice(-28, -7), alap = c ? c.hatar : elozok.length > 6 ? atl(elozok.map(t => t.kozossegi)) : koz;
    let x = (v - (sv[0] + sv[1]) / 2) / ((sv[1] - sv[0]) / 2), y = -Math.max(0, (koz - alap) / alap) * 3;
    const r = Math.hypot(x, y), bent = r <= 1, mx = 2.05; if (r > mx) { x *= mx / r; y *= mx / r; }
    let t = '';
    for (let i = 0; i < 72; i++) { const a = i * Math.PI / 36, k = i % 18 ? (i % 6 ? 94 : 91) : 86; t += `<line x1="${100 + Math.cos(a) * k}" y1="${100 + Math.sin(a) * k}" x2="${100 + Math.cos(a) * 98}" y2="${100 + Math.sin(a) * 98}"/>`; }
    const sz = [];
    if (x > 1) sz.push('több alvás a szokásosnál'); if (x < -1) sz.push('kevesebb alvás a szokásosnál');
    if (koz > alap * 1.02) sz.push('közösségi idő a ' + (c ? 'keret' : 'megszokott') + ' fölött');
    const mond = bent ? 'Vízszintben. Minden a helyén.' : (sz.join(', ') || 'Majdnem középen') + '.';
    e.innerHTML = fejlec('Libella', '<span class="h">utolsó 7 nap</span>') +
      `<div class="lib"><button aria-label="Libella. ${h(mond)}"><svg viewBox="0 0 200 200"><defs><radialGradient id="bg1" cx="38%" cy="32%"><stop offset="0" stop-color="#fff3cf"/><stop offset=".35" stop-color="#e8a010"/><stop offset="1" stop-color="#7a4d00"/></radialGradient></defs>
      <g stroke="#4a515d" stroke-width="1">${t}</g><circle cx="100" cy="100" r="98" fill="none" stroke="#3a404a"/><path d="M100 14V186M14 100H186" stroke="#252a32"/>
      <circle cx="100" cy="100" r="34" fill="none" stroke="${bent ? '#e8a010' : '#858b96'}"/>
      <g class="bub" style="transform:translate(0,0)"><circle cx="100" cy="100" r="15" fill="url(#bg1)"/><ellipse cx="95" cy="94" rx="5" ry="3" fill="#fff" opacity=".75" transform="rotate(-35 95 94)"/></g></svg></button>
      <div><div class="ert"><div class="kozep">${h(o.ertek)}</div><div class="h">alvás<br>szokásos ${op(sv[0])} és ${op(sv[1])} között</div></div>
      <div class="ert"><div class="kozep">${op(koz)}</div><div class="h">közösségi appok<br>${c ? 'keret ' + op(c.hatar) : 'napi átlag'}</div></div></div></div>
      <div class="h" style="margin-top:14px">${h(mond[0].toUpperCase() + mond.slice(1))}</div>`;
    const bub = $('.bub', e), hely = () => bub.style.transform = `translate(${x * 34}px,${y * 34}px)`;
    setTimeout(hely, 250);
    $('button', e).onclick = () => { bub.style.transform = `translate(${-x * 26}px,${-y * 26}px)`; setTimeout(hely, 180); jel('libella'); };
    if (tar.be('desLibella')) { const g = document.createElement('button'); g.className = 'link'; g.style.marginBottom = '-12px'; g.textContent = 'Valódi libella'; g.onclick = szintezo; e.append(g); }
  },

  Alvás(e) {
    const f = A.friss('Alvás'), hv = n => f.find(r => r.sor === n), ej = A.ej.slice(-30);
    if (!f.length && !ej.length) { e.innerHTML = fejlec('Alvás') + ures('Még nincs mérés.'); return; }
    const R = 86, K = 2 * Math.PI * R;
    let t = ''; for (let i = 0; i < 60; i++) t += `<line x1="100" y1="2" x2="100" y2="${i % 5 ? 4.5 : 7}" transform="rotate(${i * 6} 100 100)"/>`;
    e.innerHTML = fejlec('Alvás', '<button class="link" style="margin:-10px 0">heti átlag</button>') +
      `<div class="gy"><svg viewBox="0 0 200 200" aria-hidden="true"><g stroke="#3a404a">${t}</g><g transform="rotate(-90 100 100)">${FAZ.map(x => `<circle class="iv" cx="100" cy="100" r="${R - 9}" stroke="var(${x[1]})"/>`).join('')}</g></svg><div class="k"><div class="nagy"></div><div class="h"></div></div></div>` +
      (ej.length ? `<div class="csik" role="slider" tabindex="0" aria-label="Éjszaka választása" aria-valuemin="0" aria-valuemax="${ej.length - 1}">${ej.map(x => `<i style="height:${szor(x.alvas / 7.2, 8, 100)}%"></i>`).join('')}</div><div class="h" style="display:flex;justify-content:space-between;margin-bottom:12px"><span>${rovid(ej[0].nap)}</span><span>${rovid(ej[ej.length - 1].nap)}</span></div>` : '') +
      '<div class="sorok"></div>';
    const gy = $$('.iv', e), k = $('.k', e), cs = $('.csik', e), bars = $$('.csik i', e), KR = 2 * Math.PI * (R - 9);
    const NEV = ['Mély', 'Könnyű', 'REM', 'Ébrenlét', 'HRV'];
    const hat = NEV.map(n => { const v = ej.map(x => x[n]).filter(x => x != null), s = hv(n) && savja(hv(n).megj) || []; return [Math.min(...v, ...s), Math.max(...v, ...s)]; });
    $('.sorok', e).innerHTML = NEV.map((n, i) => `<div class="sor fsor"><b style="${FAZ[i] ? '--c:var(' + FAZ[i][1] + ')' : ''}">${n === 'Ébrenlét' ? 'Ébren' : n}</b><span class="n"></span><span><span class="sav" style="display:block"><u></u><s></s></span><span class="h"></span></span></div>`).join('');
    const sor = $$('.fsor', e);
    let most = -1;
    const fest = i => {
      most = i;
      const het = i < 0, x = het ? Object.fromEntries(NEV.map(n => [n, hv(n) ? ert(hv(n).ertek) : 0])) : ej[i];
      const ossz = FAZ.reduce((s, z) => s + x[z[0]], 0) || 1; let el = 0;
      FAZ.forEach((z, j) => { const d = x[z[0]] / ossz * KR; gy[j].style.strokeDasharray = Math.max(0, d - 2.5) + ' ' + KR; gy[j].style.strokeDashoffset = -el; el += d; });
      k.children[0].textContent = het ? (hv('Összes') || {ertek: ''}).ertek : op(x.alvas);
      k.children[1].textContent = het ? 'heti átlag' : rovid(x.nap) + ' ' + oraki(x.el) + ' és ' + oraki(x.fel) + ' között';
      k.children[1].style.maxWidth = '116px';
      bars.forEach((b, j) => b.className = het ? (j >= ej.length - 7 ? 'v' : '') : j === i ? 'v' : '');
      if (cs) { cs.setAttribute('aria-valuenow', het ? ej.length - 1 : i); cs.setAttribute('aria-valuetext', het ? 'heti átlag' : rovid(x.nap)); }
      $('header button', e).style.color = het ? 'var(--sz)' : '';
      NEV.forEach((n, j) => {
        const [a, b] = hat[j], p = v => szor((v - a) / ((b - a) || 1) * 100, 0, 100), sv = hv(n) && savja(hv(n).megj), v = x[n];
        sor[j].children[1].textContent = v == null ? '' : n === 'HRV' ? v : op(v);
        const u = $('u', sor[j]), s = $('s', sor[j]);
        u.style.display = het && sv ? '' : 'none';
        if (sv) { u.style.left = p(sv[0]) + '%'; u.style.width = p(sv[1]) - p(sv[0]) + '%'; }
        s.style.left = p(v || 0) + '%'; s.className = het && sv && (v < sv[0] || v > sv[1]) ? 'ki' : '';
        $('.h', sor[j]).textContent = '';
      });
    };
    fest(-1);
    const lab = document.createElement('div'); lab.className = 'h'; lab.style.marginTop = '10px';
    lab.textContent = 'Vonal: az utolsó 30 éjszaka szélső értékei. Keret: a szokásos sávod.'; e.append(lab);
    $('header button', e).onclick = () => fest(-1);
    if (!cs) return;
    let fog = false;
    const ide = ev => { const r = cs.getBoundingClientRect(), i = szor(Math.floor((ev.clientX - r.left) / r.width * ej.length), 0, ej.length - 1); if (i !== most) { fest(i); jel('ejszaka', i); } };
    cs.onpointerdown = ev => { fog = true; cs.setPointerCapture(ev.pointerId); ide(ev); };
    cs.onpointermove = ev => { if (fog) ide(ev); };
    cs.onpointerup = cs.onpointercancel = () => { fog = false; };
    cs.onkeydown = ev => { const d = {ArrowLeft: -1, ArrowRight: 1}[ev.key]; if (d) { ev.preventDefault(); fest(szor((most < 0 ? ej.length - 1 : most) + d, 0, ej.length - 1)); jel('ejszaka', most); } };
  },

  Képernyőidő(e) {
    const t = A.tel.slice(-14); if (!t.length) { e.innerHTML = fejlec('Képernyőidő') + ures('Még nincs mérés.'); return; }
    const c = celja(), max = Math.max(...t.map(x => x.ossz), 60), h7 = t.slice(-7);
    t.forEach(x => x.egyeb = Math.max(0, x.ossz - x.kozossegi - x.video - x.jatek));
    e.innerHTML = fejlec('Képernyőidő', '<span class="h">naponta</span>') +
      `<div class="ket"><div><div class="nagy">${op(atl(h7.map(x => x.ossz)))}</div><div class="h" style="margin-top:7px">átlag, utolsó ${h7.length} mért nap</div></div><div><div class="nagy" style="color:var(--b)">${op(atl(h7.map(x => x.kozossegi)))}</div><div class="h" style="margin-top:7px">ebből közösségi${c ? ', keret ' + op(c.hatar) : ''}</div></div></div>
      <div class="osz">${t.map(x => `<button aria-pressed="false" aria-label="${rovid(x.nap)}, ${op(x.ossz)}">${TKAT.slice().reverse().map(z => `<i style="height:${x[z[0]] / max * 100}%;background:${z[2]}"></i>`).join('')}</button>`).join('')}${c ? `<div class="keret" style="bottom:${c.hatar / max * 100}%"></div>` : ''}</div>
      <div class="tengely">${t.map(x => `<span>${HET[nap(x.nap).getUTCDay()]}</span>`).join('')}</div>
      <div class="jel h">${TKAT.map(z => `<span style="--c:${z[2]}">${z[1]}</span>`).join('')}</div><div class="reszl" style="margin-top:18px"></div>`;
    const g = $$('.osz button', e), tg = $$('.tengely span', e);
    const mutat = i => {
      const x = t[i], m = x.appok.length ? x.appok[0][1] : 1;
      g.forEach((b, j) => { b.setAttribute('aria-pressed', i === j); tg[j].className = i === j ? 'v' : ''; });
      $('.reszl', e).innerHTML = `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px"><span class="h">${rovid(x.nap)}</span><span class="kozep">${op(x.ossz)}</span></div>` +
        x.appok.slice(0, 5).map(q => `<div class="sor app"><span>${h(q[0])}</span><em style="--w:${q[1] / m * 100}%"></em><span class="n">${op(q[1])}</span></div>`).join('');
    };
    g.forEach((b, i) => b.onclick = () => { mutat(i); jel('nap', i); });
    mutat(t.length - 1);
  },

  Tanács(e) {
    const t = A.utolso('tanács'), c = A.cel.filter(x => x.ig >= ma()).pop();
    let s = t.map(m => {
      const k = m.szoveg.match(/^([^:.]{2,18}):\s*(.*)$/s), torzs = k ? k[2] : m.szoveg, i = torzs.search(/\. (?=[A-ZÁÉÍÓÖŐÚÜŰ])/);
      const a = i > 0 ? torzs.slice(0, i + 1) : torzs, b = i > 0 ? torzs.slice(i + 2) : '';
      return `<div class="tan">${k ? `<div class="h">${h(k[1])}</div>` : ''}<p class="f">${h(a[0].toUpperCase() + a.slice(1))}</p>${b ? `<p class="h">${h(b)}</p>` : ''}</div>`;
    }).join('') || ures('Hétfőnként kerül ide új.');
    if (c && /^közösségi/i.test(c.mi)) {
      const n = szor(kul(c.tol, c.ig) + 1, 1, 14); let jo = 0, mert = 0, cel = '';
      for (let i = 0; i < n; i++) {
        const d = new Date(+nap(c.tol) + i * 864e5).toISOString().slice(0, 10), x = A.tel.find(q => q.nap === d);
        if (x) { mert++; if (x.kozossegi <= c.hatar) jo++; }
        cel += `<i class="${x ? x.kozossegi <= c.hatar ? 'jo' : 'nem' : ''}" title="${rovid(d)}"></i>`;
      }
      s += `<div class="tan"><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="f" style="font-weight:500">Közösségi keret, napi ${op(c.hatar)}</span><span class="n">${jo}/${n}</span></div><div class="cel-napok" role="img" aria-label="${jo} nap sikerült, ${mert} mért nap">${cel}</div><div class="h">${rovid(c.ig)} a vége. Magától számol, a telefonod adataiból.</div></div>`;
    }
    e.innerHTML = fejlec('Tanács', t[0] ? `<span class="h">${rovid(t[0].nap)}</span>` : '') + s;
  },

  Alvástérkép(e) {
    const mind = A.ej.filter(x => x.el != null && x.fel != null); if (mind.length < 5) { e.innerHTML = fejlec('Alvástérkép') + ures('Öt éjszaka kell hozzá.'); return; }
    const ny = [30, 90, 365].filter((x, i) => i === 0 || mind.length > [0, 30, 90][i]);
    e.innerHTML = fejlec('Alvástérkép', `<div class="valt">${ny.map(x => `<button aria-pressed="false">${x === 365 ? 'mind' : x + ' nap'}</button>`).join('')}</div>`) +
      '<div class="ket"><div><div class="kozep"></div><div class="h"></div></div><div><div class="kozep"></div><div class="h"></div></div></div><div class="terkep"></div><div class="h">Egy vonal egy éjszaka: fent az elalvás, lent az ébredés. Szaggatott: a középérték.</div>';
    const g = $$('.valt button', e), num = $$('.ket .kozep', e), fel = $$('.ket .h', e), T = $('.terkep', e);
    let l = [], elso = 0, hossz = 0;
    const F = 1200, L = 2280, H = 210, y = v => 6 + (szor(v, F, L) - F) / (L - F) * (H - 12);
    const alap = () => { num[0].textContent = oraki(kozep(l.map(x => x.el))); num[1].textContent = oraki(kozep(l.map(x => x.fel))); fel[0].textContent = 'jellemző elalvás'; fel[1].textContent = 'jellemző ébredés'; };
    const rajz = i => {
      g.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      const v = mind[mind.length - 1].nap; l = mind.filter(x => kul(x.nap, v) < ny[i]); elso = l[0].nap; hossz = kul(elso, v) + 1;
      const w = 316 / hossz, a = y(kozep(l.map(x => x.el))), b = y(kozep(l.map(x => x.fel)));
      let o = ''; for (let m = 1320; m < L; m += 240) o += `<line x1="28" x2="344" y1="${y(m)}" y2="${y(m)}" stroke="#252a32"/><text x="0" y="${y(m) + 4}" fill="#858b96" font-size="11" font-family="ui-monospace,Menlo,monospace">${Math.floor(m % 1440 / 60)}</text>`;
      T.innerHTML = `<svg viewBox="0 0 344 ${H}" role="img" aria-label="Elalvás és ébredés, ${l.length} éjszaka">${o}<g stroke="#e8a010" stroke-width="${szor(w * .55, .9, 5)}" stroke-linecap="round">${l.map(x => { const q = 28 + (kul(elso, x.nap) + .5) * w; return `<line class="e" x1="${q}" x2="${q}" y1="${y(x.el)}" y2="${y(x.fel)}" opacity=".62"/>`; }).join('')}</g><path d="M28 ${a}H344M28 ${b}H344" stroke="#f1eee6" stroke-dasharray="3 4" fill="none" opacity=".8"/></svg>`;
      alap();
    };
    g.forEach((b, i) => b.onclick = () => { rajz(i); jel('tav'); });
    let fog = false;
    const ide = ev => {
      const r = $('svg', T).getBoundingClientRect(), q = ((ev.clientX - r.left) / r.width * 344 - 28) / 316 * hossz - .5;
      let j = 0; l.forEach((x, i) => { if (Math.abs(kul(elso, x.nap) - q) < Math.abs(kul(elso, l[j].nap) - q)) j = i; });
      $$('.e', T).forEach((x, i) => { x.setAttribute('opacity', i === j ? 1 : .3); x.setAttribute('stroke', i === j ? '#fff' : '#e8a010'); });
      num[0].textContent = oraki(l[j].el); num[1].textContent = oraki(l[j].fel); fel[0].textContent = 'elalvás, ' + rovid(l[j].nap); fel[1].textContent = 'ébredés'; jel('terkep', j);
    };
    T.onpointerdown = ev => { fog = true; T.setPointerCapture(ev.pointerId); ide(ev); };
    T.onpointermove = ev => { if (fog) ide(ev); };
    T.onpointerup = T.onpointercancel = () => { fog = false; };
    rajz(0);
  },

  Pénz(e, o) {
    let p = A.nyers.penz; const minta = !p && o && o.minta;
    if (minta) p = MINTA;
    if (!p || !p.honapok.length) { e.innerHTML = fejlec('Pénz') + ures('Az OTP jóváhagyása után telik meg.'); return; }
    const m = p.honapok[p.honapok.length - 1], u = p.honapok[p.honapok.length - 2], rejt = !minta && tar.be('desPenz') !== 'nyitva';
    const gorbe = x => { const r = []; let s = 0; for (let i = 1; i <= 31; i++) { s += x.napi[String(i).padStart(2, '0')] || 0; r.push(s); } return r; };
    const most = m.honap === ma().slice(0, 7) ? +ma().slice(8) : 31, a = gorbe(m).slice(0, minta ? 18 : most), b = u ? gorbe(u) : [], mx = Math.max(...a, ...b, 1);
    const ut = q => q.map((v, i) => (i ? 'L' : 'M') + (i / 30 * 340 + 2).toFixed(1) + ' ' + (108 - v / mx * 100).toFixed(1)).join('');
    const sz = v => rejt ? '•••••' : ft(v), eg = p.egyenleg.filter(x => x.penznem === 'HUF');
    e.innerHTML = fejlec('Pénz', minta ? '<span class="minta">minta</span>' : `<button class="link" style="margin:-10px 0">${rejt ? 'mutasd' : 'rejtsd el'}</button>`) +
      `<div class="nagy" style="font-size:32px">${sz(eg.reduce((s, x) => s + x.ertek, 0))}</div><div class="h" style="margin:7px 0 16px">egyenleg${eg[0] ? ', ' + rovid(eg[0].mikor) : ''}</div>
      <svg viewBox="0 0 344 112" style="width:100%;height:auto" role="img" aria-label="Havi költés összehasonlítva az előző hónappal"><path d="M0 109H344" stroke="#252a32"/>${b.length ? `<path d="${ut(b)}" fill="none" stroke="#666d79" stroke-width="1.5" stroke-dasharray="3 4"/>` : ''}<path d="${ut(a)}" fill="none" stroke="#e8a010" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${(a.length - 1) / 30 * 340 + 2}" cy="${108 - a[a.length - 1] / mx * 100}" r="4" fill="#e8a010"/></svg>
      <div class="h" style="margin:8px 0 14px">Elköltött pénz a hónapban. Szaggatott: az előző hónap.</div>
      <div class="ket" style="margin-bottom:14px"><div><div class="kozep" style="font-size:18px">${sz(m.ki)}</div><div class="h">kiadás, ${HOSSZU[+m.honap.slice(5) - 1]}</div></div><div><div class="kozep" style="font-size:18px">${sz(m.be)}</div><div class="h">bevétel</div></div></div>` +
      m.hova.map(x => `<div class="sor app" style="grid-template-columns:minmax(0,1fr) 60px 92px"><span>${h(x[0])}</span><em style="--w:${x[1] / m.hova[0][1] * 100}%"></em><span class="n">${sz(x[1])}</span></div>`).join('');
    const g = $('header button', e); if (g) g.onclick = () => { tar.ki('desPenz', rejt ? 'nyitva' : null); B.Pénz(e, o); };
  },

  'Korábbi bejegyzések'(e) {
    const jt = new Set(A.blokkok.filter(b => b.tipus === 'jegyzet').map(b => b.nev.toLowerCase()));
    const s = A.msg.filter(m => !jt.has(m.tema)), n = [...new Set(s.map(m => m.nap))].sort().reverse();
    e.innerHTML = `<details><summary><h2>Korábbi bejegyzések</h2><span class="h">${n.length} bejegyzés</span></summary>` +
      (n.map(d => `<div class="het"><div class="n h">${rovid(d)}</div>${s.filter(m => m.nap === d).sort((a, b) => (b.tema === 'lényeg') - (a.tema === 'lényeg')).map(m => `<p class="${m.tema === 'lényeg' ? '' : 'h'}">${h(m.szoveg)}</p>`).join('')}</div>`).join('') || ures('Még üres.')) + '</details>';
    $('details', e).ontoggle = () => jel('nyit');
  },

  Fény(e) {
    const f = nap_(new Date()), t = nap_(new Date(Date.now() - 864e5)), most = new Date(), p = szor((most - f.fel) / (f.le - f.fel), 0, 1), fent = most > f.fel && most < f.le;
    const ora = d => new Intl.DateTimeFormat('hu-HU', {timeZone: 'Europe/Budapest', hour: 'numeric', minute: '2-digit'}).format(d);
    const an = Math.PI * (1 - p), x = 172 + Math.cos(an) * 150, y = 118 - Math.sin(an) * 100, hossz = (f.le - f.fel) / 6e4, v = Math.round((f.le - f.fel - (t.le - t.fel)) / 1000);
    const hold = ((most - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588853 % 1 + 1) % 1, r = 11, k = Math.cos(hold * 2 * Math.PI) * r;
    const nev = ['újhold', 'növő sarló', 'első negyed', 'növő hold', 'telihold', 'fogyó hold', 'utolsó negyed', 'fogyó sarló'][Math.round(hold * 8) % 8];
    e.innerHTML = fejlec('Fény', '<span class="h">Budapest</span>') + `<svg viewBox="0 0 344 132" style="width:100%;height:auto" role="img" aria-label="A nap útja"><path d="M22 118A150 100 0 0 1 322 118" fill="none" stroke="#3a404a" stroke-dasharray="2 5"/>${fent ? `<path d="M22 118A150 100 0 0 1 ${x} ${y}" fill="none" stroke="#e8a010" stroke-width="2"/><circle cx="${x}" cy="${y}" r="7" fill="#e8a010"/>` : ''}<path d="M0 118H344" stroke="#3a404a"/>
      <g transform="translate(172,86)"><circle r="${r}" fill="#16191e" stroke="#666d79"/><path d="M0 ${-r}A${r} ${r} 0 0 ${hold < .5 ? 1 : 0} 0 ${r}A${Math.abs(k)} ${r} 0 0 ${(k > 0) === (hold < .5) ? 0 : 1} 0 ${-r}" fill="#f1eee6"/></g></svg>
      <div class="ket" style="margin-top:10px"><div><div class="kozep">${ora(f.fel)}</div><div class="h">napkelte</div></div><div style="text-align:right"><div class="kozep">${ora(f.le)}</div><div class="h">napnyugta</div></div></div>
      <div class="h" style="margin-top:14px">${fent ? 'Még ' + op((f.le - most) / 6e4) + ' világos van. ' : ''}A nappal ${op(hossz)} hosszú, tegnaphoz képest ${v >= 0 ? '+' : '\u2212'}${op(Math.abs(v))} perc. ${nev[0].toUpperCase() + nev.slice(1)}.</div>`;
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
const MINTA = {egyenleg: [{nev: 'minta', ertek: 412300, penznem: 'HUF', mikor: '2026-12-18'}], honapok: [
  {honap: '2026-11', be: 520000, ki: 318000, napi: {'02': 60000, '05': 18000, '09': 42000, '14': 31000, '18': 52000, '23': 64000, '28': 51000}, hova: []},
  {honap: '2026-12', be: 520000, ki: 187400, napi: {'01': 24000, '04': 38000, '08': 21400, '12': 46000, '15': 33000, '17': 25000}, hova: [['Lakbér', 84000], ['Bolt', 41200], ['Üzemanyag', 28500], ['Étterem', 19700]]}]};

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

/* ---------- oldal ---------- */
function blokkEl(b, o) { const e = document.createElement('section'); e.className = 'b'; e.dataset.nev = b.nev; try { B[b.nev] ? B[b.nev](e, o) : altalanos(e, b); } catch (x) { e.innerHTML = fejlec(b.nev) + ures('Ezt most nem sikerült kirajzolni.'); console.error(x); } return e; }
function kirajzol(o) {
  const t = ma(), l = A.utolso('lényeg'), d = nap(t);
  oldal.innerHTML = `<div class="fej"><h1>DES</h1><span class="h">${HOSSZU[d.getUTCMonth()]} ${d.getUTCDate()}., ${['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'][d.getUTCDay()]}</span></div>${l.map(m => `<p class="lenyeg">${h(m.szoveg)}</p>`).join('')}<main></main>`;
  const m = $('main', oldal);
  A.blokkok.filter(b => b.be || o && o.mind && o.mind.includes(b.nev)).forEach(b => m.append(blokkEl(b, o)));
  const u = A.ej.length && A.ej[A.ej.length - 1].nap, k = A.tel.length && A.tel[A.tel.length - 1].nap, p = A.nyers.penz && A.nyers.penz.egyenleg[0];
  const kor = (n, x, hat) => x ? `<span class="${kul(x, t) > hat ? 'regi' : ''}">${n} ${rovid(x)}</span>` : '';
  const f = document.createElement('footer'); f.className = 'lab';
  f.innerHTML = `<div class="kor h">${kor('Alvás', u, 9)}${kor('Telefon', k, 3)}${p ? kor('Bank', p.mikor, 3) : ''}</div><nav><button class="gomb">Rendezés</button><button class="gomb">Bemutató</button></nav>`;
  const g = $$('button', f); g[0].onclick = () => rendezo(); g[1].onclick = () => cimlap();
  oldal.append(f);
}

async function hivas(t) { const v = await (await fetch(CIM, {method: 'POST', body: t, credentials: 'omit'})).json(); return v; }
function kapott(a, eroltet) {
  const s = JSON.stringify(Object.assign({}, a, {keszult: 0})), valt = s !== elozo; elozo = s;
  tar.ki('desAdat', JSON.stringify(a)); A = rendez(a);
  const foglalt = document.body.classList.contains('jatek') || $('.lap') || (document.activeElement && document.activeElement.matches('.b input') && document.activeElement.value);
  if (eroltet || (valt && !foglalt)) { const y = scrollY; kirajzol(); scrollTo(0, y); }
}
async function kuld(p) {
  try { const v = await hivas(['des', kulcs, JSON.stringify(p)].join('\n')); if (!v.adat) throw new Error(v.hiba || ''); kapott(v.adat, !document.body.classList.contains('jatek')); return true; }
  catch (x) { szolj(x.message && x.message.startsWith('Ilyen') ? x.message + '.' : 'Nem sikerült menteni. Próbáld újra.'); return false; }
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
    if (elso) indul();
  } catch (x) {
    console.error(x);
    if (A) szolj('Nincs kapcsolat, a legutóbbi adatot látod.');
    else { kerd('Nem sikerült betölteni. Próbáld újra.'); $('input', oldal).value = kulcs; }
  }
}
const indul = () => { if (!tar.be('desJatek') && !$('.lap')) cimlap(); };
async function bank(kod, allapot) {
  history.replaceState(null, '', location.pathname);
  varj('Bank összekötése, ez eltarthat egy percig');
  let s;
  try { const v = await hivas(['bank', kod, allapot].join('\n')); s = v.ok ? 'A bank összekötve.' : 'Nem sikerült: ' + v.hiba; }
  catch (x) { s = 'Nem jött válasz. Nézd meg a Des táblát.'; }
  varj(s); $('p', oldal).className = 'lenyeg';
  if (kulcs) { const g = document.createElement('button'); g.className = 'gomb fo'; g.textContent = 'Tovább a Desre'; g.onclick = () => { varj('Betöltés'); A = null; tolt(); }; oldal.append(g); }
}

/* ---------- rendezés ---------- */
function rendezo(kesz) {
  const l = document.createElement('div'); l.className = 'lap'; l.setAttribute('role', 'dialog'); l.setAttribute('aria-label', 'Rendezés');
  l.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:19px">Rendezés</b><button class="link">Mégse</button></div><div class="h" style="margin-top:4px">Húzd a bal szélénél. A kapcsoló elrejti, az adat megmarad.</div><div class="lista" style="margin-top:12px"></div><form style="display:grid;grid-template-columns:1fr auto;gap:8px;margin-top:18px"><input class="mezo" maxlength="30" placeholder="Új jegyzet blokk neve" aria-label="Új jegyzet blokk neve"><button class="gomb" style="width:auto;padding:12px 18px">Fel</button></form><button class="gomb fo" style="margin-top:22px">Mentés</button>';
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

/* ---------- valódi libella ---------- */
async function szintezo() {
  const D = window.DeviceOrientationEvent;
  try { if (D && D.requestPermission && await D.requestPermission() !== 'granted') { szolj('A mozgásérzékelőhöz engedély kell.'); return; } } catch (x) { szolj('Ez a telefon most nem adott engedélyt.'); return; }
  const l = document.createElement('div'); l.className = 'lap'; l.style.justifyContent = 'space-between';
  l.innerHTML = '<div style="display:flex;justify-content:space-between"><b style="font-size:19px">Valódi libella</b><button class="link">Bezár</button></div><svg viewBox="0 0 300 300"><circle cx="150" cy="150" r="146" fill="none" stroke="#3a404a"/><circle cx="150" cy="150" r="96" fill="none" stroke="#252a32"/><circle class="bel" cx="150" cy="150" r="34" fill="none" stroke="#858b96"/><path d="M150 4V296M4 150H296" stroke="#252a32"/><g class="bu"><circle cx="150" cy="150" r="26" fill="#e8a010"/><ellipse cx="141" cy="140" rx="8" ry="5" fill="#fff" opacity=".7" transform="rotate(-35 141 140)"/></g></svg><div style="text-align:center;padding-bottom:30px"><div class="nagy" style="font-size:56px">0,0°</div><div class="h" style="margin-top:12px">Tedd le a telefont a hátára. Játék, nem műszer.</div></div>';
  let van = false;
  const f = ev => {
    if (ev.beta == null) return; van = true;
    const d = Math.min(90, Math.hypot(ev.beta, ev.gamma)), k = Math.min(1, 116 / (Math.hypot(ev.beta, ev.gamma) * 11 || 1)) * 11;
    $('.bu', l).setAttribute('transform', `translate(${-ev.gamma * k},${-ev.beta * k})`);
    $('.nagy', l).textContent = d.toFixed(1).replace('.', ',') + '°'; $('.nagy', l).style.color = d < .5 ? 'var(--b)' : ''; $('.bel', l).setAttribute('stroke', d < .5 ? '#e8a010' : '#858b96');
  };
  addEventListener('deviceorientation', f);
  $('.link', l).onclick = () => { removeEventListener('deviceorientation', f); l.remove(); };
  document.body.append(l);
  setTimeout(() => { if (!van && l.isConnected) $('.h', l).textContent = 'Ez az eszköz nem ad dőlésadatot. Telefonon működik.'; }, 1500);
}
