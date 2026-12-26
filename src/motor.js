/* Motorsporet: tegninger, lektioner, fejlfinder, tjeklister og rækkefølger.
   Intervaller og trin er fra Volvo Pentas instruktionsbøger (MD11C/MD17C 1977, 2001-2003 1987, MD2010-2040) og Yanmars GM-manual (1GM10). */
const nr = (x, y, n) => circ(x, y, 11, C.mag) + txt(x, y + 4.5, n, { f: '#fff', w: 700, s: 13 });
/* Bokse i slangeform med pile imellem: [navn, undertekst, farve, mærke] */
function flow(items, extra = '') {
  const at = i => { const r = i >> 1, c = r % 2 ? 1 - i % 2 : i % 2; return [c ? 222 : 18, 16 + r * 100]; };
  const rows = Math.ceil(items.length / 2);
  return svg(400, rows * 100 - 6, items.map((t, i) => {
    const [x, y] = at(i); let g = '';
    if (i < items.length - 1) { const [a, b] = at(i + 1); g += b > y ? arrow(x + 80, y + 64, x + 80, b - 3, t[2], 4) : a > x ? arrow(x + 160, y + 32, a - 3, y + 32, t[2], 4) : arrow(x, y + 32, a + 163, y + 32, t[2], 4); }
    return g + `<rect x="${x}" y="${y}" width="160" height="64" rx="5" fill="#fff" stroke="${t[2]}" stroke-width="2.5"/>` + txt(x + 80, y + 28, t[0], { w: 700, s: t[0].length > 17 ? 13.5 : 15 }) + txt(x + 80, y + 48, t[1], { s: 12.5 }) + (t[3] ? nr(x + 148, y + 4, t[3]) : '');
  }).join('') + extra, '#eef6f9');
}
const BR = '#b06a00', VA = '#1f6fae', FV = '#0b8f4d';
Object.assign(ILL, {
  motor: () => svg(400, 300, line(20, 262, 380, 262, C.ink, 2) + `<rect x="92" y="216" width="196" height="40" rx="6" fill="#5b7f70" stroke="${C.ink}"/><rect x="80" y="116" width="220" height="102" fill="#6f9685" stroke="${C.ink}"/><rect x="88" y="82" width="204" height="34" fill="#87aa9b" stroke="${C.ink}"/><rect x="100" y="58" width="82" height="24" rx="7" fill="#6f9685" stroke="${C.ink}"/><rect x="198" y="58" width="82" height="24" rx="7" fill="#6f9685" stroke="${C.ink}"/>`
    + line(140, 58, 160, 36, C.ink, 4) + line(238, 58, 258, 36, C.ink, 4)
    + `<path d="M300 140L356 160V232L300 244z" fill="#5b7f70" stroke="${C.ink}"/><rect x="356" y="190" width="36" height="11" fill="#9aa7b0" stroke="${C.ink}"/>`
    + `<path d="M36 124L30 204M76 124L88 204" stroke="#17202a" stroke-width="4"/>` + circ(56, 122, 20, '#c3ced4', C.ink) + circ(59, 204, 29, '#8c9aa3', C.ink) + circ(59, 204, 6, C.ink)
    + `<rect x="104" y="128" width="28" height="48" rx="4" fill="#e3b04b" stroke="${C.ink}"/><rect x="146" y="176" width="30" height="24" fill="#c3ced4" stroke="${C.ink}"/>` + line(176, 190, 190, 200, C.ink, 4)
    + `<rect x="190" y="132" width="44" height="42" fill="#c3ced4" stroke="${C.ink}"/><path d="M204 132V104H150V92M220 132V98H240V92" fill="none" stroke="${BR}" stroke-width="3"/><rect x="146" y="70" width="9" height="24" fill="#d8dfe3" stroke="${C.ink}"/><rect x="236" y="70" width="9" height="24" fill="#d8dfe3" stroke="${C.ink}"/>`
    + `<rect x="250" y="166" width="32" height="44" rx="5" fill="${C.r}" stroke="${C.ink}"/>` + circ(112, 200, 15, '#7fbad0', C.ink)
    + nr(118, 152, 1) + nr(161, 188, 2) + nr(212, 153, 3) + nr(256, 82, 4) + nr(266, 188, 5) + nr(112, 200, 6) + nr(56, 122, 7) + nr(276, 30, 8) + nr(330, 196, 9), '#eef6f9'),
  firtakt: () => {
    const cy = (i, n, py, inn, ud, fire, op) => {
      const x = i * 100, a = [[1, 0], [-1, 0], [1, 0], [-1, 0]][i], kx = x + 50 + a[0] * 14;
      return `<path d="M${x + 20} 42V142M${x + 80} 42V142M${x + 20} 42H${x + 80}" stroke="${C.ink}" stroke-width="4" fill="none"/><rect x="${x + 23}" y="45" width="54" height="${py - 45}" fill="${['#cfe6ef', '#8fc3da', '#f3a03c', '#c9c9c9'][i]}"/>`
        + line(x + 36, 24, x + 36, inn ? 58 : 46, C.b, 3) + line(x + 29, inn ? 58 : 46, x + 43, inn ? 58 : 46, C.b, 4) + line(x + 64, 24, x + 64, ud ? 58 : 46, C.r, 3) + line(x + 57, ud ? 58 : 46, x + 71, ud ? 58 : 46, C.r, 4)
        + line(x + 50, py + 12, kx, 172, C.ink, 5) + circ(x + 50, 172, 19, 'none', C.ink, 2.5) + circ(kx, 172, 4, C.ink) + `<rect x="${x + 23}" y="${py}" width="54" height="24" fill="#8c9aa3" stroke="${C.ink}"/>`
        + (op ? arrow(x + 90, 118, x + 90, 78, C.mag, 3) : arrow(x + 90, 78, x + 90, 118, C.mag, 3)) + txt(x + 50, 214, n, { w: 700, s: 13.5 });
    };
    return svg(400, 226, cy(0, '1 Indsug', 96, 1, 0, 0, 0) + cy(1, '2 Kompres', 82, 0, 0, 0, 1) + cy(2, '3 Arbejde', 96, 0, 0, 1, 0) + cy(3, '4 Udstød', 82, 0, 1, 0, 1), '#eef6f9');
  },
  braendstof: () => flow([['Tank', 'med hane', BR], ['Forfilter', 'fanger vand og snavs', BR, 'A'], ['Fødepumpe', 'med håndpumpe', BR], ['Finfilter', 'med luftskrue', BR, 'B'], ['Indsprøjtningspumpe', 'laver højt tryk', BR, 'C'], ['Dyser', 'forstøver dieselen', BR, 'D']]),
  raavand: () => flow([['Søhane', 'gennem skroget', VA], ['Søvandsfilter', 'fanger tang', VA], ['Søvandspumpe', 'med impeller', VA], ['Motorblok', 'og termostat', VA], ['Udstødning', 'vandet køler røgen', VA], ['Ud agter', 'kig efter vand her', VA]]),
  ferskvand: () => flow([['Søhane og filter', 'havvand', VA], ['Søvandspumpe', 'med impeller', VA], ['Varmeveksler', 'havvand køler kølervæske', VA], ['Udstødning', 'havvand ud agter', VA], ['Motorblok', 'lukket kreds', FV], ['Kølervæske', 'påfyldning og termostat', FV]].map((x, i) => i === 3 ? [...x.slice(0, 2), '#eef6f9'] : x), `<rect x="18" y="116" width="160" height="64" rx="5" fill="none" stroke="${VA}" stroke-width="2.5"/>` + arrow(330, 213, 330, 184, FV, 4) + arrow(270, 184, 270, 213, FV, 4)),
  impeller: () => {
    const im = (x, bad) => circ(x, 88, 66, '#dcebf2', C.ink, 4) + [0, 1, 2, 3, 4, 5].map(i => { if (bad && (i === 1 || i === 4)) return ''; const [a, b] = pol(x, 88, i * 60, 22), [c, d] = pol(x, 88, i * 60 + 22, 60), [e, f] = pol(x, 88, i * 60 + 2, 44); return `<path d="M${a} ${b}Q${e} ${f} ${c} ${d}" stroke="#17202a" stroke-width="9" fill="none" stroke-linecap="round"/>`; }).join('') + circ(x, 88, 25, '#17202a') + circ(x, 88, 8, '#b98d3e');
    return svg(400, 200, im(100) + im(300, 1) + line(345, 62, 352, 74, '#17202a', 9) + txt(100, 180, 'Hel: seks bløde vinger', { s: 14, w: 700 }) + txt(300, 180, 'Slidt: vinger mangler', { s: 14, w: 700, f: C.r }), '#eef6f9');
  },
  filter: () => svg(400, 290, `<rect x="36" y="58" width="128" height="34" fill="#8c9aa3" stroke="${C.ink}" stroke-width="2"/><path d="M46 92V222Q46 238 62 238H138Q154 238 154 222V92z" fill="#f3dfb4" stroke="${C.ink}" stroke-width="2"/><rect x="64" y="104" width="72" height="112" fill="#fff" stroke="${C.ink}"/><path d="M72 104V216M82 104V216M118 104V216M128 104V216" stroke="#b9c4ca" stroke-width="3"/>` + line(100, 36, 100, 240, C.ink, 5) + `<rect x="88" y="26" width="24" height="14" fill="${C.ink}"/><rect x="140" y="42" width="14" height="16" fill="${C.mag}"/>` + nr(147, 28, 1) + nr(74, 30, 2) + nr(52, 160, 3)
    + `<rect x="236" y="58" width="128" height="34" fill="#8c9aa3" stroke="${C.ink}" stroke-width="2"/><rect x="250" y="98" width="100" height="136" rx="10" fill="${C.r}" stroke="${C.ink}" stroke-width="2"/><rect x="250" y="93" width="100" height="7" fill="#17202a"/><rect x="340" y="42" width="14" height="16" fill="${C.mag}"/>` + nr(347, 28, 1) + nr(238, 97, 4) + txt(100, 268, 'Indsats i beholder', { w: 700, s: 14 }) + txt(300, 268, 'Skruefilter', { w: 700, s: 14 }), '#eef6f9'),
  kilerem: () => svg(400, 190, `<path d="M90 52Q200 74 310 62M90 148L310 126" fill="none" stroke="#17202a" stroke-width="7"/>` + circ(90, 100, 48, '#8c9aa3', C.ink, 2) + circ(310, 94, 32, '#c3ced4', C.ink, 2) + circ(90, 100, 6, C.ink) + circ(310, 94, 6, C.ink) + arrow(200, 18, 200, 58, C.mag, 5) + txt(212, 34, 'Tryk med tommelen', { a: 'start', s: 14, w: 700 }) + txt(200, 98, 'ca. 5 mm', { s: 17, w: 700, f: C.mag }) + txt(90, 176, 'Krumtap', { s: 14 }) + txt(310, 176, 'Generator', { s: 14 }), '#eef6f9'),
  roeg: () => svg(400, 180, [['#2b2b2b', 'Sort', 'For meget diesel', 'eller for lidt luft'], ['#ffffff', 'Hvid', 'Uforbrændt diesel', 'eller vanddamp'], ['#7d9cc9', 'Blå', 'Motoren', 'brænder olie']].map(([f, a, b, c], i) => { const x = 68 + i * 132; return circ(x - 18, 50, 20, f, '#8a99a3') + circ(x + 10, 36, 24, f, '#8a99a3') + circ(x + 26, 60, 18, f, '#8a99a3') + circ(x + 2, 62, 20, f) + txt(x, 112, a, { w: 700, s: 17 }) + txt(x, 134, b, { s: 13 }) + txt(x, 152, c, { s: 13 }); }).join(''), '#cfe0e8'),
  elkreds: () => flow([['Batteri', '12 volt', C.r], ['Hovedafbryder', 'altid sluttet under sejlads', C.r], ['Startmotor', 'via nøgle og relæ', C.r], ['Generator', 'drives af kileremmen', C.b]], `<rect x="180" y="132" width="40.5" height="32" fill="#eef6f9"/>` + arrow(98, 113, 98, 84, C.b, 4) + txt(108, 103, 'lader', { a: 'start', f: C.b, w: 700, s: 13 }))
});

