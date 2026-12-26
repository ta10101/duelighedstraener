/* VHF og solosejlads: tegninger, lektioner, tjeklister og spørgsmål. Emne 27-34. Indgår ikke i prøverne.
   Kilder: Søsportens Sikkerhedsråd, Søfartsstyrelsen, Forsvaret (Lyngby Radio), Dansk Sejlunion, Bådmagasinet, Sejlerhåndbogen og Morgan's Cloud. */
/* Båd set ovenfra med stævnen mod højre. r drejer med uret, ror drejer rorbladet: + er mod styrbord (nedad) */
const bd = (x, y, r = 0, s = 1, ror = 0, o = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" opacity="${o}">${line(-98, 0, -98 - 24 * Math.cos(ror * Math.PI / 180), 24 * Math.sin(ror * Math.PI / 180), C.ink, 6)}<path d="M100 0Q58 -31 0 -32Q-60 -32 -98 -22V22Q-60 32 0 32Q58 31 100 0z" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/><path d="M45 0Q20 -15 -22 -14V14Q20 15 45 0z" fill="#d6ebf3" stroke="${C.ink}"/><rect x="-82" y="-14" width="48" height="28" rx="4" fill="#efdca0" stroke="${C.ink}"/>${circ(22, 0, 4, C.ink)}</g>`;
const kaj = (y = 206, h = 54) => `<rect x="0" y="${y}" width="400" height="${h}" fill="${C.land}"/>` + line(0, y, 400, y, C.ink, 3);
const pul = (x, y) => circ(x, y, 6, '#5d7480', C.ink, 2), tov = (...p) => `<path d="M${p.map(q => q.join(' ')).join('L')}" fill="none" stroke="${C.mag}" stroke-width="3.5" stroke-linejoin="round"/>`;
const fen = (x, y) => `<rect x="${x - 9}" y="${y - 5}" width="18" height="10" rx="5" fill="#1f5fae"/>`, vind = (x1, y1, x2, y2, tx, ty) => arrow(x1, y1, x2, y2, '#1f5fae', 5) + txt(tx, ty, 'Vind', { s: 14, w: 700, f: '#1f5fae' });
const SO = '#cfe5ee';
Object.assign(ILL, {
  vhf: () => svg(400, 250, `<rect x="20" y="30" width="270" height="150" rx="10" fill="#33475a" stroke="${C.ink}" stroke-width="2"/><rect x="92" y="48" width="126" height="72" rx="4" fill="#d9e6cf"/>` + txt(155, 98, '16', { s: 46, w: 700 }) + txt(110, 64, '25W', { s: 12 }) + txt(196, 64, 'DSC', { s: 12 })
    + circ(56, 72, 17, '#8c9aa3', C.ink) + line(56, 72, 56, 58, C.ink, 3) + circ(56, 138, 17, '#8c9aa3', C.ink) + line(56, 138, 66, 128, C.ink, 3) + `<rect x="236" y="50" width="38" height="30" rx="4" fill="${C.r}" stroke="#fff" stroke-width="2"/><rect x="98" y="136" width="44" height="26" rx="4" fill="#8c9aa3" stroke="${C.ink}"/><rect x="160" y="136" width="52" height="26" rx="4" fill="#8c9aa3" stroke="${C.ink}"/>` + txt(120, 154, '16', { s: 14, w: 700 }) + txt(186, 154, 'H/L', { s: 14, w: 700 })
    + `<path d="M288 150Q320 214 338 176" fill="none" stroke="${C.ink}" stroke-width="4"/><rect x="322" y="58" width="54" height="120" rx="12" fill="#33475a" stroke="${C.ink}" stroke-width="2"/><rect x="314" y="84" width="10" height="44" rx="4" fill="#efdca0" stroke="${C.ink}"/>` + [0, 1, 2, 3].map(i => line(338, 78 + i * 9, 362, 78 + i * 9, '#c3ced4', 3)).join('')
    + nr(255, 98, 1) + nr(120, 182, 2) + nr(186, 182, 3) + nr(32, 58, 4) + nr(32, 126, 5) + nr(300, 106, 6), '#eef6f9'),
  raek: () => svg(400, 230, `<rect y="150" width="400" height="80" fill="${C.sea}"/><path d="M300 150Q330 96 400 92V150z" fill="${C.land}" stroke="${C.ink}"/>` + line(362, 98, 362, 22, C.ink, 4) + line(350, 98, 362, 60, C.ink, 2) + line(374, 98, 362, 60, C.ink, 2) + `<path d="M30 150H96L86 166H42z" fill="#fff" stroke="${C.ink}" stroke-width="2"/>` + line(62, 150, 62, 62, C.ink, 3) + `<path d="M66 70V144H94z" fill="#fff" stroke="${C.ink}"/><path d="M190 152H226L220 162H196z" fill="#fff" stroke="${C.ink}" stroke-width="2"/>` + circ(208, 140, 6, '#efdca0', C.ink) + line(216, 146, 216, 132, C.ink, 2)
    + line(66, 60, 356, 24, C.mag, 2.5, '8 6') + line(72, 74, 204, 128, C.b, 2.5, '8 6') + txt(200, 28, 'Høj antenne: langt', { s: 14, w: 700 }) + txt(262, 114, 'Håndholdt: kort', { s: 14, w: 700 }) + txt(62, 190, 'Antenne i masten', { s: 13 }) + txt(208, 190, 'Håndholdt VHF', { s: 13 }) + txt(345, 190, 'Kystradio', { s: 13 }), '#eef6f9'),
  dsc: () => flow([['Tryk DISTRESS', 'hold i 3-5 sekunder', C.r], ['Kanal 70', 'digital alarm sendes', C.b], ['Alle DSC-radioer', 'og Lyngby Radio alarmeres', C.b], ['Skift til kanal 16', 'fuld styrke, 25 W', C.r], ['Sig Mayday', 'hvem, hvor, hvad, hvor mange', C.r], ['Slip og lyt', 'gentag, hvis ingen svarer', C.r]]),
  soloind: () => svg(400, 260, kaj() + bd(66, 54, 27, .5, 0, .55) + bd(172, 122, 24, .55, 0, .75) + bd(300, 178, 0, .72, 0) + fen(270, 204) + fen(300, 204) + fen(330, 204) + pul(286, 222) + tov([300, 200], [286, 222]) + `<path d="M108 82L128 94" stroke="${C.ink}" stroke-width="2" stroke-dasharray="4 4"/>` + vind(388, 90, 322, 90, 356, 78) + nr(66, 86, 1) + nr(172, 156, 2) + nr(300, 148, 3), SO),
  spring: () => svg(400, 260, kaj() + bd(230, 170, 0, 1, -32) + fen(170, 204) + fen(230, 204) + fen(288, 203) + pul(96, 224) + tov([216, 200], [96, 224]) + arrow(180, 112, 262, 112, C.g, 6) + txt(221, 98, 'Motor langsomt frem', { s: 14, w: 700 }) + arrow(330, 160, 330, 196, C.b, 4) + arrow(152, 140, 152, 162, C.b, 4) + nr(216, 184, 1) + nr(96, 246, 2) + nr(100, 140, 3), SO),
  frafor: () => svg(400, 260, kaj() + bd(214, 136, 24, .95, 34) + fen(284, 201) + fen(262, 203) + pul(178, 224) + tov([294, 180], [178, 224]) + arrow(186, 84, 240, 108, C.g, 6) + txt(236, 72, 'Langsomt frem', { s: 14, w: 700 }) + arrow(120, 122, 92, 74, C.b, 5) + txt(66, 62, 'Agterende ud', { s: 13 }) + vind(368, 60, 368, 112, 368, 50) + nr(290, 166, 1) + nr(178, 246, 2) + nr(102, 122, 3), SO),
  fraagter: () => svg(400, 260, kaj() + bd(196, 134, -24, .95, 0) + fen(116, 201) + fen(140, 203) + pul(226, 224) + tov([116, 180], [226, 224]) + arrow(214, 88, 160, 112, C.g, 6) + txt(150, 82, 'Langsomt bak', { s: 14, w: 700 }) + arrow(302, 114, 326, 70, C.b, 5) + txt(336, 58, 'Stævn ud', { s: 13 }) + vind(40, 60, 40, 112, 40, 50) + nr(122, 162, 1) + nr(226, 246, 2), SO),
  dobbelt: () => svg(400, 190, `<rect y="0" width="400" height="66" fill="${SO}"/><path d="M0 0H400V48Q200 66 0 48z" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/><rect y="92" width="400" height="98" fill="${C.land}"/>` + line(0, 92, 400, 92, C.ink, 3) + `<path d="M150 34C150 90 176 138 200 138C226 138 250 90 250 34" fill="none" stroke="${C.mag}" stroke-width="4"/>` + circ(200, 124, 12, '#5d7480', C.ink, 2) + line(134, 34, 166, 34, C.ink, 7) + line(234, 34, 266, 34, C.ink, 7) + txt(80, 38, 'Fast ende', { s: 14 }) + txt(328, 38, 'Slip denne ende', { s: 14 }) + txt(200, 164, 'Pullert på kajen', { s: 14 }), SO),
  boks: () => svg(400, 330, `<rect width="400" height="34" fill="${C.land}"/>` + line(0, 34, 400, 34, C.ink, 3) + bd(200, 154, -90, .95) + circ(128, 282, 8, '#b98d3e', C.ink, 2) + circ(272, 282, 8, '#b98d3e', C.ink, 2) + pul(150, 20) + pul(250, 20) + tov([182, 238], [128, 282]) + tov([218, 238], [272, 282]) + tov([194, 66], [150, 20]) + tov([206, 66], [250, 20]) + vind(34, 154, 104, 154, 68, 142) + nr(142, 258, 1) + nr(160, 52, 2) + nr(258, 258, 3) + nr(240, 52, 4) + txt(200, 24, 'Bro', { s: 14, w: 700 }) + txt(200, 312, 'Pæle', { s: 14, w: 700 }), SO),
  skruegang: () => svg(400, 220, bd(204, 100, -90, .85) + arrow(296, 70, 296, 134, C.g, 6) + txt(330, 60, 'Motor i bak', { s: 14, w: 700 }) + arrow(168, 182, 104, 182, C.mag, 6) + txt(18, 150, 'Agterenden trækker', { s: 13, a: 'start' }) + txt(18, 167, 'til bagbord', { s: 13, a: 'start' }) + `<path d="M224 196A20 12 0 1 0 190 200" fill="none" stroke="${C.ink}" stroke-width="2.5"/>` + txt(130, 60, 'Bagbord', { s: 13, f: C.r, w: 700 }) + txt(254, 160, 'Styrbord', { s: 13, f: C.g, w: 700, a: 'start' }), SO),
  livline: () => svg(400, 230, `<rect y="170" width="400" height="60" fill="${C.sea}"/><path d="M40 130H350Q340 176 300 184H92Q54 176 40 130z" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/>` + line(232, 130, 232, 10, C.ink, 5) + `<path d="M150 130L164 108H270L286 130z" fill="#d6ebf3" stroke="${C.ink}"/>` + line(66, 126, 330, 126, C.mag, 4) + circ(104, 74, 9, '#efdca0', C.ink) + line(104, 84, 104, 108, C.r, 14) + line(104, 112, 94, 128, C.ink, 5) + line(104, 112, 114, 128, C.ink, 5) + line(108, 98, 128, 126, C.mag, 3) + `<path d="M40 140V206M52 140V206M40 158H52M40 176H52M40 194H52" stroke="#5d7480" stroke-width="3"/>` + nr(134, 92, 1) + nr(200, 142, 2) + nr(24, 190, 3) + nr(82, 74, 4), '#eef6f9')
});

const STAV = { A: 'Alfa', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo', F: 'Foxtrot', G: 'Golf', H: 'Hotel', I: 'India', J: 'Juliett', K: 'Kilo', L: 'Lima', M: 'Mike', N: 'November', O: 'Oscar', P: 'Papa', Q: 'Quebec', R: 'Romeo', S: 'Sierra', T: 'Tango', U: 'Uniform', V: 'Victor', W: 'Whiskey', X: 'X-ray', Y: 'Yankee', Z: 'Zulu' };
const TALORD = ['nul', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni'];
const stavOrd = s => [...String(s || '').toUpperCase().replace(/Æ/g, 'AE').replace(/Ø/g, 'OE').replace(/Å/g, 'AA')].map(c => STAV[c] || (/\d/.test(c) ? TALORD[c] : '')).filter(Boolean);
const D = (...l) => `<dl class="radio">${l.map(([h, t]) => `<div><dt>${h}</dt><dd>${t}</dd></div>`).join('')}</dl>`;
/* Tekst til nødkald. art: mayday eller panpan */
function kaldTekst(art, o) {
  const N = o.navn || '[bådens navn]', K = stavOrd(o.kald).join(' ') || '[kaldesignal]', M = String(o.mmsi || '').replace(/\D/g, '').split('').join(' ') || '[MMSI, hvis du har det]', p = art === 'panpan';
  return [[p ? 'Hastekald' : 'Nødkald', [p ? 'PAN-PAN, PAN-PAN, PAN-PAN' : 'MAYDAY, MAYDAY, MAYDAY', ...(p ? ['Alle skibe, alle skibe, alle skibe'] : []), `Her er ${N}, ${N}, ${N}`, `Kaldesignal ${K}`, `MMSI ${M}`]],
    [p ? 'Hastemelding' : 'Nødmelding', [...(p ? [] : [`MAYDAY ${N}`, `Kaldesignal ${K}`, `MMSI ${M}`]), `Min position er ${o.pos || '[bredde og længde, eller afstand og retning fra et kendt sted]'}`, o.sket || (p ? '[hvad der er sket, fx motorstop]' : '[hvad der er sket, fx vi tager vand ind]'), p ? 'Jeg har brug for [fx slæb]' : 'Jeg har brug for øjeblikkelig hjælp', `Vi er ${o.antal || '[antal]'} om bord`, o.kende || '[bådens type, farve og længde]', 'Skifter']]];
}

const PTOP = [
  { n: 'VHF: hvad skal du have?', k: 'VHF og papirer', x: 0, h: () => `
<p>En VHF er den sikreste vej til hjælp på vandet. Alle i nærheden kan høre dig, ikke kun den, du ringer til.</p>
${P('Dette er generel viden. Det giver ikke certifikat. Du skal bestå en SRC-prøve for at bruge radioen til daglig.')}
<h3>Det kræver loven</h3>
${T(['Hvad', 'Forklaring'], ['<b>SRC-certifikat</b>', 'Dit personlige bevis. Det gælder også til en lille håndholdt VHF. Kursus og prøve kan tages på nettet'], ['<b>Kaldesignalsbevis</b>', 'Bådens tilladelse fra Søfartsstyrelsen. Det gælder kun den ene båd. Gebyret var 175 kr. i december 2026'], ['<b>Kaldesignal</b>', 'Bådens navn i radioen, bogstaver og tal'], ['<b>MMSI-nummer</b>', '9 cifre, som er bådens digitale nummer. Danske både begynder med 219 eller 220'], ['<b>Eget ID-nummer</b>', 'Får en håndholdt VHF med DSC. Bådens MMSI skal ikke tastes ind i den'])}
<p>Er du i nød, må alle bruge radioen, også uden certifikat. Lær derfor dine gæster at trykke på den røde knap og kalde på kanal 16.</p>
<h3>VHF eller mobil?</h3>
${T(['', 'VHF', 'Mobil'], ['Hvem hører dig?', 'Alle skibe i nærheden og Lyngby Radio', 'Én person'], ['Position', 'Sendes med DSC og GPS', 'Skal ofte forklares'], ['Dækning', 'God langs hele kysten', 'Huller til søs'], ['Nødknap', 'Ja, med DSC', 'Nej'])}
<p>Hav begge dele. Mobilen er god til at ringe 112, når du er tæt på land.</p>
<h3>Fast eller håndholdt?</h3>
${F('ill:raek', 'VHF går næsten i lige linje. Jo højere antenne, jo længere når du.')}
${T(['Type', 'Rækkevidde, cirka'], ['Fast radio med antenne i masten', 'Op til 30 sømil til en kystradio, kortere til andre både'], ['Håndholdt', '3-5 sømil'])}
<p>Den faste radio når længst og har strøm fra båden. Den håndholdte virker, når strømmen går, og kan komme med i redningsflåden. Det bedste er at have begge.</p>
${H('Personen har certifikatet. Båden har kaldesignalet og MMSI-nummeret.')}` },

  { n: 'VHF: radioen og kanalerne', k: 'Radio og kanaler', x: 0, h: () => `
<h3>Knapperne</h3>
${F('ill:vhf', '1 er nødknappen, 2 er genvej til kanal 16, 3 er sendestyrke, 4 er lydstyrke, 5 er squelch, og 6 er sendeknappen.')}
<ul><li><b>Squelch</b> fjerner sus. Skru ned, til det suser, og så lige så meget op, at det holder op. Skruer du for langt, hører du ikke svage signaler.</li><li><b>Sendestyrke:</b> 1 watt til både tæt på, 25 watt i nød og over lang afstand. I radioen står der ofte Low og High.</li><li><b>Sendeknap:</b> Tryk for at tale, slip for at høre. Du kan ikke høre andre, mens du trykker.</li><li><b>Dual watch</b> lytter på kanal 16 og en kanal til.</li></ul>
<h3>Kanalerne</h3>
${T(['Kanal', 'Bruges til'], ['<b>16</b>', 'Nød, hast og sikkerhed, og til at kalde op. Ikke til samtaler'], ['<b>70</b>', 'Kun digitale kald (DSC). Tal aldrig her'], ['<b>6, 8, 72 og 77</b>', 'Samtaler mellem skibe'], ['<b>L1 og L2</b>', 'Nordiske kanaler til lystbåde'], ['<b>Arbejdskanaler</b>', 'Lyngby Radio henviser dig til en. Den skifter efter område'], ['<b>Havnens kanal</b>', 'Står i havnelodsen eller havneguiden'])}
<h3>Lyngby Radio</h3>
<p>Lyngby Radio er Danmarks kystradio og lytter på kanal 16 og DSC døgnet rundt. Vil du have fat i dem med noget almindeligt, så kald først på <b>kanal 16</b>. Så siger de, hvilken kanal I skal skifte til. Du kan også kalde med DSC på MMSI <b>002 191 000</b>.</p>
<p>De læser navigationsadvarsler og varsler om kuling og storm op. Meldingen bliver annonceret på kanal 16 og læst op på en arbejdskanal.</p>
<h3>Skal du lytte?</h3>
<p>Fritidsbåde har ikke pligt til at lytte på kanal 16, men gør det. Den nærmeste hjælp er ofte en anden fritidssejler.</p>
<h3>Sejler du til udlandet?</h3>
<p>Kanaler og regler kan være anderledes. På floder og kanaler i bl.a. Tyskland og Holland kræves en radio med ATIS. Undersøg det, før du tager af sted.</p>
${H('16 til at kalde. 72 eller 77 til at snakke. 70 til den røde knap.')}` },

  { n: 'VHF: sådan taler du', k: 'Tale i radioen', x: 0, h: () => `
<h3>De faste ord</h3>
${T(['Ord', 'Betyder'], ['<b>Her er</b>', 'Nu siger jeg, hvem jeg er'], ['<b>Skifter</b> (Over)', 'Jeg er færdig, nu må du svare'], ['<b>Slut</b> (Out)', 'Samtalen er færdig'], ['<b>Modtaget</b>', 'Jeg har hørt og forstået'], ['<b>Gentag</b>', 'Jeg hørte det ikke'], ['<b>Vent</b>', 'Jeg svarer om lidt'])}
<p>Sig <b>skifter</b> eller <b>slut</b>, aldrig begge dele.</p>
<h3>Kald en anden båd</h3>
${Mk('Lyt først. Er kanalen fri?', 'Kald på kanal 16 med lav styrke, hvis båden er tæt på.', 'Aftal en arbejdskanal.', 'Skift begge to, og kald igen.', 'Sig det kort. Alle kan lytte med.', 'Slut af, og gå tilbage til kanal 16.')}
${D(['Mågen', 'Havørnen, Havørnen, her er Mågen, Mågen. Skifter.'], ['Havørnen', 'Mågen, her er Havørnen. Skifter.'], ['Mågen', 'Skift til kanal 72. Skifter.'], ['Havørnen', 'Kanal 72. Skifter.'], ['På kanal 72', 'Havørnen, her er Mågen. Hvornår er I i Juelsminde? Skifter.'], ['Havørnen', 'Klokken fjorten. Slut.'])}
<p>Får du ikke svar, så vent et par minutter, og prøv igen. Kald ikke uafbrudt.</p>
<h3>Kald en havn</h3>
${D(['Dig', 'Ebeltoft Havn, her er sejlbåden Mågen. Skifter.'], ['Havnen', 'Mågen, her er Ebeltoft Havn. Skifter.'], ['Dig', 'Vi er 32 fod og stikker 1,6 meter. Har I plads i nat? Skifter.'])}
<h3>Prøv radioen</h3>
<p>Aftal en prøve med en anden båd på fx kanal 72: “Hvordan hører du mig?” Svaret er normalt et tal fra 1 til 5, hvor 5 er bedst. Prøv aldrig med nødknappen.</p>
<h3>Stav det svære</h3>
<div class="stav">${Object.entries(STAV).map(([b, o]) => `<span><b>${b}</b> ${o}</span>`).join('')}</div>
<p>Sig tal ét ad gangen: 125 grader er “en to fem”.</p>
<p><a class="btn lys" href="#/stav">Øv alfabetet</a></p>
${H('Tænk, tryk, vent et øjeblik, tal. Starter du for hurtigt, mangler det første ord.')}` },

  { n: 'VHF: nød, hast og sikkerhed', k: 'Nødkald', x: 0, h: () => `
<h3>Hvilket kald?</h3>
${T(['Kald', 'Hvornår', 'Eksempel'], ['<b>Mayday</b>', 'Overhængende fare for liv eller skib', 'Båden synker, brand, mand over bord, du ikke kan få op'], ['<b>Pan-pan</b>', 'Hast, men ikke livsfare lige nu', 'Motorstop i drift, syg om bord'], ['<b>Sécurité</b>', 'Advarsel til andre', 'Drivende container eller tømmer'])}
<p>Er du i tvivl, om det er alvorligt nok, så kald. Et kald kan altid nedtones igen.</p>
<h3>Nødkald trin for trin</h3>
${F('ill:dsc', 'Knappen alarmerer digitalt. Stemmen på kanal 16 fortæller resten.')}
${Mk('Løft låget, og hold den røde knap inde i 3-5 sekunder.', 'Vælg kanal 16 og fuld styrke.', 'Sig nødkaldet, og hold en kort pause.', 'Sig nødmeldingen: position, hvad der er sket, hvor mange I er, og hvordan båden ser ud.', 'Slip knappen, og lyt.', 'Svarer ingen, så gentag det hele.', 'Bliv på kanal 16. Tag den håndholdte med, hvis I forlader båden.')}
<p>Radioen gentager selv den digitale alarm, til den får kvittering. Når Lyngby Radio har hørt den, viser skærmen “Distress Acknowledge”.</p>
${P('Uden MMSI-nummer i radioen virker nødknappen ikke. Uden GPS kender ingen din position. Tjek begge dele nu.')}
<p class="knapper"><a class="btn" href="#/nodkort">Lav dit eget nødkort</a><a class="btn lys" href="#/luft/8">Øv rækkefølgen</a></p>
<h3>Hvis du hører et Mayday</h3>
${Mk('Ti stille, og lyt. Skriv navn, position og problem ned.', 'Vent lidt, så Lyngby Radio kan svare.', 'Svarer ingen, så svar selv, og send det videre som <b>Mayday Relay</b> på kanal 16.', 'Er du tæt på og kan hjælpe uden at bringe jer selv i fare, så sig det, og sejl derhen.')}
<p><b>Seelonce Mayday</b> betyder, at alle andre skal tie på kanalen. <b>Seelonce Feenee</b> betyder, at den må bruges igen.</p>
<h3>Kom du til at trykke?</h3>
<p>Annullér alarmen på radioen, hvis den er i gang. Kald straks på kanal 16, og sig, hvem du er, og at alarmen var en fejl. Sluk ikke bare radioen, for så leder de måske efter dig.</p>
<h3>Andre måder at slå alarm på</h3>
${T(['Udstyr', 'Hvad det gør'], ['EPIRB', 'Bådens nødsender. Alarmerer via satellit i hele verden'], ['PLB', 'Lille personlig nødsender via satellit. God, når du sejler alene'], ['AIS MOB', 'Sidder i vesten og viser en plads på skærmen hos skibe tæt på. Alarmerer ikke via satellit'], ['Onboard-appen', 'Kan sende din position til redningscentralen, når der er dækning'])}
<p>EPIRB og PLB skal registreres hos Søfartsstyrelsen, så redningsfolkene ved, hvem de leder efter.</p>
${H('Hvem, hvor, hvad, hvor mange, hvilken hjælp.')}` },

  { n: 'Alene om bord: forberedelse', k: 'Solo: klar', x: 0, h: () => `
<p>At sejle alene handler om at gøre alting tidligere. Der er ingen til at tage roret, mens du løser et problem.</p>
${P('Falder du over bord alene, sejler båden videre uden dig. Det vigtigste er derfor at blive om bord.')}
<h3>Bliv om bord</h3>
${F('ill:livline', '1 er en kort livline fra vesten, 2 er en jackline langs dækket, 3 er en stige, du kan nå fra vandet, og 4 er vest med nødudstyr.')}
<ul><li>Vest på hele tiden, også i havnen.</li><li>Klik livlinen fast, før du går ud af cockpittet. Den skal være så kort, at du ikke kan ryge i vandet.</li><li>En line til stigen skal kunne nås fra vandet. Prøv en sommerdag, om du selv kan komme op.</li><li>Hav nødudstyret <b>på dig</b>: håndholdt VHF, PLB eller AIS MOB, og mobil i vandtæt pose. I kahytten hjælper det ikke.</li></ul>
<h3>Gør båden klar til én</h3>
<ul><li><b>Selvstyrer</b> er den bedste gast. Prøv den for motor, før du får brug for den, og hav den lange rorpind eller en line til at låse roret som reserve.</li><li>Før fald og reb til cockpittet, hvis du kan.</li><li>Læg to lange fortøjninger, bådshage og fendere klar i cockpittet.</li><li>Hav vand, mad, ekstra tøj, kikkert og kort inden for rækkevidde.</li></ul>
<h3>Læg en lettere plan</h3>
<ul><li>Sæt din egen vindgrænse, fx 8 m/s inklusive vindstød, og hæv den langsomt.</li><li>Vælg korte ture i dagslys, og find to havne på vejen, du kan gå ind i.</li><li>Fortæl en person i land, hvor du sejler hen, hvornår du er fremme, og hvornår de skal slå alarm.</li><li>Ring eller skriv, når du er i havn.</li></ul>
<h3>Udkig og søvn</h3>
<p>Søvejsreglerne kræver altid forsvarligt udkig, også når du er alene. Selvstyreren holder ikke udkig. Brug en alarm på uret, fx hvert 10. minut, og sejl ikke så langt, at du får brug for at sove.</p>
<p class="knapper"><a class="btn" href="#/solotjek">Åbn tjeklisterne</a></p>
${H('Har du tænkt på at rebe, klikke dig på eller vende om, så er det nu.')}` },

  { n: 'Alene om bord: læg til kaj', k: 'Solo: læg til', x: 0, h: () => `
<p>Skal du ind mellem pæle, som i de fleste danske havne, så læs også <a href="#/emne/44">lektionen om pælepladser</a>. Her handler det om at ligge langs en kaj.</p>
<h3>Før du sejler ind</h3>
${Mk('Tag sejlene ned ude på åbent vand.', 'Sæt fendere på i begge sider.', 'Gør fortøjningerne klar: én midtskibs, én for og én agter, ført uden om søgelænderet.', 'Prøv bak og frem.', 'Se på flag, pæle og vandet: Hvor kommer vind og strøm fra?', 'Sejl en runde, og vælg en let plads. Den bedste plads er den, du kommer sikkert ind på.', 'Bestem på forhånd, hvordan du afbryder.')}
<h3>Indsejlingen</h3>
${F('ill:soloind', '1: Kom langsomt ind mod vinden. 2: Hold cirka 20-30 grader mod kajen. 3: Ret op, stop med bak, og sæt midterlinen fast først.')}
<ul><li>Sejl <b>mod</b> vind eller strøm, den stærkeste af dem. Så bremser den dig.</li><li>Hold kun så meget fart, at roret virker. Står du stille, bestemmer vinden.</li><li>Kør hellere en ekstra runde end at redde en dårlig vinkel.</li></ul>
${P('Spring aldrig i land, og stop aldrig båden med hånd eller fod. Træd roligt over midtskibs, når båden ligger stille.')}
<h3>Midterlinen er din bedste ven</h3>
<p>Én kort line fra klampen midt på båden holder den ved kajen, mens du klarer resten. Læg den om en pullert fra cockpittet, eller brug en bådshage.</p>
${F('ill:spring', '1 er linen midt på båden, 2 er en pullert længere agter, og 3 er roret, der er drejet væk fra kajen.')}
${Mk('Før linen fra midten af båden til en pullert agten for midten.', 'Gør fast på båden, så den er stram.', 'Sæt motoren langsomt frem.', 'Drej, som om du vil sejle væk fra kajen. Nu presser skruen båden ind til kajen.', 'Lad motoren gå i tomgang i gear, og sæt for- og agterfortøjning i ro og mag.', 'Sæt i frigear, og sluk først, når alle liner sidder.')}
<p>Det virker ikke ens på alle både. Drejer stævnen ind mod kajen, sidder linen for langt fremme. Prøv et punkt længere agter, fx et spil. Øv det i stille vejr.</p>
<h3>Skruen trækker skævt i bak</h3>
${F('ill:skruegang', 'Med en højregående skrue trækker agterenden mod bagbord i bak. En venstregående skrue trækker modsat.')}
<p>Find ud af, hvad din båd gør: Bind den godt, sæt i bak, og se, i hvilken side vandet strømmer frem. Agterenden trækker væk fra den side. Læg til med den side, der trækker ind mod kajen. S-drev trækker som regel kun lidt.</p>
<h3>Vinden presser væk fra kajen</h3>
<p>Kom ind i en lidt større vinkel og med lidt mere fart. Få midterlinen på med det samme. Lykkes det ikke i første forsøg, så sejl ud, og prøv igen.</p>
<h3>Vinden presser ind mod kajen</h3>
<p>Stop båden parallelt med kajen en meter ude, og lad vinden skubbe den ind på fenderne.</p>
<p class="knapper"><a class="btn lys" href="#/luft/9">Øv rækkefølgen</a></p>
${H('Langsomt ind, midterline først, resten bagefter.')}` },

  { n: 'Alene om bord: læg fra', k: 'Solo: læg fra', x: 0, h: () => `
<h3>Før du slipper</h3>
${Mk('Start motoren, og lad den gå. Se efter kølevand.', 'Tag landstrøm fra.', 'Se på vinden: Hvor blæser stævnen hen, når linerne er væk?', 'Fjern først de liner, der hænger slappe.', 'Læg de sidste liner dobbelt, så du kan slippe dem om bord fra.', 'Læg alt væk, som kan falde i vandet ved skruen.')}
${F('ill:dobbelt', 'Linen går fra båden, rundt om pullerten og tilbage. Slip den ene ende, og træk ind i den anden.')}
<p>Der må ikke være knude eller øje på den ende, der skal løbe rundt. Træk den helt ind, før du bruger skruen.</p>
<h3>Vinden blæser væk fra kajen</h3>
<p>Det er let. Slip for og agter, og behold midterlinen til sidst. Slip den, lad båden drive fri, og sejl stille frem. Husk, at agterenden svinger ud mod kajen, når du drejer.</p>
<h3>Vinden presser ind: ud med agterenden</h3>
${F('ill:frafor', '1 er en line fra stævnen, 2 er pullerten længere agter, og 3 er roret, der er drejet ind mod kajen.')}
${Mk('Sæt gode fendere ved stævnen.', 'Behold kun linen fra stævnen til en pullert længere agter.', 'Sæt langsomt frem, og drej mod kajen. Agterenden svinger ud.', 'Når du er langt nok ude, så sæt i frigear, og tag linen ind.', 'Ret roret op, og bak ud.')}
<h3>Eller ud med stævnen</h3>
${F('ill:fraagter', '1 er en line fra agterenden, 2 er pullerten længere fremme. Motoren går langsomt bak.')}
<p>Her sætter du fendere ved agterenden, bakker stille mod linen og sejler frem, når stævnen er ude. Pas på badestige og ror. Metoden er god, når du skal ud fremad, og vinden ikke er for hård.</p>
<h3>Pæleplads</h3>
${F('ill:boks', 'Vinden kommer fra venstre. Linerne i luv, 1 og 2, er de vigtigste. Linerne i læ er 3 og 4.')}
<p>De fleste danske havne har pæle, så det har sin egen lektion med tegninger af ind- og udsejling, også når du er alene.</p>
<p><a class="btn" href="#/emne/44">Lær pælepladsen</a></p>
<p>Går det skævt, så læg dig roligt op ad pælene eller naboen på fenderne, og bed om hjælp. Det sker for alle.</p>
<p class="knapper"><a class="btn lys" href="#/luft/10">Øv rækkefølgen</a></p>
${H('Slip læ først og luv sidst.')}` },

  { n: 'Alene om bord: på vandet', k: 'Solo: på vandet', x: 0, h: () => `
<h3>Sejlene op</h3>
${Mk('Find åbent vand med god plads i læ.', 'Sæt selvstyreren til at holde stævnen op mod vinden, med lidt motor.', 'Klik dig fast, og sæt storsejlet.', 'Fald af, og rul fokken ud fra cockpittet.', 'Sluk motoren, når sejlene trækker, og intet tovværk hænger i vandet.')}
<h3>Reb tidligt</h3>
<p>Reb før du sejler ud, hvis du er i tvivl. Det er lettere at rulle et reb ud end at tage et ind, når det blæser op. Mindre fok hjælper hurtigst på både med stor fok.</p>
<h3>Hold en pause: læg bi</h3>
<p>Stagvend uden at slippe fokken, og læg roret, så båden prøver at gå op i vinden. Båden ligger nu næsten stille og driver langsomt. Så kan du spise, rebe eller se på kortet. Der skal være god plads i læ, og du skal stadig holde udkig.</p>
<h3>Vende og bomme</h3>
<ul><li><b>Stagvending:</b> Læg skøderne klar først. Lad selvstyreren vende båden, mens du passer fokken.</li><li><b>Bomning:</b> Hal storskødet helt ind, før du bommer, og hold hovedet nede. Blæser det for meget, så stagvend i stedet.</li></ul>
<h3>Ankring alene</h3>
${Mk('Vælg en plads med god bund, læ og plads til at svinge.', 'Gør anker og kæde klar, så det løber frit.', 'Sejl op mod vinden, og stop båden.', 'Sænk ankeret stille til bunden, og lad båden drive bagud.', 'Giv mindst 3-5 gange dybden med kæde, mere med line og i vind.', 'Bak forsigtigt for at sætte det fast.', 'Tag pejlinger, og slå ankeralarm til.')}
<h3>Hvis noget går galt</h3>
${T(['Problem', 'Gør dette'], ['Motorstop i havnen', 'Brug farten til at styre mod kaj, pæle eller en anden båd. Hav altid et anker klar'], ['Motorstop på vandet', 'Sæt fok eller kast anker. Kald pan-pan, hvis du driver mod land'], ['Tov i skruen', 'Sluk motoren. Gå ikke i vandet alene, medmindre båden ligger sikkert og stille'], ['Du er syg eller kommet til skade', 'Kald tidligt, mens du stadig kan. Sig, at du er alene'], ['Træt eller kold', 'Læg bi eller find nærmeste havn. Træthed giver dårlige valg'])}
<h3>Øv dig sådan</h3>
${Mk('Læg til og fra med en ven, som kun kigger på.', 'Øv midterlinen ti gange på en stille dag.', 'Sejl en kort tur alene i 3-5 m/s.', 'Øv i mere vind, først med vennen, så alene.')}
${H('Gør én ting ad gangen, og gør den færdig.')}` }
];
TOPALL.push(...PTOP);

const PTJEK = [
  { n: 'VHF: gør radioen klar', t: ['SRC-certifikat om bord', 'Kaldesignalsbevis med rigtig ejer og radio', 'MMSI-nummer tastet ind i den faste radio', 'Eget ID-nummer i den håndholdte med DSC', 'GPS-position ses på skærmen', 'Radioprøve med en anden båd', 'Håndholdt VHF opladet', 'Nødkort hængt op ved radioen', 'Gæster ved, hvor den røde knap er'] },
  { n: 'Solo: før du sejler', t: ['Vind, vindstød og strøm er under min grænse', 'Rute med to havne, jeg kan vælge undervejs', 'En person i land kender planen og tidspunktet', 'Vest på og livline klar', 'VHF, PLB eller mobil på mig selv', 'Stigen kan nås fra vandet', 'Selvstyrer prøvet', 'Dieselstand, olie og kølevand tjekket', 'Mad, vand og varmt tøj i cockpittet', 'Anker klar til brug', 'Reb lagt klar'] },
  { n: 'Solo: før havnen', t: ['Sejl nede og bundet', 'Fendere i begge sider', 'Midterline klar', 'For- og agterline klar', 'Bådshage i cockpittet', 'Bak prøvet', 'Vind og strøm set', 'Plan for at afbryde'] },
  { n: 'Solo: før du lægger fra', t: ['Motor i gang, kølevand kommer ud', 'Landstrøm taget fra', 'Slappe liner taget ind', 'Sidste line ligger dobbelt uden knude', 'Fendere sat, hvor båden drejer', 'Fri bane foran og bagved'] },
  { n: 'Solo: når du er i havn', t: ['Alle fortøjninger og spring sat', 'Motor slukket', 'Personen i land har fået besked', 'VHF og selvstyrer ladet op', 'Ting, der skal laves, skrevet ned'] }
];
RAEKKE.push(
  { n: 'VHF: send et nødkald', t: ['Hold den røde DISTRESS-knap inde i 3-5 sekunder', 'Vælg kanal 16 og fuld styrke', 'Sig Mayday tre gange', 'Sig bådens navn tre gange og kaldesignal', 'Sig position', 'Sig, hvad der er sket, og hvor mange I er', 'Slip knappen, og lyt'] },
  { n: 'Solo: læg til med midterline', t: ['Tag sejl ned, og sæt fendere og liner klar', 'Prøv bak, og se på vind og strøm', 'Sejl langsomt ind mod vinden', 'Ret op, og stop båden med bak', 'Sæt midterlinen fast', 'Sæt langsomt frem med roret væk fra kajen', 'Sæt for- og agterfortøjning', 'Sluk motoren'] },
  { n: 'Solo: læg fra, når vinden presser ind', t: ['Start motoren, og tag landstrøm fra', 'Sæt fendere ved stævnen', 'Tag alle liner ind undtagen den fra stævnen', 'Sæt langsomt frem med roret mod kajen', 'Vent, til agterenden er langt nok ude', 'Sæt i frigear, og tag linen ind', 'Ret roret op, og bak ud'] });

RAW.push(
[27,'Du vil bruge en lille håndholdt VHF på en almindelig tur. Hvad kræver det?','Mindst et SRC-certifikat','Ingenting, den er for lille','Kun et kørekort','Kun bådens forsikring','Kravet gælder alle maritime VHF-radioer.'],
[27,'Skipper er faldet om, og du har intet certifikat. Må du kalde på VHF?','Ja, i en nødsituation må alle','Nej, du skal vente på et andet skib','Kun på kanal 72','Kun hvis båden er over 10 meter','Certifikatet er et krav til almindelig brug, ikke i nød.'],
[27,'Hvad er et MMSI-nummer?','Bådens digitale nummer på 9 cifre','Radioens serienummer','Nummeret på dit certifikat','Telefonnummeret til Lyngby Radio','Danske både begynder med 219 eller 220.'],
[27,'Hvad giver længst rækkevidde på VHF?','En høj antenne','En lang ledning til mikrofonen','En stor højttaler','En ny skærm','VHF går næsten i lige linje, så højden er afgørende.','ill:raek'],
[27,'Cirka hvor langt når en håndholdt VHF?','3-5 sømil','30-40 sømil','100 sømil','Kun 200 meter','En fast radio med antenne i masten når meget længere.','ill:raek'],
[27,'Hvorfor er VHF bedre end mobil i nød?','Alle skibe i nærheden kan høre dig','Den kan sende billeder','Den virker uden strøm','Den kræver ingen øvelse','Hjælpen kommer ofte fra den nærmeste båd.'],
[28,'Hvad er kanal 70 til?','Digitale kald, aldrig tale','Samtaler mellem lystbåde','Vejrudsigter','Havnens personale','Tale på kanal 70 kan forstyrre en nødalarm.'],
[28,'Du har fået kontakt på kanal 16 og vil snakke videre. Hvad gør I?','Skifter til fx kanal 72','Bliver på kanal 16','Skifter til kanal 70','Trykker på DISTRESS','Kanal 16 skal holdes fri til nød og opkald.'],
[28,'Hvordan kalder du Lyngby Radio til en almindelig samtale?','På kanal 16 eller med DSC','På kanal 70 med stemmen','Med Mayday','På en tilfældig arbejdskanal','De henviser dig derefter til en arbejdskanal.'],
[28,'Hvad gør squelch?','Fjerner sus, når ingen taler','Øger sendestyrken','Sender din position','Skifter til kanal 16','Står den for højt, hører du ikke svage signaler.','ill:vhf'],
[28,'Du taler med en båd 300 meter væk. Hvilken styrke vælger du?','1 watt','25 watt','Den højeste, radioen har','Det kan ikke vælges','Lav styrke forstyrrer færre.','ill:vhf'],
[28,'Du holder sendeknappen inde. Hvad kan du høre?','Ingenting fra andre','Alle på kanalen','Kun Lyngby Radio','Kun DSC-kald','Slip knappen for at lytte.','ill:vhf'],
[29,'Hvad betyder “skifter”?','Jeg er færdig, nu må du svare','Jeg skifter kurs','Samtalen er slut','Jeg skifter batteri','“Slut” betyder, at samtalen er færdig.'],
[29,'Hvordan begynder du et kald?','Den andens navn først, så dit eget','Dit eget navn og længde','Med “hallo, hallo”','Med din position','Så ved den anden, at kaldet er til dem.'],
[29,'Hvordan staves OY på radioen?','Oscar Yankee','Omega Yellow','Oslo York','Otto Yrsa','Det internationale alfabet bruges i hele verden.'],
[29,'Hvordan siger du kursen 125 grader?','En to fem','Et hundrede femogtyve','Tolv fem','Hundrede og kvart','Enkelte cifre er sværere at høre forkert.'],
[29,'Hvad gør du, lige før du kalder på en kanal?','Lytter, om den er fri','Trykker på DISTRESS','Skruer helt ned for lyden','Fløjter i mikrofonen','Så afbryder du ikke andre, især ikke nødtrafik.'],
[29,'Hvordan prøver du, om radioen virker?','Kalder en anden båd på fx kanal 72','Trykker på nødknappen','Siger Mayday helt stille','Sender på kanal 70','Nødsignaler må aldrig bruges til prøver.'],
[30,'Du har trykket på DISTRESS. Hvad gør du bagefter?','Kalder Mayday på kanal 16','Slukker radioen','Venter en time','Skifter til kanal 72','Både uden DSC hører kun stemmen på kanal 16.','ill:dsc'],
[30,'Hvad kræver nødknappen for at virke?','At MMSI-nummeret er tastet ind','At motoren kører','At mobilen er tændt','At du er på kanal 72','GPS skal også være tilsluttet, så positionen kommer med.','ill:dsc'],
[30,'Du ser en stor træstamme midt i sejlløbet. Hvilket kald passer?','Sécurité','Mayday','Pan-pan','Mayday Relay','Det er en advarsel til andre om en fare.'],
[30,'Du hører et Mayday, og ingen svarer. Hvad gør du?','Svarer og sender Mayday Relay','Skifter kanal','Ringer til havnen i morgen','Trykker på din egen DISTRESS-knap','Vent først kort, så kystradioen kan nå at svare.'],
[30,'Du kom til at sende en nødalarm ved en fejl. Hvad gør du?','Annullerer og siger det på kanal 16','Slukker radioen og sejler videre','Gemmer radioen væk','Sender en alarm mere','Ellers kan redningstjenesten begynde at lede.'],
[30,'Hvad betyder “Seelonce Mayday”?','Alle andre skal tie på kanalen','Faren er forbi','Alle skal svare nu','Kanalen er i stykker','“Seelonce Feenee” ophæver tavsheden.'],
[30,'Hvad er forskellen på en PLB og en AIS MOB?','PLB alarmerer via satellit, AIS MOB kun skibe tæt på','AIS MOB virker i hele verden, PLB kun i havn','Der er ingen forskel','PLB er kun til store skibe','Begge skal sidde på dig for at hjælpe, når du er alene.'],
[31,'Hvad er vigtigst, når du sejler alene?','At blive om bord','At sejle hurtigst muligt','At have store sejl','At have musik','Båden vender ikke om efter dig.','ill:livline'],
[31,'Hvornår klikker du livlinen på?','Før du går ud af cockpittet','Når du er nået frem til masten','Kun om natten','Når du er faldet','Den skal være kort nok til at holde dig om bord.','ill:livline'],
[31,'Hvor skal den håndholdte VHF være, når du er alene?','På dig selv','I kahytten','I bilen','I stikkassen med kort','Udstyr i kahytten hjælper ikke, når du ligger i vandet.'],
[31,'Selvstyreren er sat til. Hvad gælder om udkig?','Du skal stadig holde udkig','Selvstyreren holder udkig','Udkig er kun for store skibe','Udkig er kun om natten','Reglen gælder altid og for alle.'],
[31,'Hvad skal en person i land vide?','Rute, ankomst og hvornår de slår alarm','Kun bådens farve','Kun at du er på ferie','Din yndlingshavn','Husk også at melde dig, når du er fremme.'],
[32,'Du skal lægge til alene. Hvilken line sætter du først?','Den midtskibs','Den fra stævnen','Den fra agterenden','Ankeret','Den holder båden ved kajen, mens du klarer resten.','ill:soloind'],
[32,'Fra hvilken retning lægger du helst til?','Mod vind eller strøm','Med vinden agterfra','Med højest mulig fart','Baglæns i sidevind','Så bremser naturen dig.','ill:soloind'],
[32,'Linen midt på båden går til en pullert længere agter. Hvordan holder motoren båden ved kajen?','Langsomt frem med roret væk fra kajen','Fuld bak med roret mod kajen','I frigear','Fuld frem med roret midtskibs','Linen stopper båden, og skruen presser den ind.','ill:spring'],
[32,'Stævnen drejer ind mod kajen, når du går frem mod midterlinen. Hvad er årsagen?','Linen sidder for langt fremme','Linen er for tyk','Fenderne er for store','Motoren er for varm','Flyt punktet på båden længere agter.','ill:spring'],
[32,'En højregående skrue går i bak. Hvilken vej trækker agterenden normalt?','Mod bagbord','Mod styrbord','Lige bagud','Nedad','Brug det til at trække agterenden ind mod kajen.','ill:skruegang'],
[32,'Båden er en meter fra kajen og bevæger sig stadig. Hvad gør du?','Bliver om bord og bruger motor og line','Springer i land med linen','Stopper den med foden','Tager fat i pælen med hånden','Spring og klemte hænder giver mange skader.'],
[33,'Hvorfor lægger du den sidste line dobbelt?','Så du kan slippe den om bord fra','Så den holder dobbelt så længe','Fordi loven kræver det','Så båden ligger mere stille','Slip den ene ende, og træk ind i den anden.','ill:dobbelt'],
[33,'Vinden presser båden ind mod kajen. Du har kun en line fra stævnen til en pullert længere agter. Hvad gør du?','Langsomt frem med roret mod kajen','Langsomt frem med roret væk fra kajen','Fuld bak med det samme','Slipper linen og venter','Agterenden svinger ud, så du kan bakke væk.','ill:frafor'],
[33,'Hvor skal fenderne være, når agterenden skal svinge ud?','Ved stævnen','Ved agterenden','I masten','I vandet på den anden side','Stævnen presses mod kajen.','ill:frafor'],
[33,'Du skal ud fra en pæleplads i sidevind. Hvilke liner tager du først?','Dem i læ','Dem i luv','Alle på én gang','Kun dem ved broen','Linerne i luv holder båden fri af naboen.','ill:boks'],
[33,'Du sejler alene ind på en pæleplads. Hvilken pæl sejler du tæt på?','Den i luv','Den i læ','Ingen af dem','Naboens','Så er linen på, før vinden skubber dig væk.','ill:boks'],
[34,'Hvornår er det bedst at rebe, når du er alene?','Før du får brug for det','Når båden er ved at kæntre','Når du er i havn igen','Aldrig, det tager for lang tid','Det er lettere at rulle et reb ud end at tage et ind.'],
[34,'Hvad bruger du at ligge bi til?','At holde pause eller arbejde i ro','At sejle hurtigere','At lægge til kaj','At spare diesel i havnen','Båden driver langsomt. Du skal have god plads i læ.'],
[34,'Der er kommet tov i skruen, og du er alene i bølger. Hvad gør du først?','Slukker motoren','Springer i vandet med en kniv','Giver fuld gas','Skifter hurtigt mellem frem og bak','Brug derefter sejl eller anker, og kald efter hjælp i god tid.'],
[34,'Hvad gør du med storskødet før en bomning?','Haler det helt ind','Slipper det helt','Binder det fast i roret','Tager det af','Så bliver slaget kort, når bommen skifter side.'],
[34,'Hvor meget kæde giver du mindst, når du ankrer?','3-5 gange dybden','Samme længde som dybden','Halvdelen af dybden','Altid 5 meter','Giv mere i hård vind, og hvis du bruger line.']
);

/* ---------- Praksis: sider ---------- */
const mereRk = (h, t, d) => `<a class="val" href="${h}"><b>${t}</b><span>${d}</span></a>`;
const lekt = (a, b) => `<section class="emner">${TOPALL.slice(a - 1, b).map((t, i) => { const s = stat(i + a); return `<a href="#/emne/${i + a}"><b>${t.n.replace(/^(VHF|Alene om bord): (.)/, (m, p, c) => c.toUpperCase())}</b><span>${s.seen ? `${s.ok} af ${s.seen} rigtige i seneste svar` : 'Ingen svar endnu'}</span><div class="bar"><i style="width:${s.ok / s.n * 100}%"></i></div></a>`; }).join('')}</section>`;
function mere() {
  app.innerHTML = `<section class="mhero"><div><h1>På vandet</h1><p>Det praktiske, som teoriprøven ikke spørger om. Begynd med pælepladsen, for den møder du i de fleste danske havne.</p><p class="knapper"><a class="btn" href="#/emne/44">Lær pælepladsen</a><a class="btn lys" href="#/knob">Bind knobene</a></p></div><div>${img('ill:pind')}</div></section>
  <h2>I havnen</h2><div class="valg">${mereRk('#/emne/44', 'Pæleplads', 'Ind og ud mellem pælene, også alene')}${mereRk('#/emne/32', 'Læg til kaj alene', 'Midterlinen, skruen og vinden')}${mereRk('#/emne/33', 'Læg fra alene', 'Når vinden hjælper, og når den ikke gør')}${mereRk('#/knob', 'Knob', 'Seks knob tegnet trin for trin')}</div>
  <h2>Under sejl</h2><div class="valg">${mereRk('#/sejl', 'Sejl og rig', 'Lektioner om trim, vendinger og reb')}${mereRk('#/trim', 'Trimtræner', 'Drej båden, og sæt sejlene rigtigt')}${mereRk('#/solo', 'Sejl alene', 'Bliv om bord, og hav en plan')}${mereRk('#/emne/43', 'Den praktiske prøve', 'Det skal du kunne vise')}</div>
  <h2>Radio og vejr</h2><div class="valg">${mereRk('#/vhf', 'VHF-radio', 'Kanaler, alfabet og samtaler')}${mereRk('#/nodkort', 'Dit nødkort', 'Udfyld det, og hæng det ved radioen')}${mereRk('#/apps', 'Nyttige apps', 'Vind, vejr, søkort og sikkerhed')}${mereRk('#/solotjek', 'Tjeklister', 'Til VHF og til turen alene')}</div>`;
}
function vhf() {
  app.innerHTML = `<section class="mhero"><div><h1>Lær at bruge VHF</h1><p>Hvad kanalerne er til, hvordan du kalder, og hvad du siger i nød.</p><p class="knapper"><a class="btn" href="#/emne/27">Begynd kurset</a><a class="btn lys" href="#/nodkort">Lav dit nødkort</a></p></div><div>${img('ill:vhf')}</div></section>
  <h2>Kurset</h2>${lekt(27, 30)}<h2>Øv dig</h2><div class="valg">${mereRk('#/quiz/rmix', 'VHF-quiz', '15 spørgsmål fra hele kurset')}${mereRk('#/stav', 'Alfabetet', 'Fra Alfa til Zulu, og stav din egen båd')}${mereRk('#/luft/8', 'Send et nødkald', 'Sæt trinnene i rigtig rækkefølge')}${mereRk('#/solotjek', 'Tjekliste', 'Er din radio klar?')}</div>
  <p class="note">Kurset er generel viden og giver ikke certifikat. SRC-prøven tager du hos en udbyder, som Søfartsstyrelsen har godkendt.</p>`;
}
function solo() {
  app.innerHTML = `<section class="mhero"><div><h1>Sejl alene</h1><p>Læg til og fra uden hjælp, bliv om bord, og hav en plan, når noget driller.</p><p class="knapper"><a class="btn" href="#/emne/31">Begynd her</a><a class="btn lys" href="#/solotjek">Tjeklister</a></p></div><div>${img('ill:spring')}</div></section>
  <h2>Lektioner</h2>${lekt(31, 34)}<h2>Øv dig</h2><div class="valg">${mereRk('#/quiz/smix', 'Soloquiz', '15 spørgsmål om at sejle alene')}${mereRk('#/emne/44', 'Pæleplads', 'Den manøvre, du bruger mest i Danmark')}${mereRk('#/luft/9', 'Læg til', 'Sæt trinnene i rigtig rækkefølge')}${mereRk('#/luft/10', 'Læg fra', 'Når vinden presser ind mod kajen')}</div>
  <p class="note">Både opfører sig forskelligt. Øv i stille vejr, og gerne med en erfaren sejler om bord første gang.</p>`;
}
function solotjek() { lister(PTJEK, 's', '<p><a href="#/solo">Tilbage til sejl alene</a></p><h1>Tjeklister til VHF og solosejlads</h1><p>Sæt flueben undervejs. Ryd listen før næste tur.</p>'); }
function stav() {
  baadS(); let ok = 0, n = 0;
  app.innerHTML = `<section class="smal"><p><a href="#/vhf">Tilbage til VHF</a></p><h1>Alfabetet</h1><div class="felter"><label>Skriv et navn eller kaldesignal<input id="ord" maxlength="40" value="${esc(S.baad.kald || S.baad.navn || 'Mågen')}"></label></div><p class="staves" id="ud" aria-live="polite"></p><h2>Øv dig</h2><div id="ov"></div></section>`;
  const vis = () => { $('#ud').textContent = stavOrd($('#ord').value).join(' ') || 'Skriv noget ovenfor'; }; $('#ord').oninput = vis; vis();
  const ny = () => {
    const K = Object.keys(STAV), b = mix(K)[0], o = mix([b, ...mix(K.filter(x => x !== b)).slice(0, 3)]);
    $('#ov').innerHTML = `<p>Hvad siger du for <b class="stor">${b}</b></p><div class="opts">${o.map(x => `<button class="opt" data-s="${x}"><span>${STAV[x]}</span></button>`).join('')}</div><div id="fb" aria-live="polite"></div><p class="note">${n ? `${ok} af ${n} rigtige` : ''}</p>`;
    document.querySelectorAll('[data-s]').forEach(x => x.onclick = () => { document.querySelectorAll('[data-s]').forEach(y => { y.disabled = true; if (y.dataset.s === b) y.classList.add('ok'); }); const r = x.dataset.s === b; n++; if (r) ok++; else x.classList.add('nej'); $('#fb').innerHTML = `<div class="svar ${r ? 'ok' : 'nej'}"><b>${r ? 'Rigtigt' : 'Ikke helt'}</b><div>${b} er ${STAV[b]}.</div></div><p><button class="btn" id="nx">Næste bogstav</button></p>`; $('#nx').onclick = ny; $('#nx').focus(); });
  }; ny();
}
function nodkort() {
  baadS(); const b = S.baad, o = { art: 'mayday', antal: '', pos: '', sket: '' }, fl = (k, n, v, p = '') => `<label>${n}<input data-n="${k}" maxlength="120" value="${esc(v)}" placeholder="${p}"></label>`;
  app.innerHTML = `<section class="smal"><p><a href="#/vhf">Tilbage til VHF</a></p><h1>Dit nødkort</h1><p>Udfyld felterne, og udskriv kortet. Hæng det ved radioen, så alle om bord kan bruge det.</p><div class="felter"><label>Kald<select data-n="art"><option value="mayday">Mayday, livsfare</option><option value="panpan">Pan-pan, hast</option></select></label>${fl('navn', 'Bådens navn', b.navn)}${fl('kald', 'Kaldesignal', b.kald)}${fl('mmsi', 'MMSI-nummer', b.mmsi)}${fl('kende', 'Bådens udseende', b.kende, 'Fx hvid sejlbåd på 32 fod')}</div><details class="ovd"><summary>Øv med et eksempel</summary><div class="felter">${fl('pos', 'Position', '', 'Fx 6 sømil øst for Skagen')}${fl('sket', 'Hvad er der sket?', '', 'Fx vi tager vand ind')}${fl('antal', 'Antal om bord', '')}</div></details>
  <div class="nkort" id="nk"></div><p class="knapper"><button class="btn" id="pr">Udskriv nødkortet</button></p><p class="note">Navn, kaldesignal, MMSI og udseende bliver gemt under Min båd i din egen browser. Kortet er til øvelse og støtte. I en nødsituation: tryk på den røde knap, og kald på kanal 16.</p></section>`;
  const vis = () => { $('#nk').innerHTML = `<p><b>1. Hold den røde DISTRESS-knap inde i 3-5 sekunder.</b><br><b>2. Vælg kanal 16 og fuld styrke. Tryk på mikrofonens knap, og sig:</b></p>${kaldTekst(o.art, { ...S.baad, ...o }).map(([h, l]) => `<h3>${h}</h3>${l.map(x => `<p>${esc(x)}</p>`).join('')}`).join('')}<p><b>3. Slip knappen, og lyt. Gentag, hvis ingen svarer.</b></p>`; if (o.art === 'panpan') $('#nk').firstElementChild.innerHTML = '<b>1. Brug ikke den røde knap ved pan-pan.</b><br><b>2. Vælg kanal 16 og fuld styrke. Tryk på mikrofonens knap, og sig:</b>'; };
  document.querySelectorAll('[data-n]').forEach(x => x.oninput = () => { const k = x.dataset.n; if (k in o) o[k] = x.value.trim(); else { if (x.value.trim()) b[k] = x.value.trim(); else delete b[k]; S.usikret = 1; save(); } vis(); }); $('#pr').onclick = () => print(); vis();
}
