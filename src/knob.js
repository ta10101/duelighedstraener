/* Knob: tegnet trin for trin. Hver strækning tegnes med kant, så den sidst tegnede ligger øverst. */
const TB = '#e3b04b', TR = '#6aa9cf';
const tw = (d, c = TB, w = 11) => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w + 4}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
/* Samme strækning igen, men kun i et felt omkring (x, y), så den ligger øverst netop dér */
let knId = 0;
const ov = (d, c, x, y, r = 20) => { const i = 'kn' + ++knId; return `<clipPath id="${i}"><rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}"/></clipPath><g clip-path="url(#${i})">${tw(d, c)}</g>`; };
const tip = (x, y) => circ(x, y, 7.5, C.mag, C.ink, 2);
const kn = (h, ...b) => svg(400, h, b.join(''), SO), T4 = (x, y, s, a) => txt(x, y, s, { s: 15, w: 700, a });
/* Pælestik */
const pB = 'M200 5V72C200 95 225 108 240 122Q262 160 225 160H172Q132 160 150 128C162 108 200 98 230 84Q262 70 285 110';
const pLoop = 'M284 107C322 190 290 296 212 296C130 296 170 220 170 178';
/* Klampe */
const klampe = `<path d="M82 120Q84 106 112 108H288Q316 106 318 120Q316 134 288 132H112Q84 134 82 120z" fill="#8c9aa3" stroke="${C.ink}" stroke-width="2.5"/>` + circ(180, 120, 5, C.ink) + circ(220, 120, 5, C.ink);
const k1 = 'M392 226C340 160 290 156 200 156C130 156 116 146 116 120C116 88 130 84 200 84C270 84 284 92 284 120V138';
const kV = 'M284 118C284 142 276 150 262 153', kA = 'M264 152L138 87', kH = 'M140 88C100 72 92 96 98 120C102 148 116 166 140 153', kC = 'M138 154L262 86', kR = 'M260 87C300 66 312 92 304 120C300 152 292 176 262 171', kD = 'M264 172L128 101L82 62';
/* Rundtørn */
const roer = `<rect x="0" y="36" width="400" height="34" fill="#b98d3e" stroke="${C.ink}" stroke-width="2.5"/>`;
const rS = 'M165 268V30', rU = 'M182 64Q189 94 197 64V30';
const rTop = tw('M165 38Q166 27 176 32') + tw('M197 38Q198 27 208 32');
const r1 = 'M218 66C222 100 220 142 196 142H165', r2 = 'M167 142H152Q132 140 134 126Q136 113 152 113H176';
const r4 = 'M236 113C262 113 262 204 224 204H165', r5 = 'M167 204H152Q132 202 134 188Q136 175 152 175H176';
/* Dobbelt halvstik om en pæl */
const pael = `<rect x="150" y="0" width="100" height="270" fill="#b98d3e" stroke="${C.ink}" stroke-width="2.5"/>`;
const d1 = 'M392 172H138';
const KNOB = [
  { n: 'Pælestik', b: 'Et øje, der ikke strammer sig. Godt til fortøjning om en pæl og til fokkeskøder.', h: 'Træk i øjet og i den faste part på samme tid. Lad enden være mindst ti gange så lang, som rebet er tykt.', t: [
    ['Læg en lille løkke på rebet. Den løse ende skal ligge <b>øverst</b>, hvor rebet krydser sig selv.', () => kn(300, tw(pB), tw('M284 107C322 190 290 270 212 276H150'), tip(150, 276), T4(214, 24, 'Fast part', 'start'), T4(134, 281, 'Løs ende', 'end'))],
    ['Før den løse ende <b>op nedefra</b> gennem den lille løkke, og <b>bag om</b> den faste part.', () => kn(310, tw(pLoop), tw('M170 186V80Q170 48 200 48H262'), tw(pB), tw('M170 138V92'), tip(262, 48), T4(214, 24, 'Fast part', 'start'))],
    ['Før enden <b>ned igen</b> gennem den samme lille løkke. Den ligger nu ved siden af sig selv. Stram til.', () => kn(310, tw(pLoop), tw('M170 186V80Q170 48 200 48Q230 48 230 80V210'), tw(pB), tw('M170 138V92'), tw('M230 138V68'), tip(230, 210), T4(214, 24, 'Fast part', 'start'), T4(230, 262, 'Øjet'))]] },
  { n: 'Dobbelt halvstik', b: 'Gør en line fast om en pæl eller stang. Bruges også til fendere.', h: 'Det kan glide eller løsne sig, når trækket skifter. Sæt et par halvstik om den faste part, hvis det skal holde længe.', t: [
    ['Før rebet én gang rundt om pælen.', () => kn(270, tw('M150 214C112 212 112 172 142 172'), tw('M250 214H330'), pael, tw(d1), tip(330, 214), T4(330, 156, 'Fast part'), T4(330, 246, 'Løs ende'))],
    ['Før enden <b>skråt hen over</b> den første tørn, og rundt om pælen igen.', () => kn(270, tw('M150 214C112 212 112 172 142 172'), tw('M152 104C112 108 112 82 142 82'), tw('M250 104H330'), pael, tw(d1), tw('M250 213C282 213 272 194 246 172L166 92Q154 80 138 82'), tip(330, 104), T4(330, 156, 'Fast part'))],
    ['Stik enden <b>ind under</b> det skrå stykke. De to ender ligger nu ved siden af hinanden under det. Stram.', () => kn(270, tw('M150 214C112 212 112 172 142 172'), tw('M152 104C112 108 112 82 142 82'), tw('M248 100Q292 100 288 118Q286 134 262 134'), pael, tw(d1), tw('M264 134H50'), tw('M250 213C282 213 272 194 246 172L166 92Q154 80 138 82'), tip(50, 134), T4(330, 156, 'Fast part'), T4(50, 116, 'Løs ende'))]] },
  { n: 'Rundtørn med dobbelt halvstik', b: 'Den sikre fortøjning til ring, rør eller bro. Kan løsnes, selv om der er træk i den.', h: 'Rundtørnen tager trækket, mens du binder de to halvstik.', t: [
    ['Tag <b>to</b> tørn om røret, så rebet ligger over det to gange.', () => kn(280, tw('M218 60V150'), roer, tw(rS), tw(rU), rTop, tip(218, 150), T4(150, 250, 'Fast part', 'end'), T4(232, 156, 'Løs ende', 'start'))],
    ['Før enden <b>over</b> den faste part, <b>bag om</b> den, og ud gennem hullet. Det er første halvstik.', () => kn(280, tw(r2), tw('M218 60V72'), roer, tw(rS), tw(rU), rTop, tw(r1), tw('M167 142H152Q140 141 135 132'), tw('M176 113H262'), tip(262, 113), T4(150, 250, 'Fast part', 'end'))],
    ['Gør det samme en gang til i <b>samme retning</b> lige nedenunder. Skub sammen, og stram.', () => kn(280, tw(r2), tw(r5), tw('M218 60V72'), roer, tw(rS), tw(rU), rTop, tw(r1), tw('M167 142H152Q140 141 135 132'), tw('M176 113H240'), tw(r4), tw('M167 204H152Q140 203 135 194'), tw('M176 175H300'), tip(300, 175), T4(150, 250, 'Fast part', 'end'))]] },
  { n: 'Klampestik', b: 'Til fald og fortøjninger på en klampe. Klampen er set ovenfra.', h: 'Ét låsestik er nok. Flere gør det kun svært at få løs i en fart.', t: [
    ['Tag først en hel tørn rundt om foden, <b>under</b> begge horn.', () => kn(240, tw(k1), tw(kV), klampe, tip(262, 153), T4(330, 226, 'Fast part', 'end'))],
    ['Før rebet skråt over klampen, rundt under hornet, og skråt tilbage. Det bliver et ottetal.', () => kn(240, tw(k1), tw(kV), tw(kH), tw('M260 87C300 66 312 92 304 120V146'), klampe, tw(kA), tw(kC), tip(304, 146), T4(330, 226, 'Fast part', 'end'))],
    ['Lås med en sidste tørn, hvor enden stikkes <b>ind under</b> det øverste skrå stykke. Enden ligger ved siden af det første skrå stykke.', () => kn(240, tw(k1), tw(kV), tw(kH), tw(kR), klampe, tw(kA), tw(kD), tw(kC), tip(82, 62), T4(330, 226, 'Fast part', 'end'))]] },
  { n: 'Råbåndsknob', b: 'Binder sejlet om bommen, når du reber eller bjærger. Begge ender ligger på samme side.', h: 'Brug det aldrig til at samle to liner, der skal holde vægt. Bliver enderne skæve på tværs, har du bundet det forkert.', t: [
    ['Læg <b>højre over venstre</b>, og før den en gang rundt om det andet reb.', () => { const b = 'M40 252C120 240 232 226 232 196C232 170 168 176 168 146C168 116 236 114 262 40'; return kn(270, tw(b, TR), tw('M360 252C280 240 168 226 168 196C168 170 232 176 232 146C232 116 164 114 138 40'), ov(b, TR, 200, 171), tip(138, 40), tip(262, 40)); }],
    ['Læg nu <b>venstre over højre</b>. Det er det samme reb, der skal øverst igen.', () => { const b = 'M40 274C120 262 232 250 232 222C232 196 168 202 168 174C168 146 236 146 236 116C236 82 150 74 120 30'; return kn(290, tw(b, TR), tw('M360 274C280 262 168 250 168 222C168 196 232 202 232 174C232 146 164 146 164 116C164 82 250 74 280 30'), ov(b, TR, 200, 198), tip(280, 30), tip(120, 30)); }],
    ['Stik enden rundt om igen, og stram. Du får to løkker, der ligger i hinanden.', () => { const g = 'M392 88H290C220 88 230 40 170 40Q112 40 112 110Q112 180 170 180C230 180 220 132 290 132H340'; return kn(230, tw(g), tw('M8 88H110C180 88 170 40 230 40Q288 40 288 110Q288 180 230 180C170 180 180 132 110 132H60', TR), ov(g, TB, 200, 64, 32), ov(g, TB, 200, 156, 32), tip(340, 132), tip(60, 132), T4(200, 218, 'Begge ender på samme side')); }]] },
  { n: 'Flagknob', b: 'Samler to liner, også når de har forskellig tykkelse. Det tykke reb danner bugten.', h: 'Hold træk i det. Uden træk kan det løsne sig. De to korte ender skal ligge på samme side.', t: [
    ['Lav en bugt på det tykke reb. Stik det tynde <b>op nedefra</b> gennem bugten.', () => kn(230, tw('M392 115H200', TR, 9), tw('M70 80H200Q252 80 252 115Q252 150 200 150H8', TB, 13), tw('M236 115H176L150 104', TR, 9), tip(150, 104), T4(70, 62, 'Kort ende'), T4(340, 98, 'Tyndt reb'))],
    ['Før det tynde <b>bag om</b> begge parter af bugten.', () => kn(230, tw('M392 115H234', TR, 9), tw('M150 42C124 42 124 70 124 115C124 160 124 188 150 188', TR, 9), tw('M70 80H200Q252 80 252 115Q252 150 200 150H8', TB, 13), tw('M236 115C196 115 190 42 146 42', TR, 9), tw('M146 188H176', TR, 9), tip(176, 188))],
    ['Stik enden <b>ind under sig selv</b>, men <b>over</b> bugten. Stram.', () => kn(230, tw('M392 115H234', TR, 9), tw('M150 42C124 42 124 70 124 115C124 160 124 188 150 188', TR, 9), tw('M70 80H200Q252 80 252 115Q252 150 200 150H8', TB, 13), tw('M146 188C186 188 196 110 226 50', TR, 9), tw('M236 115C196 115 190 42 146 42', TR, 9), tip(226, 50), T4(70, 62, 'Kort ende'))]] }
];
KNOB.forEach((k, i) => { ILL['knob' + (i + 1)] = k.t[2][1]; });
RAW.push([36, 'Hvilket knob er det?', 'Pælestik', 'Flagknob', 'Råbåndsknob', 'Klampestik', 'Kendes på det store øje og den lille løkke, som enden går op og ned igennem.', 'ill:knob1'], [36, 'Hvilket knob samler de to reb her?', 'Flagknob', 'Råbåndsknob', 'Pælestik', 'Dobbelt halvstik', 'Det ene reb danner en bugt, og det andet låser under sig selv.', 'ill:knob6'], [36, 'Hvad hedder knobet?', 'Råbåndsknob', 'Flagknob', 'Rundtørn med dobbelt halvstik', 'Pælestik', 'To løkker i hinanden med begge ender på samme side.', 'ill:knob5'], [36, 'Hvad er bundet om pælen her?', 'Dobbelt halvstik', 'Klampestik', 'Pælestik', 'Råbåndsknob', 'Et skråt stykke holder begge ender fast.', 'ill:knob2']);

/* ---------- Knob: sider ---------- */
function knob(a) {
  const i = +a - 1, k = KNOB[i], nx = KNOB[i + 1];
  app.innerHTML = k ? `<section class="smal"><p><a href="#/knob">Alle knob</a></p><h1>${k.n}</h1><p>${k.b}</p>${k.t.map(([t, f], j) => `<h2>Trin ${j + 1}</h2><p>${t}</p><figure class="knf">${f()}</figure>`).join('')}${H(k.h)}<p class="knapper">${nx ? `<a class="btn" href="#/knob/${i + 2}">Næste: ${nx.n.toLowerCase()}</a>` : '<a class="btn" href="#/quiz/36">Tag quizzen</a>'}</p></section>`
    : `<section><p><a href="#/sejl">Tilbage til sejl</a></p><h1>Bind knobene</h1><p>De seks knob til den praktiske prøve. Find en line på et par meter, og følg trinnene. Den røde prik er den løse ende.</p><div class="kngrid">${KNOB.map((x, j) => `<a href="#/knob/${j + 1}">${x.t[2][1]()}<b>${x.n}</b></a>`).join('')}</div></section>`;
}