const Mk = (...a) => `<ol class="trin">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const MTOP = [
  { n: 'Motoren og dens dele', k: 'Motorens dele', x: 5, h: () => `
<p>Næsten alle ældre bådmotorer er <b>firetakts dieselmotorer</b>. De er enkle: Får de ren diesel, luft, olie og kølevand, kan de gå i årtier.</p>
${F('ill:motor', 'En typisk ældre tocylindret bådmotor, forenklet.')}
<ol class="tal"><li><b>Brændstoffilter</b> (finfilter)</li><li><b>Fødepumpe</b> med håndpumpe</li><li><b>Indsprøjtningspumpe</b></li><li><b>Dyse</b>, én til hver cylinder</li><li><b>Oliefilter</b></li><li><b>Søvandspumpe</b> med impeller</li><li><b>Generator</b> med kilerem</li><li><b>Dekompressionshåndtag</b></li><li><b>Gear</b> og skrueaksel</li></ol>
<h3>De fire takter</h3>
${F('ill:firtakt', 'Blå ventil er indsugning, rød er udstødning. Pilen viser stemplets retning.')}
${T(['Takt', 'Stempel', 'Det sker'], ['1 Indsugning', 'Ned', 'Indsugningsventilen er åben. Ren luft suges ind'], ['2 Kompression', 'Op', 'Begge ventiler er lukkede. Luften presses sammen og bliver glohed'], ['3 Arbejdstakt', 'Ned', 'Diesel sprøjtes ind og antændes af varmen. Trykket skubber stemplet ned'], ['4 Udstødning', 'Op', 'Udstødningsventilen er åben. Røgen skubbes ud'])}
<p>Krumtappen drejer <b>to omgange</b> for hver arbejdstakt. Knastakslen styrer ventilerne og går derfor med halv fart.</p>
${H('Diesel har ingen tændrør. Det er den varme, sammenpressede luft, der tænder brændstoffet. Dårlig kompression giver derfor dårlig start.')}
<h3>Diesel og benzin</h3>
${T(['', 'Diesel', 'Benzin'], ['Tænding', 'Varmen fra kompression', 'Gnist fra tændrør'], ['Brandfare', 'Mindre, men en læk på en varm motor kan brænde', 'Stor. Dampene er tungere end luft og samler sig i kølsvinet'], ['Stoppes ved', 'At lukke for dieselen', 'At afbryde tændingen'])}
<h3>Direkte og indirekte indsprøjtning</h3>
<p>MD11C og 2001-2003 har direkte indsprøjtning: dieselen sprøjtes lige ned over stemplet. Motorer med forkammer har ofte <b>gløderør</b>, der varmer kammeret før en kold start.</p>` },

  { n: 'Brændstof, filtre og udluftning', k: 'Brændstof', x: 6, h: () => `
