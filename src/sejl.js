/* Sejl og rig: emne 35-43. Indgår ikke i teoriprøven.
   Kilder: Danish Yacht Unions prøvekrav (2024), Dansk Sejlunions guider til rigtrim og storsejl, North Sails om fok og genua, Øresunds Sejlklub Frem og Sejlklubben København. */
/* Sejlbåd set ovenfra. Vinden kommer altid fra toppen. a er kursen i grader fra vinden, + er mod højre (bagbord halse) */
const ideal = a => { a = Math.abs(a); return a <= 45 ? 8 : a <= 90 ? 8 + (a - 45) * .71 : a <= 135 ? 40 + (a - 90) * .56 : 65 + (a - 135) * .44; };
function sbd(x, y, a, o = {}) {
  const A = Math.abs(a), g = o.g || (a < 0 ? -1 : 1), raw = o.b ?? ideal(a), fl = o.fl ?? (A < 38 || raw > ideal(a) + 12), R = Math.PI / 180, b = Math.min(raw, A) * R, j = Math.min(raw * .8 + 8, Math.max(A, 0)) * R;
  const sejl = (mx, my, L, v, s, f) => { const ex = s * Math.sin(v) * L, ey = Math.cos(v) * L, nx = s * Math.cos(v), ny = -Math.sin(v), P = (t, k) => `${(mx + ex * t + nx * k).toFixed(1)} ${(my + ey * t + ny * k).toFixed(1)}`; return `<path d="M${P(0, 0)}${f ? `C${P(.2, 7)} ${P(.35, -7)} ${P(.5, 0)}S${P(.8, -7)} ${P(1, 0)}` : `Q${P(.4, 9)} ${P(1, 0)}`}" fill="none" stroke="${C.mag}" stroke-width="3" stroke-linecap="round"/>`; };
  const r = (o.ror || 0) * R;
  return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${o.s || 1})" opacity="${o.o || 1}">${line(0, 27, -13 * Math.sin(r), 27 + 13 * Math.cos(r), C.ink, 3.5)}<path d="M0 -34C12 -15 12 10 8 28H-8C-12 10 -12 -15 0 -34z" fill="#fff" stroke="${C.ink}" stroke-width="2"/>${o.uden === 'stor' ? '' : line(0, -8, g * Math.sin(b) * 33, -8 + Math.cos(b) * 33, '#8c9aa3', 1.5) + sejl(0, -8, 33, b, g, fl)}${o.uden === 'fok' ? '' : o.bak ? sejl(0, -32, 24, 22 * R, -g, false) : sejl(0, -32, 24, j, g, fl)}${circ(0, -8, 2.5, C.ink)}</g>`;
}
const spor = d => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 5"/>`;
const VN = (x = 200, y = 14, l = 34) => arrow(x, y, x, y + l, '#1f5fae', 5) + txt(x + 12, y + 18, 'Vind', { s: 14, w: 700, f: '#1f5fae', a: 'start' });
const stag = (...p) => p.map(([a, b, c, d]) => line(a, b, c, d, '#5d7480', 2.5)).join('');
const skrog = `<path d="M44 300H352Q340 332 306 336H112Q62 332 44 300z" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/>`;
Object.assign(ILL, {
  kurser: () => svg(400, 400, `<path d="M200 205L102 88A152 152 0 0 1 298 88z" fill="#f3c9cc"/>` + VN(200, 8, 34) + txt(200, 96, 'Vindøjet', { s: 14, w: 700 }) + [45, 90, 135, -45, -90, -135].map(a => { const [x, y] = pol(200, 205, a, 125); return sbd(x, y, a, { s: .95 }); }).join('') + sbd(200, 325, 180, { s: .95 })
    + circ(200, 205, 5, C.ink) + txt(342, 92, 'Bidevind', { s: 13, w: 700 }) + txt(56, 92, 'Bidevind', { s: 13, w: 700 }) + txt(325, 250, 'Halvvind', { s: 13, w: 700 }) + txt(75, 250, 'Halvvind', { s: 13, w: 700 }) + txt(330, 344, 'Agten for tværs', { s: 13, w: 700 }) + txt(70, 344, 'Agten for tværs', { s: 13, w: 700 }) + txt(200, 384, 'Læns', { s: 13, w: 700 }) + txt(108, 180, 'Styrbord halse', { s: 13, f: C.g, w: 700 }) + txt(292, 180, 'Bagbord halse', { s: 13, f: C.r, w: 700 }), SO),
  rigdele: () => svg(400, 350, skrog + line(206, 300, 206, 20, C.ink, 7) + line(206, 262, 326, 266, C.ink, 6) + stag([206, 24, 54, 300], [206, 24, 348, 300], [206, 28, 190, 300], [206, 158, 222, 300]) + line(190, 158, 222, 158, C.ink, 4) + line(206, 288, 244, 264, C.mag, 3) + line(300, 266, 292, 300, C.mag, 3) + line(200, 30, 200, 292, C.mag, 2) + `<path d="M218 34V250L320 254z" fill="#d6ebf3" stroke="${C.ink}" opacity=".75"/>`
    + nr(118, 184, 1) + nr(294, 180, 2) + nr(172, 230, 3) + nr(230, 200, 4) + nr(176, 150, 5) + nr(336, 248, 6) + nr(246, 290, 7) + nr(316, 288, 8) + nr(188, 60, 9), '#eef6f9'),
  sejldele: () => svg(400, 330, line(196, 14, 196, 306, C.ink, 6) + line(196, 290, 372, 290, C.ink, 6) + line(192, 18, 26, 306, '#5d7480', 2.5) + `<path d="M206 26V280L360 282Q306 140 206 26z" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/><path d="M180 50L38 294L176 282Q190 160 180 50z" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/>` + [[206, 100, 262, 94], [206, 160, 302, 152], [206, 222, 333, 212]].map(p => line(...p, '#8c9aa3', 3)).join('') + [[262, 94], [302, 152], [333, 212]].map(([x, y]) => line(x, y, x + 22, y - 2, C.r, 3)).join('') + line(84, 226, 104, 223, C.r, 3) + line(122, 162, 142, 159, C.r, 3)
    + nr(214, 44, 1) + nr(216, 266, 2) + nr(338, 270, 3) + nr(216, 190, 4) + nr(280, 134, 5) + nr(272, 280, 6) + nr(256, 158, 7) + nr(352, 200, 8), '#eef6f9'),
  tickler: () => svg(400, 220, [['For løst', 0], ['Godt trim', 1], ['For stramt', 2]].map(([n, k], i) => { const x = 14 + i * 130, W = d => k === d ? 'q7 -13 13 0t13 0t13 -6' : 'h38'; return `<path d="M${x + 58} 18L${x + 4} 164L${x + 108} 154Q${x + 92} 80 ${x + 58} 18z" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/><path d="M${x + 40} 88${W(2)}M${x + 24} 130${W(2)}" fill="none" stroke="${C.g}" stroke-width="3" stroke-dasharray="6 4"/><path d="M${x + 40} 76${W(0)}M${x + 24} 118${W(0)}" fill="none" stroke="${C.r}" stroke-width="3"/>` + txt(x + 57, 186, n, { s: 14, w: 700 }) + txt(x + 57, 205, ['Luv flagrer', 'Alle ligger lige', 'Læ flagrer'][k], { s: 13 }); }).join(''), '#eef6f9'),
  vogn: () => svg(400, 290, `<path d="M30 250H380Q366 278 330 282H90Q46 276 30 250z" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/>` + line(270, 250, 270, 14, C.ink, 7) + `<path d="M262 22L44 246L250 206Q268 110 262 22z" fill="#d6ebf3" stroke="${C.ink}" stroke-width="2.5"/>` + line(153, 134, 250, 206, C.mag, 2, '6 5') + line(250, 206, 309, 250, C.mag, 4) + line(262, 250, 362, 250, C.ink, 7) + `<rect x="300" y="240" width="18" height="12" rx="3" fill="${C.mag}"/>` + arrow(298, 226, 272, 226, C.b, 4) + arrow(322, 226, 350, 226, C.b, 4) + nr(142, 124, 1) + nr(240, 190, 2) + nr(309, 266, 3), '#eef6f9'),
  reb: () => svg(400, 280, [0, 205].map((x, i) => { const top = i ? 74 : 20; return line(x + 30, 10, x + 30, 262, C.ink, 6) + line(x + 30, 236, x + 176, 236, C.ink, 6) + `<path d="M${x + 38} ${top}V228L${x + (i ? 146 : 166)} 228Q${x + 108} ${i ? 150 : 120} ${x + 38} ${top}z" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/>` + (i ? `<path d="M${x + 38} 229Q${x + 60} 250 ${x + 88} 238Q${x + 118} 252 ${x + 146} 230" fill="#d6ebf3" stroke="${C.ink}"/>` + nr(x + 48, 220, 1) + nr(x + 144, 220, 2) + nr(x + 52, 66, 3) : line(x + 38, 176, x + 145, 176, '#5d7480', 2, '4 4') + circ(x + 44, 176, 4, C.mag) + circ(x + 141, 176, 4, C.mag)) + txt(x + 104, 274, i ? 'Rebet' : 'Fuldt sejl', { s: 14, w: 700 }); }).join(''), '#eef6f9'),
  stagvend: () => svg(400, 300, VN(200, 10) + spor('M60 270L150 180Q200 128 250 180L340 270') + sbd(88, 242, 45, { s: .95 }) + sbd(163, 164, 20, { s: .95, ror: 25, fl: true }) + sbd(238, 164, -20, { s: .95, ror: 25, bak: true, fl: true }) + sbd(312, 242, -45, { s: .95 }) + nr(60, 222, 1) + nr(130, 146, 2) + nr(272, 146, 3) + nr(344, 224, 4), SO),
  bom: () => svg(400, 290, VN(200, 10) + spor('M70 50Q90 190 200 214Q310 190 330 50') + sbd(82, 100, 165, { s: .95 }) + sbd(122, 172, 172, { s: .95, b: 6 }) + sbd(278, 172, -172, { s: .95, b: 6 }) + sbd(318, 100, -165, { s: .95 }) + nr(46, 96, 1) + nr(90, 192, 2) + nr(310, 192, 3) + nr(354, 96, 4), SO),
  kryds: () => svg(400, 330, VN(200, 6) + `<path d="M70 306L200 60L330 306" fill="none" stroke="#5d7480" stroke-width="1.5" stroke-dasharray="3 5"/>` + circ(200, 64, 8, C.y, C.ink, 2) + spor('M200 306L268 238L148 118L200 66') + sbd(228, 278, 45, { s: .8 }) + sbd(214, 184, -45, { s: .8 }) + sbd(168, 98, 45, { s: .8 }) + nr(290, 238, 1) + nr(122, 118, 2) + txt(256, 68, 'Målet', { s: 14, w: 700 }), SO),
  mob8: () => svg(400, 300, VN(330, 8) + spor('M50 228L120 158Q150 130 190 148L290 186Q350 206 350 166Q346 128 316 160L262 222Q226 262 190 222L148 156') + sbd(76, 202, 45, { s: .7 }) + sbd(222, 160, 110, { s: .7 }) + sbd(348, 168, 5, { s: .7, fl: true }) + sbd(280, 202, -138, { s: .7 }) + sbd(140, 128, -50, { s: .7, b: 60, fl: true }) + circ(114, 146, 7, '#ffb000', C.ink, 2) + nr(98, 122, 1) + nr(222, 130, 2) + nr(376, 168, 3) + nr(308, 220, 4) + nr(172, 124, 5) + txt(200, 288, 'Den gule prik er personen i vandet', { s: 14 }), SO),
  bojen: () => svg(400, 270, VN(200, 8) + `<rect y="116" width="400" height="154" fill="#bfe3cc"/>` + line(0, 116, 400, 116, C.ink, 1.5, '6 5') + circ(200, 116, 8, '#ffb000', C.ink, 2) + spor('M72 238L176 138M328 238L224 138') + sbd(102, 209, 46, { s: .85 }) + sbd(298, 209, -46, { s: .85 }) + txt(200, 196, 'Kom herfra', { s: 14, w: 700 }) + txt(80, 106, 'Tværs af vinden', { s: 13 }), SO),
  opskud: () => svg(400, 330, `<rect width="400" height="40" fill="${C.land}"/>` + line(0, 40, 400, 40, C.ink, 3) + arrow(56, 58, 56, 96, '#1f5fae', 5) + txt(70, 82, 'Vind', { s: 14, w: 700, f: '#1f5fae', a: 'start' }) + spor('M380 262H270Q208 262 204 200V92') + sbd(340, 262, -90, { s: .95 }) + sbd(232, 244, -40, { s: .95, b: 60, fl: true }) + sbd(204, 92, 0, { s: .95, fl: true }) + pul(180, 26) + pul(228, 26) + nr(340, 298, 1) + nr(196, 262, 2) + nr(236, 92, 3) + arrow(168, 200, 168, 124, C.b, 3) + txt(112, 166, 'Glider ud', { s: 13 }), SO),
  sejlkaj: () => svg(400, 300, `<rect y="250" width="400" height="50" fill="${C.land}"/>` + line(0, 250, 400, 250, C.ink, 3) + `<g transform="translate(16 0)">${arrow(340, 40, 270, 40, '#1f5fae', 5)}${txt(305, 28, 'Vind', { s: 14, w: 700, f: '#1f5fae' })}</g>` + `<g transform="rotate(90 200 200)">${sbd(130, 330, 48, { s: 1 })}${sbd(182, 206, 25, { s: 1, fl: true, b: 40 })}${sbd(222, 92, 0, { s: 1, fl: true })}</g>` + fen(286, 244) + fen(326, 244) + pul(296, 268) + tov([300, 234], [296, 268]) + nr(44, 158, 1) + nr(178, 152, 2) + nr(308, 188, 3), SO),
  frasejl: () => svg(400, 300, `<rect width="400" height="40" fill="${C.land}"/>` + line(0, 40, 400, 40, C.ink, 3) + arrow(48, 56, 48, 94, '#1f5fae', 5) + txt(62, 80, 'Vind', { s: 14, w: 700, f: '#1f5fae', a: 'start' }) + pul(180, 26) + spor('M200 84Q200 150 246 168Q300 188 366 186') + sbd(200, 84, 0, { s: .95, fl: true, uden: 'fok' }) + sbd(214, 158, 38, { s: .95, bak: true, fl: false, b: 38 }) + sbd(328, 188, 90, { s: .95 }) + tov([200, 52], [180, 26]) + nr(166, 84, 1) + nr(176, 172, 2) + nr(328, 226, 3), SO),
  bi: () => svg(400, 220, VN(110, 10) + sbd(200, 120, -52, { s: 2, bak: true, b: 30, fl: false, ror: -32 }) + nr(168, 60, 1) + nr(204, 172, 2) + nr(280, 172, 3), SO)
});

