/* Mobiludgaver af de brede tegninger: samme tegning, større tekst. CSS viser .bredt på store skærme og .smalt på små og i quizzen */
{
  const krop = s => s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''), felt = (s, x, y, w, h, fx, fy) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${fx} ${fy} ${w} ${h}">${krop(s)}</svg>`;
  const L = (x, y, linjer, f, o) => linjer.map((t, i) => txt(x, y + i * f * 1.2, t, { s: f, ...o })).join('');
  /* Sæt al tekst til f, og skift de tekster ud, der skal flyttes */
  const stort = (s, f, skift = {}) => { let u = s.replace(/<text ([^>]*)font-size="([\d.]+)"/g, (m, a, n) => `<text ${a}font-size="${Math.max(n, f)}"`); for (const k in skift) { const n = u.replace(new RegExp('<text [^>]*>' + k.replace(/[.*+?()]/g, '\\$&') + '</text>'), skift[k]); if (n === u) console.log('smal: fandt ikke', k); u = n; } return u; };
  const B = { w: 700 }, bg = '#eef6f9';
  const SMAL = {
    lysvinkler: s => svg(330, 425, felt(s, 0, 30, 330, 195, 0, 72) + felt(s, 0, 228, 330, 195, 330, 72) + txt(165, 24, 'Set oppefra, stævnen peger op', { s: 15 }), '#dfeef4'),
    veste: s => svg(310, 384, felt(s, 0, 0, 310, 190, 0, 40) + felt(s, 0, 192, 310, 190, 310, 40), bg),
    nod: s => svg(290, 508, felt(s, 0, 0, 290, 256, 0, 0) + felt(s, 0, 252, 290, 256, 290, 0), bg),
    gradnet: s => svg(340, 392, felt(s, 0, 0, 312, 300, 0, 0).replace('x="0"', 'x="0"') + L(170, 318, ['Breddecirkler: nord eller syd'], 15, { f: C.b }) + L(170, 340, ['Ækvator, 0° bredde'], 15, { f: C.r, w: 700 }) + L(170, 362, ['Længdekredse: øst eller vest', 'fra 0° gennem Greenwich'], 15, { f: C.mag }), bg),
    krydspejling: s => svg(400, 300, felt(stort(s, 15, { 'Bedst tæt på 90° mellem linjerne': L(180, 96, ['Bedst tæt på 90°', 'mellem linjerne'], 15), 'Her er du: to stedlinjer krydser': L(230, 250, ['Her er du: to stedlinjer krydser'], 15) }), 0, 0, 400, 300, 0, 0), '#e8f4f8'),
    stromtrekant: s => stort(s, 18, { 'Kurs og fart gennem vandet': L(40, 92, ['Kurs og fart', 'gennem vandet'], 18, { a: 'start', w: 700 }), 'Beholden kurs og fart over grunden': L(300, 246, ['Beholden kurs og fart over grunden'], 18, { f: C.g, w: 700 }) }),
    mob: s => stort(s, 18, { 'Kom langsomt op mod vinden,': L(105, 60, ['Kom langsomt', 'op mod vinden,', 'motor i frigear', 'ved personen'], 18), 'motor i frigear ved personen': '' }),
    zoner: s => stort(s, 20, { tømning: '', 'om holdingtank': '', 'tømmes, plast': '', aldrig: '', 'Ingen toilet-': L(168, 70, ['Ingen toilet-', 'tømning'], 20), 'Kun både uden krav': L(357, 70, ['Kun både uden krav', 'om holdingtank'], 20), 'Toilet kan': L(546, 70, ['Toilet kan', 'tømmes,', 'plast aldrig'], 20) }),
    ledefyr: s => stort(s, 18), vinkelfyr: s => stort(s, 18), tab: s => stort(s, 18),
    retning: s => stort(s, 18, { 'Rødt om bagbord': L(92, 130, ['Rødt om', 'bagbord'], 19, B), 'Grønt om styrbord': L(432, 130, ['Grønt om', 'styrbord'], 19, B) }),
    kardinal: s => stort(s, 19, { 'Vest: vest om': txt(130, 190, 'Vest: vest om', { a: 'end', s: 19 }) }),
    halser: s => stort(s, 18, { 'Bagbord halse': txt(130, 230, 'Bagbord halse', { s: 18, w: 700 }), 'Styrbord halse': txt(390, 230, 'Styrbord halse', { s: 18, w: 700 }) }),
    trafiksep: s => stort(s, 18, { 'Kryds med stævnen vinkelret på trafikretningen': txt(224, 32, 'Kryds vinkelret på trafikken', { a: 'start', s: 18 }) }),
    ekkolod: s => stort(s, 18, { vanddybde: txt(432, 152, 'vanddybde', { a: 'end', s: 18, f: C.b, w: 700 }), 'vand under køl': txt(259, 200, 'vand under køl', { a: 'start', s: 18, f: C.g, w: 700 }) }),
    kiming: s => stort(s, 18, { 'Øjenhøjde h': txt(494, 106, 'Øjenhøjde h', { s: 18 }), 'Linjen rører netop horisonten': txt(330, 58, 'Linjen rører netop horisonten', { s: 18, f: C.mag }) }),
    front: s => stort(s, 19, { 'Koldfronten rykker frem': txt(215, 212, 'Koldfronten rykker frem', { a: 'start', s: 19 }) }),
    ankring: s => stort(s, 19, { 'Tov og kæde: 5 til 7 gange': '', 'Kæde: mindst 3 gange dybden': L(145, 102, ['Kæde: mindst 3 gange dybden', 'Tov og kæde: 5 til 7 gange'], 18) })
  };
  for (const k in SMAL) { const org = ILL[k]; ILL[k] = () => { const s = org(); return s.replace('<svg ', '<svg class="bredt" ') + SMAL[k](s).replace('<svg ', '<svg class="smalt" ').replace(/ id="([^"]+)"/g, ' id="$1m"').replace(/url\(#([^)]+)\)/g, 'url(#$1m)'); }; }
}