${P('De fleste driftsstop på ældre dieselmotorer kommer af vand, luft eller snavs i brændstoffet. Lær at skifte filter og udlufte, før du får brug for det.')}
${F('ill:braendstof', 'Dieselens vej. A, B, C og D er de steder, hvor luft kan lukkes ud. Man begynder ved tanken og arbejder sig mod dyserne.')}
<h3>Filtrene</h3>
<ul><li><b>Forfilter med vandudskiller</b> sidder mellem tank og motor. Vand er tungere end diesel og samler sig i bunden. Tap det af i en beholder.</li>
<li><b>Sien i fødepumpen</b> på fx MD11C sidder under et dæksel og skal renses mindst én gang pr. sæson.</li>
<li><b>Finfilteret</b> sidder på motoren og beskytter indsprøjtningspumpen og dyserne. Skift det mindst én gang pr. sæson.</li></ul>
${F('ill:filter', '1 er luftskruen, 2 er centerbolten, 3 er filterindsatsen, og 4 er gummipakningen.')}
<h3>Skift finfilter</h3>
${Mk('Stop motoren, og lad den blive kold. Luk brændstofhanen.', 'Læg en beholder eller plastpose under filteret, så dieselen ikke ender i kølsvinet.', '<b>Indsats i beholder:</b> Løsn centerbolten, tag beholderen ned, rens den, og sæt ny indsats og nye pakninger i.', '<b>Skruefilter:</b> Skru det gamle af. Smør lidt olie på den nye pakning, skru filteret på med hånden til kontakt og så en halv omgang mere. Ikke mere.', 'Åbn hanen, og udluft systemet.', 'Start, og kig efter utætheder.')}
<h3>Hvornår skal du udlufte?</h3>
<p>Efter filterskift, efter rensning af sien, når tanken har været kørt tom, efter arbejde på rørene, og når motoren har stået stille længe.</p>
<h3>Udluft trin for trin</h3>
${Mk('Tjek, at der er diesel i tanken, og at hanen er åben.', 'Læg klude rundt om filteret. Løsn <b>luftskruen på finfilteret</b> 3-4 omgange.', 'Pump med <b>håndpumpen på fødepumpen</b>, til dieselen kommer uden bobler.', 'Bliv ved med at pumpe, mens du spænder skruen.', 'Giver pumpen næsten ingenting? Drej motoren lidt rundt, så knasten under pumpen flytter sig, og prøv igen.', 'Prøv at starte. Går den ikke i gang, så løsn omløberne på <b>trykrørene ved dyserne</b>, giv fuld gas, og tørn med starteren, til der kommer diesel.', 'Spænd omløberne, tør op, start, og tjek for utætheder.')}
<p><b>Luk søhanen, hvis du tørner længe</b>, uden at motoren går i gang. Søvandspumpen pumper vand ud i udstødningen, og uden røg til at blæse det ud kan vandet løbe baglæns ind i motoren. Åbn hanen igen, så snart motoren går.</p>
${P('Hold aldrig hånden foran et utæt trykrør eller en dyse. Strålen kan gå gennem huden og give en alvorlig skade. Søg straks læge, hvis det sker. Led efter læk med et stykke pap.')}
<h3>Dieselpest</h3>
<p>Mikroorganismer kan vokse i grænsen mellem vand og diesel og danne mørkt slim, der stopper filtrene. Hold vandet ude: tap vandudskilleren, hold dæksel og pakning tætte, og undgå at tanken står næsten tom længe.</p>
${H('Luft ud fra tanken mod dyserne. Er filteret ikke luftet, nytter det ikke at løsne trykrørene.')}` },

  { n: 'Smøring og køling', k: 'Olie og køling', x: 6, h: () => `