const STOP = [
  { n: 'Vinden og bådens kurser', k: 'Vind og kurser', x: 0, h: () => `
<p>En sejlbåd kan ikke sejle lige mod vinden. Alt andet handler om at kende vinklen mellem båd og vind og sætte sejlene efter den.</p>
${F('ill:kurser', 'Vinden kommer fra toppen. I det røde felt kan båden ikke sejle. Sejlene slækkes mere og mere, jo længere du falder af.')}
${T(['Kurs', 'Vinden kommer', 'Sejlene'], ['<b>Vindøjet</b>', 'Lige forfra', 'Blafrer. Båden går i stå'], ['<b>Bidevind</b>', 'Cirka 45 grader skråt forfra', 'Halet næsten helt ind'], ['<b>Foran for tværs</b>', 'Mellem bidevind og halvvind', 'Slækket lidt'], ['<b>Halvvind</b>', 'Lige fra siden', 'Cirka halvt ude'], ['<b>Agten for tværs</b>', 'Skråt bagfra', 'Slækket langt ud'], ['<b>Læns</b>', 'Bagfra', 'Næsten helt ude'])}
<p>Rumskøds er et fælles ord for kurserne, hvor vinden kommer fra siden eller bagfra, og skøderne er slækket.</p>
<h3>Ordene, du skal kunne</h3>
<ul><li><b>Luv</b> er siden, vinden kommer fra. <b>Læ</b> er den modsatte.</li><li><b>Skære op</b> eller luffe er at dreje mod vinden. <b>Falde af</b> er at dreje væk fra den.</li><li><b>Styrbord halse</b> betyder, at vinden kommer ind fra styrbord, og storsejlet står til bagbord. <b>Bagbord halse</b> er omvendt, og den båd viger for styrbord halse.</li><li><b>Sand vind</b> mærker du, når båden ligger stille. <b>Tilsyneladende vind</b> mærker du under fart. Den kommer mere forfra, og det er den, du trimmer efter.</li></ul>
<h3>Find vinden</h3>
<p>Se på vindfanen, flag, røg og krusninger på vandet. Mørke pletter på vandet er pust. Mærk også vinden på begge ører. Når den føles ens, peger næsen mod vinden.</p>
<p><a class="btn" href="#/trim">Prøv trimtræneren</a></p>
${H('Er du i tvivl, så slæk skødet, til sejlet lige begynder at blafre forrest, og hal ind, til det holder op.')}` },

  { n: 'Riggen, sejlene og klargøring', k: 'Rig og klargøring', x: 0, h: () => `
<h3>Riggens dele</h3>
${F('ill:rigdele', 'Grå wirer holder masten. Røde liner styrer sejlene.')}
${T(['Nr.', 'Del', 'Hvad den gør'], ['1', 'Forstag', 'Holder masten forfra og bærer fokken'], ['2', 'Hækstag', 'Holder masten bagfra og strammer forstaget'], ['3', 'Topvant', 'Holder toppen af masten til siderne'], ['4', 'Undervant', 'Holder midten af masten'], ['5', 'Saling', 'Presser topvantet ud fra masten'], ['6', 'Bom', 'Holder storsejlet ud forneden'], ['7', 'Kickingstrap', 'Holder bommen nede. Kaldes også kicker'], ['8', 'Storskøde', 'Haler bommen ind og slækker den ud'], ['9', 'Storfald', 'Hejser storsejlet'])}
<p><b>Stående rig</b> er wirerne, der sidder fast. <b>Løbende rig</b> er fald, skøder og andre liner, du trækker i.</p>
<h3>Sejlenes dele</h3>
${F('ill:sejldele', 'Tallene viser storsejlets dele. Fokken har de samme hjørner og kanter. De røde tråde er ticklers.')}
${T(['Nr.', 'Del', 'Hvor'], ['1', 'Faldbarm', 'Øverste hjørne, hvor faldet sidder'], ['2', 'Halsbarm', 'Nederste hjørne forrest'], ['3', 'Skødebarm', 'Nederste hjørne bagest'], ['4', 'Forlig', 'Forkanten'], ['5', 'Agterlig', 'Bagkanten'], ['6', 'Underlig', 'Underkanten'], ['7', 'Sejlpind', 'Holder agterliget ud'], ['8', 'Tickler', 'Tråd, der viser, hvordan vinden løber'])}
<h3>Rig til</h3>
${Mk('Se på vejrudsigten, og bestem sejlføring og reb, før du går fra kajen.', 'Kig på vantskruer, splitter, stag og wirer.', 'Sæt fokken i, og før skøderne uden om vantene. Slut med et ottetalsknob i enden.', 'Sæt fald og sejlpinde i storsejlet. Se, at faldet løber frit helt til toppen.', 'Gør rebliner klar.', 'Bind eller læg sejlene, så de ikke blæser ud i havnen.', 'Fordel opgaverne, og fortæl, hvad der skal ske.', 'Tjek veste, redningskrans, anker og VHF.')}
<h3>Knob til den praktiske prøve</h3>
${T(['Knob', 'Bruges til'], ['Pælestik', 'Et øje, der ikke strammer sig. Fokkeskøde og fortøjning om en pæl'], ['Dobbelt halvstik', 'Gør en line fast om en stang eller ring'], ['Rundtørn med dobbelt halvstik', 'Fortøjning, der kan løsnes, mens der er træk i den'], ['Klampestik', 'Fald og fortøjning på en klampe'], ['Råbåndsknob', 'Binder sejlet om bommen. Må ikke bruges til at samle to tunge liner'], ['Flagknob', 'Samler to liner, også når de har forskellig tykkelse'])}
<p>Øv knobene med en line i hånden, til du kan dem uden at tænke.</p><p><a class="btn" href="#/knob">Se, hvordan de bindes</a></p>
${H('Tjek splitter og fald ved kajen. Der er det nemt.')}` },

  { n: 'Sæt og trim riggen', k: 'Rigtrim', x: 0, h: () => `
<p>Riggen er grundlaget. Står den for løst, bliver fokken for rund, og båden krænger mere. Ifølge Dansk Sejlunion sætter mange tursejlere riggen for løst.</p>
${P('Masten kan falde ned, hvis noget er slidt eller samlet forkert. Er du usikker, eller er båden gammel, så få en rigger til at hjælpe. Følg altid mastefabrikantens tal.')}
<h3>I havnen</h3>
${Mk('Fedt vantskruernes gevind.', 'Sæt masten lodret til siderne med forstag og topvant. Mål fra toppen til samme punkt i hver side med storfaldet.', 'Læg masten lidt agterover. Forstagets længde bestemmer hvor meget.', 'Spænd topvantene skiftevis og lige meget i begge sider.', 'Spænd undervantene lidt mindre, så masten får en let krumning fremad på midten.', 'Kig op langs masten. Den skal være helt lige til siderne.', 'Sæt splitter i alle vantskruer, og tape skarpe ender.')}
${T(['Rigtype', 'Krumning fremad på midten'], ['Mast med rullestorsejl', 'Næsten lige'], ['Masthead, forstag går til toppen', 'Let krumning'], ['Brøkdelsrig med bagudvendte salinger', 'Godt en mastebredde'])}
<h3>På vandet</h3>
${Mk('Sejl bidevind i en jævn vind.', 'Se på vantene i læ. De må ikke hænge og slaske.', 'Er de slappe, så stram dem i læ, og tæl omgangene.', 'Stagvend, og stram lige så mange omgange i den nye læside.', 'Kig op langs masten igen, og sæt splitterne i.')}
<p>Gør det om efter årets første ture i frisk vind, for wirerne sætter sig. En rigspændingsmåler gør det lettere at ramme det samme næste år.</p>
<h3>Mærk på roret</h3>
${T(['Båden', 'Betyder', 'Gør dette'], ['<b>Luvgirig</b>', 'Drejer selv op i vinden, og roret trækker', 'Rejs masten lidt, eller flyt mastefoden frem'], ['<b>Lægirig</b>', 'Falder selv af. Ubehageligt og mindre sikkert', 'Læg masten lidt mere agterover'], ['<b>God balance</b>', 'En anelse luvgirig', 'Roret står højst 2-3 grader ude på bidevind'])}
<p>Trim først sejlene, og reb, hvis det blæser. Hjælper det ikke, så ret på masten.</p>
${H('Lige meget i begge sider, og splitter i til sidst.')}` },

  { n: 'Trim sejlene', k: 'Sejltrim', x: 0, h: () => `
<h3>Start her på alle kurser</h3>
${Mk('Styr en fast kurs.', 'Slæk skødet, til sejlet blafrer forrest.', 'Hal ind, til det lige holder op.', 'Fokken først, så storsejlet.', 'Gør det igen, hver gang kurs eller vind ændrer sig.')}
<h3>Læs trådene på fokken</h3>
${F('ill:tickler', 'Rød tråd sidder på luvsiden, og grøn stiplet tråd på læsiden.')}
${T(['Tråden, der flagrer', 'Skødet', 'Eller styr'], ['Luv', 'Hal ind', 'Fald lidt af'], ['Læ', 'Slæk', 'Skær lidt op'])}
<p>På bidevind er skødet fast, og du styrer efter trådene. På de andre kurser holder du kursen og flytter skødet.</p>
<h3>Skødevognen til fokken</h3>
${F('ill:vogn', 'En linje fra midten af forliget (1) gennem skødebarmen (2) rammer cirka det rigtige sted til vognen (3).')}
<ul><li>Blafrer toppen først, er sejlet for åbent. Flyt vognen <b>frem</b>.</li><li>Er toppen for lukket, og krænger båden meget, så flyt vognen <b>agter</b>.</li><li>Ruller du fokken lidt ind, skal vognen frem.</li></ul>
<h3>Storsejlets håndtag</h3>
${T(['Træk i', 'Det sker', 'Bruges'], ['Storfald', 'Sejlet bliver fladere, og bugen rykker frem', 'Stram, når der er rynker langs masten, og når vinden øger'], ['Storskøde', 'Haler bommen ind og lukker toppen', 'Hele tiden'], ['Udhal', 'Flader sejlet forneden', 'Stram i frisk vind, slæk i let vind og sø'], ['Kickingstrap', 'Holder bommen nede, når skødet er slækket', 'Fra halvvind til læns'], ['Løjgang', 'Flytter bommen uden at ændre sejlets form', 'Mod læ, når roret trækker'], ['Hækstag', 'Strammer forstaget og åbner toppen på mange brøkdelsrigge', 'Stram i frisk vind'])}
<p>På bidevind er øverste sejlpind cirka parallel med bommen, når du kigger op i sejlet. Gemmer den øverste tråd i agterliget sig bag sejlet, så slæk lidt på skødet.</p>
<h3>Let eller frisk vind</h3>
${T(['', 'Let vind', 'Frisk vind'], ['Form', 'Rundere sejl', 'Flade sejl'], ['Fald og udhal', 'Lidt løsere', 'Stramt'], ['Vægt om bord', 'Lidt i læ', 'I luv'], ['Ved for meget pres', 'Fald lidt af for fart', 'Slæk, løjgang i læ, og reb'])}
<p><a class="btn" href="#/trim">Prøv trimtræneren</a></p>
${H('For løst blafrer, for stramt bremser. Det sidste ser pænt ud, så det overser mange.')}` },

  { n: 'Sæt, reb og bjærg sejl', k: 'Sætning og reb', x: 0, h: () => `
<h3>Sæt storsejlet</h3>
${Mk('Find plads, og sejl langsomt op mod vinden.', 'Løsn storskøde og kickingstrap. Bommen skal være fri.', 'Hold hovederne væk fra bommen.', 'Hal faldet op, og kig op imens. Stop, hvis noget sætter sig fast.', 'Stram, til rynkerne langs masten er væk, og gør faldet fast.', 'Slæk bomdirken, og læg faldet klar til at løbe frit.', 'Fald af til din kurs, og hal skødet ind.')}
<p>Sæt derefter fokken. Skal du sejle ud af en snæver plads, kan fokken alene være nemmest, når vinden kommer agterfra.</p>
<h3>Reb i tide</h3>
<p>Reb, når du første gang tænker på det. Tegn på for meget sejl er stor krængning, hårdt rortryk, og at båden drejer op i pustene. Tag reb efter pustene, ikke efter middelvinden. På de fleste turbåde tager man storsejlet først.</p>
${F('ill:reb', '1 er den nye halsbarm ved masten, 2 er den nye skødebarm, og 3 er det sænkede fald.')}
${Mk('Sejl bidevind, og slæk storskødet, til sejlet ikke trækker.', 'Løsn kickingstrap, og stram bomdirken, så bommen ikke falder.', 'Slæk faldet, til rebøjet ved masten kan sættes fast.', 'Stram faldet igen.', 'Hal reblinen ved agterliget helt ind.', 'Løsn bomdirken, stram kickingstrap, og hal skødet ind.', 'Bind det løse sejl op uden at stramme det om bommen.')}
<p>Rullefok: Slæk skødet lidt, rul ind med jævnt træk, og flyt skødevognen frem.</p>
<h3>Bjærg sejlene</h3>
${Mk('Vælg et sted med plads og læ.', 'Rul eller sænk fokken først, så fordækket er frit.', 'Gå op mod vinden, og stram bomdirken.', 'Slip faldet kontrolleret, og træk sejlet ned langs masten.', 'Bind det med råbåndsknob, og hal storskødet fast.')}
<h3>Optrækkende byge</h3>
<p>Se efter mørke skyer, en skarp skykant og hvidt vand. Tag veste på, reb eller bjærg sejl med det samme, og find åbent vand væk fra land i læ. Luk lugerne. Kommer pustet, før du er klar, så slip skøderne.</p>
${H('Slip skødet, når båden krænger for meget. Det er sejlbådens bremse.')}` },

  { n: 'Vend, bom og kryds', k: 'Vending og kryds', x: 0, h: () => `
<h3>Stagvending</h3>
${F('ill:stagvend', '1: Bidevind med god fart. 2: Roret lægges om. 3: Sejlene skifter side. 4: Bidevind på den nye halse.')}
${D(['Rorsmand', 'Klar til at vende?'], ['Gast', 'Klar.'], ['Rorsmand', 'Vi vender.'], ['Gast', 'Slipper fokken, når den blafrer, og haler den ind i den nye læside.'])}
${Mk('Se dig for i alle retninger, også bagud i den nye retning.', 'Få fart på bidevind.', 'Læg roret roligt om. For hårdt ror bremser båden.', 'Slip fokken, når stævnen er i vindøjet.', 'Ret op på den nye bidevind, og hal fokken ind, før den trækker hårdt.')}
<p><b>Går båden i stå i vindøjet?</b> Hold fokken bak, altså på den gamle side, så den skubber stævnen rundt. Driver båden baglæns, virker roret omvendt.</p>
<h3>Bomning</h3>
${F('ill:bom', '1: Næsten læns. 2: Storsejlet hales ind på midten. 3: Agterenden går gennem vinden. 4: Skødet slækkes hurtigt ud.')}
${P('Bommen kan slå ihjel. Sig det højt, før du bommer, og hold alle hoveder nede. Er vinden for hård, så stagvend i stedet.')}
${Mk('Se dig for, og sig “klar til at bomme”.', 'Fald af til læns.', 'Hal storskødet ind, til bommen er midtskibs.', 'Drej roligt, til vinden tager sejlet fra den anden side.', 'Slæk skødet hurtigt ud, og hold igen på roret, så båden ikke drejer op.', 'Flyt fokken over.')}
<p>Undgå at sejle plat læns i sø. Hold lidt til siden, så en utilsigtet bomning ikke overrasker dig. En bompreventer, en line fra bommen og frem, kan holde bommen på lange stræk.</p>
<h3>Kryds op mod vinden</h3>
${F('ill:kryds', 'Du når målet i zigzag, skiftevis på bagbord og styrbord halse.')}
<ul><li>Vend, når målet er cirka tværs, altså når du kan nå det på den anden halse.</li><li>Tag korte ben i snævre løb, og hold øje med dybden på kanterne.</li><li>Drejer vinden, så du må falde af, er det ofte et godt tidspunkt at vende.</li><li>Klem ikke båden for tæt til vinden. Fart giver mindre afdrift.</li></ul>
${H('Stagvending: stævnen gennem vinden. Bomning: agterenden gennem vinden.')}` },

  { n: 'Mand over bord og bøje for sejl', k: 'Redning for sejl', x: 0, h: () => `
<p>Målet er at ligge stille ved personen med blafrende sejl. Det træner du bedst ved at samle en bøje op.</p>
${P('I virkeligheden bruger du alt, hvad der hjælper, også motoren. Men pas på liner i vandet, og stop skruen, når personen er tæt på. Kald Mayday tidligt.')}
<h3>Første sekunder</h3>
${Mk('Råb “mand over bord”.', 'Kast redningskransen.', 'Sæt én person til kun at pege på den, der ligger i vandet.', 'Tryk på MOB på GPS’en.', 'Begynd manøvren, og gør line og stige klar.')}
<h3>Ottetalsmanøvren</h3>
${F('ill:mob8', '1: Personen falder i. 2: Fald af til agten for tværs. 3: Skær op, og stagvend. 4: Fald af, så du kommer i læ. 5: Op på bidevind, og slæk alle sejl.')}
<p>Sejl cirka 6-8 bådlængder væk, før du vender. Så er der plads til at få styr på båden og komme tilbage på en god kurs. Manøvren undgår en bomning og er derfor god i frisk vind.</p>
<h3>Bommemanøvren</h3>
<p>Fald helt af, bom kontrolleret, og skær op til bidevind mod personen. Den er hurtig og fylder mindre, men kræver øvelse og passer bedst til let og jævn vind.</p>
<h3>Find den rigtige vinkel</h3>
${F('ill:bojen', 'Kom altid fra det grønne felt i læ af bøjen, på bidevind eller lidt lavere.')}
<ul><li>Slæk skøderne et stykke før. Hal kort ind, hvis du mangler fart.</li><li>Kan du ikke få sejlene til at blafre, kommer du fra en forkert vinkel. Sejl ud, og prøv igen.</li><li>Kom tilbage med personen i læ side af båden. Fribordet er lavere der, og båden driver ikke væk. Lig helt stille, så du ikke sejler på personen.</li></ul>
<h3>Få personen op</h3>
<p>Få først en line om personen. Brug stige, slynge og et fald på spillet. Løft helst vandret, hvis personen har ligget længe i koldt vand. Aftal hjemmefra, hvordan I gør, hvis personen er bevidstløs, for det kan du blive spurgt om til prøven.</p>
<p><a class="btn lys" href="#/luft/12">Øv rækkefølgen</a></p>
${H('Fald af, vend, kom fra læ, slæk ud.')}` },

  { n: 'I havn kun for sejl', k: 'Havn for sejl', x: 0, h: () => `
<p>Uden motor er skødet din gas og din bremse. Du kan kun stoppe ved at slække sejlene, dreje op mod vinden eller tage sejlene ned.</p>
${P('Øv det først på åbent vand med en bøje. Tjek om havnen tillader sejlads for sejl, og hav motor eller anker klar.')}
<p>Mange danske pladser har pæle. Hvordan du går ind mellem dem, står i <a href="#/emne/44">lektionen om pælepladser</a>.</p>
<h3>Vælg metode efter vinden</h3>
${T(['Vinden ved pladsen', 'Sådan kommer du ind'], ['Forfra', 'Opskud: sejl tæt på, drej op mod vinden, og glid det sidste stykke'], ['Langs kajen', 'Læg til mod vinden på langsom bidevind, og slip skøderne'], ['Væk fra kajen', 'Kom ind på bidevind i en skrå vinkel, slæk ud, og få en line i land hurtigt'], ['Ind mod kajen', 'Tag storsejlet ned ude på vandet. Stop parallelt med kajen, og lad båden drive ind på fenderne'], ['Agterfra ind i pladsen', 'Tag storsejlet ned i god tid. Brug lidt fok eller ingen sejl, og brems med en agterline på pælen'])}
<p>Med vinden agten for tværs kan storsejlet ikke slækkes nok til at blafre, fordi vantene er i vejen. Derfor skal det ned, før du går ind den vej.</p>
<h3>Opskud</h3>
${F('ill:opskud', '1: Halvvind mod pladsen. 2: Drej op, og slip skøderne. 3: Båden glider, til den står stille ved broen.')}
<p>Hvor langt båden glider, afhænger af vægt, fart, vind og sø. En tung båd glider langt, og en let båd stopper hurtigt. Prøv det ved en bøje ti gange, og tæl bådlængder.</p>
<h3>Læg til langs kajen</h3>
${F('ill:sejlkaj', '1: Bidevind med lidt fart. 2: Slip skøderne, og ret op. 3: Midterlinen først.')}
${Mk('Sejl forbi en gang, og se på plads, vind og flugtvej.', 'Sæt fendere og liner klar, og sig, hvem der gør hvad.', 'Sejl ind i en skrå vinkel, og styr farten med skødet.', 'Slip skøderne helt et par bådlængder før.', 'Drej op langs kajen, og træd roligt i land med midterlinen.', 'Få sejlene ned med det samme.')}
<h3>Sejl fra bro eller kaj</h3>
${F('ill:frasejl', '1: Vinden er forfra, og storsejlet blafrer. 2: Hold fokken bak, så stævnen drejer. 3: Slip bakken, hal ind, og sejl.')}
<ul><li><b>Vind forfra eller fra kajen:</b> Sæt storsejlet ved pladsen. Skub fra, og hold fokken ud til den side, du vil have stævnen <b>væk</b> fra.</li><li><b>Vind agterfra:</b> Sejl ud på fokken alene, og sæt storsejlet, når der er plads.</li><li><b>Vind ind mod kajen:</b> Flyt båden med liner til en bedre plads, eller hal dig ud til en pæl eller et anker. Brug motor, hvis du er i tvivl.</li></ul>
<p>Båden bakker, før den får styrefart. Når den går baglæns, virker roret omvendt.</p>
${H('Vær klar til at sejle ud igen, indtil den første line sidder fast.')}` },

  { n: 'Den praktiske prøve', k: 'Praktisk prøve', x: 0, h: () => `
<p>Den praktiske prøve foregår om bord. Du er fører af båden og skal både sejle den og lede besætningen. Listen her følger Danish Yacht Unions prøvekrav fra 2024. Spørg din skole eller censor, hvordan de gør.</p>
<h3>Skal det være kun for sejl?</h3>
<p>Ikke altid. Har båden både sejl og motor, vælger du selv, hvad du bruger, men det skal passe til båden. I en større sejlbåd med god motor kan du sejle for sejl ude og for motor i havnen. I en lille kølbåd som en folkebåd bør prøven tages for sejl. Du skal under alle omstændigheder vise, at du kan betjene en motor.</p>
<h3>Det skal du kunne</h3>
${T(['Del', 'Du skal vise'], ['Klargøring', 'Båden er sødygtig, sikkerhedsudstyret er i orden, og alle kender deres opgave'], ['Knob', 'Pælestik, halvstik, rundtørn, klampestik, råbåndsknob og flagknob'], ['Havn', 'Gå fra og til kaj og bro med pæle'], ['Styring', 'Efter kompas, et punkt langt væk og mærker over ét'], ['Sejl', 'Sætte, bjærge og rebe. Trimme på bidevind og rumskøds'], ['Manøvrer', 'Stagvending og bomning'], ['Mand over bord', 'Komme helt hen til bøjen og ligge stille. En let berøring er tilladt'], ['Motor', 'Starte, stoppe og nødstoppe. Gear, olie, brændstof, køling og udluftning'])}
<p>Bro med pæle er et fast krav. Øv den i <a href="#/emne/44">lektionen om pælepladser</a>.</p>
<h3>Det kan du blive spurgt om</h3>
<ul><li>Hvordan får du en bevidstløs person om bord?</li><li>Hvordan gør du en slæbetrosse fast?</li><li>Hvornår bruger du anker, og hvornår drivanker?</li><li>Hvad gør du, når en byge trækker op?</li><li>Hvor skal folk sidde i dårligt vejr?</li><li>Hvad siger vejrudsigten i dag?</li><li>Hvilke lokale regler gælder her?</li></ul>
<h3>Vejr og båd</h3>
<p>Under cirka 4 m/s er der normalt for lidt vind til en prøve for sejl, og over 12-14 m/s bliver den normalt udsat. Bådens vandlinje skal være mindst 5 meter, og skroget under 24 meter.</p>
<h3>Sådan gør du et godt indtryk</h3>
${Mk('Tænk højt. Sig, hvad du ser, og hvad du vil gøre.', 'Giv korte kommandoer, og vent på svar.', 'Se dig for før hver manøvre, og sig, hvem der viger.', 'Bryd en dårlig manøvre af i god tid, og prøv igen.', 'Hold øje med, at besætningen er tryg og sidder sikkert.')}
<p class="knapper"><a class="btn" href="#/sejltjek">Åbn øvelseslisten</a><a class="btn lys" href="#/quiz/pmix">Tag sejlquizzen</a></p>
${H('Overblik, udkig og klare kommandoer tæller lige så meget som en pæn vending.')}` }
];
TOPALL.push(...STOP);

