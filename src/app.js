/* ---------- Hjælp og lager ---------- */
const $ = s => document.querySelector(s), app = $('#app');
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[R(0, a.length - 1)];
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nf = (x, d = 1) => x.toFixed(d).replace('.', ','), d3 = x => String((Math.round(x) % 360 + 360) % 360).padStart(3, '0') + '°';
const hash = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
const KEY = 'duelighed-v1'; let S = { q: {}, read: {}, exams: [], cur: null };
let persist = true;
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { persist = false; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { persist = false; } };
const Q = RAW.map(r => ({ c: r[0], q: r[1], a: r.slice(2, 6), e: r[6], i: r[7] || '', k: r[8] || 0, id: hash(r[1] + (r[7] || '') + r[2]) }));
const byC = c => Q.filter(q => q.c === c);

/* ---------- Beregnede spørgsmål ---------- */
function kurs(level = 2) {
  const z = n => { let v; do v = R(-n, n); while (!v); return v; };
  const o = { dk: R(0, 359), dev: z(6), mis: R(1, 5) * (R(0, 4) ? 1 : -1), afd: level > 1 ? z(8) : 0, str: level > 1 && R(0, 1) ? z(9) : 0 };
  o.mk = o.dk + o.dev; o.rk = o.mk + o.mis; o.bk = o.rk + o.afd + o.str; return o;
}
const ew = v => `${Math.abs(v)}° ${v > 0 ? 'øst' : 'vest'}`, sb = v => `${Math.abs(v)}° mod ${v > 0 ? 'styrbord' : 'bagbord'}`, sg = v => (v < 0 ? '− ' : '+ ') + Math.abs(v);
const given = o => [`Deviation ${ew(o.dev)}`, `misvisning ${ew(o.mis)}`, o.afd ? `afdrift ${sb(o.afd)}` : '', o.str ? `strømsætning ${sb(o.str)}` : ''].filter(Boolean).join(', ');
function steps(o, rev) {
  const N = o.afd ? 'Beholden kurs (bk)' : 'Retvisende kurs (rk)';
  const rows = [['Devierende kurs (dk)', '', o.dk], ['Deviation', o.dev, ''], ['Misvisende kurs (mk)', '', o.mk], ['Misvisning', o.mis, ''], ['Retvisende kurs (rk)', '', o.rk]];
  if (o.afd) rows.push(['Afdrift', o.afd, '']); if (o.str) rows.push(['Strøm', o.str, '']); if (o.afd) rows.push([N, '', o.bk]);
  if (rev) rows.reverse().forEach(r => { if (r[1] !== '') r[1] = -r[1]; });
  return T(['', 'Rettelse', 'Kurs'], ...rows.map(r => [r[2] !== '' ? `<b>${r[0]}</b>` : r[0], r[1] === '' ? '' : sg(r[1]) + '°', r[2] === '' ? '' : d3(r[2])]));
}
function genKurs() {
  const o = kurs(2), rev = R(0, 1), ok = d3(rev ? o.dk : o.bk), bad = new Set(), t = o.dev + o.mis + o.afd + o.str, base = rev ? o.bk : o.dk, s = rev ? -1 : 1;
  const add = v => { const x = d3(v); if (x !== ok) bad.add(x); };
  mix([base - s * t, base + s * (t - 2 * o.dev), base + s * (t - 2 * o.mis), base + s * (t - 2 * o.afd)]).forEach(add); while (bad.size < 3) add(base + s * t + pick([-7, -4, 3, 5, 9]));
  return { c: 6, k: 1, i: '', id: 'gen-kurs', q: `Du ${rev ? 'vil holde beholden kurs' : 'styrer devierende kurs'} ${d3(base)}. ${given(o)}. Hvad er ${rev ? 'den devierende' : 'den beholdne'} kurs?`, a: [ok, ...[...bad].slice(0, 3)], e: steps(o, rev) };
}
const hm = m => (m >= 60 ? `${Math.floor(m / 60)} t ` : '') + `${m % 60} min`;
function ftd() {
  let f, m, d; do { f = R(6, 16) / 2; m = R(2, 40) * 6; d = f * m / 60; } while (Math.abs(d * 10 - Math.round(d * 10)) > 1e-6 || d > 30);
  return pick([
    { t: 'd', q: `Du sejler ${nf(f)} knob i ${hm(m)}. Hvor langt kommer du?`, u: 'sømil', v: d, e: `${nf(f)} × ${m} ÷ 60 = <b>${nf(d)} sømil</b>` },
    { t: 'm', q: `Hvor mange minutter tager ${nf(d)} sømil med ${nf(f)} knob?`, u: 'minutter', v: m, e: `${nf(d)} × 60 ÷ ${nf(f)} = <b>${m} minutter</b>${m > 59 ? ' (' + hm(m) + ')' : ''}` },
    { t: 'f', q: `Du sejler ${nf(d)} sømil på ${hm(m)}. Hvad er farten?`, u: 'knob', v: f, e: `${nf(d)} × 60 ÷ ${m} = <b>${nf(f)} knob</b>` }]);
}
function genFtd() {
  const o = ftd(), F = v => o.t === 'm' ? `${Math.round(v)} minutter` : `${nf(v)} ${o.u}`, set = new Set();
  mix([1.25, .8, 1.5, .5, 1.1, 2]).forEach(x => { const s = F(o.v * x); if (s !== F(o.v)) set.add(s); });
  return { c: 7, k: 0, i: '', id: 'gen-ftd', q: o.q, a: [F(o.v), ...[...set].slice(0, 3)], e: o.e };
}
const order = q => q.a.includes('A') && q.a.includes('B') ? [...q.a].sort((x, y) => x.localeCompare(y, 'da')) : mix(q.a);

/* ---------- Statistik ---------- */
function mark(q, ok) { const s = S.q[q.id] || (S.q[q.id] = { r: 0, w: 0, s: 0, c: q.c }); if (ok) { s.r++; s.s++; } else { s.w++; s.s = 0; } save(); }
const stat = c => { const v = byC(c).map(q => S.q[q.id]).filter(Boolean); return { seen: v.length, ok: v.filter(s => s.s > 0).length, n: byC(c).length }; };
const ready = c => { const s = stat(c); return s.seen >= 8 && s.ok / s.seen >= .84; };
const errs = () => Q.filter(q => S.q[q.id] && S.q[q.id].w && S.q[q.id].s < 2);
const smart = pool => mix(pool).sort((a, b) => W(a) - W(b)); const W = q => { const s = S.q[q.id]; return !s ? 1 : s.s === 0 ? 0 : 1 + s.s; };

/* ---------- Spørgsmålskort ---------- */
const pic = q => q.i ? `<div class="qimg">${img(q.i)}</div>` : '';
function runQuiz(list, title, back, again) {
  let n = 0, ok = 0; const wrong = [];
  const show = () => {
    if (n >= list.length) {
      app.innerHTML = `<section class="smal"><h1>${ok} ud af ${list.length} rigtige</h1><p>${ok === list.length ? 'Alt sad fast. Prøv et nyt emne eller en prøveeksamen.' : 'Spørgsmålene, du svarede forkert på, kommer igen oftere.'}</p>
      ${wrong.map(q => `<div class="fejl">${pic(q)}<div><b>${q.q}</b><p>Rigtigt svar: ${q.a[0]}</p><p>${q.e}</p></div></div>`).join('')}<p class="knapper"><button class="btn" id="ig">Tag en runde til</button> <a class="btn lys" href="${back}">Færdig</a></p></section>`;
      $('#ig').onclick = again; return top0();
    }
    const q = list[n], opts = order(q);
    app.innerHTML = `<section class="smal"><div class="qtop"><a href="${back}">Afslut</a><span>${title}</span><span>${n + 1} af ${list.length}</span></div><div class="bar"><i style="width:${n / list.length * 100}%"></i></div>
    <h2 class="q" tabindex="-1">${q.q}</h2>${pic(q)}<div class="opts">${opts.map((o, i) => `<button class="opt"><kbd>${i + 1}</kbd><span>${o}</span></button>`).join('')}</div><div id="fb" aria-live="polite"></div></section>`;
    const bs = [...document.querySelectorAll('.opt')];
    bs.forEach((b, i) => b.onclick = () => {
      if (bs[0].disabled) return; const good = opts[i] === q.a[0]; bs.forEach((x, j) => { x.disabled = true; if (opts[j] === q.a[0]) x.classList.add('ok'); }); if (!good) b.classList.add('nej');
      good ? ok++ : wrong.push(q); mark(q, good); n++;
      $('#fb').innerHTML = `<div class="svar ${good ? 'ok' : 'nej'}"><b>${good ? 'Rigtigt' : 'Forkert'}${q.k && !good ? ' – og det ville koste dig prøven' : ''}</b><div>${q.e}</div></div><button class="btn" id="nx">${n < list.length ? 'Næste spørgsmål' : 'Se resultat'}</button>`;
      if (q.i.startsWith('lys:')) $('.qimg').innerHTML = img(q.i.replace('lys:', 'lysv:'));
      $('#nx').onclick = show; $('#nx').focus({ preventScroll: true }); $('#fb').scrollIntoView({ block: 'nearest' });
    }); top0();
  }; show();
}
const top0 = () => scrollTo(0, 0);
onkeydown = e => { if (e.target.tagName === 'INPUT') return; const b = document.querySelectorAll('.opt')[+e.key - 1]; if (b && +e.key) b.click(); };