<h3>Motorolie</h3>
<p>Olien smører, køler, tætner og holder snavs svævende, så filteret kan fange det. Tjek niveauet <b>hver dag før start</b>. Det skal ligge mellem mærkerne på pinden. For meget olie er også skadeligt.</p>
<p>Brug den type og tykkelse, instruktionsbogen angiver. <b>Viskositet</b> er oliens tykkelse. I SAE 15W-40 fortæller 15W om kulde og 40 om varm motor.</p>
${Mk('Kør motoren varm, så olien bliver tynd og tager snavset med.', 'Stop, og sug olien op gennem hullet til oliepinden.', 'Skru det gamle filter af. Smør olie på det nyes pakning, og spænd en halv omgang efter kontakt.', 'Fyld ny olie på, og tjek pinden.', 'Start i tomgang. Olielampen skal slukke straks. Tjek for læk, stop, og mål igen.')}
${P('Lyser olielampen, eller lyder alarmen, skal du stoppe motoren med det samme. Uden olietryk kan den blive ødelagt på få minutter.')}
<h3>Direkte søvandskøling</h3>
<p>På MD11C, de fleste 2001-2003 og Yanmar 1GM10 løber havvandet gennem selve motoren. Det er enkelt, men salt og rust sætter sig i kanalerne.</p>
${F('ill:raavand', 'Direkte køling: havvandet køler både motor og udstødning.')}
<h3>Ferskvandskøling</h3>
<p>MD2010-2040 har en <b>lukket kreds</b> med kølervæske. Havvandet køler kølervæsken i varmeveksleren og kommer aldrig ind i blokken.</p>
${F('ill:ferskvand', 'Blå er havvand, grøn er kølervæske. De mødes i varmeveksleren, men blandes ikke.')}
<p>Kølervæske med glykol beskytter mod både frost og rust. På MD2010-2040 skal den skiftes hvert andet år. Åbn aldrig påfyldningsdækslet på en varm motor, for skoldende væske kan sprøjte ud.</p>
<h3>Impelleren</h3>
<p>Impelleren er et gummihjul, der pumper havvandet rundt. Vandet smører den, så den tager skade på kort tid, hvis den kører tør.</p>
${F('ill:impeller', 'Mangler der stykker, skal de findes. De kan sidde i slangen, varmeveksleren eller termostathuset og stoppe vandet.')}
${Mk('<b>Luk søhanen.</b> Ellers kan båden tage vand ind.', 'Skru dækslet af pumpen, og træk impelleren ud. På MD11C sidder den fast med en låseskrue.', 'Se efter revner, slid og manglende vinger.', 'Smør den nye med lidt vandfast fedt til gummi, og drej den på plads i pumpens omløbsretning.', 'Sæt dækslet på med ny pakning, og <b>åbn søhanen</b>.', 'Start, og se efter, at der kommer vand ud agter.')}
<h3>Termostat, vakuumventil og zink</h3>
<ul><li><b>Termostaten</b> holder motoren varm nok. Hænger den lukket, koger motoren. Hænger den åben, bliver motoren aldrig varm. På MD11C begynder den at åbne ved 60 °C.</li>
<li><b>Vakuumventilen</b> forhindrer, at havvand suges baglæns ind i motoren, når den står stille under vandlinjen. Skil den ad og rens den hvert år.</li>
<li><b>Zinkanoden</b> tærer i stedet for motoren. Den findes blandt andet på 2001-2003 og 1GM10. Skift den, når omkring halvdelen er væk, og mal den aldrig.</li></ul>
${H('Kig altid agterud lige efter start. Intet vand i udstødningen betyder stop, før motoren bliver for varm.')}` },

  { n: 'El, start og stop', k: 'El og start', x: 4, h: () => `