const STJEK = [
  { n: 'Rig til', t: ['Vejrudsigt og sejlføring besluttet', 'Vantskruer og splitter set efter', 'Fald løber frit og er ikke snoet', 'Fokkeskøder ført rigtigt med knob i enden', 'Sejlpinde sat i', 'Rebliner klar', 'Kickingstrap og bomdirk virker', 'Anker klar', 'Veste på, og opgaver fordelt'] },
  { n: 'Øvelser: sejl', t: ['Sætte og bjærge storsejl', 'Tage og slippe et reb', 'Trimme på bidevind', 'Trimme på halvvind', 'Trimme på læns', 'Ti stagvendinger uden at gå i stå', 'Ti rolige bomninger', 'Krydse op til et mærke', 'Ligge bi', 'Sejle kun for storsejl og kun for fok'] },
  { n: 'Øvelser: styring', t: ['Holde kompaskurs i fem minutter', 'Styre mod et punkt langt væk', 'Holde to mærker over ét i strøm eller sidevind', 'Fortælle, hvem der viger, ved hver båd vi møder'] },
  { n: 'Øvelser: mand over bord', t: ['Ligge stille ved en bøje fra begge halse', 'Ottetalsmanøvre', 'Bommemanøvre i let vind', 'Manøvre for motor', 'Få en person op med det grej, vi har'] },
  { n: 'Øvelser: havn', t: ['Opskud til en bøje', 'Fra og til kaj for motor', 'Ind og ud af plads med pæle', 'Til kaj for sejl i let vind', 'Fra kaj med bak fok', 'Afbryde et anløb og sejle ud igen'] },
  { n: 'Øvelser: knob og motor', t: ['Pælestik på under ti sekunder', 'Dobbelt halvstik og rundtørn', 'Klampestik', 'Råbåndsknob og flagknob', 'Starte, stoppe og nødstoppe motoren', 'Tjekke olie, brændstof og køling', 'Forklare udluftning af diesel'] }
];
RAEKKE.push(
  { n: 'Sejl: stagvending', t: ['Se dig for, og få god fart på bidevind', 'Spørg, om besætningen er klar', 'Sig, at I vender, og læg roret om', 'Slip fokken, når stævnen er i vindøjet', 'Ret op på den nye bidevind', 'Hal fokken ind i den nye læside, og trim'] },
  { n: 'Sejl: mand over bord med ottetal', t: ['Råb, og kast redningskransen', 'Sæt en person til at pege', 'Fald af til agten for tværs, 6-8 bådlængder', 'Skær op, og stagvend', 'Fald af, så du kommer i læ af personen', 'Gå op på bidevind, og slæk alle sejl', 'Lig stille, og få en line om personen'] },
  { n: 'Sejl: tag et reb i storsejlet', t: ['Slæk storskødet på bidevind', 'Løsn kickingstrap, og stram bomdirken', 'Slæk faldet', 'Sæt rebøjet fast ved masten', 'Stram faldet', 'Hal reblinen ved agterliget ind', 'Løsn bomdirken, og trim kickingstrap og skøde'] });

