/* Min båd: oplysninger, servicebog og budget. Alt ligger kun i brugerens egen browser eller i den fil, brugeren selv gemmer. */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const MOT = { md11: 'Volvo Penta MD11C eller MD17C', v2000: 'Volvo Penta 2001, 2002 eller 2003', md20: 'Volvo Penta MD2010 til MD2040', gm: 'Yanmar 1GM10, 2GM20 eller 3GM30', anden: 'Anden motor' };
/* [nøgle, navn, {motor: [timer, måneder]}] eller [nøgle, navn, [timer, måneder]]. 0 betyder ingen grænse. s = kun S-drev, a = kun aksel */
const OPG = [
  ['olie', 'Motorolie', { md11: [50, 12], v2000: [50, 12], md20: [100, 12], gm: [150, 12], anden: [100, 12] }],
  ['oliefilter', 'Oliefilter', { md11: [100, 12], v2000: [100, 12], md20: [100, 12], gm: [250, 12], anden: [100, 12] }],
  ['finfilter', 'Finfilter til diesel', { md11: [0, 12], v2000: [0, 12], md20: [200, 12], gm: [250, 12], anden: [200, 12] }],
  ['forfilter', 'Forfilter til diesel', { md11: [0, 12], v2000: [0, 12], md20: [200, 12], gm: [250, 12], anden: [200, 12] }],
  ['impeller', 'Impeller, eftersyn', { md11: [0, 12], v2000: [0, 12], md20: [200, 12], gm: [250, 12], anden: [200, 12] }],
  ['gear', 'Gearolie eller olie i S-drev', { md11: [200, 0], v2000: [200, 12], md20: [200, 12], gm: [150, 0], anden: [200, 12] }],
  ['kilerem', 'Kilerem, eftersyn', { md11: [100, 12], v2000: [100, 12], md20: [200, 12], gm: [250, 12], anden: [100, 12] }],
  ['luftfilter', 'Luftfilter', { md11: [100, 12], v2000: [0, 12], md20: [400, 24], gm: [250, 12], anden: [200, 24] }],
  ['koelev', 'Kølervæske (ferskvandskølet)', { v2000: [0, 24], md20: [0, 24], gm: [0, 24], anden: [0, 24] }],
  ['boejning', 'Udstødningsbøjning, eftersyn', { md11: [0, 24], v2000: [0, 24], md20: [0, 24], gm: [250, 12], anden: [0, 24] }],
  ['vakuum', 'Vakuumventil, rens', [0, 12]],
  ['membran', 'S-drevets gummitætning', { md11: [0, 60], v2000: [0, 84], md20: [0, 84], anden: [0, 84] }, 's'],
  ['pakdaase', 'Gummipakdåse på skrueaksel', [500, 60], 'a'],
  ['zink', 'Zinkanoder, eftersyn', [0, 12]],
  ['bund', 'Bundmaling', [0, 12]],
  ['soehaner', 'Søhaner og slanger, eftersyn', [0, 12]],
  ['rig', 'Rig, grundigt eftersyn', [0, 24]],
  ['vest', 'Oppustelige veste, eftersyn', [0, 12]],
  ['andet', 'Andet arbejde', [0, 0]]
];
const UDL = [['blus', 'Nødblus'], ['gasslange', 'Gasslange'], ['patron', 'Udløser og patron til veste'], ['slukker', 'Brandslukker, næste eftersyn'], ['alarm', 'Kulilte- eller gasalarm'], ['forsikring', 'Forsikring, fornyelse']];
const FELT = [['navn', 'Bådens navn'], ['type', 'Type og model'], ['aar', 'Byggeår'], ['laengde', 'Længde'], ['bredde', 'Bredde'], ['dybgang', 'Dybgang'], ['hoejde', 'Højde over vandet'], ['vaegt', 'Vægt'], ['havn', 'Hjemhavn og plads'], ['kald', 'Kaldesignal'], ['kende', 'Udseende, fx hvid sejlbåd på 32 fod'], ['mmsi', 'MMSI-nummer'], ['motornr', 'Motorens serienummer'], ['tank', 'Dieseltank'], ['olie', 'Motorolie, type og mængde'], ['dfilter', 'Dieselfilter, varenummer'], ['ofilter', 'Oliefilter, varenummer'], ['imp', 'Impeller, varenummer'], ['rem', 'Kilerem, varenummer'], ['batteri', 'Batterier'], ['forsikring', 'Forsikring']];
const POSTER = ['Havneplads', 'Forsikring', 'Optagning og søsætning', 'Vinterplads og stativ', 'Motorservice og dele', 'Bundmaling og zink', 'Rig og sejl', 'Sikkerhedsudstyr', 'Brændstof og gas', 'Klub, kort og abonnementer', 'Uforudset'];
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const erDato = s => /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(new Date(s + 'T12:00'));
const plusM = (s, m) => { const [y, k, d] = s.split('-').map(Number), n = new Date(y, k - 1 + m, 1, 12); n.setDate(Math.min(d, new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate())); return iso(n); };
const dkD = s => erDato(s) ? s.split('-').reverse().map(Number).join('.') : '';
/* Læser "1.250,50", "1250.5" og "1 250" som tal */
const tal = s => { s = String(s ?? '').replace(/[\s\u00a0]|kr\.?/gi, ''); if (!s) return null; if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); return /^-?\d+(\.\d+)?$/.test(s) ? +s : NaN; };
const kr = n => (Math.round(n * 100) / 100).toLocaleString('da-DK', { maximumFractionDigits: 2 });
/* Status for en opgave: 2 = overskredet, 1 = snart, 0 = i orden, -1 = ikke registreret */
function forfald(iv, sidst, nu, idag) {
  if (!sidst) return { s: -1, t: 'Ikke skrevet ind endnu' };
  const L = []; let s = 0;
  if (iv[1]) { const n = plusM(sidst.d, iv[1]), dage = Math.round((new Date(n + 'T12:00') - new Date(idag + 'T12:00')) / 864e5); s = Math.max(s, dage <= 0 ? 2 : dage <= 30 ? 1 : 0); L.push(dkD(n)); }
  if (iv[0] && sidst.h != null) { const n = sidst.h + iv[0]; if (nu != null) s = Math.max(s, nu >= n ? 2 : n - nu <= 10 ? 1 : 0); L.push(`${kr(n)} timer`); }
  return { s, t: L.length ? 'Næste gang: ' + L.join(' eller ') : 'Intet fast interval' };
}
const sidste = (log, o) => log.filter(x => x.o === o).sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : (b.h || 0) - (a.h || 0))[0];
/* Celler til regneark. Tekst, der ligner en formel, får et ' foran */
const celle = s => { s = String(s ?? '').replace(/[\t\r\n]+/g, ' '); return /^[=+\-@]/.test(s) ? "'" + s : s; };
const talC = n => n == null || isNaN(n) ? '' : String(Math.round(n * 100) / 100).replace('.', ',');
function budgetArk(l) {
  const R = [['Post', 'Budget', 'Brugt', 'Rest', 'Note'], ...l.map((x, i) => [celle(x.p), talC(x.b), talC(x.f), `=B${i + 2}-C${i + 2}`, celle(x.n)])], n = l.length + 1;
  return [...R, ['I alt', `=SUM(B2:B${n})`, `=SUM(C2:C${n})`, `=B${n + 1}-C${n + 1}`, '']];
}
const opgNavn = o => (OPG.find(x => x[0] === o) || [0, 'Andet arbejde'])[1];
const logArk = log => [['Dato', 'Motortimer', 'Opgave', 'Note'], ...log.map(x => [dkD(x.d), talC(x.h), opgNavn(x.o), celle(x.n)])];
const tsv = R => R.map(r => r.join('\t')).join('\n'), csv = R => '\ufeff' + R.map(r => r.map(c => /[;"\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(';')).join('\r\n');
/* Renser data fra en fil, så kun kendte felter og typer kommer ind */
function rensBaad(j) {
  if (!j || typeof j !== 'object' || j.app !== 'duelighedstraener') return null;
  const o = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, a = x => Array.isArray(x) ? x : [], t = (x, n = 200) => typeof x === 'string' ? x.slice(0, n) : '', n = x => typeof x === 'number' && isFinite(x) ? x : null;
  const B = o(j.baad), G = o(j.bog), U = o(j.bud), baad = {}, iv = {}, ud = {}, tj = {};
  FELT.forEach(([k]) => { if (t(B[k])) baad[k] = t(B[k]); }); if (MOT[B.motor]) baad.motor = B.motor; if (B.drev === 's') baad.drev = 's'; if (t(B.note)) baad.note = t(B.note, 4000);
  OPG.forEach(([k]) => { const v = a(o(G.iv)[k]); if (v.length === 2 && v.every(x => n(x) != null && x >= 0)) iv[k] = v; }); UDL.forEach(([k]) => { const v = o(G.ud)[k]; if (typeof v === 'string' && erDato(v)) ud[k] = v; });
  Object.keys(o(j.tjek)).forEach(k => { if (/^[vse]?\d+-\d+$/.test(k)) tj[k] = 1; });
  const R = o(j.res), q = {}, read = {}, hel = x => Number.isInteger(x) && x >= 0;
  Object.entries(o(R.q)).slice(0, 3000).forEach(([k, v]) => { v = o(v); if (/^[\w-]{1,40}$/.test(k) && k !== '__proto__' && [v.r, v.w, v.s, v.c].every(hel)) q[k] = { r: v.r, w: v.w, s: v.s, c: v.c }; }); Object.keys(o(R.read)).forEach(k => { if (/^\d{1,2}$/.test(k)) read[k] = 1; });
  const exams = a(R.exams).slice(-500).map(o).filter(x => hel(x.t) && hel(x.ok)).map(x => ({ t: x.t, ok: x.ok, pass: !!x.pass, ...(x.m ? { m: 1 } : {}) }));
  return { ...(j.res ? { q, read, exams } : {}), baad, tjek: tj, bog: { nu: n(G.nu), iv, ud, log: a(G.log).slice(0, 5000).map(o).filter(x => OPG.some(y => y[0] === x.o) && typeof x.d === 'string' && erDato(x.d)).map(x => ({ o: x.o, d: x.d, h: n(x.h), n: t(x.n, 500) })) }, bud: { aar: t(U.aar, 20), l: a(U.l).slice(0, 300).map(o).map(x => ({ p: t(x.p), b: n(x.b), f: n(x.f), n: t(x.n) })) } };
}

/* ---------- Min båd: sider ---------- */
const baadS = () => { S.baad = S.baad || {}; S.bog = Object.assign({ nu: null, iv: {}, ud: {}, log: [] }, S.bog); S.bud = Object.assign({ aar: '', l: [] }, S.bud); };
const gemB = () => { S.usikret = 1; save(); const e = $('#gemt'); if (e) e.textContent = persist ? 'Gemt i denne browser' : 'Din browser gemmer ikke. Hent en fil, før du lukker.'; };
const opgaver = () => { const m = S.baad.motor || 'anden', s = S.baad.drev === 's'; return OPG.filter(x => x[0] !== 'andet' && (!x[3] || (x[3] === 's') === s) && (Array.isArray(x[2]) || x[2][m])).map(x => { const std = Array.isArray(x[2]) ? x[2] : x[2][m]; return { k: x[0], n: x[1], std, iv: S.bog.iv[x[0]] || std }; }); };
const udlob = d => { const g = Math.round((new Date(d + 'T12:00') - new Date(iso(new Date()) + 'T12:00')) / 864e5); return g < 0 ? 2 : g <= 60 ? 1 : 0; };
const MRK = { '2': ['ro', 'Skal gøres nu'], '1': ['snart', 'Snart'], '0': ['gr', 'I orden'], '-1': ['', 'Mangler'] };
function overblik() { baadS(); const i = iso(new Date()), L = opgaver().map(o => ({ n: o.n, ...forfald(o.iv, sidste(S.bog.log, o.k), S.bog.nu, i) })); UDL.forEach(([k, n]) => { if (S.bog.ud[k]) L.push({ n, s: udlob(S.bog.ud[k]), t: 'Udløber ' + dkD(S.bog.ud[k]) }); }); return L; }
const faner = h => `<p><a href="#/vedligehold">Tilbage til min båd</a></p><nav class="faner" aria-label="Min båd">${[['baad', 'Oplysninger'], ['bog', 'Servicebog'], ['budget', 'Budget'], ['kopi', 'Gem']].map(([k, n]) => `<a href="#/${k}" ${k === h ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>`;
const hent = (navn, tekst, type) => { const u = URL.createObjectURL(new Blob([tekst], { type })), a = document.createElement('a'); a.href = u; a.download = navn; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); };
async function kopier(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const x = document.createElement('textarea'); x.value = t; x.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(x); x.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { } x.remove(); return ok; } }

function vedligehold() {
  baadS(); const v = q => q.c > 19 && q.c < 27, e = errs().filter(v).length, O = overblik(), nu = O.filter(x => x.s === 2), sn = O.filter(x => x.s === 1), row = (h, t, d) => `<a class="val" href="${h}"><b>${t}</b><span>${d}</span></a>`;
  app.innerHTML = `<section class="mhero"><div><h1>Min båd</h1><p>Vinterklargøring, søsætning og service gennem året. Gem din båds oplysninger, og se, hvad der skal laves næste gang.</p><p class="knapper"><a class="btn" href="#/bog">Åbn servicebogen</a><a class="btn lys" href="#/saeson">Sæsonens tjeklister</a></p></div><div>${img('ill:aar')}</div></section>
  ${nu.length || sn.length ? `<aside class="${nu.length ? 'krit' : 'husk'}"><b>${nu.length ? 'Skal gøres nu' : 'Snart'}</b><p>${(nu.length ? nu : sn).map(x => esc(x.n)).join(', ')}.</p></aside>` : ''}
  <h2>Papirer og service</h2><div class="valg">${row('#/baad', 'Oplysninger', S.baad.navn ? esc(S.baad.navn) + (S.baad.type ? ', ' + esc(S.baad.type) : '') : 'Mål, motor, varenumre og kaldesignal')}${row('#/bog', 'Servicebog', S.bog.log.length ? `${S.bog.log.length} ${S.bog.log.length === 1 ? 'notat' : 'notater'}` : 'Skriv, hvad du har lavet, og se næste service')}${row('#/budget', 'Budget', 'Årets udgifter, også til Google Sheets')}${row('#/kopi', 'Gem og flyt', 'Gem det hele som en fil, eller hent det ind')}</div>
  <h2>Motoren</h2><div class="valg">${row('#/motor', 'Lær motoren at kende', 'Lektioner, quiz og motorprøve')}${row('#/fejlfind', 'Motoren driller', 'Find fejlen trin for trin')}${row('#/luft', 'Øv rækkefølgen', 'Udluftning, impeller og meget mere')}${row('#/tjek', 'Motorens tjeklister', 'Før start, efter sejlads og reservedele')}</div>
  <h2>Vedligehold året rundt</h2><section class="emner">${VTOP.map((t, i) => { const s = stat(i + 20); return `<a href="#/emne/${i + 20}"><b>${t.n}</b><span>${s.seen ? `${s.ok} af ${s.seen} rigtige i seneste svar` : 'Ingen svar endnu'}</span><div class="bar"><i style="width:${s.ok / s.n * 100}%"></i></div></a>`; }).join('')}</section>
  <h2>Øv dig</h2><div class="valg">${row('#/quiz/vmix', 'Vedligeholdsquiz', '15 spørgsmål fra alle emner')}${e ? row('#/quiz/vfejl', 'Dine fejl', `${e} spørgsmål venter`) : ''}${row('#/luft/6', 'Frostsikr motoren', 'Sæt trinnene i rigtig rækkefølge')}${row('#/luft/7', 'Søsætning', 'Sæt trinnene i rigtig rækkefølge')}</div>
  <p class="note">Vedligehold er praktisk viden og indgår ikke i de to prøver. Følg altid bogen til din egen motor og båd.</p>`;
}
function baad() {
  baadS(); const b = S.baad;
  app.innerHTML = `<section>${faner('baad')}<h1>Oplysninger om båden</h1><p>Udfyld det, du har brug for. Det bliver gemt, mens du skriver, og kun i din egen browser.</p><div class="felter"><label>Motor<select data-b="motor"><option value="">Vælg motor</option>${Object.entries(MOT).map(([k, n]) => `<option value="${k}" ${b.motor === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label>Drev<select data-b="drev"><option value="">Skrueaksel</option><option value="s" ${b.drev === 's' ? 'selected' : ''}>S-drev</option></select></label>${FELT.map(([k, n]) => `<label>${n}<input data-b="${k}" maxlength="200" value="${esc(b[k])}"></label>`).join('')}</div><label class="bred">Noter<textarea data-b="note" rows="5" maxlength="4000">${esc(b.note)}</textarea></label><p id="gemt" class="note" aria-live="polite"></p><p class="knapper"><a class="btn" href="#/bog">Videre til servicebogen</a><button class="btn lys" id="pr">Udskriv</button></p></section>`;
  document.querySelectorAll('[data-b]').forEach(x => x.oninput = () => { if (x.value.trim()) b[x.dataset.b] = x.value; else delete b[x.dataset.b]; gemB(); }); $('#pr').onclick = () => print();
}
function bog(valgt) {
  baadS(); const G = S.bog, i = iso(new Date()), L = opgaver().map(o => ({ ...o, sid: sidste(G.log, o.k) })).map(o => ({ ...o, f: forfald(o.iv, o.sid, G.nu, i) })), m = S.baad.motor, tx = iv => [iv[0] ? `${kr(iv[0])} timer` : '', iv[1] ? `${iv[1]} måneder` : ''].filter(Boolean).join(' eller ') || 'intet interval';
  app.innerHTML = `<section>${faner('bog')}<h1>Servicebog</h1>${m ? '' : '<aside class="husk"><b>Vælg din motor først</b><p>Så passer intervallerne bedre. <a href="#/baad">Vælg motor</a></p></aside>'}
  <form id="nt"><label>Motorens timetal i dag<input id="nu" inputmode="decimal" value="${talC(G.nu)}"></label><button class="btn lys">Gem timetal</button></form>
  <h2 id="skriv">Skriv arbejde ind</h2><form id="nyt"><label>Hvad har du lavet?<select id="fo">${OPG.filter(x => x[0] === 'andet' || L.some(l => l.k === x[0])).map(x => `<option value="${x[0]}" ${x[0] === valgt ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label><label>Dato<input id="fd" type="date" value="${i}" max="${i}" required></label><label>Motortimer<input id="fh" inputmode="decimal" value="${talC(G.nu)}"></label><label class="lang">Note<input id="fn" maxlength="500" placeholder="Fx varenummer eller pris"></label><button class="btn">Gem i servicebogen</button></form><div id="fb" aria-live="polite"></div>
  <h2>Næste service</h2><p>${m && m !== 'anden' ? `Intervallerne passer til ${MOT[m]}.` : 'Intervallerne er et udgangspunkt.'} Åbn en linje for at rette dem, så de følger din egen instruktionsbog.</p>
  <div class="serv">${L.map(o => `<details><summary><span><b>${o.n}</b><small>${o.f.t}</small></span><em class="mrk ${MRK[o.f.s][0]}">${MRK[o.f.s][1]}</em></summary><p>${o.sid ? `Sidst lavet ${dkD(o.sid.d)}${o.sid.h != null ? ` ved ${kr(o.sid.h)} timer` : ''}.` : 'Du har ikke skrevet noget ind endnu.'} Interval: ${tx(o.iv)}.</p><form data-iv="${o.k}"><label>Timer<input inputmode="numeric" value="${o.iv[0] || ''}"></label><label>Måneder<input inputmode="numeric" value="${o.iv[1] || ''}"></label><button class="btn lys">Ret interval</button><button type="button" class="btn lys" data-lav="${o.k}">Skriv arbejde ind</button></form></details>`).join('')}</div>
  <h2>Udløbsdatoer</h2><div class="felter">${UDL.map(([k, n]) => `<label>${n}<input type="date" data-u="${k}" value="${esc(G.ud[k])}"><em class="mrk ${G.ud[k] ? MRK[udlob(G.ud[k])][0] : ''}">${G.ud[k] ? ['I orden', 'Udløber snart', 'Udløbet'][udlob(G.ud[k])] : ''}</em></label>`).join('')}</div>
  <h2>Det har du lavet</h2>${G.log.length ? `<div class="tw"><table><tr><th>Dato</th><th>Timer</th><th>Opgave</th><th>Note</th><th></th></tr>${G.log.map((x, j) => ({ x, j })).sort((a, b) => a.x.d < b.x.d ? 1 : a.x.d > b.x.d ? -1 : b.j - a.j).map(({ x, j }) => `<tr><td>${dkD(x.d)}</td><td>${x.h == null ? '' : kr(x.h)}</td><td>${opgNavn(x.o)}</td><td>${esc(x.n)}</td><td><button class="slet" data-slet="${j}">Slet</button></td></tr>`).join('')}</table></div><p class="knapper"><button class="btn lys" id="kl">Kopiér til Google Sheets</button><button class="btn lys" id="pr">Udskriv</button></p><p id="kb" class="note" aria-live="polite"></p>` : '<p>Bogen er tom. Skriv det første arbejde ind ovenfor.</p>'}</section>`;
  const fejl = t => { $('#fb').innerHTML = `<div class="svar nej"><b>Ret lige det her</b><div>${t}</div></div>`; $('#fb').scrollIntoView({ block: 'nearest' }); };
  $('#nt').onsubmit = e => { e.preventDefault(); const n = tal($('#nu').value); if (n !== null && !(n >= 0)) return fejl('Skriv timetallet som et tal, fx 1250.'); G.nu = n; gemB(); bog(); };
  $('#nyt').onsubmit = e => { e.preventDefault(); const d = $('#fd').value, h = tal($('#fh').value); if (!erDato(d)) return fejl('Vælg en dato.'); if (d > i) return fejl('Datoen ligger i fremtiden.'); if (h !== null && !(h >= 0)) return fejl('Skriv motortimer som et tal, eller lad feltet stå tomt.');
    const o = $('#fo').value; G.log.push({ o, d, h, n: $('#fn').value.trim() }); if (h != null && (G.nu == null || h > G.nu)) G.nu = h; gemB(); bog(); $('#fb').innerHTML = `<div class="svar ok"><b>Gemt</b><div>${opgNavn(o)}, ${dkD(d)}.</div></div>`; };
  document.querySelectorAll('[data-iv]').forEach(f => f.onsubmit = e => { e.preventDefault(); const v = [...f.querySelectorAll('input')].map(x => tal(x.value) ?? 0); if (!v.every(x => x >= 0 && x < 1e5 && Number.isInteger(x))) return fejl('Intervaller skal være hele tal.'); G.iv[f.dataset.iv] = v; gemB(); const y = scrollY; bog(); scrollTo(0, y); });
  document.querySelectorAll('[data-lav]').forEach(b => b.onclick = () => { $('#fo').value = b.dataset.lav; $('#skriv').scrollIntoView(); $('#fd').focus({ preventScroll: true }); });
  document.querySelectorAll('[data-u]').forEach(x => x.onchange = () => { if (erDato(x.value)) G.ud[x.dataset.u] = x.value; else delete G.ud[x.dataset.u]; const s = G.ud[x.dataset.u] ? udlob(x.value) : null, m = x.nextElementSibling; m.className = 'mrk ' + (s == null ? '' : MRK[s][0]); m.textContent = s == null ? '' : ['I orden', 'Udløber snart', 'Udløbet'][s]; gemB(); });
  document.querySelectorAll('[data-slet]').forEach(b => b.onclick = () => { if (b.dataset.klar) { G.log.splice(+b.dataset.slet, 1); gemB(); const y = scrollY; bog(); scrollTo(0, y); } else { b.dataset.klar = 1; b.textContent = 'Slet helt?'; } });
  if ($('#pr')) $('#pr').onclick = () => print();
  if ($('#kl')) $('#kl').onclick = async () => { $('#kb').innerHTML = await kopier(tsv(logArk(G.log))) ? ARKHJ : 'Browseren tillod ikke at kopiere. Hent servicebogen som regneark under <a href="#/kopi">Gem og flyt</a>.'; };
}
const ARKHJ = 'Kopieret. <a href="https://sheets.new" target="_blank" rel="noopener">Åbn et nyt Google-ark</a>, klik i felt A1, og sæt ind med Ctrl+V eller Cmd+V. Står øre og timer forkert, så vælg Danmark under Filer, Indstillinger, Landestandard i arket.';
function budget() {
  baadS(); const U = S.bud; if (!U.aar) U.aar = String(new Date().getFullYear() + (new Date().getMonth() > 9 ? 1 : 0));
  app.innerHTML = `<section>${faner('budget')}<h1>Budget</h1><p>Skriv, hvad du regner med at bruge, og hvad du faktisk har brugt.</p><div class="felter"><label>Sæson<input id="aa" maxlength="20" value="${esc(U.aar)}"></label></div>
  ${U.l.length ? `<div class="bud"><div class="bh"><span>Post</span><span>Budget, kr.</span><span>Brugt, kr.</span><span>Note</span><span></span></div>${U.l.map((x, i) => `<div class="br"><input data-r="${i}" data-k="p" aria-label="Post" maxlength="200" value="${esc(x.p)}"><label><span>Budget, kr.</span><input data-r="${i}" data-k="b" inputmode="decimal" value="${talC(x.b)}"></label><label><span>Brugt, kr.</span><input data-r="${i}" data-k="f" inputmode="decimal" value="${talC(x.f)}"></label><input data-r="${i}" data-k="n" aria-label="Note" placeholder="Note" maxlength="200" value="${esc(x.n)}"><button class="slet" data-fj="${i}" aria-label="Slet ${esc(x.p) || 'post'}">Slet</button></div>`).join('')}</div><p class="sum" id="sum" aria-live="polite"></p>` : '<p>Budgettet er tomt. Start med de typiske poster, eller lav dine egne.</p>'}
  <p class="knapper">${U.l.length ? '' : '<button class="btn" id="typ">Indsæt typiske poster</button>'}<button class="btn lys" id="ny">Tilføj en post</button></p><p id="gemt" class="note" aria-live="polite"></p>
  ${U.l.length ? '<h2>Over i et regneark</h2><p>Kopiér budgettet, og sæt det ind i Google Sheets. Summerne følger med som formler. Appen får ikke adgang til din Google-konto.</p><p class="knapper"><button class="btn" id="kg">Kopiér til Google Sheets</button><button class="btn lys" id="hc">Hent som regnearksfil</button><button class="btn lys" id="pr">Udskriv</button></p><p id="kb" aria-live="polite"></p>' : ''}</section>`;
  const sum = () => { if (!$('#sum')) return; const b = U.l.reduce((a, x) => a + (x.b || 0), 0), f = U.l.reduce((a, x) => a + (x.f || 0), 0); $('#sum').innerHTML = `Budget <b>${kr(b)} kr.</b> Brugt <b>${kr(f)} kr.</b> ${f > b ? `<b class="ro">${kr(f - b)} kr. over</b>` : `<b class="gr">${kr(b - f)} kr. tilbage</b>`}`; }; sum();
  $('#aa').oninput = e => { U.aar = e.target.value; gemB(); };
  document.querySelectorAll('[data-r]').forEach(x => x.oninput = () => { const r = U.l[+x.dataset.r], k = x.dataset.k; if (k === 'b' || k === 'f') { const v = tal(x.value); x.setAttribute('aria-invalid', v !== null && isNaN(v)); r[k] = isNaN(v) ? null : v; } else r[k] = x.value; gemB(); sum(); });
  document.querySelectorAll('[data-fj]').forEach(b => b.onclick = () => { if (b.dataset.klar) { U.l.splice(+b.dataset.fj, 1); gemB(); const y = scrollY; budget(); scrollTo(0, y); } else { b.dataset.klar = 1; b.textContent = 'Slet helt?'; } });
  if ($('#typ')) $('#typ').onclick = () => { U.l = POSTER.map(p => ({ p, b: null, f: null, n: '' })); gemB(); budget(); };
  $('#ny').onclick = () => { U.l.push({ p: '', b: null, f: null, n: '' }); gemB(); budget(); const a = document.querySelectorAll('[data-k="p"]'); a[a.length - 1].focus(); };
  if ($('#kg')) { $('#kg').onclick = async () => { $('#kb').innerHTML = await kopier(tsv(budgetArk(U.l))) ? ARKHJ : 'Browseren tillod ikke at kopiere. Brug “Hent som regnearksfil”, og importér filen i Google Sheets.'; }; $('#hc').onclick = () => hent(filnavn('budget', 'csv'), csv(budgetArk(U.l)), 'text/csv'); $('#pr').onclick = () => print(); }
}
const filnavn = (a, e) => `${a}-${(S.baad.navn || 'min-baad').toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'min-baad'}-${iso(new Date())}.${e}`;
function kopi() {
  baadS(); const noget = Object.keys(S.baad).length || S.bog.log.length || S.bud.l.length || Object.keys(S.q).length || Object.keys(S.tjek || {}).length;
  app.innerHTML = `<section class="smal">${faner('kopi')}<h1>Gem og flyt</h1><p>Dine oplysninger ligger kun i denne browser. De bliver ikke sendt til nogen, heller ikke til den, der har lavet appen.</p>
  <aside class="husk"><b>Gem en fil en gang imellem</b><p>Safari på iPhone kan slette en sides data, hvis du ikke har brugt den i en uge. Rydder du browserens data, forsvinder de også.</p></aside>
  <h2>Gem som fil</h2><p>Filen rummer båden, servicebogen, budgettet, dine tjeklister og dine quizresultater.</p><p class="knapper"><button class="btn" id="gf" ${noget ? '' : 'disabled'}>Gem alt som fil</button></p><p id="gs" class="note" aria-live="polite">${noget ? S.sikret ? `Sidst gemt ${dkD(S.sikret)}${S.usikret ? '. Du har ændret noget siden.' : '.'}` : 'Du har ikke gemt en fil endnu.' : 'Der er ikke noget at gemme endnu.'}</p>
  <h2>Hent en fil ind</h2><p>Brug det på en ny telefon, eller når du åbner en anden kopi af appen.</p><p><label class="btn lys filv">Vælg fil<input type="file" id="ff" accept=".json,application/json"></label></p><div id="hf" aria-live="polite"></div>
  <h2>Til regneark</h2><p class="knapper"><button class="btn lys" id="cb" ${S.bud.l.length ? '' : 'disabled'}>Hent budget</button><button class="btn lys" id="cl" ${S.bog.log.length ? '' : 'disabled'}>Hent servicebog</button></p><p class="note">Filerne kan åbnes i Excel eller importeres i Google Sheets.</p>
  <h2>Slet</h2><div id="sl"><button class="btn lys" id="sb">Slet min båd fra denne browser</button></div></section>`;
  $('#gf').onclick = () => { hent(filnavn('baad', 'json'), JSON.stringify({ app: 'duelighedstraener', v: 1, gemt: iso(new Date()), baad: S.baad, bog: S.bog, bud: S.bud, tjek: S.tjek || {}, res: { q: S.q, read: S.read, exams: S.exams } }, null, 1), 'application/json'); S.sikret = iso(new Date()); S.usikret = 0; save(); $('#gs').textContent = 'Filen er lavet. Læg den et sted, du kan finde igen, fx i Filer eller på dit drev.'; };
  $('#cb').onclick = () => hent(filnavn('budget', 'csv'), csv(budgetArk(S.bud.l)), 'text/csv'); $('#cl').onclick = () => hent(filnavn('servicebog', 'csv'), csv(logArk(S.bog.log)), 'text/csv');
  $('#ff').onchange = async e => { const f = e.target.files[0]; if (!f) return; let d = null; try { if (f.size < 5e6) d = rensBaad(JSON.parse(await f.text())); } catch (x) { } e.target.value = '';
    if (!d) { $('#hf').innerHTML = '<div class="svar nej"><b>Filen kan ikke bruges</b><div>Vælg den fil, du har gemt her i appen. Den ender på .json.</div></div>'; return; }
    $('#hf').innerHTML = `<div class="svar ok"><b>${esc(d.baad.navn) || 'Båd uden navn'}</b><div>${d.bog.log.length} ${d.bog.log.length === 1 ? "notat" : "notater"} i servicebogen og ${d.bud.l.length} poster i budgettet${d.q ? `, og svar på ${Object.keys(d.q).length} spørgsmål` : ''}.${noget ? ' Filen erstatter det, der ligger her nu.' : ''}</div></div><p class="knapper"><button class="btn" id="ja">Hent ind</button><button class="btn lys" id="ne">Fortryd</button></p>`;
    $('#ja').onclick = () => { Object.assign(S, d, { usikret: 0, sikret: iso(new Date()) }); save(); route('#/baad'); }; $('#ne').onclick = () => { $('#hf').innerHTML = ''; }; };
  $('#sb').onclick = () => { $('#sl').innerHTML = '<p><b>Slet båd, servicebog og budget?</b> Det kan ikke fortrydes.</p><p class="knapper"><button class="btn" id="ja2">Slet det hele</button><button class="btn lys" id="ne2">Behold det</button></p>'; $('#ja2').onclick = () => { delete S.baad; delete S.bog; delete S.bud; delete S.sikret; S.usikret = 0; save(); kopi(); }; $('#ne2').onclick = kopi; };
}

/* ---------- Nyttige apps. Gennemgået december 2026 ---------- */
const APPS = [
  ['Vind, vejr og strøm', [
    ['Sejladsudsigt.dk', 'https://ifm.fcoo.dk', 'Gratis', 'Forsvarets udsigt for danske farvande: vind, bølger, strøm og vandstand. Viser også navigationsadvarsler og skydeøvelser, og du kan se vejret langs din egen rute.', 'https://apps.apple.com/dk/app/sejladsudsigt-dk/id6738729562', 'https://play.google.com/store/apps/details?id=dk.fcoo.sejladsudsigt'],
    ['DMI farvandsudsigter', 'https://www.dmi.dk/farvandsudsigter', 'Gratis', 'Den officielle udsigt for hvert dansk farvand. God til kulingvarsler.'],
    ['DMI vandstand', 'https://www.dmi.dk/vandstand', 'Gratis', 'Målt og ventet vandstand. Se den før lave havne og sejlløb.'],
    ['Yr', 'https://www.yr.no', 'Gratis', 'Den norske vejrtjeneste fra NRK og Meteorologisk institutt. Enkel og uden reklamer.'],
    ['Windy', 'https://www.windy.com', 'Gratis, mere mod betaling', 'Vind, bølger og regn på et levende kort. Du kan sammenligne flere vejrmodeller.'],
    ['PredictWind', 'https://www.predictwind.com', 'Gratis, mere mod betaling', 'Vindmodeller og ruteplanlægning efter vejret. Mest til længere ture.'],
    ['Windfinder', 'https://www.windfinder.com', 'Gratis, mere mod betaling', 'Udsigt og målinger for mange havne og strande.']]],
  ['Søkort og ruter', [
    ['Orca', 'https://getorca.com', 'Gratis, mere mod betaling', 'Søkort, automatisk rute og vejr. Søkort uden internet kræver betaling.'],
    ['Skippo', 'https://www.skippo.dk', 'Gratis, mere mod betaling', 'Nordisk app med danske søkort og automatisk rute. Abonnement giver blandt andet søkort for flere lande.', 'https://apps.apple.com/dk/app/skippo-denmark/id1453528560', 'https://play.google.com/store/apps/details?id=com.krak.nautical'],
    ['Navionics Boating', 'https://www.navionics.com', 'Betaling efter prøvetid', 'Udbredt søkortapp fra Garmin. Prøvetiden i danske farvande er kort og bliver til et abonnement, hvis du ikke siger op.'],
    ['savvy navvy', 'https://www.savvy-navvy.com', 'Gratis, mere mod betaling', 'Enkelt søkort, der foreslår en rute efter vind og strøm.'],
    ['OpenCPN', 'https://opencpn.org', 'Gratis', 'Søkortprogram til computeren. Du skal selv skaffe søkortene.']]],
  ['Sikkerhed', [
    ['Onboard', 'https://www.soesport.dk', 'Gratis', 'Afløser SejlSikkert og SejlSikkert Alarm. Kan følge din tur og sende din position til redningscentralen. Opret dig, før du sejler, og prøv den hjemmefra.'],
    ['Søfartsstyrelsens advarsler', 'https://nautiskinformation.soefartsstyrelsen.dk', 'Gratis', 'Aktuelle advarsler og ændringer i farvandene, fx slukkede fyr, vrag og arbejde til søs.']]],
  ['Havne og andre skibe', [
    ['Havneguide.dk', 'https://www.havneguide.dk', 'Gratis at se', 'Danske havne med oplysninger om plads og faciliteter.'],
    ['Navily', 'https://www.navily.com', 'Gratis, mere mod betaling', 'Havne og ankerpladser med anmeldelser fra andre sejlere.'],
    ['MarineTraffic', 'https://www.marinetraffic.com', 'Gratis, mere mod betaling', 'Viser skibe med AIS. Små både er ofte ikke med, og positioner kan være forsinkede.']]]
];
function apps() {
  const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  app.innerHTML = `<section class="smal"><h1>Nyttige apps til havet</h1><p>Start med <b>Sejladsudsigt.dk</b> til vejr, <b>Onboard</b> til sikkerhed og én søkortapp.</p>
  <aside class="krit"><b>Telefonen er et supplement</b><p>Den kan løbe tør for strøm, blive våd eller miste dækning. Hav papirkort eller plotter, kompas og VHF med. I nød: kald Mayday på VHF kanal 16, eller ring 112.</p></aside>
  ${APPS.map(([h, L]) => `<h2>${h}</h2><ul class="apps">${L.map(([n, u, p, t, i, g]) => `<li><h3>${a(u, n)}</h3><small>${p}</small><p>${t}</p>${i || g ? `<p>${[i && a(i, 'Hent til iPhone'), g && a(g, 'Hent til Android')].filter(Boolean).join(' ')}</p>` : ''}</li>`).join('')}</ul>`).join('')}
  <h2>Sådan bruger du dem</h2><ul><li>Se mindst to vejrudsigter. Er de uenige, så regn med den dårligste.</li><li>Læg mærke til vindstødene, ikke kun middelvinden.</li><li>Hent søkort hjemmefra, så de virker uden dækning.</li><li>Tag en powerbank og et vandtæt cover med.</li></ul>
  <p class="note">Linkene fører til andres sider. Appen her får ingen betaling for dem. Linkene er tjekket i december 2026. Se altid pris og vilkår, før du køber.</p></section>`;
}