/* ---------- Sider ---------- */
const PTS = [[92, 372], [150, 306], [222, 262], [300, 296], [372, 346], [452, 330], [512, 268], [560, 200], [636, 166], [712, 200], [780, 146], [846, 92]];
const PTM = [[70, 545], [170, 500], [285, 520], [335, 450], [235, 432], [120, 445], [65, 365], [170, 325], [285, 338], [325, 235], [200, 230], [300, 120]];
function chartFrame(w, h) { let g = ''; for (let x = 0; x < w; x += 40) g += `<rect x="${x}" y="0" width="20" height="7" fill="${C.ink}"/><rect x="${x}" y="${h - 7}" width="20" height="7" fill="${C.ink}"/>`; for (let y = 0; y < h; y += 40) g += `<rect x="0" y="${y}" width="7" height="20" fill="${C.ink}"/><rect x="${w - 7}" y="${y}" width="7" height="20" fill="${C.ink}"/>`; return `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" fill="none" stroke="${C.ink}"/><rect x="7" y="7" width="${w - 14}" height="${h - 14}" fill="none" stroke="${C.ink}"/>` + g; }
function home() {
  const next = TOPICS.findIndex((t, i) => !S.read[i + 1] && !ready(i + 1)) + 1, last = S.exams.filter(x => !x.m).pop();
  const path = PTS.map((p, i) => (i ? 'L' : 'M') + p).join(''), snd = [[60, 220, 3], [180, 390, 6], [260, 180, 8], [330, 400, 9], [480, 180, 14], [470, 400, 11], [600, 290, 17], [690, 270, 12], [660, 90, 7], [560, 110, 9], [760, 60, 5], [820, 240, 8], [360, 130, 6], [880, 170, 4]];
  const nodes = (P, ups) => P.map((p, i) => { const c = i + 1, r = ready(c), l = S.read[c], up = ups.includes(i); return `<a href="#/emne/${c}" class="wp"><title>${TOPICS[i].n}</title><circle cx="${p[0]}" cy="${p[1]}" r="22" fill="transparent"/><circle cx="${p[0]}" cy="${p[1]}" r="13" fill="${r ? C.mag : '#fff'}" stroke="${C.mag}" stroke-width="3"/>${l && !r ? `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${C.mag}"/>` : ''}${r ? `<path d="M${p[0] - 5} ${p[1]}l4 5l7 -9" fill="none" stroke="#fff" stroke-width="2.5"/>` : ''}<text x="${p[0]}" y="${p[1] + (up ? -22 : 33)}" text-anchor="middle" font-size="17" font-weight="600" fill="${C.ink}" stroke="#eaf5f9" stroke-width="5" paint-order="stroke">${TOPICS[i].k}</text></a>`; }).join('');
  app.innerHTML = `<section class="hero"><h1>Sejl dig klar til teoriprøven</h1><p>12 emner ligger på ruten fra havn til havn. Læs, øv, og tag en prøveeksamen, når kursen er lagt.</p>
  <p class="knapper">${S.cur ? '<a class="btn" href="#/eksamen">Fortsæt din prøveeksamen</a>' : next ? `<a class="btn" href="#/emne/${next}">${Object.keys(S.read).length ? 'Fortsæt med' : 'Begynd med'} ${TOPICS[next - 1].k.toLowerCase()}</a>` : '<a class="btn" href="#/eksamen">Tag en prøveeksamen</a>'}<a class="btn lys" href="#/ov">Øv spørgsmål</a></p></section>
  <nav class="rute" aria-label="Emner på ruten"><svg viewBox="0 0 930 440"><rect width="930" height="440" fill="#f6fbfd"/>
  <path d="M0 0H930V440H0z" fill="#d6ebf3"/><path d="M130 440Q190 330 260 330T420 390T560 330T640 240T760 260T890 120L820 0H480Q420 90 330 110T160 200T80 330L60 440z" fill="#f6fbfd"/>
  <path d="M0 440V300Q50 310 60 350T40 440z" fill="${C.land}" stroke="${C.ink}"/><path d="M0 0H430Q380 60 290 76T140 150T0 210z" fill="${C.land}" stroke="${C.ink}"/><path d="M930 0V60Q880 50 860 0z" fill="${C.land}" stroke="${C.ink}"/><path d="M930 440H620Q640 360 740 350T930 270z" fill="${C.land}" stroke="${C.ink}"/><path d="M350 200q30 -22 60 -6t20 30t-50 12t-30 -36z" fill="${C.land}" stroke="${C.ink}"/>
  ${snd.map(s => `<text x="${s[0]}" y="${s[1]}" font-size="13" fill="#4b6475">${s[2]}</text>`).join('')}
  <path d="${path}" fill="none" stroke="${C.mag}" stroke-width="2.5" stroke-dasharray="10 6"/>${nodes(PTS, [1, 2, 6, 7, 8, 10, 11])}${chartFrame(930, 440)}</svg>
  <svg class="lodret" viewBox="0 0 400 600"><rect width="400" height="600" fill="#d6ebf3"/><path d="M110 600Q20 540 30 470T20 330T150 240T190 130T330 50T385 150T375 300T390 440T350 560T230 600z" fill="#f6fbfd"/>
  <path d="M0 0H270Q240 60 170 80T110 170T0 250z" fill="${C.land}" stroke="${C.ink}"/><path d="M400 0V120Q360 100 350 50T330 0z" fill="${C.land}" stroke="${C.ink}"/><path d="M0 600V490Q30 505 40 545T50 600z" fill="${C.land}" stroke="${C.ink}"/><path d="M400 600H300Q330 570 365 565T400 530z" fill="${C.land}" stroke="${C.ink}"/>
  ${[[150, 215, 4], [215, 150, 7], [350, 172, 5], [110, 285, 6], [255, 300, 12], [375, 340, 8], [120, 385, 9], [190, 385, 14], [30, 430, 3], [230, 470, 17], [215, 570, 6], [370, 500, 5]].map(s => `<text x="${s[0]}" y="${s[1]}" font-size="13" fill="#4b6475">${s[2]}</text>`).join('')}
  <path d="M${PTM.join('L')}" fill="none" stroke="${C.mag}" stroke-width="2.5" stroke-dasharray="10 6"/>${nodes(PTM, [3, 4, 6, 7, 9, 11])}${chartFrame(400, 600)}</svg>
  <p class="tegn"><span><i class="tom"></i>Ikke læst</span><span><i class="halv"></i>Læst</span><span><i class="fuld"></i>Sidder fast</span></p></nav>
  <section class="emner">${TOPICS.map((t, i) => { const s = stat(i + 1); return `<a href="#/emne/${i + 1}"><b>${t.n}</b><span>${s.seen ? `${s.ok} af ${s.seen} rigtige i seneste svar` : 'Ingen svar endnu'}</span><div class="bar"><i style="width:${s.ok / s.n * 100}%"></i></div></a>`; }).join('')}</section>
  <section class="mbro"><div>${img('ill:pfast')}</div><div><h2>På vandet</h2><p>Pælepladser, knob, sejltrim, VHF og sejlads alene. Det praktiske, du bruger, når du kaster los.</p><p><a class="btn" href="#/vandet">Gå på vandet</a></p></div></section>
  <section class="mbro"><div>${img('ill:motor')}</div><div><h2>Min båd</h2><p>Motor, vinterklargøring og service. Gem din båds oplysninger, servicebog og budget i din egen browser.</p><p><a class="btn" href="#/vedligehold">Gå til min båd</a></p></div></section>
  <section class="sidst"><h2>Din seneste prøveeksamen</h2>${last ? `<p><b class="${last.pass ? 'gr' : 'ro'}">${last.pass ? 'Bestået' : 'Ikke bestået'}</b> med ${last.ok} af 60 rigtige den ${new Date(last.t).toLocaleDateString('da-DK')}. Du har taget ${S.exams.filter(x => !x.m).length} i alt og bestået ${S.exams.filter(x => x.pass && !x.m).length}.</p>` : '<p>Du har ikke taget en endnu. Den ligner den rigtige: 60 spørgsmål, 50 rigtige for at bestå.</p>'}<p><a class="btn lys" href="#/eksamen">Gå til prøveeksamen</a></p></section>`;
}
function topic(c) {
  const t = TOPALL[c - 1], p = c > 26, v = c > 19, m = c > 12 && !v, sj = c > 34, A = sj ? STOP : p ? (c > 30 ? PTOP.slice(4) : PTOP.slice(0, 4)) : v ? VTOP : m ? MTOP : TOPICS, o = sj ? 35 : p ? (c > 30 ? 31 : 27) : v ? 20 : m ? 13 : 1, sl = sj ? 44 : p ? (c > 30 ? 34 : 30) : v ? 26 : m ? 19 : 12; if (!t) return home(); S.read[c] = 1; save();
  app.innerHTML = `<div class="lek"><aside class="side"><b>Emner</b>${A.map((x, i) => `<a href="#/emne/${i + o}" ${i + o === c ? 'aria-current="page"' : ''}>${x.k}</a>`).join('')}</aside><article><h1>${t.n}</h1><p class="meta">${v ? 'Praktisk viden. Indgår ikke i prøverne.' : `${t.x} af de ${m ? 35 : 60} spørgsmål i ${m ? 'motorprøven' : 'prøven'} kommer herfra.`}</p>${v ? t.h().replaceAll('Vigtigt til prøven', 'Vigtigt') : t.h()}
  <div class="slut"><h2>Sidder det fast?</h2><p>Svar på ${Math.min(10, byC(c).length)} spørgsmål om emnet, og få hvert svar forklaret.</p><p class="knapper"><a class="btn" href="#/quiz/${c}">Øv ${t.k.toLowerCase()}</a>${c < sl ? `<a class="btn lys" href="#/emne/${c + 1}">Næste: ${TOPALL[c].k.toLowerCase()}</a>` : `<a class="btn lys" href="#/${sj ? 'sejl' : p ? (c > 30 ? 'solo' : 'vhf') : v ? 'vedligehold' : m ? 'motorprove' : 'eksamen'}">${sj ? 'Til sejl og rig' : p ? (c > 30 ? 'Til sejl alene' : 'Til VHF') : v ? 'Til vedligehold' : m ? 'Motorprøve' : 'Prøveeksamen'}</a>`}</p></div></article></div>`;
}
const quiz = c => { const go = () => { const L = c === 'fejl' ? smart(errs().filter(q => q.c < 13)).slice(0, 15) : c === 'mfejl' ? smart(errs().filter(q => q.c > 12 && q.c < 20)).slice(0, 15) : c === 'vfejl' ? smart(errs().filter(q => q.c > 19 && q.c < 27)).slice(0, 15) : c === 'rmix' ? smart(Q.filter(q => q.c > 26 && q.c < 31)).slice(0, 15) : c === 'smix' ? smart(Q.filter(q => q.c > 30 && q.c < 35)).slice(0, 15) : c === 'pmix' ? smart(Q.filter(q => q.c > 34)).slice(0, 15) : c === 'vmix' ? smart(Q.filter(q => q.c > 19 && q.c < 27)).slice(0, 15) : c === 'mmix' ? smart(Q.filter(q => q.c > 12 && q.c < 20)).slice(0, 15) : c === 'krit' ? smart(Q.filter(q => q.k)).slice(0, 15) : c === 'mix' ? smart(Q.filter(q => q.c < 13)).slice(0, 15) : [...smart(byC(+c)).slice(0, c == 6 || c == 7 ? 8 : 10), ...(c == 6 ? [genKurs(), genKurs()] : c == 7 ? [genFtd(), genFtd()] : [])]; const back = c === 'pmix' || +c > 34 ? '#/sejl' : c === 'smix' || +c > 30 ? '#/solo' : c === 'rmix' || +c > 26 ? '#/vhf' : c[0] === 'v' || +c > 19 ? '#/vedligehold' : c[0] === 'm' && c !== 'mix' || +c > 12 ? '#/motor' : '#/ov'; if (!L.length) return route(back); runQuiz(mix(L), c === 'fejl' || c === 'vfejl' ? 'Dine fejl' : c === 'vmix' ? 'Vedligeholdsquiz' : c === 'rmix' ? 'VHF-quiz' : c === 'smix' ? 'Soloquiz' : c === 'pmix' ? 'Sejlquiz' : c === 'mfejl' ? 'Dine motorfejl' : c === 'mmix' ? 'Motorquiz' : c === 'krit' ? 'Dumpespørgsmål' : c === 'mix' ? 'Blandet' : TOPALL[c - 1].k, back, go); }; go(); };
function practice() {
  const e = errs().filter(q => q.c < 13).length, row = (h, t, d, x = '') => `<a class="val" href="${h}"><b>${t}</b><span>${d}</span>${x}</a>`;
  app.innerHTML = `<section><h1>Øv dig</h1><div class="valg">${row('#/quiz/mix', 'Blandet quiz', '15 spørgsmål fra alle emner')}${e ? row('#/quiz/fejl', 'Dine fejl', `${e} spørgsmål venter. To rigtige i træk fjerner et spørgsmål fra listen`) : ''}${row('#/quiz/krit', 'Dumpespørgsmål', 'Vigepligt, nødsignaler og kursretning. En fejl her kan koste hele prøven')}</div>
  <h2>Trænere</h2><div class="valg">${row('#/viger', 'Hvem viger?', 'To både mødes. Vælg, hvem der skal vige')}${row('#/nat', 'Lys om natten', 'Gæt skibet ud fra lysene')}${row('#/kurs', 'Kurstræner', 'Nye opgaver hver gang med mellemregninger')}${row('#/fart', 'Fart, tid og distance', 'Hovedregning med knob og sømil')}${row('#/kort', 'Øvekort', 'Sæt positioner og pejlinger i et søkort')}${row('#/kortspil', 'Flashkort', 'Lydsignaler, nødsignaler, sømærker og ord')}</div>
  <h2>Quiz i ét emne</h2><div class="valg tre">${TOPICS.map((t, i) => { const s = stat(i + 1); return row('#/quiz/' + (i + 1), t.k, s.seen ? `${s.ok} af ${s.seen} rigtige` : `${s.n} spørgsmål`); }).join('')}</div></section>`;
}

/* ---------- Prøveeksamen ---------- */
let timer; const crit = [1, 2, 3, 4];
function examIntro() {
  if (S.cur) return exam();
  app.innerHTML = `<section class="smal"><h1>Prøveeksamen</h1><ul class="krav"><li><b>60 spørgsmål</b> fordelt på de 12 emner som hos Duelighedsklubben</li><li><b>50 rigtige</b> for at bestå</li><li><b>3 timer</b> i alt</li><li>En fejl i <b>vigepligt, nødsignaler eller kursretning</b> betyder ikke bestået, uanset resten</li></ul>
  <p>Hav papir, blyant og lommeregner klar. Du får først svarene at se til sidst. Lukker du siden, kan du fortsætte bagefter, men uret går videre.</p>
  <label class="chk"><input type="checkbox" id="tempo"> Højst 90 sekunder pr. spørgsmål i de fire første emner. Går tiden ud, tæller det som en fejl.</label><p><button class="btn" id="go">Start prøven</button></p>
  <h2>Andre prøver</h2><div class="valg">${mereRk('#/motorprove', 'Motorprøve', '35 spørgsmål på 40 minutter')}${mereRk('#/emne/43', 'Den praktiske prøve', 'Det skal du kunne på vandet')}${mereRk('#/sejltjek', 'Øvelsesliste', 'Sæt flueben, når du kan det')}${mereRk('#/ov', 'Øv spørgsmål', 'Quizzer og trænere til teorien')}</div>
  <p class="note">Formatet følger Duelighedsklubbens onlineprøve. Andre udbydere kan gøre det anderledes. Spørgsmålene her er skrevet til appen og er ikke de officielle.</p>${S.exams.some(x => !x.m) ? `<h2>Tidligere forsøg</h2>${T(['Dato', 'Rigtige', 'Resultat'], ...S.exams.filter(x => !x.m).slice(-8).reverse().map(x => [new Date(x.t).toLocaleDateString('da-DK'), x.ok + ' af 60', x.pass ? 'Bestået' : 'Ikke bestået']))}` : ''}</section>`;
  $('#go').onclick = () => {
    let L = []; TOPICS.forEach((t, i) => { const c = i + 1; let p = mix(byC(c)); if (c === 6) p = [genKurs(), ...p.filter(q => !q.k)]; if (c === 7) p = [genFtd(), genFtd(), ...p]; if (c === 3) p = [...p.filter(q => q.k).slice(0, 4), ...p.filter(q => !q.k)]; L.push(...p.slice(0, t.x)); });
    S.cur = { t: Date.now(), tempo: $('#tempo').checked, n: 0, L: L.map(q => ({ ...q, o: order(q), v: null, s: 0, f: 0 })) }; save(); exam();
  };
}
function exam() {
  const E = S.cur, N = E.L.length, end = E.t + (E.m ? 24e5 : 108e5); clearInterval(timer);
  const draw = () => {
    const q = E.L[E.n], left = E.L.filter(x => x.v === null).length, lock = E.tempo && crit.includes(q.c) && q.s >= 90;
    app.innerHTML = `<section class="smal"><div class="qtop"><span>Spørgsmål ${E.n + 1} af ${N}</span><span id="qt"></span><span id="ur" role="timer"></span></div>
    <h2 class="q">${q.q}</h2>${pic(q)}<div class="opts">${q.o.map((o, i) => `<button class="opt ${q.v === i ? 'valgt' : ''}" aria-pressed="${q.v === i}" ${lock ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${o}</span></button>`).join('')}</div>${lock ? '<p class="note">Tiden til dette spørgsmål er gået.</p>' : ''}
    <div class="nav"><button class="btn lys" id="pr" ${E.n ? '' : 'disabled'}>Forrige</button><button class="btn lys" id="fl" aria-pressed="${!!q.f}">${q.f ? 'Fjern markering' : 'Markér til senere'}</button><button class="btn" id="nx" ${E.n < N - 1 ? '' : 'disabled'}>Næste</button></div>
    <div class="prik" aria-label="Alle spørgsmål">${E.L.map((x, i) => `<button data-n="${i}" class="${x.v !== null ? 'sv' : ''} ${x.f ? 'fl' : ''} ${i === E.n ? 'nu' : ''}" aria-label="Spørgsmål ${i + 1}${x.v !== null ? ', besvaret' : ''}${x.f ? ', markeret' : ''}">${i + 1}</button>`).join('')}</div>
    <div id="af"><button class="btn lys" id="slut">Aflever prøven</button> <span>${left ? left + ' mangler svar' : 'Alle er besvaret'}</span></div></section>`;
    document.querySelectorAll('.opt').forEach((b, i) => b.onclick = () => { q.v = i; save(); draw(); });
    const go = n => { E.n = n; save(); draw(); top0(); };
    $('#pr').onclick = () => go(E.n - 1); $('#nx').onclick = () => go(E.n + 1); $('#fl').onclick = () => { q.f = !q.f; save(); draw(); };
    document.querySelectorAll('.prik button').forEach(b => b.onclick = () => go(+b.dataset.n));
    $('#slut').onclick = () => { $('#af').innerHTML = `<p><b>Vil du aflevere?</b> ${left ? left + ' spørgsmål uden svar tæller som fejl.' : 'Du kan ikke ændre svar bagefter.'}</p><button class="btn" id="ja">Aflever nu</button> <button class="btn lys" id="nej">Fortsæt prøven</button>`; $('#ja').onclick = finish; $('#nej').onclick = draw; };
    clock();
  };
  const clock = () => {
    const s = Math.max(0, Math.round((end - Date.now()) / 1000)), q = E.L[E.n]; if (!$('#ur')) return clearInterval(timer);
    $('#ur').textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')} tilbage`;
    if (E.tempo && crit.includes(q.c)) $('#qt').textContent = `${Math.max(0, 90 - q.s)} sek.`; if (!s) finish();
  };
  draw(); timer = setInterval(() => { if (!$('#ur')) return clearInterval(timer); const q = E.L[E.n]; if (E.tempo && crit.includes(q.c) && q.s < 90) { q.s++; if (q.s === 90) { save(); draw(); } } clock(); }, 1000);
}
function finish() {
  clearInterval(timer); const E = S.cur; if (!E) return; const good = q => q.v !== null && q.o[q.v] === q.a[0], ok = E.L.filter(good).length, bad = E.L.filter(q => !good(q)), cr = bad.filter(q => q.k), N = E.L.length, need = E.m ? 28 : 50, pass = ok >= need && !cr.length;
  E.L.forEach(q => { if (!q.id.startsWith('gen')) mark(q, good(q)); }); S.exams.push({ t: Date.now(), ok, pass, ...(E.m ? { m: 1 } : {}) }); S.cur = null; save();
  const why = pass ? 'Du ville have bestået. Tag gerne et par stykker mere, så du ved, det ikke var held.' : cr.length && ok >= need ? `Du havde nok rigtige, men ${cr.length} fejl i vigepligt, nødsignaler eller kursretning. Det er nok til at dumpe.` : `Du mangler ${need - ok} ${ok === need - 1 ? 'rigtigt svar' : 'rigtige svar'}${cr.length ? `, og du havde ${cr.length} fejl i vigepligt, nødsignaler eller kursretning` : ''}.`;
  app.innerHTML = `<section class="smal"><h1 class="${pass ? 'gr' : 'ro'}">${pass ? 'Bestået' : 'Ikke bestået'}: ${ok} af ${N}</h1><p>${why}</p><h2>Emne for emne</h2><div class="em">${(E.m ? MTOP : TOPICS).map((t, i) => { const o = E.m ? 13 : 1, a = E.L.filter(q => q.c === i + o), g = a.filter(good).length; return `<a href="#/emne/${i + o}"><span>${t.k}</span><div class="bar"><i style="width:${g / a.length * 100}%"></i></div><b>${g} af ${a.length}</b></a>`; }).join('')}</div>
  ${bad.length ? `<h2>Dine fejl</h2>${[...cr, ...bad.filter(q => !q.k)].map(q => `<div class="fejl ${q.k ? 'kr' : ''}">${pic(q)}<div>${q.k ? '<em>Dumpespørgsmål</em>' : ''}<b>${q.q}</b><p>Dit svar: ${q.v === null ? 'intet' : q.o[q.v]}</p><p>Rigtigt svar: ${q.a[0]}</p><div>${q.e}</div></div></div>`).join('')}` : ''}<p class="knapper">${bad.length ? `<a class="btn" href="#/quiz/${E.m ? 'mfejl' : 'fejl'}">Øv dine fejl</a>` : ''}<a class="btn lys" href="#/">Til forsiden</a></p></section>`; top0();
}

/* ---------- Trænere ---------- */
const head = (t, p) => `<p class="meta"><a href="#/ov">Tilbage til øvelser</a></p><h1>${t}</h1><p>${p}</p>`;
function choice(title, intro, make) {
  let ok = 0, n = 0;
  const next = () => {
    const x = make(); app.innerHTML = `<section class="smal">${head(title, intro)}<div class="stor">${x.svg}</div><h2 class="q">${x.q}</h2><div class="opts">${x.o.map((o, i) => `<button class="opt"><kbd>${i + 1}</kbd><span>${o}</span></button>`).join('')}</div><div id="fb" aria-live="polite"></div><p class="note">${n ? `${ok} af ${n} rigtige i denne runde` : ''}</p></section>`;
    const bs = [...document.querySelectorAll('.opt')]; bs.forEach((b, i) => b.onclick = () => {
      if (bs[0].disabled) return; const g = x.o[i] === x.a; n++; if (g) ok++; bs.forEach((z, j) => { z.disabled = true; if (x.o[j] === x.a) z.classList.add('ok'); }); if (!g) b.classList.add('nej'); if (x.svg2) $('.stor').innerHTML = x.svg2;
      $('#fb').innerHTML = `<div class="svar ${g ? 'ok' : 'nej'}"><b>${g ? 'Rigtigt' : 'Forkert'}</b><div>${x.e}</div></div><button class="btn" id="nx">Næste</button>`; $('#nx').onclick = next; $('#nx').focus({ preventScroll: true }); $('#fb').scrollIntoView({ block: 'nearest' });
    });
  }; next(); top0();
}
let lastK = '';
const uniq = (arr) => { let k; do k = pick(arr); while (k === lastK && arr.length > 1); return lastK = k; };
const viger = () => choice('Hvem viger?', 'Sejlbåde har et lilla sejl, og pilen viser vindens retning. Båden med et stiplet net fisker.', () => {
  const k = uniq(Object.keys(MEET)), sw = !!R(0, 1), M = MEET[k], sv = M.v === 'begge' ? 'Begge' : sw ? 'B' : 'A';
  return { svg: meet(k, R(0, 7) * 45, sw), q: 'Hvem skal vige?', o: ['A', 'B', 'Begge', 'Ingen'], a: sv, e: sw ? M.e.replace(/\b[AB]\b/g, z => z === 'A' ? 'B' : 'A') : M.e };
});
const nat = () => choice('Lys om natten', 'Hvad er det for et skib? Skroget dukker op, når du har svaret.', () => {
  const k = uniq(Object.keys(SHIP)), v = pick({ motorstor: ['s', 'p'], slaeb: ['s', 'p', 'a'], slaeb200: ['s', 'p'], ram: ['s', 'p'], dybgang: ['s', 'p'], mine: ['s', 'p'], ankerstor: ['s', 'p'], grund: ['s', 'p'] }[k] || ['s', 'p', 'f']);
  const no = k === 'slaeb' && v === 'a' ? ['slaeb200'] : [], still = ['anker', 'ankerstor', 'grund'].includes(k);
  return { svg: lights(k, v), svg2: lights(k, v, 1), q: 'Hvad ser du?', a: SHIP[k].n, o: mix([k, ...mix(Object.keys(SHIP).filter(x => x !== k && !no.includes(x))).slice(0, 3)]).map(x => SHIP[x].n), e: SHIP[k].d + (still ? '' : ' Du ser det ' + { s: 'fra styrbords side.', p: 'fra bagbords side.', f: 'lige forfra.', a: 'agterfra.' }[v]) };
});
const num = s => parseFloat(String(s).replace(',', '.').replace(/[^\d.\-]/g, ''));
function calc(title, intro, make, extra = '') {
  let ok = 0, n = 0; const next = () => {
    const x = make(); app.innerHTML = `<section class="smal">${head(title, intro)}${extra}<div class="opg"><h2 class="q">${x.q}</h2>${x.g || ''}<form id="f"><label>${x.l} <input id="i" inputmode="decimal" autocomplete="off"></label><button class="btn">Tjek svar</button></form></div><div id="fb" aria-live="polite"></div><p class="note">${n ? `${ok} af ${n} rigtige i denne runde` : ''}</p></section>`;
    document.querySelectorAll('[data-lv]').forEach(b => { b.setAttribute('aria-pressed', +b.dataset.lv === LV); b.onclick = () => { LV = +b.dataset.lv; next(); }; });
    $('#f').onsubmit = e => { e.preventDefault(); const v = num($('#i').value); if (isNaN(v)) { $('#fb').innerHTML = '<p class="note">Skriv et tal først.</p>'; return; } const g = x.ok(v); n++; if (g) ok++; $('#f button').disabled = true; $('#i').readOnly = true; $('#fb').innerHTML = `<div class="svar ${g ? 'ok' : 'nej'}"><b>${g ? 'Rigtigt' : 'Ikke helt'}</b><div>${x.e}</div></div><button class="btn" id="nx">Ny opgave</button>`; $('#nx').onclick = next; $('#nx').focus({ preventScroll: true }); $('#fb').scrollIntoView({ block: 'nearest' }); };
    if (matchMedia('(hover:hover)').matches) $('#i').focus({ preventScroll: true });
  }; next(); top0();
}
let LV = 1;
const kursT = () => calc('Kurstræner', 'Fra kompas til kort: brug fortegnene, som de er. Fra kort til kompas: vend dem om.', () => { const o = kurs(LV), rev = R(0, 1), end = LV > 1 ? 'bk' : 'rk', nm = LV > 1 ? 'beholdne' : 'retvisende', a = rev ? o.dk : o[end]; return { q: rev ? `Den ${nm} kurs (${end}) skal være ${d3(o[end])}. Hvad skal kompasset vise (dk)?` : `Kompasset viser ${d3(o.dk)} (dk). Hvad er den ${nm} kurs (${end})?`, g: `<p>${given(o)}.</p>`, l: 'Kurs i grader', ok: v => d3(v) === d3(a), e: steps(o, rev) }; }, '<p class="knapper"><button class="btn lys" data-lv="1">Deviation og misvisning</button><button class="btn lys" data-lv="2">Også afdrift og strøm</button></p>');
const fartT = () => calc('Fart, tid og distance', 'Distance = fart × minutter ÷ 60. Lommeregner er tilladt.', () => { const o = ftd(); return { q: o.q, l: 'Svar i ' + o.u, ok: v => Math.abs(v - o.v) <= (o.t === 'm' ? 1 : .06), e: o.e }; });
function flash(a) {
  let deck, i = 0, cat; const cats = ['Al sejlads', ...new Set(CARDS.map(c => c[2]))];
  const draw = () => {
    if (i >= deck.length) { app.innerHTML = `<section class="smal"><h1>Bunken er tom</h1><p>Du har nu kendt alle kort i “${cat}”.</p><button class="btn" id="om">Bland igen</button></section>`; $('#om').onclick = () => set(cat); return; }
    const c = deck[i]; app.innerHTML = `<section class="smal">${head('Flashkort', 'Sig svaret højt, før du vender kortet.')}<p class="knapper">${cats.map(x => `<button class="btn lys" data-c="${x}" aria-pressed="${x === cat}">${x}</button>`).join('')}</p><button class="kort" id="k"><span>${c[0]}</span></button><p class="note">${deck.length - i} kort tilbage. Tryk på kortet for at vende det.</p><div class="knapper" id="kb"></div></section>`;
    document.querySelectorAll('[data-c]').forEach(b => b.onclick = () => set(b.dataset.c));
    $('#k').onclick = () => { $('#k').classList.add('vendt'); $('#k').innerHTML = `<span>${c[0].startsWith('<svg') ? c[0] : ''}${c[1]}</span>`; $('#kb').innerHTML = '<button class="btn" id="y">Jeg kunne det</button><button class="btn lys" id="n">Vis det igen senere</button>'; $('#y').onclick = () => { i++; draw(); }; $('#n').onclick = () => { deck.push(c); i++; draw(); }; };
  }; const set = c => { cat = c; deck = mix(CARDS.filter(x => c === 'Al sejlads' ? x[2] !== 'Motor' : x[2] === c)); i = 0; draw(); }; set(cats.includes(a) ? a : cats[0]);
}

/* ---------- Øvekort: 56°00'–56°16' N, 11°00'–11°36' Ø. 40 px pr. sømil ---------- */
const PX = 40, LX = PX * .5575, KW = Math.round(36 * LX), KH = 16 * PX;
const xy = (la, lo) => [lo * LX, KH - la * PX], ll = (x, y) => [(KH - y) / PX, x / LX];
const pos = (la, lo) => `56°${nf(la).padStart(4, '0')}' N, 011°${nf(lo).padStart(4, '0')}' Ø`;
const LAND = [[[0, 0], [250, 0], [220, 60], [130, 90], [110, 170], [60, 210], [0, 220]], [[KW, 300], [740, 330], [700, 400], [720, 470], [680, 540], [700, KH], [KW, KH]], [[300, 380], [360, 350], [410, 380], [400, 430], [340, 450], [300, 420]], [[0, 520], [70, 540], [110, 600], [100, KH], [0, KH]]];
const MARKS = [['Nordhage Fyr', 112, 168], ['Kirke', 718, 402], ['Midtø Fyr', 356, 354], ['Mast', 692, 542], ['Sydmole', 108, 602]];
const inside = (x, y, p) => { let c = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const water = () => { let x, y; do { x = R(60, KW - 60); y = R(60, KH - 60); } while (LAND.some(p => [[0, 0], [22, 0], [-22, 0], [0, 22], [0, -22]].some(d => inside(x + d[0], y + d[1], p)))); return [x, y]; };
const cd = (a, b) => [(Math.atan2(b[0] - a[0], a[1] - b[1]) * 180 / Math.PI + 360) % 360, Math.hypot(b[0] - a[0], b[1] - a[1]) / PX];
function chart() {
  let mode = 'pos', tk, lines, mk, done, res, ok = 0, n = 0;
  const base = () => {
    let g = `<rect width="${KW}" height="${KH}" fill="#f6fbfd"/>`;
    g += `<clipPath id="kk"><rect width="${KW}" height="${KH}"/></clipPath><g clip-path="url(#kk)">`; LAND.forEach(p => g += `<polygon points="${p.join(' ')}" fill="#cfe6ef" stroke="#cfe6ef" stroke-width="46" stroke-linejoin="round"/>`); LAND.forEach(p => g += `<polygon points="${p.join(' ')}" fill="${C.land}" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"/>`); g += '</g>';
    for (let i = 0; i <= 16; i += 2) g += line(0, KH - i * PX, KW, KH - i * PX, '#8aa5b3', .7); for (let i = 0; i <= 36; i += 4) g += line(i * LX, 0, i * LX, KH, '#8aa5b3', .7);
    [[200, 260, 9], [470, 120, 18], [560, 240, 22], [240, 520, 12], [520, 560, 15], [460, 300, 11], [620, 90, 14], [180, 350, 7], [330, 220, 16]].forEach(s => g += txt(s[0], s[1], s[2], { f: '#4b6475', s: 14 }));
    MARKS.forEach(m => g += circ(m[1], m[2], 6, C.mag, '#fff', 2) + `<text x="${m[1] + (m[1] > 600 ? 10 : 11)}" y="${m[2] - 9}" font-size="15" font-weight="700" fill="${C.ink}" stroke="#fff" stroke-width="4" paint-order="stroke">${m[0]}</text>`);
    return g;
  };
  const scales = () => { let g = ''; for (let i = 0; i < 160; i++) { const y = KH - i * PX / 10 - 4; g += `<rect x="-14" y="${y}" width="${i % 10 >= 5 ? 14 : 7}" height="4" fill="${i % 2 ? C.ink : '#fff'}"/>`; } for (let i = 0; i <= 16; i += 2) g += txt(-20, KH - i * PX + 5, `56°${String(i).padStart(2, '0')}'`, { a: 'end', s: 14 }); for (let i = 0; i < 72; i++) g += `<rect x="${i * LX / 2}" y="${KH}" width="${LX / 2}" height="10" fill="${i % 2 ? C.ink : '#fff'}"/>`; for (let i = 0; i <= 36; i += 4) g += txt(i * LX, KH + 28, `11°${String(i).padStart(2, '0')}'`, { s: 14 }); return g + `<rect x="-14" y="0" width="14" height="${KH}" fill="none" stroke="${C.ink}"/><rect x="0" y="${KH}" width="${KW}" height="10" fill="none" stroke="${C.ink}"/>`; };
  const lay = () => { let g = lines.map(l => { const c = cd(l[0], l[1]); return line(...l[0], ...l[1], C.b, 2) + (c[1] > .3 ? `<text x="${(l[0][0] + l[1][0]) / 2 + 8}" y="${(l[0][1] + l[1][1]) / 2}" font-size="16" font-weight="700" fill="${C.b}" stroke="#fff" stroke-width="5" paint-order="stroke">${d3(c[0])}, ${nf(c[1])} sm</text>` : ''); }).join(''); if (tk.pts) tk.pts.forEach((p, i) => g += circ(...p, 5, C.ink) + txt(p[0] + 14, p[1] - 8, 'AB'[i], { w: 700, s: 20 })); if (mk) g += circ(...mk, 9, 'none', C.r, 3) + circ(...mk, 2.5, C.r); if (done && tk.p) g += circ(...tk.p, 12, 'none', C.g, 3) + (tk.lm ? tk.lm.map(m => line(m[1], m[2], ...tk.p, C.g, 2, '7 5')).join('') : ''); $('#lag').innerHTML = g; };
  const make = () => {
    lines = []; mk = null; done = 0; res = '';
    if (mode === 'pos') { let p, la, lo; do { p = water();[la, lo] = ll(...p); la = Math.round(la * 2) / 2; lo = Math.round(lo * 2) / 2; p = xy(la, lo); } while (LAND.some(q => inside(...p, q))); tk = { p, q: `Sæt et mærke på ${pos(la, lo)}`, tol: .3 }; }
    else if (mode === 'pejl') { let p, lm, a; do { p = water(); lm = mix(MARKS).slice(0, 2); a = Math.abs((cd(p, lm[0].slice(1))[0] - cd(p, lm[1].slice(1))[0] + 540) % 360 - 180); } while (a < 45 || a > 135); tk = { p, lm, q: `Du pejler ${lm.map(m => `${m[0]} i ${d3(cd(p, m.slice(1))[0])}`).join(' og ')} (retvisende). Hvor er du?`, tol: .5 }; }
    else { let a, b; do { a = water(); b = water(); } while (cd(a, b)[1] < 4); const c = cd(a, b), f = R(4, 8); tk = { pts: [a, b], c, f, q: `Du sejler lige fra A til B med ${f} knob. Hvad er den retvisende kurs, og hvor mange minutter tager turen?` }; }
    draw();
  };
  const check = () => {
    let g, e; if (mode === 'kurs') { const k = num($('#k1').value), m = num($('#k2').value), t = tk.c[1] * 60 / tk.f, dk = Math.abs((k - tk.c[0] + 540) % 360 - 180); if (isNaN(k) || isNaN(m)) { $('#fb').innerHTML = '<p class="note">Udfyld både kurs og minutter.</p>'; return; } g = dk <= 3 && Math.abs(m - t) <= Math.max(3, t * .06); e = `Kursen er ${d3(tk.c[0])}, og distancen er ${nf(tk.c[1])} sømil. ${nf(tk.c[1])} × 60 ÷ ${tk.f} = ${Math.round(t)} minutter.`; }
    else { if (!mk) { $('#fb').innerHTML = '<p class="note">Tryk på kortet for at sætte dit mærke først.</p>'; return; } const d = cd(mk, tk.p)[1]; g = d <= tk.tol; const q = ll(...mk); e = `Dit mærke står på ${pos(...q)}, ${nf(d)} sømil fra det rigtige sted.` + (tk.lm ? ' Tegn fra hvert mærke i den modsatte retning, altså pejlingen plus eller minus 180°.' : ' Bredden står i siden og længden i bunden.'); }
    done = 1; n++; if (g) ok++; lay(); $('#tj').hidden = true; $('#fb').innerHTML = `<div class="svar ${g ? 'ok' : 'nej'}"><b>${g ? 'Rigtigt' : 'Ikke helt'}</b><div>${e}</div></div><button class="btn" id="nx">Ny opgave</button><p class="note">${ok} af ${n} rigtige i denne runde</p>`; $('#nx').onclick = make;
  };
  const draw = () => {
    app.innerHTML = `<section>${head('Øvekort', 'Tryk for at sætte et mærke. Træk for at lægge linealen: den viser retvisende kurs og distance. Kortet er opdigtet og må ikke bruges til sejlads.')}<p class="knapper">${[['pos', 'Sæt position'], ['pejl', 'Krydspejling'], ['kurs', 'Kurs og sejltid']].map(m => `<button class="btn lys" data-m="${m[0]}" aria-pressed="${m[0] === mode}">${m[1]}</button>`).join('')}</p>
    <h2 class="q">${tk.q}</h2>${mode === 'kurs' ? '<p class="to"><label>Kurs i grader <input id="k1" inputmode="decimal"></label><label>Minutter <input id="k2" inputmode="decimal"></label></p>' : ''}<p class="knapper"><button class="btn" id="tj">Tjek svar</button><button class="btn lys" id="ry">Slet linjer</button></p><div id="fb" aria-live="polite"></div>
    <div class="kortw"><svg id="sk" viewBox="-76 -8 ${KW + 92} ${KH + 46}" role="img" aria-label="Øvekort med gradnet">${base()}${scales()}<g id="lag"></g></svg></div></section>`;
    document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; make(); }); $('#tj').onclick = check; $('#ry').onclick = () => { lines = []; lay(); };
    const s = $('#sk'); let a = null; const P = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); return [Math.max(0, Math.min(KW, p.x)), Math.max(0, Math.min(KH, p.y))]; };
    const snap = p => { const all = [...MARKS.map(m => [m[1], m[2]]), ...(tk.pts || [])]; return all.find(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 14) || p; };
    s.onpointerdown = e => { a = P(e); a.raw = [e.clientX, e.clientY]; a.on = 0; s.setPointerCapture(e.pointerId); };
    s.onpointermove = e => { if (!a) return; if (!a.on && Math.hypot(e.clientX - a.raw[0], e.clientY - a.raw[1]) > 8) { a.on = 1; lines.push([snap(a), P(e)]); } if (a.on) { lines[lines.length - 1][1] = P(e); lay(); } };
    s.onpointerup = e => { if (!a) return; if (a.on) { const l = lines[lines.length - 1]; l[1] = snap(l[1]); } else if (mode !== 'kurs' && !done) mk = P(e); a = null; lay(); };
    s.onpointercancel = () => a = null; lay();
  }; make(); top0();
}