RAW.push(
[35,'Hvad er bidevind?','Så tæt mod vinden, som båden kan sejle','Vinden lige ind fra siden','Vinden lige bagfra','Når båden ligger stille','På en almindelig turbåd er det cirka 45 grader fra vinden.','ill:kurser'],
[35,'Hvad betyder det at falde af?','At dreje væk fra vinden','At dreje mod vinden','At tage sejlene ned','At miste fart i vindøjet','Det modsatte er at skære op.'],
[35,'Vinden kommer ind over bagbord side. Hvilken halse sejler du på?','Bagbord halse','Styrbord halse','Ingen, du sejler læns','Det afhænger af motoren','På bagbord halse viger du for en sejlbåd på styrbord halse.','ill:kurser'],
[35,'Hvor kommer den tilsyneladende vind fra, når båden får fart på?','Mere forfra end den sande vind','Mere bagfra end den sande vind','Altid lige fra siden','Fra samme sted som strømmen','Bådens egen fartvind blander sig med den sande vind.'],
[35,'Hvordan står sejlene på læns?','Næsten helt ude','Halet helt ind','På midten','De skal være nede','Jo længere du falder af, jo mere slækker du.','ill:kurser'],
[36,'Hvad gør kickingstrap?','Holder bommen nede','Hejser fokken','Holder masten til siden','Styrer roret','Den er vigtigst, når storskødet er slækket.','ill:rigdele'],
[36,'Hvilken del hører til den stående rig?','Forstaget','Storfaldet','Fokkeskødet','Reblinen','Fald, skøder og rebliner er løbende rig.','ill:rigdele'],
[36,'Hvad hedder sejlets bagkant?','Agterlig','Forlig','Underlig','Halsbarm','Forliget er forkanten, og underliget er underkanten.','ill:sejldele'],
[36,'Hvilket knob laver et øje, der ikke strammer sig?','Pælestik','Råbåndsknob','Flagknob','Klampestik','Det bruges blandt andet til fokkeskøder og fortøjninger.'],
[36,'Hvad bruger du et flagknob til?','At samle to liner','At gøre fald fast på klampen','At lave et øje','At binde båden til en pæl','Det holder også, når linerne har forskellig tykkelse.'],
[37,'Du sejler bidevind, og vantene i læ hænger slappe. Hvad gør du?','Strammer lige meget i begge sider','Slækker vantene i luv','Strammer kun i den ene side','Ingenting, det er normalt','Stram i læ, vend, og stram samme antal omgange i den anden side.'],
[37,'Hvad betyder det, at båden er luvgirig?','Den drejer selv op mod vinden','Den drejer selv væk fra vinden','Den krænger altid mod luv','Den kan ikke vende','En anelse luvgirighed er godt. For meget bremser og trætter.'],
[37,'Hvad sætter du altid i vantskruerne, når riggen er trimmet?','Splitter','Ekstra olie','Snor','Sejlpinde','Uden sikring kan de dreje sig løse.'],
[37,'Hvordan skal masten stå set bagfra?','Helt lige','Krummet mod luv','Krummet mod læ','Skråt til styrbord','Set fra siden må de fleste master krumme lidt fremad på midten.'],
[37,'Båden er for hård på roret, selv med rigtigt trimmede og rebede sejl. Hvad kan du gøre ved masten?','Rejse den lidt mere op','Lægge den mere agterover','Slække alle vant','Fjerne hækstaget','Så flytter sejlenes tryk sig frem, og båden bliver mindre luvgirig.'],
[38,'Tråden på fokkens luvside flagrer. Hvad gør du?','Haler skødet ind eller falder af','Slækker skødet eller skærer op','Slækker faldet','Flytter vognen helt agter','Sejlet er for løst til kursen.','ill:tickler'],
[38,'Tråden på fokkens læside flagrer. Hvad gør du?','Slækker skødet eller skærer op','Haler skødet ind eller falder af','Strammer hækstaget','Tager fokken ned','Sejlet er halet for hårdt.','ill:tickler'],
[38,'Fokkens top blafrer, men bunden trækker. Hvor flytter du skødevognen?','Frem','Agter','Den skal ikke flyttes','Over i den anden side','Så trækker skødet mere nedad, og toppen lukker.','ill:vogn'],
[38,'Der er vandrette rynker langs masten i storsejlet. Hvad mangler?','Mere stram i faldet','Mere slæk i faldet','Et nyt ror','Mere fart','Rynkerne viser, at forliget er for løst.'],
[38,'Vinden øger. Hvordan skal sejlene formes?','Fladere','Rundere','Løsere i faldet','Uændret','Stram fald, udhal og hækstag, og reb i tide.'],
[38,'Hvad bruger du løjgangen til, når roret trækker hårdt?','Kører vognen mod læ','Kører vognen mod luv','Tager vognen af','Låser roret','Det tager trykket af storsejlet uden at ændre formen.'],
[39,'Hvordan ligger båden, når du sætter storsejlet?','Op mod vinden','Med vinden agterfra','Halvvind med stramt skøde','Fortøjet med vinden agterfra','Så blafrer sejlet frit og kan hales op.'],
[39,'Hvornår er det bedst at rebe?','Før det bliver nødvendigt','Når båden ligger på siden','Når du er i havn','Når sejlet er revnet','Det er lettere og sikrere at gøre det tidligt.'],
[39,'Hvad gør du, før du slækker faldet for at rebe?','Strammer bomdirken','Strammer kickingstrap','Haler skødet helt ind','Tager sejlpindene ud','Ellers falder bommen ned.','ill:reb'],
[39,'Båden krænger voldsomt i et pust. Hvad er den hurtigste hjælp?','Slippe storskødet','Hale skødet ind','Gå ned i kahytten','Stramme kickingstrap','Så mister sejlet trækket, og båden retter sig op.'],
[39,'En mørk byge er på vej. Hvad gør du først?','Mindsker sejl og tager vest på','Sætter mere sejl for at nå hjem','Går tæt på land i læ','Slukker lanternerne','Du skal også have god plads omkring dig.'],
[40,'Hvilken del af båden går gennem vinden i en stagvending?','Stævnen','Agterenden','Kølen','Ingen af dem','I en bomning er det agterenden.','ill:stagvend'],
[40,'Båden er gået i stå i vindøjet. Hvordan hjælper fokken?','Hold den bak på den gamle side','Tag den helt ned','Slip den helt løs','Hal den midtskibs','Vinden skubber så stævnen rundt.'],
[40,'Hvad gør du med storskødet lige før en bomning?','Haler det ind til midten','Slipper det helt','Binder det til roret','Lader det være','Så bliver slaget kort.','ill:bom'],
[40,'Det blæser hårdt, og du skal skifte halse fra læns. Hvad er sikrest?','Skære op og stagvende','Bomme hurtigt uden at hale ind','Slippe roret','Sætte mere sejl','En hård bomning kan skade både folk og rig.'],
[40,'Dit mål ligger lige mod vinden. Hvordan når du det for sejl?','Krydser i zigzag','Sejler lige på det','Venter i vindøjet','Sejler læns først','Du sejler skiftevis bidevind på hver halse.','ill:kryds'],
[41,'Fra hvilken side nærmer du dig en bøje for at kunne stoppe?','Fra læ','Fra luv','Med vinden agterfra','Det er lige meget','Så kan sejlene blafre, når du slækker skøderne.','ill:bojen'],
[41,'Hvad gør du først efter mand over bord på bidevind i ottetalsmanøvren?','Falder af til agten for tværs','Tager sejlene ned','Bommer med det samme','Lægger bi','Du får afstand og plads til at vende.','ill:mob8'],
[41,'Hvorfor er ottetalsmanøvren god i frisk vind?','Du slipper for at bomme','Den er den korteste','Du behøver ikke vende','Den bruger motoren','Du skifter halse med en stagvending.','ill:mob8'],
[41,'Hvad er den vigtigste opgave for den, der er udpeget som udkig?','At pege på personen hele tiden','At styre båden','At rulle fokken','At finde søkortet','Et hoved i bølger forsvinder hurtigt af syne.'],
[41,'Du er næsten fremme ved bøjen og har for meget fart. Sejlene er slækket, men trækker stadig. Hvad er galt?','Vinklen til vinden er for lav','Vinden er for svag','Fokken er for lille','Ankeret mangler','Kom igen fra læ på bidevind.','ill:bojen'],
[42,'Hvad er et opskud?','Dreje op mod vinden og glide til stop','Sejle hurtigt ind med vinden','Kaste ankeret fra agter','Sætte ekstra sejl','Du skal kende, hvor langt din båd glider.','ill:opskud'],
[42,'Vinden blæser lige ind mod kajen. Hvordan lægger du til for sejl?','Sejl ned, stop parallelt og driv ind','Fuldt storsejl direkte mod kajen','Bom lige foran kajen','Sæt spiler','Fenderne tager imod.'],
[42,'Hvorfor skal storsejlet ned, før du går ind med vinden agterfra?','Det kan ikke slækkes nok til at stoppe','Det skygger for solen','Det gør fokken våd','Loven forbyder det','Vantene stopper bommen, så sejlet bliver ved med at trække.'],
[42,'Du ligger med vinden forfra og vil have stævnen mod styrbord. Hvor holder du fokken?','Ud til bagbord','Ud til styrbord','Midt på','Nede','Vinden skubber på fokken og stævnen væk fra den side.','ill:frasejl'],
[42,'Båden driver baglæns. Hvordan virker roret?','Omvendt','Som normalt','Slet ikke, uanset fart','Dobbelt så hårdt','Vandet rammer roret fra den anden side.'],
[43,'Båden har både sejl og motor. Hvem vælger, hvad du bruger til den praktiske prøve?','Du vælger selv, når det passer til båden','Det skal altid være sejl','Det skal altid være motor','Havnefogeden bestemmer','Manøvrer ude kan være for sejl og havn for motor.'],
[43,'Hvad skal du nå ved bøjen i mand over bord-prøven?','Komme helt hen og ligge stille','Sejle hurtigt forbi','Ramme den hårdt','Holde 20 meters afstand','En let berøring er tilladt, men du må ikke sejle på den.'],
[43,'Hvilken rolle har du under den praktiske prøve?','Fører af båden','Gast','Passager','Kun navigatør','Du leder besætningen og har ansvar for udkig og vigeregler.'],
[43,'Hvor lidt vind er normalt for lidt til en prøve for sejl?','Under cirka 4 m/s','Under cirka 8 m/s','Under cirka 12 m/s','Der er ingen vejledning','Over 12-14 m/s bliver prøven normalt udsat.'],
[43,'Du bryder en dårlig manøvre af og prøver igen. Hvad viser det?','Godt overblik','At du er dumpet','At du ikke kan styre','At båden er i stykker','Det er bedre end at tvinge en manøvre igennem.']
);
const kursNavn = a => { a = Math.abs(a); return a < 38 ? 'Vindøjet' : a < 60 ? 'Bidevind' : a < 80 ? 'Foran for tværs' : a <= 100 ? 'Halvvind' : a < 160 ? 'Agten for tværs' : 'Læns'; };
/* 0 = kan ikke sejle, 1 = for løst, 2 = for stramt, 3 = godt */
const trimStatus = (a, b) => Math.abs(a) < 38 ? 0 : b > ideal(a) + 9 ? 1 : b < ideal(a) - 9 ? 2 : 3;