${F('ill:elkreds', 'Batteriet starter motoren. Derefter lader generatoren batteriet op igen.')}
<h3>Batteriet</h3>
<ul><li>I et åbent blybatteri skal væsken stå <b>5-10 mm over pladerne</b>. Fyld kun destilleret vand på.</li>
<li>Gassen fra et batteri, der lader, kan eksplodere. Hold gnister og ild væk, og luft ud.</li>
<li>Syren ætser. Brug briller og handsker.</li>
<li>Skal du afmontere kablerne, så tag <b>minus først</b> og sæt den på sidst.</li></ul>
<h3>Generator og kilerem</h3>
${F('ill:kilerem', 'Remmen må kunne trykkes cirka 5 mm ned midt mellem skiverne. Det gælder både MD11C og 2001-2003.')}
<p>En løs rem skrider, og så lader generatoren dårligt. En for stram rem slider på lejerne. Sort støv omkring remmen er tegn på slid.</p>
${P('Afbryd aldrig hovedafbryderen, mens motoren går. Det kan ødelægge generatorens laderegulator.')}
<h3>Start af en ældre dieselmotor</h3>
${Mk('Tjek oliestand, kilerem, kølervæske og kølsvin. Lugter der af gas eller brændstof, så find årsagen først.', 'Slut hovedafbryderen. Kør motorrumsventilatoren et par minutter, hvis du har en.', 'Åbn brændstofhanen og søhanen.', 'Sæt gearet i frigear med lidt gas, og skub stopkablet ind.', 'Tænd. Lamperne for olie og ladning skal lyse.', 'Start. Slip knappen, så snart motoren går.', 'Olie- og ladelampe skal slukke. Kig efter kølevand agter.')}
<h3>Kold start</h3>
<ul><li><b>MD11C:</b> Tryk koldstartsknappen ned. Den springer selv tilbage. Har båden kabeltræk i stedet, skal det skubbes ind, når motoren går.</li>
<li><b>MD17C:</b> Koldstarten virker automatisk.</li>
<li><b>2001-2003:</b> Træk stopkablet ud, og skub det ind igen før start.</li>
<li><b>Yanmar GM:</b> Brug aldrig startspray eller æter. Det kan ødelægge motoren.</li></ul>
<h3>Dekompression og håndsving</h3>
<p>Håndtagene på toppen holder udstødningsventilerne lidt åbne, så motoren er let at dreje. Løft dem, sving motoren op i fart, og slå dem ned igen. Så griber motoren.</p>
<h3>Stop</h3>
<p>Lad motoren gå i tomgang et par minutter. Træk <b>stopkablet</b> helt ud, til motoren står stille. Drej så nøglen, og afbryd først til sidst hovedafbryderen. På 2001-2003 kan motoren i en nødsituation stoppes ved at løfte dekompressionshåndtagene.</p>
${H('Stopkablet lukker for dieselen. Glemmer du at skubbe det ind igen, starter motoren ikke næste gang.')}` },

  { n: 'Gamle Volvo Penta og Yanmar', k: 'Volvo og Yanmar', x: 4, h: () => `
<p>Her er de klassiske motorer, du oftest møder i ældre danske sejlbåde. Find modellen på motorens typeskilt, før du køber dele.</p>
${T(['Motor', 'Cylindre', 'Køling', 'Kendetegn'],
  ['<b>MD11C</b>', '2', 'Havvand', '23 hk ved 2.500 omdr. Koldstartsknap og dekompressionshåndtag'],
  ['<b>MD17C</b>', '3', 'Havvand', '35 hk ved 2.500 omdr. Automatisk koldstart'],
  ['<b>2001, 2002, 2003</b>', '1, 2, 3', 'Havvand, nogle ferskvand', '9, 18 og 28 hk ved 3.200 omdr. Stopkabel og zinkanode'],
  ['<b>MD2010, 2020, 2030, 2040</b>', '2, 3, 3, 3', 'Ferskvand', 'Skruefiltre til olie og diesel'],
  ['<b>Yanmar 1GM10, 2GM20, 3GM30</b>', '1, 2, 3', 'Havvand. F i navnet er ferskvand', 'Zinkanode og dekompressionshåndtag'])}
<h3>Intervaller fra instruktionsbøgerne</h3>
${T(['Opgave', 'MD11C, MD17C', '2001-2003', 'MD2010-2040', 'Yanmar 1GM10'],
  ['Motorolie', '50 timer', '50 timer', '100 timer eller 1 år', '150 timer'],
  ['Oliefilter', 'Hvert 2. olieskift', 'Hvert 2. olieskift', '100 timer eller 1 år', '250 timer eller 1 år'],
  ['Finfilter', '1 gang pr. sæson', 'Ved vinteropbevaring', '200 timer eller 1 år', '250 timer eller 1 år'],
  ['Impeller', 'Tjek hver sæson', 'Tjek hver sæson', 'Tjek 200 timer eller 1 år', 'Tjek 250 timer eller 1 år, skift 1.000 timer eller 4 år'],
  ['Gearolie', '200 timer', '200 timer eller 1 sæson', '200 timer eller 1 år', '150 timer'])}
<p class="note">Tallene er fra producenternes bøger og gælder almindelig drift. En ny eller nyrenoveret motor skal have skiftet olie første gang tidligere. 2GM20 og 3GM30 kan afvige fra 1GM10, så følg altid bogen til din egen motor.</p>
<h3>MD11C: sådan lufter du ud</h3>
${Mk('Løsn luftskruen på brændstoffilteret cirka 4 omgange.', 'Pump med håndpumpen på fødepumpen, til der ikke er bobler. Luk skruen.', 'Kun hvis indsprøjtningspumpen har været af: Løsn dens luftskrue cirka 2 omgange, pump til den er fri for bobler, og luk.', 'Løsn trykrørenes omløbere ved dyserne. Skub stoppet ind, giv fuld gas, og tryk koldstartsknappen ned.', 'Tørn med starteren, til der kommer diesel. Spænd omløberne, og start.')}
<h3>2001, 2002 og 2003</h3>
<p>Løsn luftskruen på filteret cirka 4 omgange, pump til boblerne er væk, og spænd. Indsprøjtningspumpen lufter sig selv, når du løfter dekompressionshåndtagene og tørner med starteren.</p>
<h3>MD2010 til MD2040</h3>
<p>Løsn luftskruen på filterholderen cirka 3 omgange, og pump. Giver pumpen for lidt, så drej motoren til mærket TOP på remskiven og om nødvendigt én omgang mere. Luft til sidst ved trykrørene med fuld gas.</p>
<h3>Yanmar GM</h3>
<p>Begynd med luftskruen på vandudskilleren. Løsn derefter luftskruerne på brændstoffilteret <b>og</b> på indsprøjtningspumpen. Pump med armen på fødepumpen, til der kommer ren diesel, og spænd skruerne.</p>
<h3>Typiske svage punkter</h3>
<ul><li>Tilkalket <b>udstødningsbøjning</b>, hvor vand og røg blandes. Giver sort røg og dårlig ydelse. Yanmar siger rens den hvert år på 1GM10.</li>
<li>Rust og salt i kølekanaler på motorer med havvandskøling.</li>
<li>Utætte pakninger og spændebånd på sugesiden: motoren suger luft, uden at der drypper diesel.</li>
<li><b>S-drev:</b> Gummimembranen mellem drev og skrog skal skiftes hvert 7. år på 2001-2003 og MD2010-2040 og hvert 5. år på MD11C med drev 110S. Den holder havet ude. Brug ikke kobberholdig bundmaling på drevet.</li></ul>
${H('Hav altid ombord: impeller med pakning, finfilter, forfilter, kilerem, olie, spændebånd og det værktøj, der passer.')}` },

  { n: 'Eftersyn, vinter og fejlfinding', k: 'Eftersyn og fejl', x: 5, h: () => `