/* Installation: Android og computer kan spørge direkte, iPhone skal bruge Del-menuen */
let indbyd = null; const somApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); indbyd = e; }); addEventListener('appinstalled', () => { indbyd = null; });
function about() {
  const kilde = (n, u, d) => `<li>${u ? `<a href="${u}" target="_blank" rel="noopener">${n}</a>` : `<b>${n}</b>`}${d ? `<br>${d}` : ''}</li>`, ds = 'https://dansksejlunion.dk/viden-og-vedligeholdelse/';
  app.innerHTML = `<section class="smal"><h1>Om appen</h1><p>Appen har teori til duelighedsbevis i sejlads, et spor om motorpasning og en del om vedligehold med plads til din egen båd. Dertil kommer sejl og rig til den praktiske prøve, VHF-radio, solosejlads og nyttige apps. Der er ${Q.length} spørgsmål i alt.</p>
  <p><a href="#/apps">Se også nyttige apps til vind, vejr, søkort og sikkerhed</a>.</p>
  <h2>Få den som app</h2>${somApp() ? '<p>Du bruger den installerede app. Den virker også uden internet.</p>' : `<p>Så får den sit eget ikon og virker uden internet, når du har åbnet den én gang.</p>${indbyd ? '<p><button class="btn" id="inst">Installer appen</button></p>' : ''}
  <h3>iPhone og iPad</h3><ol class="trin"><li>Åbn <a href="${APPURL}">linket</a> i Safari.</li><li>Tryk på Del, firkanten med en pil op. Kan du ikke se den, så tryk først på de tre prikker.</li><li>Vælg <b>Føj til hjemmeskærm</b>, og tryk på Tilføj.</li><li>Åbn appen fra det nye ikon, før du skriver noget ind. Den har sine egne data, adskilt fra Safari.</li></ol>
  <h3>Android</h3><ol class="trin"><li>Åbn <a href="${APPURL}">linket</a> i Chrome.</li><li>Tryk på de tre prikker øverst.</li><li>Vælg <b>Installer app</b> eller <b>Føj til startskærm</b>.</li></ol>
  <h3>Computer</h3><p>Åbn linket i Chrome eller Edge, og tryk på installer-ikonet til højre i adresselinjen.</p>`}
  <h2>Send den til andre</h2><p>Send dette link: <a href="${APPURL}" target="_blank" rel="noopener">${APPURL.slice(8, -1)}</a>. Det virker på både telefon og computer. Dine resultater og oplysninger om din båd følger ikke med.</p>
  <h2>Hent den som fil</h2><p>På en computer kan du også gemme hele appen som én fil og åbne den med et dobbeltklik. På telefonen skal du bruge linket, for den viser kun en forhåndsvisning af filen.</p>${location.protocol.startsWith('http') ? '<p><a class="btn lys" href="Duelighedstraener.html" download="Duelighedstraener.html">Hent appen som fil</a></p>' : '<p class="note">Du bruger allerede en gemt kopi. Nye udgaver findes på linket ovenfor.</p>'}<p>Hver kopi har sine egne data. Flyt din båd og dine resultater under <a href="#/kopi">Gem og flyt</a>.</p>
  <h2>Dine data</h2><ul><li>Quizsvar, servicebog, budget og oplysninger om båden ligger kun i din egen browser. Der er ingen konto.</li><li>Alle, der kan bruge din browser, kan også se dem. Skriv ikke koder eller kortnumre.</li><li>Appen har ingen adgang til din Google-konto. Du kopierer selv over i Google Sheets.</li></ul>
  <h2>Det skal du vide</h2><ul><li>Spørgsmålene er skrevet til appen og er ikke den officielle spørgsmålsbank. Et godt resultat er et fingerpeg, ikke en garanti.</li><li>Prøveformatet i sejlads følger Duelighedsklubben, og motorprøven følger Danish Yacht Union. Spørg din egen udbyder, hvordan prøven er dér.</li><li>For at få beviset i sejlads skal du også bestå en praktisk prøve, være myndig og have en syns- og høreprøve, der højst er 3 år gammel.</li><li>Øv dig også i det rigtige papirkort, som din udbyder bruger, fx 100U Kattegat.</li><li>Er appen og din egen instruktionsbog uenige, gælder bogen.</li><li>Teksterne om motor og vedligehold er ikke gennemlæst af en mekaniker eller bådebygger. Få hjælp til gas, løft, kran og arbejde under vandlinjen.</li><li>Brug aldrig appen til navigation. Regler kan ændre sig.</li></ul>
  <h2>Kilder</h2><h3>Sejlads</h3><ul class="kilder">${kilde('Bekendtgørelse nr. 1441 af 2025', 'https://www.retsinformation.dk/eli/lta/2025/1441', 'Prøver og beviser for fritidssejlere')}${kilde('De internationale søvejsregler', '', 'Vigepligt, lys og lydsignaler')}${kilde('Afmærkning af danske farvande', '', '10. udgave')}${kilde('Søfartsstyrelsen, Søsportens Sikkerhedsråd, Dansk Sejlunion og Duelighedsklubben', '', 'Sikkerhed, havmiljø og prøveformat')}</ul>
  <h3>Motor</h3><ul class="kilder">${kilde('Volvo Penta, instruktionsbog til MD11C og MD17C', '', '1977. Service, udluftning, vinter og drev 110S')}${kilde('Volvo Penta, instruktionsbog til 2001, 2002 og 2003', '', '1987')}${kilde('Volvo Penta, instruktionsbog til MD2010, MD2020, MD2030 og MD2040', '', 'Service, vinter og drev')}${kilde('Yanmar, manual til GM-serien', '', '2018. Appen bygger på 1GM10, så 2GM20 og 3GM30 kan afvige')}${kilde('Danish Yacht Union, prøvekrav i motorpasning', '', '2023')}</ul>
  <h3>Vedligehold</h3><ul class="kilder">${kilde('Bekendtgørelse nr. 1598 af 2020 om bundmaling', 'https://www.retsinformation.dk/eli/lta/2020/1598', 'Gældende i december 2026')}${kilde('Dansk Sejlunion: Gør båden klar til vinteren', ds + 'baaden-paa-land/tjekliste-goer-baaden-klar-til-vinteren')}${kilde('Dansk Sejlunion: Overvintring i vandet', ds + 'baaden-om-vinteren/guide-til-at-goere-din-baad-klar-til-overvintring-i-vandet')}${kilde('Dansk Sejlunion: Vinterkonservering af motor', ds + 'baadens-motor/vinterkonservering-af-indenbordsmotor')}${kilde('Dansk Sejlunion: Stativer og bukke', ds + 'baaden-paa-land/stoet-baaden-hvor-den-er-staerkest-om-baadstativer-og-bukke')}${kilde('Dansk Sejlunion: Skal masten af?', ds + 'baaden-paa-land/skal-masten-af-eller-ej')}${kilde('Dansk Sejlunion: Bundmaling', ds + 'under-vandlinjen/hvilken-bundmaling-skal-du-vaelge')}${kilde('Dansk Sejlunion: Søventiler', ds + 'under-vandlinjen/guide-til-soeventiler-og-skroggennemfoeringer')}${kilde('Dansk Sejlunion: Gas ombord', ds + 'vvs-og-gas/gasinstallationer-i-lystbaade')}</ul>
  <h3>Sejl, rig og praktisk prøve</h3><ul class="kilder">${kilde('Danish Yacht Union: Prøvekrav til duelighedsbevis', 'https://www.danishyachtunion.dk/images/provekrav/Proevekrav_Duelighedsbevis_DYU_ver_2_15-05-2024.pdf', 'Kravene til den praktiske prøve')}${kilde('Dansk Sejlunion: Guide til rigtrim', ds + 'rig-og-sejl/guide-til-rigtrim')}${kilde('Dansk Sejlunion: Trimguide til storsejl', ds + 'rig-og-sejl/trimguide-til-storsejl')}${kilde('North Sails: Så nemt trimmes genua og fok', 'https://www.northsails.com/en-us/blogs/north-sails-blog/sa-nemt-trimmes-genua-og-fok')}${kilde('Dansk Sejlunion: Læg til på pæleplads', 'https://dansksejlunion.dk/viden-og-vedligeholdelse/vind-i-sejlene/havnemanoevre-2-laeg-til-paa-paeleplads', 'Video med både to og fire om bord')}${kilde('SejlOgVind: Lægge til pæl', 'https://sejlogvind.dk/ovelser/laegge_til_pael/index.html', 'Øvelse for sejl')}${kilde('Aalborg Sejlklub: Røde og grønne skilte', 'https://www.aalborg-sejlklub.dk/wpas/havneregler-rod-gron-skilte/')}${kilde('Frems sejlerskole: Praktisk sejlads', 'http://oesf.dk/wp-content/uploads/2015/08/haandbog-2015-02-24.pdf', 'Vending, bomning og mand over bord')}${kilde('Sejlklubben København: Undervisningsmateriale', 'https://sejlklubbenkbh.dk/wp-content/uploads/2025/05/Sejlklubben-Koebenhavn-Sejlerskolen-Supplerende-undervisningsmateriale.pdf', 'Øvelser og kommandoer')}</ul>
  <h3>VHF og solosejlads</h3><ul class="kilder">${kilde('Søfartsstyrelsen: Radio i fritidsfartøjer', 'https://www.soefartsstyrelsen.dk/fritidssejlads/fritidsfartoejer/radio-i-fritidsfartoejer', 'Certifikat og kaldesignalsbevis')}${kilde('Forsvaret: Lyngby Radio', 'https://www.forsvaret.dk/da/organisation/soevaernet/nationalt-maritimt-operationscenter/lyngby-radio/')}${kilde('Søsportens Sikkerhedsråd: Værd at vide om VHF og DSC', 'https://sundet.dk/wp-content/uploads/2025/12/Noedopkald-VHF-DSC-1214.pdf', 'Nødkald, DSC og kanaler')}${kilde('Dansk Sejlunion: Guide til VHF-radioer', ds + 'elektronik/den-ultimative-guide-til-vhf-radioer')}${kilde('Bådmagasinet: Havnemanøvre med få hænder', 'https://plus.baadmagasinet.dk/artikel/alle-artikler/57-havnemanovrer-med-fa-haender')}${kilde('Sejlerhåndbogen: Lægge til kaj og prop walk', 'https://sejlerhaandbogen.dk/laegge-til-kaj-og-prop-walk/')}${kilde('Morgan’s Cloud: Rigging the spring', 'https://www.morganscloud.com/2017/04/03/rigging-the-spring-that-makes-docking-easy-or-an-alternative/', 'På engelsk')}</ul><p class="note">Kilderne er gennemgået i december 2026. Det, der ikke står i dem, er almindelig praksis.</p>
  <h2>Nulstil</h2><div id="nu"><p>Slet dine svar, læste emner og prøveresultater i denne browser. Din båd, servicebog, budget og tjeklister bliver.</p><button class="btn lys" id="rs">Nulstil mine resultater</button></div>${persist ? '' : '<p class="note">Din browser tillader ikke, at appen gemmer. Resultater forsvinder, når du lukker siden.</p>'}</section>`;
  if ($('#inst')) $('#inst').onclick = () => { indbyd.prompt(); indbyd = null; $('#inst').remove(); };
  $('#rs').onclick = () => { $('#nu').innerHTML = '<p><b>Slet alt?</b> Det kan ikke fortrydes.</p><button class="btn" id="ja">Slet resultater</button> <button class="btn lys" id="ne">Behold dem</button>'; $('#ja').onclick = () => { S = { q: {}, read: {}, exams: [], cur: null, tjek: S.tjek, baad: S.baad, bog: S.bog, bud: S.bud, sikret: S.sikret, usikret: S.usikret }; save(); $('#nu').innerHTML = '<p>Dine resultater er slettet.</p>'; }; $('#ne').onclick = about; };
}

