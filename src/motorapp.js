/* ---------- Motorsporet: sider og trænere ---------- */
function motor() {
  const ex = S.exams.filter(x => x.m), last = ex[ex.length - 1], e = errs().filter(q => q.c > 12 && q.c < 20).length, row = (h, t, d) => `<a class="val" href="${h}"><b>${t}</b><span>${d}</span></a>`;
  app.innerHTML = `<section class="mhero"><div><h1>Kend din motor</h1><p>Fra filterskift og udluftning til fejlfinding til søs. Med de klassiske Volvo Penta- og Yanmar-dieselmotorer.</p><p class="knapper"><a class="btn" href="#/fejlfind">Motoren driller</a><a class="btn lys" href="#/emne/13">Begynd med lektionerne</a></p></div><div>${img('ill:motor')}</div></section>
  <h2>Lektioner</h2><section class="emner">${MTOP.map((t, i) => { const s = stat(i + 13); return `<a href="#/emne/${i + 13}"><b>${t.n}</b><span>${s.seen ? `${s.ok} af ${s.seen} rigtige i seneste svar` : 'Ingen svar endnu'}</span><div class="bar"><i style="width:${s.ok / s.n * 100}%"></i></div></a>`; }).join('')}</section>
  <h2>Ved motoren</h2><div class="valg">${row('#/fejlfind', 'Fejlfinder', 'Vælg problemet, og gå årsagerne igennem i rækkefølge')}${row('#/tjek', 'Tjeklister', 'Før start, efter sejlads, reservedele og vinter')}</div>
  <h2>Øv dig</h2><div class="valg">${row('#/quiz/mmix', 'Motorquiz', '15 spørgsmål fra alle motoremner')}${row('#/luft', 'Rigtig rækkefølge', 'Udluft MD11C, 2001-2003 og Yanmar, og skift impeller')}${e ? row('#/quiz/mfejl', 'Dine motorfejl', `${e} spørgsmål venter`) : ''}${row('#/kortspil/Motor', 'Flashkort', 'Motorens dele og røgens farver')}</div>
  <h2>Motorprøve</h2><p>${last ? `Seneste forsøg: <b class="${last.pass ? 'gr' : 'ro'}">${last.pass ? 'bestået' : 'ikke bestået'}</b> med ${last.ok} af 35 rigtige.` : '35 spørgsmål på 40 minutter. 28 rigtige for at bestå.'}</p><p><a class="btn" href="#/motorprove">Gå til motorprøven</a></p>
  <p class="note">Sporet hører til duelighedsbevis i motorpasning, som er et andet bevis end sejlads. Det kræves på fritidsbåde på mindst 15 meter med motor fra 100 til under 750 kW. Følg altid instruktionsbogen til din egen motor.</p>`;
}
function motorIntro() {
  if (S.cur) return exam(); const ex = S.exams.filter(x => x.m);
  app.innerHTML = `<section class="smal"><h1>Motorprøve</h1><ul class="krav"><li><b>35 spørgsmål</b> fra de 7 motoremner</li><li><b>28 rigtige</b> for at bestå</li><li><b>40 minutter</b> i alt</li></ul><p>Du får først svarene at se til sidst. Lukker du siden, kan du fortsætte bagefter, men uret går videre.</p><p><button class="btn" id="go">Start prøven</button></p>
  <p class="note">Formatet følger Danish Yacht Unions prøvekrav fra 2023. Andre udbydere kan gøre det anderledes. Til den rigtige prøve hører også en mundtlig og praktisk del ved en motor. Spørgsmålene her er ikke de officielle.</p>${ex.length ? `<h2>Tidligere forsøg</h2>${T(['Dato', 'Rigtige', 'Resultat'], ...ex.slice(-8).reverse().map(x => [new Date(x.t).toLocaleDateString('da-DK'), x.ok + ' af 35', x.pass ? 'Bestået' : 'Ikke bestået']))}` : ''}</section>`;
  $('#go').onclick = () => { const L = MTOP.flatMap((t, i) => mix(byC(i + 13)).slice(0, t.x)); S.cur = { m: 1, t: Date.now(), tempo: false, n: 0, L: L.map(q => ({ ...q, o: order(q), v: null, s: 0, f: 0 })) }; save(); exam(); };
}
const mhead = (t, p) => `<p><a href="#/motor">Tilbage til motor</a></p><h1>${t}</h1><p>${p}</p>`;
function fejlfind(a) {
  const f = FEJL[+a - 1];
  app.innerHTML = f ? `<section class="smal"><p><a href="#/fejlfind">Vælg et andet problem</a></p><h1>${f.n}</h1><aside class="krit"><b>Gør det først</b><p>${f.a}</p></aside><p>Gå listen igennem oppefra. De nemmeste og hyppigste årsager står øverst.</p><ol class="trin">${f.t.map(([q, h]) => `<li><b>${q}</b><br>${h}</li>`).join('')}</ol><p class="note">Er du i fare, så kald på VHF kanal 16 eller ring 112. Er du bare strandet, så kontakt din redningstjeneste i god tid.</p></section>`
    : `<section>${mhead('Hvad er der galt?', 'Vælg det, der passer bedst.')}<div class="valg">${FEJL.map((x, i) => `<a class="val" href="#/fejlfind/${i + 1}"><b>${x.n}</b><span>${x.t.length} ting at tjekke</span></a>`).join('')}</div></section>`;
}
function tjek() { lister(TJEK, '', mhead('Tjeklister', 'Sæt flueben undervejs. De bliver gemt i din browser.')); }
function saeson() { lister(VTJEK, 'v', '<p><a href="#/vedligehold">Tilbage til min båd</a></p><h1>Sæsonens tjeklister</h1><p>Sæt flueben undervejs. Ryd listen, når en ny sæson begynder.</p>'); }
function lister(TJEK, F, top) {
  S.tjek = S.tjek || {};
  app.innerHTML = `<section class="smal">${top}${TJEK.map((l, i) => `<h2>${l.n}</h2>${l.t.map((x, j) => `<label class="chk"><input type="checkbox" data-t="${F}${i}-${j}" ${S.tjek[F + i + '-' + j] ? 'checked' : ''}> ${x}</label>`).join('')}<button class="btn lys" data-ryd="${F}${i}">Ryd listen</button>`).join('')}</section>`;
  document.querySelectorAll('[data-t]').forEach(b => b.onchange = () => { if (b.checked) S.tjek[b.dataset.t] = 1; else delete S.tjek[b.dataset.t]; S.usikret = 1; save(); });
  document.querySelectorAll('[data-ryd]').forEach(b => b.onclick = () => { document.querySelectorAll(`[data-t^="${b.dataset.ryd}-"]`).forEach(x => { x.checked = false; delete S.tjek[x.dataset.t]; }); save(); });
}
function luft(a) {
  const r = RAEKKE[+a - 1];
  if (!r) { app.innerHTML = `<section>${mhead('Rigtig rækkefølge', 'Vælg en opgave, og tryk på trinnene i den rækkefølge, du ville gøre dem.')}<div class="valg">${RAEKKE.map((x, i) => `<a class="val" href="#/luft/${i + 1}"><b>${x.n}</b><span>${x.t.length} trin</span></a>`).join('')}</div></section>`; return; }
  let n = 0, miss = 0;
  app.innerHTML = `<section class="smal"><p><a href="#/luft">Vælg en anden opgave</a></p><h1>${r.n}</h1><p>Hvad gør du først? Tryk på trinnene i rækkefølge.</p><ol class="trin" id="lagt"></ol><div class="opts">${mix(r.t.map((x, i) => i)).map(i => `<button class="opt" data-i="${i}"><span>${r.t[i]}</span></button>`).join('')}</div><div id="fb" aria-live="polite"></div></section>`;
  document.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    if (+b.dataset.i !== n) { miss++; b.classList.add('nej'); $('#fb').innerHTML = '<div class="svar nej"><b>Ikke endnu</b><div>Der er noget andet, der skal gøres før.</div></div>'; setTimeout(() => b.classList.remove('nej'), 900); return; }
    n++; $('#lagt').insertAdjacentHTML('beforeend', `<li>${b.textContent}</li>`); b.remove(); $('#fb').innerHTML = '';
    if (n === r.t.length) { $('#fb').innerHTML = `<div class="svar ok"><b>${miss ? 'Færdig' : 'Perfekt'}</b><div>${miss ? `Alle trin er på plads. Du havde ${miss} forkerte tryk undervejs.` : 'Alle trin i rigtig rækkefølge uden fejl.'}</div></div><p class="knapper"><button class="btn" id="ig">Prøv igen</button><a class="btn lys" href="#/luft">Vælg en anden</a></p>`; $('#ig').onclick = () => luft(a); }
  });
}