<h3>Tre ting afgør det meste</h3>
<p>En dieselmotor, der tørner hurtigt, starter, hvis den får <b>diesel uden luft</b>, <b>luft</b> og <b>kompression</b>. Gå systematisk frem, og begynd med det enkle.</p>
<p class="knapper"><a class="btn" href="#/fejlfind">Åbn fejlfinderen</a> <a class="btn lys" href="#/tjek">Åbn tjeklisterne</a></p>
<h3>Læs røgen</h3>
${F('ill:roeg', 'Lidt røg ved kold start er normalt. Røg, der bliver ved, fortæller noget.')}
${T(['Røg', 'Mulige årsager'], ['Sort', 'Overbelastning, begroet bund eller skrue, tilstoppet luftfilter eller udstødning, defekt dyse'], ['Hvid', 'Kold motor, dårlig forbrænding, luft i dieselen eller vand i en cylinder'], ['Blå', 'Slidte stempelringe eller ventilstyr, eller for meget olie på motoren'])}
<h3>Motoren bliver for varm</h3>
${Mk('Tag gassen af, og gå i frigear. Find et sikkert sted, eller sæt sejl.', 'Kommer der vand ud agter? Hvis ikke, så stop motoren.', 'Tjek søhane og søvandsfilter for tang og plast.', 'Tjek impeller og pumpens medbringer.', 'Tjek kilerem, kølervæske (først når motoren er kold) og termostat.')}
<h3>Motoren når ikke fulde omdrejninger</h3>
<p>Årsagen er ofte ikke motoren. Tjek begroning på bund og skrue, tov i skruen, tilstoppet brændstoffilter, luftfilter og udstødningsbøjning.</p>
<h3>Vinter</h3>
${Mk('Skift olie og oliefilter, mens motoren er varm. Gammel olie indeholder syre.', 'Skift brændstoffilter, tap vand af, og udluft.', 'Skyl kølesystemet med ferskvand, når båden står på land.', 'Kør <b>glykolblanding, 50/50 med ferskvand</b>, gennem søvandssiden. På havvandskølede 2001-2003 skal termostaten tages ud først, så blandingen når hele vejen rundt.', 'Tag impelleren ud, og opbevar den i en lukket pose, eller skift den.', 'Lad batteriet helt op. Et afladet batteri kan fryse i stykker.', 'Rens vakuumventilen, og spray de elektriske forbindelser.')}
<p>Etylenglykol er giftigt. Propylenglykol er mere skånsomt. Saml altid op, og aflever det på havnens miljøstation.</p><p>Hele vinterklargøringen står trin for trin under <a href="#/emne/21">Motoren gøres klar til vinter</a>.</p>
<h3>Båden i vandet uden brug</h3>
<p>Volvo Penta anbefaler, at motoren køres varm mindst <b>hver 14. dag</b>, så længe båden ligger i vandet.</p>
${H('Notér motortimer og eftersyn i en logbog. Så ved du, hvornår olie, filtre og impeller blev skiftet.')}` },

  { n: 'Bådens øvrige systemer', k: 'Bådens systemer', x: 5, h: () => `
