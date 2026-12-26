/* Illustrationer: alt tegnes som SVG. img('nøgle') giver en færdig tegning. */
const C = { g: '#0b8f4d', r: '#c8242c', y: '#f2c200', k: '#17202a', w: '#ffffff', b: '#1f5fae', ink: '#14283c', mag: '#a81e6f', sea: '#a9d3e3', sea2: '#7fbad0', land: '#efdca0', night: '#071521' };
const svg = (w, h, body, bg) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Illustration">${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ''}${body}</svg>`;
const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 13}" text-anchor="${o.a || 'middle'}" fill="${o.f || C.ink}" font-weight="${o.w || 400}">${s}</text>`;
const line = (x1, y1, x2, y2, c = C.ink, w = 2, d = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${d ? `stroke-dasharray="${d}"` : ''}/>`;
const circ = (x, y, r, f, st = 'none', sw = 1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${st}" stroke-width="${sw}"/>`;
const rad = d => d * Math.PI / 180;
/* kompasretning til skærmkoordinater: 0° er op, 90° er til højre */
const pol = (x, y, d, r) => [x + Math.sin(rad(d)) * r, y - Math.cos(rad(d)) * r];
function arrow(x1, y1, x2, y2, c = C.ink, w = 2.5, d = '') {
  const a = Math.atan2(y2 - y1, x2 - x1), s = 6 + w * 1.6;
  const p = q => `${x2 - s * Math.cos(a + q)},${y2 - s * Math.sin(a + q)}`;
  return line(x1, y1, x2 - Math.cos(a) * s * .6, y2 - Math.sin(a) * s * .6, c, w, d) + `<polygon points="${x2},${y2} ${p(.45)} ${p(-.45)}" fill="${c}"/>`;
}
function sector(x, y, r, a1, a2, f, op = 1) {
  const [p, q] = pol(x, y, a1, r), [s, t] = pol(x, y, a2, r);
  return `<path d="M${x} ${y}L${p} ${q}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${s} ${t}Z" fill="${f}" opacity="${op}"/>`;
}

/* ---------- Sømærker ---------- */
const BUOY = {
  stb: { n: 'Grøn sideafmærkning', b: ['g'], f: 'cone', t: ['up:g'], l: 'g', kar: 'Fl.G.3s', p: [.5, 2.5] },
  bag: { n: 'Rød sideafmærkning', b: ['r'], f: 'can', t: ['can:r'], l: 'r', kar: 'Fl.R.3s', p: [.5, 2.5] },
  skg: { n: 'Grønt skillepunkt: hovedløbet er om bagbord', b: ['g', 'r', 'g'], f: 'cone', t: ['up:g'], l: 'g', kar: 'Fl(2+1)G.10s', p: [.5, .5, .5, 2.5, .5, 5.5] },
  skr: { n: 'Rødt skillepunkt: hovedløbet er om styrbord', b: ['r', 'g', 'r'], f: 'can', t: ['can:r'], l: 'r', kar: 'Fl(2+1)R.10s', p: [.5, .5, .5, 2.5, .5, 5.5] },
  nord: { n: 'Nordkardinal', b: ['k', 'y'], f: 'spar', t: ['up:k', 'up:k'], l: 'w', kar: 'Q', p: [.3, .7] },
  ost: { n: 'Østkardinal', b: ['k', 'y', 'k'], f: 'spar', t: ['up:k', 'dn:k'], l: 'w', kar: 'Q(3)10s', p: [.3, .7, .3, .7, .3, 7.7] },
  syd: { n: 'Sydkardinal', b: ['y', 'k'], f: 'spar', t: ['dn:k', 'dn:k'], l: 'w', kar: 'Q(6)+LFl.15s', p: [.3, .7, .3, .7, .3, .7, .3, .7, .3, .7, .3, .7, 2, 7] },
  vest: { n: 'Vestkardinal', b: ['y', 'k', 'y'], f: 'spar', t: ['dn:k', 'up:k'], l: 'w', kar: 'Q(9)15s', p: [.3, .7, .3, .7, .3, .7, .3, .7, .3, .7, .3, .7, .3, .7, .3, .7, .3, 6.7] },
  fare: { n: 'Isoleret fareafmærkning', b: ['k', 'r', 'k'], f: 'spar', t: ['ball:k', 'ball:k'], l: 'w', kar: 'Fl(2)5s', p: [.5, .5, .5, 3.5] },
  midt: { n: 'Midtfarvandsafmærkning', b: ['r', 'w'], v: 1, f: 'spar', t: ['ball:r'], l: 'w', kar: 'Iso.4s', p: [2, 2] },
  spec: { n: 'Specialafmærkning', b: ['y'], f: 'spar', t: ['x:y'], l: 'y', kar: 'Fl.Y.5s', p: [.5, 4.5] },
  vrag: { n: 'Vragafmærkning (nyt vrag)', b: ['b', 'y'], v: 1, f: 'spar', t: ['plus:y'], l: 'by', kar: 'Al.Fl.Bu.Y.3s', p: [1, .5] }
};
function topmark(k, x, y, s = 9) {
  const [t, c0] = k.split(':'), c = C[c0], st = `fill="${c}" stroke="${C.ink}" stroke-width=".8"`;
  if (t === 'up') return `<polygon points="${x},${y - s} ${x + s},${y + s * .8} ${x - s},${y + s * .8}" ${st}/>`;
  if (t === 'dn') return `<polygon points="${x},${y + s * .8} ${x + s},${y - s} ${x - s},${y - s}" ${st}/>`;
  if (t === 'ball') return `<circle cx="${x}" cy="${y}" r="${s * .85}" ${st}/>`;
  if (t === 'can') return `<rect x="${x - s * .75}" y="${y - s}" width="${s * 1.5}" height="${s * 1.9}" ${st}/>`;
  const r = t === 'x' ? 45 : 0;
  return `<g transform="rotate(${r} ${x} ${y})"><path d="M${x - 2.5} ${y - s}h5v${s - 2.5}h${s - 2.5}v5h-${s - 2.5}v${s - 2.5}h-5v-${s - 2.5}h-${s - 2.5}v-5h${s - 2.5}z" ${st}/></g>`;
}
function buoyAt(k, x, y) {
  const B = BUOY[k], id = 'c' + Math.random().toString(36).slice(2, 8), H = 92, top = y - H;
  const shape = B.f === 'cone' ? `M${x - 24} ${y}L${x - 5} ${top}h10L${x + 24} ${y}z` : B.f === 'can' ? `M${x - 19} ${y}V${top + 12}h38V${y}z` : `M${x - 15} ${y}L${x - 7} ${top}h14L${x + 15} ${y}z`;
  let bands = '';
  if (B.v) for (let i = 0; i < 6; i++) bands += `<rect x="${x - 18 + i * 6}" y="${top}" width="6.2" height="${H}" fill="${C[B.b[i % 2]]}"/>`;
  else B.b.forEach((c, i) => bands += `<rect x="${x - 26}" y="${top + i * H / B.b.length}" width="52" height="${H / B.b.length + .5}" fill="${C[c]}"/>`);
  const base = B.f === 'can' ? top + 12 : top; let t = '';
  B.t.forEach((m, i) => t += topmark(m, x, base - 14 - (B.t.length - 1 - i) * 21));
  return `<clipPath id="${id}"><path d="${shape}"/></clipPath>${line(x, base, x, base - 14 - (B.t.length - 1) * 21, C.ink, 2)}<g clip-path="url(#${id})">${bands}</g><path d="${shape}" fill="none" stroke="${C.ink}" stroke-width="1.2"/>${t}`;
}
const waves = (y, w, h, c = C.sea) => { let d = `M0 ${y}`; for (let x = 0; x < w; x += 24) d += 'q6 -5 12 0t12 0'; return `<path d="${d}V${h}H0z" fill="${c}"/>`; };
const buoy = k => svg(160, 190, buoyAt(k, 80, 160) + waves(156, 160, 190), '#eef6f9');
function buoyNight(k) {
  const B = BUOY[k], col = { g: '#2dff8f', r: '#ff4545', w: '#fff', y: '#ffd21f' };
  const l = (c, p, d) => `<g class="blk" data-p="${p.join()}" ${d ? `data-d="${d}"` : ''}>${circ(80, 70, 26, c)}</g>`.replace('/><', '/><').replace('<circle', '<circle opacity=".25"') + `<g class="blk" data-p="${p.join()}" ${d ? `data-d="${d}"` : ''}>${circ(80, 70, 7, c)}<rect x="78" y="126" width="4" height="34" fill="${c}" opacity=".35"/></g>`;
  const s = B.l === 'by' ? l('#4d9dff', [1, 2]) + l(col.y, [1, 2], 1.5) : l(col[B.l], B.p);
  return svg(160, 190, `<rect y="120" width="160" height="70" fill="#0c2233"/>` + s, C.night);
}

/* ---------- Skibslys ---------- */
const m = (x, h) => ({ c: 'w', t: 'm', x, h }), o = (c, x, h) => ({ c, t: 'o', x, h });
const side = { t: 's', x: .45, h: 38 }, stern = { c: 'w', t: 'a', x: -.95, h: 30 };
const SHIP = {
  motorstor: { n: 'Maskindrevet skib på 50 meter eller mere', l: [m(.45, 78), m(-.35, 112), side, stern], d: 'To toplys, det agterste højest, plus sidelys og agterlys.' },
  motor: { n: 'Maskindrevet skib under 50 meter', l: [m(.2, 90), side, stern], d: 'Ét toplys, sidelys og agterlys.' },
  sejl: { n: 'Sejlskib', sail: 1, l: [side, stern], d: 'Kun sidelys og agterlys. Et sejlskib har intet hvidt toplys.' },
  sejltop: { n: 'Sejlskib med de frivillige lys i mastetoppen', sail: 1, l: [o('r', 0, 128), o('g', 0, 112), side, stern], d: 'Rødt over grønt rundtlysende er frivilligt for sejlskibe. Husk: rød over grøn, sejler i måneskin.' },
  slaeb: { n: 'Slæbebåd, slæb på højst 200 meter', l: [m(.2, 104), m(.2, 86), side, stern, { c: 'y', t: 'a', x: -.95, h: 48 }], d: 'To toplys lodret over hinanden. Agter er der gult slæbelys over agterlyset.' },
  slaeb200: { n: 'Slæbebåd, slæb over 200 meter', l: [m(.2, 118), m(.2, 100), m(.2, 82), side, stern, { c: 'y', t: 'a', x: -.95, h: 48 }], d: 'Tre toplys lodret viser, at slæbet er længere end 200 meter.' },
  trawl: { n: 'Fiskeskib, der trawler', l: [o('g', 0, 118), o('w', 0, 98), side, stern], d: 'Grønt over hvidt rundtlysende er trawler, her med fart gennem vandet.' },
  fisk: { n: 'Fiskeskib, der fisker med andet end trawl', l: [o('r', 0, 118), o('w', 0, 98), side, stern], d: 'Rødt over hvidt rundtlysende er fiskeri med fx garn eller liner.' },
  nuc: { n: 'Skib, der ikke er under kommando, med fart gennem vandet', l: [o('r', 0, 118), o('r', 0, 98), side, stern], d: 'To røde rundtlysende. Sidelys og agterlys vises kun, når skibet gør fart gennem vandet.' },
  ram: { n: 'Skib med begrænset evne til at manøvrere', l: [o('r', -.1, 122), o('w', -.1, 105), o('r', -.1, 88), m(.45, 80), side, stern], d: 'Rød, hvid, rød lodret. Når det gør fart, vises også toplys, sidelys og agterlys.' },
  dybgang: { n: 'Skib, der er hæmmet af sin dybgang', l: [o('r', -.1, 122), o('r', -.1, 105), o('r', -.1, 88), m(.45, 78), m(-.45, 112), side, stern], d: 'Tre røde rundtlysende lodret ud over de almindelige lys.' },
  anker: { n: 'Skib til ankers, under 50 meter', l: [o('w', .3, 80)], d: 'Ét hvidt rundtlysende lys, hvor det bedst ses.' },
  ankerstor: { n: 'Skib til ankers, 50 meter eller mere', l: [o('w', .7, 104), o('w', -.8, 62)], d: 'Hvidt lys for og et lavere hvidt lys agter. Det er omvendt af toplysene, hvor det agterste er højest.' },
  grund: { n: 'Skib på grund, under 50 meter', l: [o('r', 0, 118), o('r', 0, 98), o('w', .7, 78)], d: 'Ankerlys plus to røde rundtlysende lodret.' },
  lods: { n: 'Lodsfartøj i tjeneste', l: [o('w', 0, 112), o('r', 0, 94), side, stern], d: 'Hvidt over rødt. Husk: hvid hue, rød næse.' },
  mine: { n: 'Minerydningsfartøj', l: [o('g', 0, 122), o('g', .22, 98), o('g', -.22, 98), m(.5, 82), side, stern], d: 'Tre grønne rundtlysende. Hold mindst 1000 meters afstand.' }
};
const LC = { w: '#fffbe8', r: '#ff3b3b', g: '#25f28a', y: '#ffc62e' };
/* view: s = du ser styrbords side, p = bagbords side, f = forfra, a = agterfra */
function lights(k, view, reveal) {
  const S = SHIP[k], W = 320, sea = 168, cx = 160, D = view === 's' ? 1 : view === 'p' ? -1 : 0;
  let hull = '', dots = '';
  const mast = S.sail ? 128 : 124;
  if (D) {
    const X = v => cx + v * 100 * D;
    hull = `<path d="M${X(-1)} ${sea - 26}L${X(-.92)} ${sea}H${X(.82)}L${X(1.08)} ${sea - 32}z"/>` + (S.sail ? `<path d="M${X(0)} ${sea - 34}V${sea - mast}L${X(-.75)} ${sea - 38}z"/><path d="M${X(.05)} ${sea - 34}V${sea - 118}L${X(.95)} ${sea - 34}z"/>` : `<path d="M${X(-.7)} ${sea - 26}V${sea - 58}H${X(-.2)}V${sea - 28}z"/>`) + `<path d="M${cx - 1} ${sea - 28}V${sea - mast}h2V${sea - 28}z"/>`;
  } else hull = `<path d="M${cx - 34} ${sea - 30}Q${cx - 28} ${sea} ${cx} ${sea}Q${cx + 28} ${sea} ${cx + 34} ${sea - 30}z"/>` + (S.sail ? `<path d="M${cx} ${sea - mast}L${cx + 26} ${sea - 34}H${cx - 6}z"/>` : `<path d="M${cx - 22} ${sea - 28}v-26h44v26z"/>`) + `<path d="M${cx - 1} ${sea - 28}V${sea - mast}h2V${sea - 28}z"/>`;
  const dot = (x, y, c) => { dots += `<circle cx="${x}" cy="${y}" r="13" fill="${LC[c]}" opacity=".22"/><circle cx="${x}" cy="${y}" r="4.6" fill="${LC[c]}"/><rect x="${x - 1.5}" y="${sea + 4}" width="3" height="${20}" fill="${LC[c]}" opacity=".3"/>`; };
  S.l.forEach(l => {
    const x = D ? cx + l.x * 100 * D : cx + (l.t === 'o' && k === 'mine' ? l.x * 100 : 0), y = sea - l.h;
    if (l.t === 's') { if (view === 's') dot(x, y, 'g'); if (view === 'p') dot(x, y, 'r'); if (view === 'f') { dot(cx - 24, y, 'g'); dot(cx + 24, y, 'r'); } }
    else if (l.t === 'm') { if (view !== 'a') dot(x, y, l.c); }
    else if (l.t === 'a') { if (view === 'a') dot(x, y, l.c); }
    else dot(x, y, l.c);
  });
  return svg(W, 200, `<rect y="${sea}" width="${W}" height="32" fill="#0c2233"/><g fill="#33506a" opacity="${reveal ? .85 : 0}">${hull}</g>${dots}`, C.night);
}

/* ---------- Signalfigurer ---------- */
const FIG = {
  anker: ['Skib til ankers', ['ball']], nuc: ['Skib, der ikke er under kommando', ['ball', 'ball']],
  grund: ['Skib på grund', ['ball', 'ball', 'ball']], ram: ['Skib med begrænset evne til at manøvrere', ['ball', 'dia', 'ball']],
  dybgang: ['Skib, der er hæmmet af sin dybgang', ['can']], fisk: ['Skib, der fisker', ['dn', 'up0']],
  slaeb: ['Slæb på over 200 meter', ['dia']], motorsejler: ['Sejlskib, der også bruger motor', ['dn']],
  mine: ['Minerydningsfartøj', ['mine']]
};
function figure(k) {
  const F = FIG[k], s = 11; let g = '', y = 74 - (F[1].length - 1) * 27 / 2;
  const sail = k === 'motorsejler', X = 160;
  F[1].forEach(t => {
    if (t === 'ball') g += circ(X, y, 11, '#111');
    if (t === 'dia') g += `<polygon points="${X},${y - 14} ${X + 11},${y} ${X},${y + 14} ${X - 11},${y}" fill="#111"/>`;
    if (t === 'can') g += `<rect x="${X - 10}" y="${y - 17}" width="20" height="34" fill="#111"/>`;
    if (t === 'dn') g += `<polygon points="${X - s},${y - s} ${X + s},${y - s} ${X},${y + s}" fill="#111"/>`;
    if (t === 'up0') g += `<polygon points="${X - s},${y + 6} ${X + s},${y + 6} ${X},${y - 16}" fill="#111"/>`;
    if (t === 'mine') g += circ(X, y - 24, 10, '#111') + circ(X - 30, y + 4, 10, '#111') + circ(X + 30, y + 4, 10, '#111') + line(X - 30, y - 6, X + 30, y - 6);
    y += 27;
  });
  const hull = `<path d="M60 142L68 172H238L266 134L200 142z" fill="#44566a"/>` + (sail ? `<path d="M118 138V22L66 134z" fill="#fff" stroke="${C.ink}"/><path d="M122 138V30L176 138z" fill="#fff" stroke="${C.ink}" opacity=".9"/>` : `<rect x="82" y="112" width="50" height="30" fill="#e9eef2" stroke="${C.ink}"/>`);
  const mast = sail ? line(122, 30, 232, 138, C.ink, 1) : line(X, 24, X, 142, C.ink, 2);
  if (sail) g = `<g transform="translate(36 14)">${g}</g>`;
  return svg(320, 200, hull + mast + g + waves(168, 330, 200), '#eef6f9');
}

/* ---------- Mødesituationer set oppefra ---------- */
function boat(x, y, h, type, lab, col, wind) {
  const c = col || '#fff'; let b = `<path d="M0 -26C11 -12 12 6 9 24H-9C-12 6 -11 -12 0 -26z" fill="${c}" stroke="${C.ink}" stroke-width="1.8"/>`;
  if (type === 'sejl') {
    let r = ((wind - h) % 360 + 540) % 360 - 180; const lee = r >= 0 ? -1 : 1, ang = Math.max(12, Math.min(80, Math.abs(r) * .5));
    const [bx, by] = [Math.sin(rad(ang)) * 32 * lee, Math.cos(rad(ang)) * 32];
    b += `<path d="M0 -8Q${bx * .5 + lee * 9} ${-8 + by * .45} ${bx} ${-8 + by}" fill="none" stroke="${C.mag}" stroke-width="4" stroke-linecap="round"/>`;
  } else if (type === 'motor') b += `<rect x="-5" y="-6" width="10" height="13" rx="2" fill="${C.ink}"/>`;
  else if (type === 'fisk') b += `<rect x="-5" y="-12" width="10" height="9" fill="${C.ink}"/><path d="M-7 24L-15 56H15L7 24" fill="none" stroke="${C.ink}" stroke-width="1.3" stroke-dasharray="3 3"/>`;
  else if (type === 'nuc') b += circ(0, -5, 5, '#111') + circ(0, 9, 5, '#111');
  const [lx, ly] = [x + Math.cos(rad(h)) * 32, y + Math.sin(rad(h)) * 32], [a1, a2] = pol(x, y, h, 32), [b1, b2] = pol(x, y, h, 62);
  return arrow(a1, a2, b1, b2, C.ink, 1.6, '4 4') + `<g transform="translate(${x} ${y}) rotate(${h})">${b}</g>` + circ(lx, ly, 11, C.ink) + txt(lx, ly + 5, lab, { f: '#fff', w: 700, s: 14 });
}
/* a, b: [type, kurs, afstand til mødepunkt, sideforskydning] */
const MEET = {
  kryds: { a: ['motor', 0, 88], b: ['motor', 270, 88], v: 'A', e: 'To maskindrevne skibe på skærende kurser: Den, der har den anden om styrbord, viger. A har B på sin styrbords side.' },
  modsat: { a: ['motor', 0, 88], b: ['motor', 180, 88], v: 'begge', e: 'To maskindrevne skibe på modsatte kurser: Begge drejer til styrbord, så de passerer bagbord mod bagbord.' },
  indhent: { a: ['motor', 0, 92, 0], b: ['motor', 0, 0, 0], v: 'A', e: 'Den, der indhenter, viger altid. A kommer op agterfra.' },
  sejlindhent: { a: ['sejl', 0, 92, 0], b: ['motor', 0, 0, 0], w: 270, v: 'A', e: 'Indhentningsreglen gælder også for sejlskibe. A er et sejlskib, men indhenter B og viger derfor.' },
  halse: { a: ['sejl', 45, 92], b: ['sejl', 315, 92], w: 0, v: 'A', e: 'Vind fra hver sin side: Skibet på bagbord halse viger. A har vinden ind om bagbord.' },
  luv: { a: ['sejl', 270, 92], b: ['sejl', 315, 92], w: 0, v: 'A', e: 'Samme halse: Luv viger for læ. A ligger nærmest vinden og viger.' },
  halse2: { a: ['sejl', 90, 92], b: ['sejl', 300, 92], w: 0, v: 'A', e: 'Vind fra hver sin side: A har vinden ind om bagbord (bagbord halse) og viger for B på styrbord halse.' },
  motorsejl: { a: ['motor', 90, 90], b: ['sejl', 0, 90], w: 290, v: 'A', e: 'Et maskindrevet skib viger for et sejlskib, når ingen af dem indhenter den anden.' },
  motorsejl2: { a: ['motor', 270, 90], b: ['sejl', 0, 90], w: 60, v: 'A', e: 'Motorbåden viger for sejlskibet. Det betyder ikke noget, at A kommer fra B’s styrbords side.' },
  fiskesejl: { a: ['sejl', 90, 92], b: ['fisk', 0, 88], w: 0, v: 'A', e: 'Et sejlskib viger for et skib, der fisker med redskaber, som begrænser dets manøvreevne.' },
  fiskmotor: { a: ['motor', 0, 92], b: ['fisk', 90, 92], v: 'A', e: 'Et maskindrevet skib viger for et fiskende skib, også når det fiskende skib kommer fra bagbord.' },
  nucsejl: { a: ['sejl', 45, 92], b: ['nuc', 270, 84], w: 315, v: 'A', e: 'B viser to sorte kugler: ikke under kommando. Alle andre viger for det, også sejlskibe.' }
};
function meet(k, rot = 0, swap = false) {
  const M = MEET[k], cx = 170, cy = 160, L = swap ? { a: 'B', b: 'A' } : { a: 'A', b: 'B' }; let g = '';
  ['a', 'b'].forEach(q => {
    const [t, h, d] = M[q], H = h + rot; let [x, y] = pol(cx, cy, H + 180, d);
    g += boat(x, y, H, t, L[q], q === 'a' ? '#fff' : '#ffe9a8', M.w === undefined ? 0 : M.w + rot);
  });
  if (M.w !== undefined) {
    const W = M.w + rot, [x1, y1] = [36, 38], [p, q] = pol(x1, y1, W, 20), [s, t] = pol(x1, y1, W + 180, 20);
    g += `<rect x="4" y="4" width="64" height="82" rx="4" fill="#fff" opacity=".75"/>` + arrow(p, q, s, t, C.b, 4) + txt(36, 79, 'Vind', { s: 13, w: 700, f: C.b });
  }
  return svg(340, 320, g, '#cfe6ef');
}

/* ---------- Øvrige tegninger ---------- */
const ILL = {
  lysvinkler: () => {
    const x = 170, y = 150;
    const p = (cx, t, s, c, l) => sector(cx, y, 62, s[0], s[1], c, .85) + `<path d="M${cx} ${y - 24}q9 14 7 40h-14q-2 -26 7 -40z" fill="#fff" stroke="${C.ink}"/>` + txt(cx, 240, t, { w: 700 }) + txt(cx, 258, l);
    return svg(660, 270, p(90, 'Toplys', [-112.5, 112.5], '#fff3b0', '225°') + sector(250, y, 62, 0, 112.5, C.g, .8) + p(250, 'Sidelys', [-112.5, 0], C.r, '112,5° til hver side') + p(410, 'Agterlys', [112.5, 247.5], '#fff3b0', '135°') + p(570, 'Rundtlysende', [0, 359.9], '#fff3b0', '360°') + txt(330, 34, 'Lysvinkler set oppefra, stævnen peger op', { s: 15 }), '#dfeef4');
  },
  indhentning: () => svg(360, 300, sector(180, 140, 120, 112.5, 247.5, C.mag, .22) + sector(180, 140, 120, -112.5, 0, C.r, .25) + sector(180, 140, 120, 0, 112.5, C.g, .25) + boat(180, 140, 0, 'motor', '', '#fff').replace(/<circle[^>]*r="11"[^>]*>/, '') + txt(180, 236, 'Indhentning', { w: 700, f: C.mag }) + txt(180, 254, 'mere end 22,5° agten for tværs', { f: C.mag }) + txt(110, 60, 'Bagbord') + txt(252, 60, 'Styrbord'), '#dfeef4'),
  kurser: () => {
    const x = 170, y = 262, L = [[-26, 'Beholden kurs (bk)', C.g], [2, 'Retvisende nord', C.ink]];
    let g = arrow(x, y, ...pol(x, y, 0, 220), C.ink, 2) + arrow(x, y, ...pol(x, y, 10, 205), C.mag, 2) + arrow(x, y, ...pol(x, y, 18, 185), C.b, 2, '6 4') + arrow(x, y, ...pol(x, y, 62, 215), C.ink, 4) + arrow(x, y, ...pol(x, y, 76, 215), C.g, 3);
    g += txt(150, 34, 'Retvisende nord', { a: 'end' }) + txt(214, 52, 'Misvisende nord', { a: 'start', f: C.mag }) + txt(234, 80, 'Kompassets nord', { a: 'start', f: C.b }) + txt(370, 160, 'Styret retning', { a: 'start', w: 700 }) + txt(386, 212, 'Beholden kurs', { a: 'start', w: 700, f: C.g }) + txt(300, 128, 'vind og strøm', { a: 'start', s: 12 }).replace('300', '300').replace('128', '266').replace('vind og', 'forskellen er vind og');
    return svg(520, 290, g, '#eef6f9');
  },
  kompas: () => {
    let g = ''; for (let i = 0; i < 360; i += 5) { const a = pol(180, 180, i, 150), b = pol(180, 180, i, i % 10 ? 143 : 136); g += line(...a, ...b, C.mag, i % 30 ? 1 : 2); }
    for (let i = 0; i < 360; i += 30) { const p = pol(180, 180, i, 122); g += txt(p[0], p[1] + 5, String(i).padStart(3, '0')); }
    ['N', 'NØ', 'Ø', 'SØ', 'S', 'SV', 'V', 'NV'].forEach((t, i) => { const p = pol(180, 180, i * 45, 86); g += txt(p[0], p[1] + 6, t, { w: 700, s: i % 2 ? 14 : 20, f: C.mag }); });
    for (let i = 0; i < 8; i++) { const a = pol(180, 180, i * 45, i % 2 ? 42 : 66), b = pol(180, 180, i * 45 + 22.5, 14), c = pol(180, 180, i * 45 - 22.5, 14); g += `<polygon points="180,180 ${b} ${a}" fill="${C.mag}"/><polygon points="180,180 ${c} ${a}" fill="#fff" stroke="${C.mag}"/>`; }
    return svg(360, 360, circ(180, 180, 152, '#fff', C.mag, 2) + g, '#dfeef4');
  },
  gradnet: () => {
    let g = circ(170, 160, 130, '#cfe6ef', C.ink, 2);
    [-90, -45, 45].forEach(y => { const r = Math.sqrt(130 * 130 - y * y); if (Math.abs(y) < 90) g += `<path d="M${170 - r} ${160 + y}Q170 ${160 + y + 26} ${170 + r} ${160 + y}" fill="none" stroke="${C.b}" stroke-width="1.5"/>`; });
    g += `<path d="M40 160Q170 194 300 160" fill="none" stroke="${C.r}" stroke-width="3"/>`;
    [30, 75, 105].forEach(r => g += `<path d="M170 30A${r} 130 0 0 1 170 290M170 30A${r} 130 0 0 0 170 290" fill="none" stroke="${C.mag}" stroke-width="1.3"/>`);
    return svg(520, 320, g + txt(318, 176, 'Ækvator, 0° bredde', { a: 'start', f: C.r, w: 700 }) + txt(318, 100, 'Breddecirkler: nord eller syd', { a: 'start', f: C.b }) + txt(318, 240, 'Længdekredse: øst eller vest', { a: 'start', f: C.mag }) + txt(318, 258, 'fra 0° gennem Greenwich', { a: 'start', f: C.mag }), '#eef6f9');
  },
  krydspejling: () => {
    const P = [270, 190]; let g = `<path d="M0 0H520V46Q400 70 330 40T150 60T0 40z" fill="${C.land}" stroke="${C.ink}"/><path d="M0 40Q60 120 40 230V300H0z" fill="${C.land}" stroke="${C.ink}"/>`;
    g += line(330, 42, 258, 218, C.mag, 2) + line(48, 160, 330, 198, C.mag, 2) + circ(330, 42, 7, C.y, C.ink) + circ(46, 160, 7, C.y, C.ink) + circ(...P, 9, 'none', C.ink, 2.5) + circ(...P, 2.5, C.ink);
    return svg(520, 300, g + txt(346, 34, 'Fyr', { a: 'start', w: 700 }) + txt(8, 146, 'Kirke', { a: 'start', w: 700 }) + txt(290, 236, 'Her er du: to stedlinjer krydser', { a: 'start' }) + txt(424, 110, 'Bedst tæt på 90° mellem linjerne', { s: 13 }), '#e8f4f8');
  },
  dobbelt: () => svg(520, 260, `<path d="M0 0H520V40Q300 62 0 40z" fill="${C.land}" stroke="${C.ink}"/>` + line(40, 210, 490, 210, C.ink, 1.5, '6 5') + line(160, 210, 330, 48, C.mag, 2) + line(330, 210, 330, 48, C.mag, 2) + circ(330, 46, 8, C.y, C.ink) + boat(160, 210, 90, 'motor', '1') + boat(330, 210, 90, 'motor', '2') + txt(200, 188, '45°', { a: 'start', w: 700, f: C.mag }) + txt(340, 188, '90°', { a: 'start', w: 700, f: C.mag }) + txt(344, 124, 'samme afstand', { a: 'start' }) + txt(236, 250, 'udsejlet distance 1 til 2').replace('236', '245'), '#e8f4f8'),
  stromtrekant: () => svg(520, 270, arrow(50, 220, 330, 70, C.ink, 3) + arrow(330, 70, 430, 130, C.b, 3) + arrow(50, 220, 430, 130, C.g, 4) + txt(130, 100, 'Kurs og fart gennem vandet', { w: 700 }) + txt(396, 84, 'Strøm', { a: 'start', f: C.b, w: 700 }) + txt(280, 208, 'Beholden kurs og fart over grunden', { f: C.g, w: 700 }), '#eef6f9'),
  mob: () => svg(520, 270, `<path d="M60 220H300C420 220 440 90 330 80C270 74 236 112 230 160" fill="none" stroke="${C.ink}" stroke-width="2" stroke-dasharray="7 5"/>` + arrow(231, 150, 229, 190, C.ink, 2) + circ(226, 212, 12, '#ff8a1f', C.ink) + circ(226, 212, 5, '#e8eef2') + boat(110, 220, 90, 'motor', '1') + boat(384, 130, 330, 'motor', '2') + txt(128, 257, 'Råb, peg og kast redningskrans', { a: 'start' }) + txt(398, 220, 'Vend rundt', { a: 'start' }) + txt(130, 110, 'Kom langsomt op mod vinden,') + txt(130, 128, 'motor i frigear ved personen') + arrow(490, 20, 490, 66, C.b, 4) + txt(478, 48, 'Vind', { a: 'end', f: C.b, w: 700 }), '#cfe6ef'),
  brand: () => svg(420, 260, `<polygon points="210,30 370,220 50,220" fill="#ffd9a0" stroke="${C.ink}" stroke-width="3"/><path d="M210 92c34 36 42 60 30 84c-10 20 -50 20 -60 0c-10 -22 8 -34 12 -52c10 8 14 14 14 22c8 -14 10 -30 4 -54z" fill="${C.r}"/><path d="M210 140c12 16 16 28 10 38c-6 10 -20 8 -24 -2c-4 -12 10 -18 14 -36z" fill="${C.y}"/>` + txt(100, 110, 'Varme', { w: 700, s: 18 }) + txt(322, 110, 'Ilt', { w: 700, s: 18 }) + txt(210, 246, 'Brændbart stof', { w: 700, s: 18 }), '#fbf6e8'),
  zoner: () => svg(620, 220, `<path d="M0 0H90Q120 60 84 120T100 220H0z" fill="${C.land}" stroke="${C.ink}"/><rect x="92" width="150" height="220" fill="${C.r}" opacity=".18"/><rect x="242" width="230" height="220" fill="${C.y}" opacity=".25"/><path d="M0 0H90Q120 60 84 120T100 220H0z" fill="${C.land}" stroke="${C.ink}"/>` + line(242, 0, 242, 220, C.ink, 1.5, '6 5') + line(472, 0, 472, 220, C.ink, 1.5, '6 5') + txt(44, 110, 'Kyst', { w: 700 }) + txt(236, 208, '2 sømil', { a: 'end', w: 700 }) + txt(466, 208, '12 sømil', { a: 'end', w: 700 }) + ['Ingen toilet-', 'tømning'].map((t, i) => txt(172, 80 + i * 18, t)).join('') + ['Kun både uden krav', 'om holdingtank'].map((t, i) => txt(357, 80 + i * 18, t)).join('') + ['Toilet kan', 'tømmes, plast', 'aldrig'].map((t, i) => txt(546, 80 + i * 18, t)).join(''), '#dfeef4'),
  ledefyr: () => {
    const p = (x, a, t) => `<rect x="${x - 78}" y="20" width="156" height="180" fill="${C.night}"/><rect x="${x - 78}" y="150" width="156" height="50" fill="#0c2233"/>` + circ(x + a, 70, 6, LC.w) + circ(x, 116, 6, LC.w) + txt(x, 224, t, { w: 700 });
    return svg(560, 240, p(100, -28, 'Drej til styrbord') + p(280, 0, 'I linjen') + p(460, 28, 'Drej til bagbord'), '#eef6f9');
  },
  vinkelfyr: () => svg(520, 280, sector(260, 40, 208, 150, 172, C.g, .55) + sector(260, 40, 208, 172, 188, '#fff', 1) + sector(260, 40, 208, 188, 210, C.r, .55) + circ(260, 36, 11, C.y, C.ink) + boat(260, 200, 0, 'motor', '').replace(/<circle[^>]*r="11"[^>]*fill="#14283c"[^>]*>/, '') + txt(362, 190, 'Grøn vinkel', { a: 'start' }) + txt(158, 190, 'Rød vinkel', { a: 'end' }) + txt(260, 272, 'Hvid vinkel: sikkert farvand'), '#cfe6ef'),
  retning: () => svg(520, 280, `<path d="M0 0H190V90Q170 140 190 200V280H0z" fill="${C.land}" stroke="${C.ink}"/><path d="M520 0H330V80Q350 150 330 210V280H520z" fill="${C.land}" stroke="${C.ink}"/>` + [60, 130, 200].map(y => topmark('can:r', 210, y, 10) + topmark('up:g', 310, y, 11)).join('') + boat(260, 200, 0, 'motor', '').replace(/<circle[^>]*r="11"[^>]*fill="#14283c"[^>]*>/, '') + txt(90, 130, 'Rødt om bagbord', { w: 700 }) + txt(430, 130, 'Grønt om styrbord', { w: 700 }) + txt(260, 24, 'Havn', { w: 700 }) + txt(260, 268, 'For indgående'), C.sea),
  kardinal: () => {
    const g = `<g transform="translate(300 190)"><ellipse rx="44" ry="30" fill="#8fc3d6" stroke="${C.ink}" stroke-dasharray="4 3"/>${txt(0, 5, 'Grund', { w: 700 })}</g>` + `<g transform="translate(220 -4) scale(.75)">${buoyAt('nord', 107, 150)}</g><g transform="translate(220 236) scale(.75)">${buoyAt('syd', 107, 150)}</g><g transform="translate(350 116) scale(.75)">${buoyAt('ost', 107, 150)}</g><g transform="translate(90 116) scale(.75)">${buoyAt('vest', 107, 150)}</g>`;
    return svg(600, 370, g + txt(400, 60, 'Nord: sejl nord om', { a: 'start' }) + txt(478, 190, 'Øst: øst om', { a: 'start' }) + txt(122, 190, 'Vest: vest om', { a: 'end' }) + txt(400, 330, 'Syd: syd om', { a: 'start' }), '#dfeef4');
  },
  sejlvinde: () => {
    let g = sector(200, 180, 130, -42, 42, C.r, .2) + arrow(200, 6, 200, 40, C.b, 5) + txt(214, 24, 'Vind', { a: 'start', f: C.b, w: 700 });
    [[50, 'Bidevind'], [90, 'Halvvind'], [135, 'Agten for tværs'], [180, 'Læns']].forEach(([h, t]) => { const p = pol(200, 180, h, 118); g += `<g transform="translate(${p[0]} ${p[1]}) scale(.75)">${boat(0, 0, h, 'sejl', '', '#fff', 0).replace(/<circle[^>]*r="11"[^>]*>/, '')}</g>`; const q = pol(200, 180, h, h === 180 ? 118 : 172); g += txt(q[0] + (h === 180 ? -80 : 4), q[1] + 4, t, { a: 'start' }); });
    return svg(480, 350, g + txt(200, 110, 'Vindøje:', { f: C.r, w: 700 }) + txt(200, 126, 'kan ikke sejles', { f: C.r }), '#eef6f9');
  },
  halser: () => svg(520, 260, arrow(260, 14, 260, 60, C.b, 5) + txt(274, 40, 'Vind', { a: 'start', f: C.b, w: 700 }) + boat(150, 150, 45, 'sejl', 'A', '#fff', 0) + boat(370, 150, 315, 'sejl', 'B', '#ffe9a8', 0) + txt(130, 236, 'Bagbord halse', { w: 700 }) + txt(130, 252, 'vind ind om bagbord', { s: 12 }) + txt(390, 236, 'Styrbord halse', { w: 700 }) + txt(390, 252, 'vind ind om styrbord', { s: 12 }), '#dfeef4'),
  trafiksep: () => svg(560, 300, `<rect x="0" y="120" width="560" height="26" fill="${C.mag}" opacity=".35"/>` + line(0, 50, 560, 50, C.mag, 2, '12 6') + line(0, 216, 560, 216, C.mag, 2, '12 6') + [90, 260, 430].map(x => arrow(x + 60, 85, x, 85, C.mag, 5) + arrow(x, 182, x + 60, 182, C.mag, 5)).join('') + `<path d="M0 262Q200 236 560 266V300H0z" fill="${C.land}" stroke="${C.ink}"/>` + `<g transform="translate(212 232) scale(.8)">${boat(0, 0, 0, 'motor', '').replace(/<circle[^>]*r="11"[^>]*>/, '')}</g>` + arrow(212, 180, 212, 26, C.ink, 2, '6 5') + txt(300, 137, 'Trafikskillezone', { w: 700 }).replace('300', '390') + txt(400, 238, 'Kysttrafikzone', { w: 700 }) + txt(222, 34, 'Kryds med stævnen vinkelret på trafikretningen', { a: 'start', s: 13 }), '#eef6f9'),
  ekkolod: () => svg(520, 260, `<path d="M0 226Q150 210 260 222T520 214V260H0z" fill="${C.land}" stroke="${C.ink}"/><path d="M120 56H400L370 100H280L264 130H238L228 100H140z" fill="#fff" stroke="${C.ink}" stroke-width="2"/>` + line(0, 74, 520, 74, C.b, 2) + `<polygon points="190,100 150,216 230,216" fill="${C.mag}" opacity=".2"/>` + arrow(190, 102, 190, 214, C.mag, 2) + arrow(440, 74, 440, 214, C.b, 2) + arrow(300, 74, 300, 130, C.ink, 2) + arrow(251, 132, 251, 218, C.g, 2) + txt(182, 170, 'målt', { a: 'end', f: C.mag, w: 700 }) + txt(450, 150, 'vanddybde', { a: 'start', f: C.b, w: 700 }) + txt(308, 122, 'dybgang', { a: 'start', w: 700 }) + txt(259, 180, 'vand under køl', { a: 'start', f: C.g, w: 700 }), '#dfeef4'),
  kiming: () => svg(560, 220, `<path d="M0 220Q280 40 560 220z" fill="${C.sea2}"/>` + `<path d="M92 172L98 96H112L118 164z" fill="#fff" stroke="${C.ink}"/>` + circ(105, 90, 8, C.y, C.ink) + `<g transform="translate(456 160) rotate(24)"><path d="M-24 0H24L18 12H-18z" fill="#fff" stroke="${C.ink}"/><path d="M0 0V-26" stroke="${C.ink}" stroke-width="2"/></g>` + line(105, 90, 466, 134, C.mag, 2, '6 4') + txt(105, 72, 'Fyrets højde H') + txt(472, 118, 'Øjenhøjde h') + txt(286, 92, 'Linjen rører netop horisonten', { f: C.mag }), '#eef6f9'),
  tab: () => svg(560, 200, `<rect x="30" y="80" width="150" height="16" rx="8" fill="${C.ink}"/>` + circ(56, 120, 22, '#ff8a1f') + txt(105, 60, 'Løft vandret', { w: 700 }) + `<path d="M260 160Q250 110 280 90Q310 110 300 160z" fill="#ffcf5c" stroke="${C.ink}"/>` + circ(280, 78, 13, '#f3c9a5', C.ink) + txt(280, 50, 'Tørt tøj og tæpper', { w: 700 }) + `<rect x="432" y="96" width="44" height="48" rx="4" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M476 106q20 4 0 26" fill="none" stroke="${C.ink}" stroke-width="3"/><path d="M444 86q6 -8 0 -16M460 86q6 -8 0 -16" stroke="${C.ink}" fill="none" stroke-width="2"/>` + txt(456, 50, 'Lun, sød drik', { w: 700 }) + txt(456, 172, 'ingen alkohol', { f: C.r }), '#fbf6e8').replace(/<rect x="30"[\s\S]*?<circle[^>]*>/, `<g>${circ(48, 116, 13, '#f3c9a5', C.ink)}<path d="M64 106h104v20H64z" fill="#ff8a1f" stroke="${C.ink}"/>${line(84, 126, 84, 150)}${line(148, 126, 148, 150)}${arrow(84, 168, 84, 138, C.g, 3)}${arrow(148, 168, 148, 138, C.g, 3)}</g>`),
  veste: () => {
    const v = (x, c, n, t1, t2) => `<path d="M${x - 34} 60q34 26 68 0l8 100h-84z" fill="${c}" stroke="${C.ink}" stroke-width="2"/><path d="M${x} 74V160" stroke="${C.ink}" stroke-width="2"/>` + txt(x, 186, n, { w: 700, s: 16 }) + txt(x, 204, t1, { s: 12 }) + txt(x, 219, t2, { s: 12 });
    return svg(620, 232, v(80, '#8fd0ea', '50 N', 'Svømmevest:', 'vender dig ikke') + v(234, '#ffd34d', '100 N', 'Beskyttet', 'farvand') + v(388, '#ffa53d', '150 N', 'Åbent farvand', 'og sejlertøj') + v(542, '#ff6a3d', '275 N', 'Hårdt vejr,', 'tungt udstyr'), '#eef6f9');
  },
  front: () => svg(560, 230, `<path d="M210 180Q250 60 400 40H560V180z" fill="#b9c8d4" opacity=".6"/><path d="M0 180H210Q170 90 60 70H0z" fill="#8fbfe6" opacity=".7"/><path d="M210 180Q196 120 120 84" fill="none" stroke="${C.b}" stroke-width="4"/>` + [[206, 150], [192, 122], [166, 100]].map(p => `<circle cx="${p[0] + 5}" cy="${p[1]}" r="6" fill="${C.b}"/>`).join('') + `<path d="M196 70q14 -40 50 -30q30 -24 56 8q36 0 26 32H210q-22 0 -14 -10z" fill="#6d7f8e"/>` + [230, 254, 278, 302].map(x => line(x, 92, x - 10, 124, C.b, 2)).join('') + txt(80, 150, 'Kold luft', { w: 700 }) + txt(400, 150, 'Varm luft', { w: 700 }) + arrow(40, 205, 200, 205, C.ink, 3) + txt(300, 210, 'Koldfronten rykker frem'), '#eef6f9'),
  nod: () => {
    const c = (x, y, t, b) => `<g transform="translate(${x} ${y})"><rect width="132" height="118" fill="#fff" stroke="#b8c9d2"/>${b}${txt(66, 108, t, { s: 11.5 })}</g>`;
    const bl = '#1c4fa0', chk = (x, y) => { let g = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) g += `<rect x="${x + i * 9}" y="${y + j * 8}" width="9" height="8" fill="${(i + j) % 2 ? '#fff' : bl}" stroke="${bl}" stroke-width=".4"/>`; return g; };
    const flagC = `<g transform="translate(48 50)"><rect width="36" height="36" fill="${bl}"/><rect y="7.2" width="36" height="21.6" fill="#fff"/><rect y="14.4" width="36" height="7.2" fill="${C.r}"/></g>`;
    return svg(580, 256, c(8, 6, 'Rød faldskærmsraket', `<path d="M46 40q20 -30 40 0z" fill="#ddd" stroke="${C.ink}"/>${line(48, 40, 66, 62, C.ink, 1)}${line(84, 40, 66, 62, C.ink, 1)}${circ(66, 66, 9, C.r)}`) + c(152, 6, 'Rødt håndblus', `${line(66, 90, 66, 52, C.ink, 5)}<path d="M66 14q18 22 0 40q-18 -18 0 -40z" fill="${C.r}"/>`) + c(296, 6, 'Orange røg', `<path d="M40 60q-10 -24 16 -26q14 -22 32 0q22 6 8 26z" fill="#ff8a1f"/><rect x="58" y="66" width="16" height="22" fill="${C.ink}"/>`) + c(440, 6, 'Flag N over C', `<g transform="translate(0 -36)">${chk(48, 48)}</g>${flagC}`) + c(8, 132, 'Arme op og ned', `${circ(66, 30, 9, '#f3c9a5', C.ink)}${line(66, 40, 66, 70, C.ink, 5)}${line(66, 46, 34, 34, C.ink, 4)}${line(66, 46, 98, 34, C.ink, 4)}${line(66, 70, 54, 92, C.ink, 4)}${line(66, 70, 78, 92, C.ink, 4)}<path d="M26 40q-8 20 4 34M106 40q8 20 -4 34" fill="none" stroke="${C.mag}" stroke-width="2"/>`) + c(152, 132, 'SOS med lys eller lyd', `${[26, 36, 46].map(x => circ(x, 50, 3, C.ink)).join('')}${[54, 66, 78].map(x => line(x, 50, x + 6, 50, C.ink, 5)).join('')}${[92, 102, 112].map(x => circ(x, 50, 3, C.ink)).join('')}`) + c(296, 132, 'Mayday på kanal 16', `<rect x="42" y="26" width="48" height="60" rx="5" fill="${C.ink}"/><rect x="48" y="32" width="36" height="18" fill="#bfe3c9"/>${txt(66, 46, '16', { w: 700 })}${line(82, 26, 82, 6, C.ink, 3)}`) + c(440, 132, 'Kugle og firkantet flag', `<rect x="46" y="16" width="38" height="34" fill="${C.r}"/>${circ(66, 72, 13, '#111')}`), '#eef6f9');
  },
  ankring: () => svg(560, 220, `<path d="M0 190Q200 176 560 190V220H0z" fill="${C.land}" stroke="${C.ink}"/>` + line(0, 70, 560, 70, C.b, 2) + `<path d="M400 52H510L500 84H412z" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M402 62Q300 150 170 180L120 183" fill="none" stroke="${C.ink}" stroke-width="2.5"/><path d="M128 172v18M112 178q16 22 32 0" fill="none" stroke="${C.ink}" stroke-width="4"/>` + arrow(540, 70, 540, 184, C.b, 2) + txt(530, 134, 'dybde', { a: 'end', f: C.b, w: 700 }) + txt(210, 118, 'Kæde: mindst 3 gange dybden') + txt(210, 136, 'Tov og kæde: 5 til 7 gange'), '#dfeef4'),
  flagA: () => svg(160, 110, `<path d="M30 15H80V95H30z" fill="#fff" stroke="${C.ink}"/><path d="M80 15H132L112 55L132 95H80z" fill="#1c4fa0" stroke="${C.ink}"/>`, '#eef6f9')
};
function img(key) {
  const [t, a, b] = key.split(':');
  if (t === 'buoy') return buoy(a); if (t === 'nat') return buoyNight(a);
  if (t === 'lys') return lights(a, b); if (t === 'lysv') return lights(a, b, 1);
  if (t === 'fig') return figure(a); if (t === 'mode') return meet(a);
  return ILL[a]();
}
/* Blinkende fyr: data-p er skiftevis lys og mørke i sekunder */
function tick() {
  const now = performance.now() / 1000;
  document.querySelectorAll('.blk').forEach(e => {
    const p = e._p || (e._p = e.dataset.p.split(',').map(Number)), T = p.reduce((x, y) => x + y); let t = (now + T - (+e.dataset.d || 0)) % T, i = 0;
    while (t >= p[i]) t -= p[i++];
    e.style.opacity = i % 2 ? 0 : 1;
  });
  requestAnimationFrame(tick);
}