/* ---------- Lyd ---------- */
let ac; function horn(p) { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); let t = ac.currentTime + .05; for (const c of p) { const d = c === '-' ? 4 : 1, g = ac.createGain(); g.connect(ac.destination); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .08); g.gain.setValueAtTime(.12, t + d - .1); g.gain.linearRampToValueAtTime(0, t + d);[165, 208].forEach(f => { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(g); o.start(t); o.stop(t + d); }); t += d + 1; } return (t - ac.currentTime) * 1000; }
let playing = 0; document.addEventListener('click', e => { const b = e.target.closest('[data-snd]'); if (b && !playing) { playing = 1; b.textContent = 'Spiller'; setTimeout(() => { playing = 0; b.textContent = '▶ Afspil'; }, horn(b.dataset.snd)); } });

/* ---------- Navigation ---------- */
const ROUTES = { emne: c => topic(+c), quiz: c => quiz(c), ov: practice, eksamen: examIntro, viger, nat, kurs: kursT, fart: fartT, kort: chart, kortspil: flash, om: about, motor, motorprove: motorIntro, fejlfind, tjek, luft, vedligehold, saeson, baad, bog, budget, kopi, apps, mere, vandet: mere, vhf, solo, solotjek, stav, nodkort, sejl, sejltjek, trim: trimtr, knob };
let cur = null;
/* Genveje øverst i lektioner med mindst fire afsnit, og en knap tilbage til dem, når man er rullet forbi */
const KORT = { 'Gør klar, før du går ind mellem broerne': 'Gør klar', 'Tricket, når du er alene': 'Alene', 'Vinden er ikke altid fra siden': 'Vind fra andre sider', 'Sådan ligger du godt': 'Lig godt', 'Skibet, der skal holde kurs og fart': 'Hold kurs og fart', 'Fra kompas til den kurs, du faktisk sejler': 'Omregn kurs', 'Intervaller fra instruktionsbøgerne': 'Intervaller' };
function genveje() {
  const H = [...app.querySelectorAll('article h3')]; if (H.length < 4) return;
  const blid = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', hop = x => { x.tabIndex = -1; x.focus({ preventScroll: true }); x.scrollIntoView({ behavior: blid }); };
  app.querySelector('article .meta').insertAdjacentHTML('afterend', `<nav class="gen" aria-label="Genveje i lektionen">${H.map((x, i) => `<button data-g="${i}">${KORT[x.textContent] || x.textContent}</button>`).join('')}</nav><button class="optil" hidden>Genveje</button>`);
  const nav = app.querySelector('.gen'), knap = app.querySelector('.optil');
  nav.querySelectorAll('button').forEach(b => b.onclick = () => hop(H[+b.dataset.g])); knap.onclick = () => { hop(nav); };
  if (window.IntersectionObserver) new IntersectionObserver(([e]) => { knap.hidden = e.isIntersecting || e.boundingClientRect.top > 0; }).observe(nav);
}
function route(h) {
  cur = location.hash; h = (h || location.hash).replace(/^#\/?/, ''); clearInterval(timer); const [r, a] = h.split(/[\/-]/); (ROUTES[r] || home)(a); top0();
  const n = +a, praksis = ['mere', 'vandet', 'apps', 'vhf', 'solo', 'solotjek', 'stav', 'nodkort', 'sejl', 'sejltjek', 'trim', 'knob'].includes(r) || (r === 'emne' || r === 'quiz') && n > 26 || r === 'quiz' && /^[rsp]mix$/.test(a) || r === 'luft' && n > 7;
  const bd = ['vedligehold', 'saeson', 'baad', 'bog', 'budget', 'kopi', 'motor', 'fejlfind', 'tjek', 'luft'].includes(r) || (r === 'emne' || r === 'quiz') && n > 12 || r === 'quiz' && /^[vm](mix|fejl)$/.test(a) || a === 'Motor';
  const g = praksis ? 'vandet' : bd ? 'vedligehold' : r === 'eksamen' || r === 'motorprove' ? 'eksamen' : r === 'om' ? 'om' : '';
  const op = r === 'emne' ? (n < 13 ? ['', 'teori'] : n < 20 ? ['motor', 'motor'] : n < 27 ? ['vedligehold', 'min båd'] : n < 31 ? ['vhf', 'VHF'] : n < 35 ? ['solo', 'sejl alene'] : n < 44 ? ['sejl', 'sejl og rig'] : ['vandet', 'På vandet']) : ['vhf', 'solo', 'sejl', 'apps'].includes(r) ? ['vandet', 'På vandet'] : r === 'motor' ? ['vedligehold', 'min båd'] : r === 'ov' ? ['', 'teori'] : r === 'motorprove' && !S.cur ? ['eksamen', 'prøver'] : null;
  if (op) (app.querySelector('article') || app).insertAdjacentHTML('afterbegin', `<p class="op"><a href="#/${op[0]}">Tilbage til ${op[1]}</a></p>`);
  if (r === 'emne') genveje();
  document.querySelectorAll('header nav a').forEach(x => x.getAttribute('href') === '#/' + g ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
}
/* Egen håndtering af links, så appen også virker inde i en ramme, hvor adressen ikke må ændres */
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#/"]'); if (!a) return; e.preventDefault(); const h = a.getAttribute('href'); try { history.pushState(null, '', '#' + (h.slice(2).replace('/', '-') || 'rute')); } catch (x) { } route(h); });
onpopstate = () => { if (location.hash !== cur) route(); };
route(); tick();