/* ---------- Sejl: sider ---------- */
function sejl() {
  app.innerHTML = `<section class="mhero"><div><h1>Sejl med vinden</h1><p>Rig, trim og manøvrer kun for sejl. Lavet til dig, der skal til den praktiske prøve.</p><p class="knapper"><a class="btn" href="#/emne/35">Begynd her</a><a class="btn lys" href="#/trim">Prøv trimtræneren</a></p></div><div>${img('ill:kurser')}</div></section>
  <h2>Lektioner</h2>${lekt(35, 44)}<h2>Øv dig</h2><div class="valg">${mereRk('#/trim', 'Trimtræner', 'Drej båden, og sæt sejlene rigtigt')}${mereRk('#/knob', 'Bind knobene', 'Seks knob tegnet trin for trin')}${mereRk('#/quiz/pmix', 'Sejlquiz', '15 spørgsmål om rig, trim og manøvrer')}${mereRk('#/sejltjek', 'Øvelsesliste', 'Alt det, du skal have prøvet før prøven')}${mereRk('#/luft/11', 'Stagvending', 'Sæt trinnene i rigtig rækkefølge')}${mereRk('#/luft/12', 'Mand over bord', 'Ottetalsmanøvren trin for trin')}${mereRk('#/luft/13', 'Tag et reb', 'Fra fuldt sejl til rebet')}</div>
  <p class="note">Sejlads læres på vandet. Brug siderne til at forberede dig, og øv med en instruktør eller en erfaren sejler.</p>`;
}
function sejltjek() { lister(STJEK, 'e', '<p><a href="#/sejl">Tilbage til sejl</a></p><h1>Øv til den praktiske prøve</h1><p>Sæt flueben, når du har prøvet det og føler dig sikker.</p>'); }
function trimtr() {
  let a = 90, b = 10, op = null, klaret = 0;
  app.innerHTML = `<section class="smal"><p><a href="#/sejl">Tilbage til sejl</a></p><h1>Trimtræner</h1><p id="opg" class="opg" aria-live="polite"></p><div id="tb"></div><div class="skyd"><label>Kurs <input type="range" id="ku" min="-180" max="180" step="5" value="${a}"></label><label>Skøde, fra halet ind til slækket ud <input type="range" id="sk" min="0" max="90" step="2" value="${b}"></label></div><div class="svar" id="st" aria-live="polite"></div><p class="knapper"><button class="btn" id="ny">Ny opgave</button></p><p class="note">Tegningen er forenklet. En rigtig båd har også afdrift, sø og tilsyneladende vind.</p></section>`;
  const O = [['Bidevind', 50], ['Halvvind', 90], ['Agten for tværs', 130], ['Læns', 175]];
  const vis = () => {
    const t = trimStatus(a, b), k = kursNavn(a), h = a >= 0 ? 'bagbord' : 'styrbord', ramt = op && t === 3 && k === op[0] && h === op[1];
    const fart = t ? Math.round((t === 3 ? 1 : Math.max(.15, 1 - Math.abs(b - ideal(a)) / 50)) * (Math.abs(a) < 60 ? 70 : Math.abs(a) < 160 ? 100 : 75)) : 0;
    $('#tb').innerHTML = svg(400, 300, `<path d="M200 165L118 60A134 134 0 0 1 282 60z" fill="#f3c9cc"/>` + VN(200, 8) + sbd(200, 165, a, { b, s: 2.1, fl: t === 0 || t === 1 }) + txt(14, 262, 'Fart', { a: 'start', s: 14, w: 700 }) + `<rect x="14" y="272" width="372" height="12" fill="#fff" stroke="${C.ink}"/><rect x="14" y="272" width="${372 * fart / 100}" height="12" fill="${C.b}"/>`, SO);
    if (ramt) { klaret++; op = null; }
    $('#st').className = 'svar ' + (t === 3 ? 'ok' : 'nej');
    $('#st').innerHTML = `<b>${ramt ? 'Løst! ' : ''}${k}${t ? ', ' + h + ' halse' : ''}</b><div>${['Du er for tæt på vinden. Fald af, så båden kan sejle.', 'Sejlet blafrer. Hal skødet ind.', 'Sejlet er for stramt. Slæk ud.', 'Sejlene trækker godt.'][t]}</div>`;
    $('#opg').innerHTML = op ? `<b>Opgave:</b> Sejl ${op[0].toLowerCase()} på ${op[1]} halse med rigtigt trim.` : ramt ? `Du har løst ${klaret}. Tryk på Ny opgave.` : 'Flyt på de to skydere, og se, hvad der sker.';
  };
  $('#ku').oninput = e => { a = +e.target.value; vis(); }; $('#sk').oninput = e => { b = +e.target.value; vis(); };
  $('#ny').onclick = () => { let o; do { o = [mix(O)[0][0], mix(['styrbord', 'bagbord'])[0]]; } while (o[0] === kursNavn(a) && o[1] === (a >= 0 ? 'bagbord' : 'styrbord')); op = o; vis(); $('#opg').scrollIntoView({ block: 'nearest' }); }; vis();
}
