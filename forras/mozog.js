/* ---------- mozgás: számok, vonalak, oszlopok. Más effekt nincs ---------- */
const lassu = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
/* tempó, nagyobb szám gyorsabb mozgás. Első betöltéskor nyugodt, alkalmazásváltás után feszes. A felugrók és a pörgetés külön értéket kapnak */
const ELSO = 1, VISSZA = 2.6, ABLAK = 1.6;
let TEMPO = ELSO, GYORS = TEMPO;
const tempoval = (t, f) => { const r = GYORS; GYORS = t; try { f(); } finally { GYORS = r; } };
const KIFUT = 'cubic-bezier(.16,1,.3,1)';
const lagy = k => k >= 1 ? 1 : 1 - Math.pow(2, -10 * k);
/* f(0..1), ha false a válasza, leáll */
function futtat(ms, f, kesl = 0) {
  if (lassu()) { f(1); return; }
  ms /= GYORS; kesl /= GYORS; let t0 = null; if (f(0) === false) return;
  const lep = t => { if (t0 == null) t0 = t + kesl; const k = szor((t - t0) / ms, 0, 1); if (f(k) !== false && k < 1) requestAnimationFrame(lep); };
  requestAnimationFrame(lep);
}
/* szám felfutása. Ha közben más írja át, például húzásnál, azonnal elengedi */
function porog(el, ms = 1100, kesl = 0) {
  const s = el.pv && el.pu === el.textContent ? el.pv : el.textContent, ora = el.hasAttribute('data-ora'), n = s.match(/^(\d{1,2}):(\d\d)$/), t = s.match(/^(\d+)\/(\d+)$/), e = s.match(/^(\d[\d\u00a0]*)(\D*)$/), td = s.match(/^(\d+),(\d)(\D*)$/); let f;
  if (n) { const v = +n[1] * 60 + +n[2], a = ora ? v - 75 : v * .3; f = k => (ora ? oraki : op)(a + (v - a) * k); }
  else if (t) f = k => Math.round(t[1] * k) + '/' + t[2];
  else if (td) { const v = +(td[1] + '.' + td[2]); f = k => (v * k).toFixed(1).replace('.', ',') + td[3]; }
  else if (e) { const v = +e[1].replace(/\D/g, ''); f = k => ezres(Math.round(v * k)) + e[2]; if (v < 1000) { const g = f; f = k => g(k).replace(/\u00a0(?=\d)/g, ''); } }
  else return;
  el.pv = s; let u = el.textContent; futtat(ms, k => { if (el.textContent !== u) return false; u = k >= 1 ? s : f(lagy(k)); el.pu = el.textContent = u; }, kesl);
}
const mozdit = (x, a, b, ms, kesl, t) => x.animate([a, b], Object.assign({duration: ms / GYORS, delay: kesl / GYORS, easing: KIFUT, fill: 'backwards'}, t));
/* egy gyűrű körbefut, mögötte sorban kigyúlnak az osztások */
function gyurul(iv, oszt, ms, kesl) {
  /* az arányt az első rajzoláskor megjegyzi, mert ha futás közben indul újra, a félkész állapotot olvasná vissza */
  const c = $$('circle', iv).map(x => { const s = x.eredeti = x.eredeti || x.getAttribute('stroke-dasharray'); return {x, d: parseFloat(s), e: -parseFloat(x.getAttribute('stroke-dashoffset') || 0), s}; }), R = c.length ? 2 * Math.PI * +c[0].x.getAttribute('r') : 0;
  const jel = iv.jel = {}; futtat(ms, k => {
    if (iv.jel !== jel) return false;
    if (!iv.contains(c[0].x)) { oszt.forEach(o => o.style.opacity = ''); return false; }
    const p = (k >= 1 ? 1 : 1 - Math.pow(1 - k, 3)) * R; c.forEach(q => { const d = szor(p - q.e, 0, q.d); q.x.setAttribute('stroke-dasharray', k >= 1 ? q.s : d.toFixed(1) + ' ' + R.toFixed(1)); q.x.style.opacity = d > 0 ? '' : 0; });
    oszt.forEach((o, i) => o.style.opacity = k >= 1 || i / oszt.length * R <= p ? '' : .25);
  }, kesl);
}
/* minden rajz a maga módján épül fel */
function rajzok(e, k = 0) {
  if (lassu()) return;
  const sor = (s, f) => $$(s, e).forEach(f), no = (x, i, ms, l) => mozdit(x, {transform: 'scaleY(0)'}, {transform: 'none'}, ms, k + i * l, {});
  sor('.nagy,.kozep,.utsz b,.tavl b,.fazisok b,.fcsik b,.erk>b,.app .n,.kiem b', x => { if (!x.children.length) porog(x, 1200, k); });
  $$('.csik,.foszl', e).forEach(c => { const l = $$('i', c), q = l.length > 40 ? 3 : l.length > 12 ? 20 : 60; l.forEach((x, i) => no(x, i, 800, q)); });
  sor('.foszl em,.osz em,.csik .cv', x => mozdit(x, {transform: 'scaleX(0)'}, {transform: 'none'}, 1100, k + 450, {}));
  sor('.osz button span', (x, i) => mozdit(x, {clipPath: 'inset(100% 0 0 0 round 5px)'}, {clipPath: 'inset(0 0 0 0 round 5px)'}, 950, k + i * 75, {}));
  sor('.app em,.fcsik em', (x, i) => mozdit(x, {transform: 'scaleX(0)'}, {transform: 'none'}, 950, k + 150 + i * 80, {pseudoElement: '::before'}));
  sor('.hal i', x => mozdit(x, {transform: 'scaleX(0)'}, {transform: 'none'}, 1200, k + 200, {}));
  sor('.sav u', (x, i) => mozdit(x, {left: '0%'}, {left: x.style.left}, 1200, k + 350 + i * 90, {}));
  sor('.potty i,.hetnap i', (x, i) => mozdit(x, {transform: 'scale(0)'}, {transform: 'none'}, 500, k + 250 + i * 55, {}));
  sor('path[pathLength]', x => { const d = +(x.dataset.k || 0); mozdit(x, {strokeDasharray: '1 1', strokeDashoffset: 1, opacity: 0}, {strokeDasharray: '1 1', strokeDashoffset: 0, opacity: 1}, +(x.dataset.ms || 1300), k + d, {easing: x.dataset.ms ? KIFUT : 'cubic-bezier(.45,.05,.25,1)'}); });
  sor('.fvon circle,.fvon text,.hi', (x, i) => mozdit(x, {opacity: 0}, {opacity: 1}, 500, k + 700 + Math.min(i, 14) * 40, {}));
  sor('.iv', x => gyurul(x, $$('.osztas path', x.closest('svg')), 1500, k + 100));
  sor('.forma', x => { if (x.mozog) x.mozog(k); });
}
function eletre(e) {
  if (lassu()) return;
  [...e.children].filter(x => !x.matches('.felugro')).forEach((x, i) => mozdit(x, {opacity: 0, transform: `translateY(${GYORS > 2 ? 8 : 22}px)`}, {opacity: 1, transform: 'none'}, 850, i * 80, {}));
  rajzok(e, 180);
}
/* szavanként beúszó mondat, a szöveg maga nem változik */
function szavak(el, kesl = 0) {
  if (lassu() || el.children.length) return;
  const s = el.textContent; el.innerHTML = s.split(' ').map(w => `<span class="szo">${h(w)}</span>`).join(' ');
  $$('.szo', el).forEach((x, i) => mozdit(x, {opacity: 0, transform: 'translateY(.5em)'}, {opacity: 1, transform: 'none'}, 750, kesl + i * 45, {}));
}
/* minden megnyitáskor egyszer, amikor a rész a képre kerül */
const varat = () => { if (!lassu() && window.IntersectionObserver) $$('main .b', oldal).forEach(e => e.classList.add('var')); };
function indit() {
  const o = window.IntersectionObserver && new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { o.unobserve(x.target); x.target.classList.remove('var'); eletre(x.target); } }), {threshold: .12});
  $$('.b.var', oldal).forEach(e => o.observe(e));
}
function fejMozog() {
  const c = $('.fej h1', oldal), q = $('.lenyeg span', oldal); if (lassu() || !c) return;
  mozdit(c, {letterSpacing: '.9em', opacity: 0}, {letterSpacing: '.42em', opacity: 1}, 1100, 0, {}); if (q) szavak(q, 150);
  $$('.felso .kiem', oldal).forEach((x, i) => mozdit(x, {opacity: 0, transform: 'translateY(16px)'}, {opacity: 1, transform: 'none'}, 800, 350 + i * 90, {}));
}
const ujra = vissza => { if (O || nyitva || $('.lap') || document.body.classList.contains('jatek')) return; TEMPO = GYORS = vissza === true ? VISSZA : ELSO; varat(); fejMozog(); requestAnimationFrame(indit); };