<h3>Lænsesystem</h3>
<ul><li>Hav både en elektrisk pumpe og en håndpumpe. Den elektriske virker kun, så længe der er strøm.</li><li>Hold sien i kølsvinet ren, og prøv svømmerkontakten jævnligt.</li><li>Under en motor kan der ligge olie. Pump aldrig olieholdigt vand over bord. Sug det op med olieklude, og aflever det i havnen.</li></ul>
<h3>Skroggennemføringer</h3>
<p>Drej søhanerne jævnligt, så de ikke sætter sig fast. Brug gode spændebånd, gerne to på hver slange under vandlinjen. Hav en træprop i passende størrelse ved hver gennemføring.</p>
<h3>Styring</h3>
${T(['Type', 'Tjek'], ['Rorpind', 'Slør i beslag og bolte'], ['Kabel og kæde', 'Slidte tråde, stramhed og smøring'], ['Hydraulisk', 'Oliestand, læk og luft i systemet'])}
<p>Find ud af, hvor <b>nødrorpinden</b> ligger, og prøv den, mens båden ligger i havn.</p>
<h3>Skrueaksel og stævnrør</h3>
<p>En pakdåse med fletning må dryppe lidt, når akslen drejer, for vandet køler den. En gummitætning skal normalt være tør og udluftes efter søsætning. Volvo Pentas gummipakdåse skal skiftes efter 500 timer eller 5 år.</p>
<h3>Ferskvand, gråvand og sortvand</h3>
${T(['Vand', 'Hvad er det?'], ['Ferskvand', 'Drikkevand fra tanken. Skyl og rens tanken hvert forår'], ['Gråvand', 'Fra vask og bad'], ['Sortvand', 'Fra toilettet. Se reglerne i emnet Havmiljø'])}
<h3>Brand i motorrummet</h3>
${T(['Klasse', 'Brænder i'], ['A', 'Faste stoffer som træ og tekstil'], ['B', 'Væsker som diesel og olie'], ['C', 'Gas'], ['F', 'Madolie og fedt'])}
${Mk('Stop motoren, og luk for brændstoffet. Sluk ventilatoren.', 'Hold lugen lukket. Åbner du den, får ilden luft.', 'Sluk gennem et lille hul til slukkeren, hvis båden har et.', 'Vent længe, før du åbner. Varmt metal kan tænde ilden igen.')}
<p>Undgå vand på brændende diesel og olie. Et automatisk slukningsanlæg eller en varmealarm i motorrummet giver dig tid.</p>
<h3>Udstødningsgas</h3>
<p>Kulilte kan hverken ses eller lugtes. Hold udstødningen tæt, og hav en kuliltealarm i kahytten.</p>
${H('Olie, filtre, klude, glykol og batterier er farligt affald. Aflever dem på havnens miljøstation.')}` }
];
const TOPALL = [...TOPICS, ...MTOP];

/* Fejlfinder: symptom, akut råd, trin [tjek, sådan] */
const FEJL = [
  { n: 'Startmotoren drejer ikke', a: 'Bliver du ved med at trykke, tømmer du batteriet helt.', t: [['Er hovedafbryderen sluttet?', 'Drej den frem og tilbage. Kontakterne kan være irret.'], ['Er batteriet afladet?', 'Bliver lamperne svage, når du starter, mangler der strøm. Prøv et andet batteri: plus til plus og minus til minus.'], ['Sidder kablerne fast?', 'Løse eller grønne polsko er en klassiker. Rens og spænd.'], ['Er en sikring gået?', 'MD11C og 2001-2003 har en sikringsboks på motoren, hvor ledningen kan flyttes til næste sikring.'], ['Klikker relæet?', 'Klik uden at motoren drejer kan skyldes svagt batteri, dårlig forbindelse eller defekt starter. Intet klik peger på relæ, nøgle eller ledning.'], ['Sidder motoren fast?', 'Prøv forsigtigt at dreje den med hånden med dekompressionen løftet. Kan den ikke drejes, kan der stå vand i en cylinder. Tving den ikke.']] },
  { n: 'Starteren drejer, men motoren går ikke i gang', a: 'Luk søhanen, hvis du tørner længe, og åbn den igen, når motoren går.', t: [['Er stopkablet skubbet ind?', 'Er det trukket ud, får motoren ingen diesel. Det er den hurtigste fejl at rette.'], ['Er der diesel, og er hanen åben?', 'Stol ikke blindt på måleren.'], ['Er dekompressionshåndtagene nede?', 'Står de oppe, er der ingen kompression.'], ['Brugte du koldstarten?', 'MD11C skal have koldstartsknappen trykket ned, når det er koldt.'], ['Er der vand eller snavs i forfilteret?', 'Tap af, og skift filter om nødvendigt.'], ['Er der luft i systemet?', 'Udluft finfilteret med håndpumpen. Løsn derefter trykrørene ved dyserne, og tørn.'], ['Kommer der diesel ved dyserne?', 'Kommer der ingen efter udluftning, kan fødepumpe eller indsprøjtningspumpe være defekt. Kommer der diesel, kan det være dyser eller kompression. Det er værkstedsarbejde.']] },
  { n: 'Motoren går ud eller går ujævnt', a: 'Gør anker eller sejl klar, før du går ned til motoren.', t: [['Er tanken tom eller udluftningen stoppet?', 'Åbn tankdækslet. Suser det, og går motoren bedre, er tankens udluftning stoppet.'], ['Er forfilteret snavset?', 'I sø hvirvles slam op i tanken. Tap vand af, og skift filter.'], ['Er finfilteret stoppet?', 'Skift det, og udluft.'], ['Suger motoren luft?', 'Tjek pakninger, spændebånd og rør fra tanken til fødepumpen. En læk her drypper ikke altid.'], ['Er der noget i skruen?', 'Stopper motoren, når du sætter i gear, kan der være tov i skruen.']] },
  { n: 'Motoren bliver for varm', a: 'Tag gassen af med det samme. Kommer der intet vand ud agter, så stop motoren.', t: [['Er søhanen åben?', 'Den bliver ofte glemt efter arbejde på pumpen.'], ['Er indtag eller søvandsfilter stoppet?', 'Luk hanen, rens filteret, og åbn igen. Prøv at bakke, hvis en plastpose sidder for indtaget.'], ['Er impelleren hel?', 'Luk søhanen, og åbn pumpens dæksel. Find alle løse stykker.'], ['Er kileremmen hel?', 'På nogle motorer driver den også en vandpumpe.'], ['Mangler der kølervæske?', 'Gælder ferskvandskølede motorer. Åbn først, når motoren er kold.'], ['Er termostaten defekt?', 'Den kan testes i en gryde med varmt vand og et termometer.'], ['Er kanaler eller varmeveksler kalket til?', 'Kommer problemet gradvist over flere sæsoner, er det sandsynligt.']] },
  { n: 'Olielampen lyser eller alarmen lyder', a: 'Stop motoren straks.', t: [['Er der olie nok?', 'Vent et par minutter, og mål. Fyld på, hvis den er under min.'], ['Er der læk?', 'Se efter olie i kølsvinet og omkring oliefilteret.'], ['Er olien grå eller mælket?', 'Så er der vand i olien. Start ikke motoren igen, før årsagen er fundet.'], ['Er der for meget olie?', 'Stiger oliestanden, kan der være diesel eller vand i.'], ['Er føler eller ledning defekt?', 'Overvej det først, når oliestanden er i orden. Få trykket målt, før du sejler videre for motor.']] },
  { n: 'Ladelampen lyser', a: 'Kig først på kileremmen. Driver den også en vandpumpe, kan motoren koge.', t: [['Er kileremmen hel og stram?', 'Stop motoren først. Den må give cirka 5 mm efter.'], ['Sidder ledningerne fast?', 'Tjek generatorens stik med motoren stoppet.'], ['Spar på strømmen', 'En ældre dieselmotor med mekanisk stop kan køre uden generator. Sluk unødigt udstyr, og undgå at stoppe motoren, før du er i havn.']] },
  { n: 'Motoren mangler kraft', a: 'Tving den ikke med fuld gas.', t: [['Er bund og skrue rene?', 'Begroning koster både fart og omdrejninger.'], ['Er brændstoffilteret stoppet?', 'Typisk går motoren fint i tomgang, men taber omdrejninger under belastning.'], ['Får den luft nok?', 'Rens luftfilteret. Et tæt motorrum kan også mangle luft.'], ['Er udstødningsbøjningen kokset til?', 'Tag slangen af, og kig ind. Er hullet blevet lille, skal den renses eller skiftes.'], ['Når gaskablet helt frem?', 'Tjek, at armen på motoren når stoppet.'], ['Er kompressionen lav?', 'Få et værksted til at måle den.']] },
  { n: 'Motoren vil ikke stoppe', a: 'Afbryd ikke hovedafbryderen. Det stopper ikke motoren og kan ødelægge generatoren.', t: [['Træk stopkablet helt ud', 'Kablet kan have sat sig.'], ['Flyt stoparmen på motoren med hånden', 'Find armen på indsprøjtningspumpen, før du får brug for den.'], ['Luk for dieselen', 'Det virker, men tager tid, og du skal udlufte bagefter.'], ['Løft dekompressionen', 'Volvo Penta angiver det som nødstop på 2001-2003.']] }
];

const TJEK = [
  { n: 'Før start', t: ['Oliestand mellem mærkerne', 'Kølervæske (ferskvandskølet motor)', 'Kilerem hel og stram', 'Intet vand, olie eller diesel i kølsvinet', 'Vandudskilleren er tømt for vand', 'Nok diesel til turen', 'Hovedafbryder sluttet', 'Brændstofhane åben', 'Søhane åben', 'Stopkabel skubbet ind', 'Gear i frigear'] },
  { n: 'Lige efter start', t: ['Olielampen er slukket', 'Ladelampen er slukket', 'Der kommer vand ud agter', 'Ingen læk ved motoren', 'Røg og lyd er normal', 'Frem og bak virker'] },
  { n: 'Efter sejlads', t: ['Tomgang et par minutter', 'Stopkabel helt ud, til motoren står stille', 'Stopkabel skubbet ind igen', 'Hovedafbryder afbrudt', 'Søhane og brændstofhane lukket', 'Motortimer skrevet i logbogen'] },
  { n: 'Reservedele ombord', t: ['Impeller og pakning', 'Finfilter og pakninger', 'Indsats til forfilter', 'Kilerem', 'Motorolie', 'Spændebånd og slangestump', 'Sikringer', 'Nøgler til luftskrue og trykrør', 'Klude og beholder til diesel', 'Træpropper'] },
  { n: 'Vinterklargøring', t: ['Olie og oliefilter skiftet', 'Gearolie tjekket eller skiftet', 'Brændstoffiltre skiftet og systemet udluftet', 'Søvandssiden skyllet med ferskvand', 'Søvandssiden fyldt med glykolblanding', 'Kølervæskens frostpunkt målt', 'Impeller taget ud eller skiftet', 'Zinkanode tjekket', 'Vakuumventil renset', 'Batteri ladet helt op'] }
];

/* Rækkefølger til træneren "Luft ud" */
const RAEKKE = [
  { n: 'Volvo Penta MD11C: udluft efter filterskift', t: ['Tjek diesel i tanken, og åbn hanen', 'Løsn luftskruen på filteret cirka 4 omgange', 'Pump med håndpumpen, til boblerne er væk', 'Luk luftskruen', 'Løsn trykrørenes omløbere ved dyserne', 'Fuld gas, koldstartsknap ned, og tørn til der kommer diesel', 'Spænd omløberne, og start motoren'] },
  { n: 'Volvo Penta 2001-2003: udluft', t: ['Tjek diesel i tanken, og åbn hanen', 'Løsn luftskruen på filteret cirka 4 omgange', 'Pump, til dieselen er fri for bobler', 'Spænd luftskruen', 'Løft dekompressionen, og tørn, så indsprøjtningspumpen lufter sig selv', 'Slå dekompressionen ned, og start'] },
  { n: 'Yanmar GM: udluft', t: ['Tjek diesel i tanken', 'Luft ud på vandudskilleren', 'Løsn luftskruerne på filter og indsprøjtningspumpe', 'Pump med armen på fødepumpen', 'Spænd skruerne, når dieselen er fri for bobler', 'Prøv at starte'] },
  { n: 'Skift impeller', t: ['Luk søhanen', 'Skru dækslet af pumpen', 'Træk den gamle impeller ud, og find løse stykker', 'Smør den nye, og drej den på plads', 'Sæt dækslet på med ny pakning', 'Åbn søhanen', 'Start, og se efter vand agter'] },
  { n: 'Skift olie og oliefilter', t: ['Kør motoren varm', 'Stop motoren', 'Sug den gamle olie op', 'Skru det gamle filter af', 'Smør den nye pakning, og spænd en halv omgang efter kontakt', 'Fyld ny olie på', 'Start i tomgang, og se olielampen slukke', 'Stop, og mål oliestanden igen'] }
];
CARDS.push(['Finfilter', 'Beskytter indsprøjtningspumpe og dyser', 'Motor'], ['Impeller', 'Gummihjul, der pumper havvand', 'Motor'], ['Fødepumpe', 'Henter diesel fra tanken. Har ofte håndpumpe', 'Motor'], ['Indsprøjtningspumpe', 'Giver dieselen højt tryk på det rigtige tidspunkt', 'Motor'], ['Dyse', 'Forstøver dieselen i cylinderen', 'Motor'], ['Termostat', 'Holder motorens temperatur', 'Motor'], ['Vakuumventil', 'Hindrer havvand i at suges ind i motoren', 'Motor'], ['Zinkanode', 'Tærer i stedet for motoren', 'Motor'], ['Varmeveksler', 'Havvand køler kølervæsken', 'Motor'], ['Dekompression', 'Holder udstødningsventilen åben, så motoren drejer let', 'Motor'], ['Sort røg', 'For meget diesel eller for lidt luft', 'Motor'], ['Hvid røg', 'Uforbrændt diesel eller vanddamp', 'Motor'], ['Blå røg', 'Motoren brænder olie', 'Motor'], ['Kilerem', 'Cirka 5 mm eftergivelse', 'Motor']);
