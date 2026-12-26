/* Vedligehold: tegninger, lektioner, sæsonlister og spørgsmål. Emne 20-26. Indgår ikke i prøverne.
   Kilder: Volvo Pentas instruktionsbøger, Yanmars GM-manual, Dansk Sejlunion og bekendtgørelse 1598 af 2020 om bundmaling. */
Object.assign(ILL, {
  aar: () => {
    const M = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'], F = ['#c9dbe6', '#c9dbe6', '#cfe3b4', '#cfe3b4', '#f0dc98', '#f0dc98', '#f0dc98', '#f0dc98', '#f0dc98', '#e9b98a', '#e9b98a', '#c9dbe6'];
    return svg(400, 320, M.map((m, i) => { const [a, b] = pol(200, 160, i * 30, 145), [c, d] = pol(200, 160, i * 30 + 30, 145), [e, f] = pol(200, 160, i * 30 + 15, 125); return `<path d="M200 160L${a} ${b}A145 145 0 0 1 ${c} ${d}z" fill="${F[i]}" stroke="#fff" stroke-width="2"/>` + txt(e, f + 5, m, { s: 14, w: 700 }); }).join('')
      + [[330, 60, 15, 'Tilsyn', '#c9dbe6'], [60, 120, 90, 'Klargør', '#cfe3b4'], [120, 270, 195, 'Tjek og sejl', '#f0dc98'], [270, 330, 300, 'Tag op', '#e9b98a']].map(([f, t, m, n, c]) => { const [a, b] = pol(200, 160, f, 106), [d, e] = pol(200, 160, t, 106), [g, h] = pol(200, 160, m, 74); return `<path d="M200 160L${a} ${b}A106 106 0 0 1 ${d} ${e}z" fill="${c}" stroke="#fff" stroke-width="2"/>` + txt(g, h + 5, n, { s: 14 }); }).join('')
      + circ(200, 160, 40, '#fff', C.ink, 2) + txt(200, 156, 'Bådens', { s: 14 }) + txt(200, 174, 'år', { s: 17, w: 700 }), '#eef6f9');
  },
  stativ: () => svg(400, 280, line(20, 252, 380, 252, C.ink, 2) + `<path d="M92 62H308L290 120Q262 172 212 182V232H188V182Q138 172 110 120z" fill="#fff" stroke="${C.ink}" stroke-width="3"/><path d="M106 108Q132 168 188 182V232H212V182Q268 168 294 108z" fill="#cf6a62"/>`
    + `<rect x="60" y="240" width="280" height="12" fill="#5d7480"/><rect x="172" y="230" width="56" height="10" fill="#b98d3e"/>` + line(82, 240, 122, 150, '#5d7480', 8) + line(318, 240, 278, 150, '#5d7480', 8) + line(108, 158, 138, 138, C.ink, 9) + line(292, 158, 262, 138, C.ink, 9)
    + nr(200, 205, 1) + nr(82, 196, 2) + nr(318, 166, 3) + nr(48, 236, 4), '#e3eef3'),
  frost: () => flow([['Spand', 'glykol og ferskvand', FV], ['Slange', 'i stedet for søhanen', FV], ['Søvandspumpe', 'motoren suger selv', FV], ['Motor', 'eller varmeveksler', FV], ['Udstødning', 'blandingen kommer ud', FV], ['Spand to', 'saml den op', FV]]),
  zink: () => svg(400, 210, `<path d="M0 0H400V52Q330 100 210 104L0 112z" fill="#cf6a62" stroke="${C.ink}" stroke-width="2"/><path d="M0 0H400V26H0z" fill="#fff" stroke="${C.ink}" stroke-width="2"/>` + line(70, 100, 262, 158, '#8c9aa3', 8) + `<path d="M206 104L226 142" stroke="#8c9aa3" stroke-width="7"/><ellipse cx="266" cy="140" rx="8" ry="25" fill="#b98d3e" stroke="${C.ink}"/><ellipse cx="260" cy="178" rx="8" ry="22" fill="#b98d3e" stroke="${C.ink}"/><path d="M308 74H362V176Q330 190 312 172z" fill="#e8c9c4" stroke="${C.ink}" stroke-width="2"/><ellipse cx="172" cy="131" rx="22" ry="13" transform="rotate(17 172 131)" fill="#dfe6ea" stroke="${C.ink}" stroke-width="2"/><path d="M270 150L290 158L270 168z" fill="#dfe6ea" stroke="${C.ink}" stroke-width="2"/>`
    + nr(160, 164, 1) + nr(298, 182, 2) + txt(70, 188, 'Skibets agterende', { s: 13 }), '#cfe5ee'),
  rig: () => svg(400, 330, `<path d="M50 276H350Q336 312 300 314H110Q66 310 50 276z" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/>` + line(196, 276, 196, 28, C.ink, 7) + line(196, 236, 318, 240, C.ink, 6) + line(196, 34, 56, 276, '#5d7480', 2.5) + line(196, 34, 344, 276, '#5d7480', 2.5) + line(170, 140, 222, 140, C.ink, 4) + `<path d="M196 36L170 140L184 276M196 36L222 140L208 276" fill="none" stroke="#5d7480" stroke-width="2.5"/>`
    + nr(214, 28, 1) + nr(154, 140, 2) + nr(48, 252, 3) + nr(228, 262, 4) + nr(176, 232, 5), '#eef6f9')
});

const VTOP = [
  { n: 'Bådens år', k: 'Bådens år', x: 0, h: () => `
<p>Det meste kan nås, hvis du deler det op. Service om efteråret giver ro om foråret, og en fejl opdaget på land er lettere at rette end en fejl på vandet.</p>
${F('ill:aar', 'Forår er klargøring, sommer er små tjek, efterår er optagning, og vinter er tilsyn.')}
${T(['Hvornår', 'Det vigtigste'], ['Marts til april', 'Bund, zink, søhaner, slanger, impeller, batterier og sikkerhedsudstyr. Søsætning og første start'], ['Sæsonen', 'Olie og kølevand før hver tur. Kilerem, gearolie og søvandsfilter hver 14. dag'], ['Oktober til november', 'Olie, filtre og frostsikring. Vandsystem, toilet og sejl'], ['Vinteren', 'Tilsyn hver 14. dag og efter storm eller sne. Batterispænding'])}
<h3>Tre gode vaner</h3>
<ul><li><b>Skriv det ned.</b> Notér dato og motortimer, hver gang du laver noget. Brug <a href="#/bog">servicebogen</a>.</li><li><b>Tag billeder</b>, før du skiller noget ad.</li><li><b>Skift i tide.</b> Intervaller står i timer og i måneder. Det, der kommer først, gælder.</li></ul>
<h3>Tjek din forsikring</h3>
<p>Mange selskaber kræver, at båden er på land eller ligger i en A-havn senest 15. november. Ifølge Dansk Sejlunion dækker kasko normalt ikke is- og frostskader. Læs din egen police.</p>
${H('Lav en liste over fejl, mens du sejler. Om vinteren har du glemt halvdelen.')}` },

  { n: 'Motoren gøres klar til vinter', k: 'Motor om vinteren', x: 0, h: () => `
${P('Vand, der fryser i motoren, kan sprænge blokken eller varmeveksleren. Motoren skal være frostsikret, før den første hårde frost.')}
<p>Find først ud af, om motoren er <b>havvandskølet</b> eller <b>ferskvandskølet</b>. En ferskvandskølet motor har både en søvandsside og en lukket kreds, og begge skal sikres.</p>
<h3>1. Mens båden er i vandet</h3>
${Mk('Kør motoren varm.', 'Skift motorolie og oliefilter. Brugt olie indeholder syre, der tærer.', 'Skift finfilter og forfilter, og udluft.', 'Fyld dieseltanken helt op, så der ikke dannes kondensvand. Alternativet er at tømme den helt.')}
<h3>2. Søvandssiden: skyl og frostsikr</h3>
${F('ill:frost', 'Motoren suger selv blandingen op af en spand. Sæt aldrig en vandslange direkte på indtaget, for trykket kan presse vand ind i motoren.')}
${Mk('Er båden i vandet, så luk søhanen.', 'Tag slangen af ved søvandsfilteret eller motoren, og sæt en slange på, der når ned i en spand.', 'Skyl med ferskvand i tomgang, cirka 15 minutter eller til motoren er varm. Hold spanden fyldt.', 'Skift til glykolblanding. Følg blandingsforholdet på dunken. Volvo Penta skriver 50/50.', 'Stop, når blandingen kommer ud af udstødningen, og før spanden er tom. Pumpen må ikke køre tør.', 'Saml det op, der løber ud.')}
<p>Er motoren på land, så sørg for frisk luft, og hold folk væk fra skruen.</p>
<h3>Forskelle på motorerne</h3>
${T(['Motor', 'Særligt'], ['MD11C, MD17C', 'Bogen bruger ferskvand med rustbeskyttende olie. Den blanding beskytter <b>ikke</b> mod frost og skal tappes af. Glykolblanding kan bruges i stedet'], ['2001-2003 med havvand', 'Tag termostaten ud, så blandingen når hele motoren. Sæt den i igen med ny pakning'], ['2001-2003 og MD2010-2040 med ferskvand', 'Sikr søvandssiden som ovenfor, og mål frostpunktet på kølervæsken'], ['Yanmar 1GM10', 'Tap vandet af ved hanen på termostathuset og ved søvandspumpens dæksel'])}
${P('Rustbeskyttelse er ikke det samme som frostbeskyttelse. På MD2010-2040 skal kølesystemet tømmes, hvis det kun er fyldt med vand og rustbeskytter.')}
<h3>3. Når båden står på land</h3>
<ul><li>Tag impelleren ud, skyl den, og læg den køligt i en lukket pose. På MD11C skriver Volvo Penta, at en hel impeller skal blive siddende, men dækslet skal af, så du kan se den.</li><li>Rens vakuumventil og søvandsfilter.</li><li>Smør gas- og gearkabler, og spray de elektriske forbindelser.</li><li>Luk indsugning og udstødning mod fugt. Sæt en seddel ved nøglen, så du husker at åbne igen.</li></ul>
<h3>Vælg den rigtige glykol</h3>
<p><b>Etylenglykol</b> er giftig at drikke og skadelig for miljøet. Dansk Sejlunion anbefaler <b>propylenglykol</b>, der er langt mindre giftig. Bland ikke forskellige typer kølervæske i den lukkede kreds.</p>
<p><a class="btn lys" href="#/luft/6">Øv rækkefølgen</a></p>
${H('Olien skiftes, før motoren sover. Frostvæsken er det sidste, motoren smager.')}` },

  { n: 'Motorservice trin for trin', k: 'Motorservice', x: 0, h: () => `
<p>Olie, brændstoffilter og impeller er forklaret i <a href="#/emne/14">Brændstof</a> og <a href="#/emne/15">Olie og køling</a>. Her er resten. Arbejd altid på en kold, stoppet motor med hovedafbryderen slået fra.</p>
<h3>Gearolie og olie i S-drev</h3>
${Mk('Tjek på pinden. Er olien grå eller mælket, er der vand i.', 'Sug eller tap den gamle olie ud. På et S-drev tappes den oftest nederst, mens båden er på land.', 'Se efter metalspåner på magnet eller prop.', 'Sæt ny pakning på proppen, og fyld den olietype på, som bogen angiver. Det er ikke altid motorolie.', 'Mål igen efter en kort prøvetur.')}
<h3>Zink</h3>
${F('ill:zink', '1 er zink på akslen, 2 er zink på skruen. Nogle motorer har også en zink indeni, og et S-drev har en ring.')}
<p>Skift, når omkring halvdelen er væk. Rens fladen til blankt metal først, for zinken virker kun med god kontakt. Rens en ny eller let brugt zink med smergellærred, ikke med stålbørste. Mal den aldrig.</p>
<h3>Kilerem</h3>
${Mk('Tag et billede af remmens vej.', 'Løsn boltene på generatoren, og skub den indad.', 'Læg den nye rem på, og træk generatoren ud, til remmen giver cirka 5 mm efter.', 'Spænd boltene, og tjek igen efter et par timers sejlads.')}
<h3>Luftfilter og udstødningsbøjning</h3>
<p>Rens eller skift luftfilteret mindst hvert andet år. Tag slangen af udstødningsbøjningen, og se ind. Er hullet blevet lille af koks og kalk, skal den renses eller skiftes. Brug ny pakning.</p>
<h3>Varmeveksler</h3>
<p>Bliver motoren langsomt varmere år for år, kan rørene være kalket til. Søvandssiden kan renses. Se efter impellerstykker i den ende, hvor vandet kommer ind.</p>
<h3>Lad værkstedet gøre det</h3>
<p>Indsprøjtningspumpe, dyser, kompressionsprøve og ventilspil kræver værktøj og erfaring. Få også S-drevets gummitætning skiftet af et værksted. Volvo Penta skriver <b>5 år</b> i bogen til MD11C med drev 110S og <b>7 år</b> for 2001-2003 og MD2010-2040.</p>
${H('Ny pakning hver gang. Den koster få kroner, en læk koster en weekend.')}` },

  { n: 'Vand, toilet og søhaner', k: 'Vand og søhaner', x: 0, h: () => `
<p>Vand udvider sig, når det fryser, og kan sprænge rør, pumper, toiletkummer og haner. Du kan <b>tømme</b> systemet, fylde <b>frostvæske</b> i eller gøre begge dele.</p>
<h3>Ferskvand</h3>
${Mk('Tøm tanken, og lad hanerne løbe tomme.', 'Sluk for strømmen til vandvarmeren, og tøm den. Den holder ofte på mange liter.', 'Skil vandfilter og pumpens forfilter ad, og tøm dem.', 'Pump frostvæske til drikkevandssystemer frem, til den kommer ud af hver hane, både varm og kold.', 'Hæld lidt i vandlåse og afløb.', 'Lad hanerne stå åbne.')}
<p>Brug kun et middel, der er beregnet til drikkevand, og aldrig kølervæske til motorer. Skyl grundigt igennem om foråret.</p>
<h3>Toilet og holdingtank</h3>
${Mk('Tøm holdingtanken på havnens anlæg, og skyl den.', 'Skyl toilettet med ferskvand.', 'Pump frostvæske gennem pumpe, kumme og slanger.', 'Husk også havvandsslangen, der fører ind til toilettet.')}
<h3>Søhaner</h3>
<p>Der kan stå vand inde i en lukket kuglehane. Fryser det, kan hanen revne, og så synker båden, når isen tør.</p>
<ul><li><b>På land:</b> Åbn og luk hver hane et par gange, så vandet løber ud. Lad dem stå åbne.</li><li><b>I vandet:</b> Dansk Sejlunion foreslår at lukke hanen, tage slangen af, hælde frostvæske i og sætte slangen på igen.</li></ul>
<h3>Hvad er dine søhaner lavet af?</h3>
${T(['Materiale', 'Holdbarhed'], ['Komposit og bronze', 'Lang. Bronze holder ofte 30-40 år'], ['Messing CW602N', 'God, hvis du er sikker på legeringen'], ['Messing CW617N', 'Undgå den i havvand. Zinken tæres ud, så metallet bliver skørt'], ['Rustfrit stål', 'Cirka 10-15 år i saltvand'])}
<p>Er en messinghane blevet lyserød eller kobberfarvet, eller smuldrer den, så skift den, før båden kommer i vandet.</p>
<h3>Lænsepumpe</h3>
<p>Tøm kølsvinet, rens sien, og tøm pumpe og slange for vand. Ligger båden i vandet, skal pumpen stadig kunne køre.</p>
${H('Tøm det, du kan. Frostsikr det, du ikke kan tømme.')}` },

  { n: 'Bund, skrog og båden på land', k: 'Bund og skrog', x: 0, h: () => `
<h3>Når båden kommer op</h3>
${Mk('Rens bunden med det samme, mens den er våd. Begroning sidder fast, når den tørrer.', 'Brug pladsen til bådvask, så maling og alger bliver samlet op.', 'Ret aldrig højtryksrenseren mod akseltætning, S-drevets gummi eller søhaner.', 'Se efter blærer, revner og slag i bunden, især ved køl og ror.')}
<h3>Stativet</h3>
${F('ill:stativ', '1 er kølen på en klods, 2 er skrå støtter, 3 er pladen mod skroget ved et skot, og 4 er en sammenhængende ramme.')}
<ul><li>De fleste både står bedst i et stativ med sammenhængende ramme.</li><li>Støtterne skal stå skråt ind mod skroget, cirka 10-15 grader, og støtte ved skotterne, hvor skroget er stærkest.</li><li>Buler skroget ind ved en plade, trykker den for hårdt eller sidder forkert. Få hjælp til at flytte den.</li><li>Bukke bindes sammen parvis foroven og må ikke klodses op.</li><li>Bind aldrig presenningen til støtterne. Vinden kan rive dem væk.</li></ul>
${P('Flyt eller løsn aldrig en støtte alene. Vælter båden, kan den dræbe. Brug en stige, der er bundet fast, og vær to.')}
<h3>Bundmaling</h3>
${T(['Type', 'Passer til'], ['Selvpolerende', 'Sejlbåde og motorbåde under 20 knob'], ['Hård', 'Hurtige både og kapsejlere'], ['Blød', 'Træbåde'], ['Uden biocid', 'Mest skånsom for havet'])}
<p>Mal ikke en type oven på en anden uden at tjekke, om de passer sammen. Brug aldrig kobberholdig maling på et S-drev eller et aluminiumsskrog, for kobberet får aluminium til at tære.</p>
<h3>Reglerne i Danmark</h3>
<ul><li>Bundmaling med biocid er <b>forbudt</b> på fritidsbåde, der mest sejler i søer og vandløb.</li><li>Den er også forbudt på både <b>under 200 kg</b> i saltvand. Træbåde og både med fast vandplads er undtaget.</li></ul>
<p>Slibestøv fra bundmaling er giftigt. Slib vådt eller med støvsuger, og brug maske, briller og handsker. Støv og malingsrester er farligt affald.</p>
<h3>Presenning og fugt</h3>
<ul><li>Der skal være luft under presenningen og åbent i begge ender.</li><li>Lav den stejl, så regn og sne glider af, og læg noget blødt over skarpe kanter.</li><li>Tag tøj, hynder og veste med hjem. Støv og snavs holder på fugt og giver skimmel, så gør rent først.</li><li>Test: Hæng en vredet klud op. Er den ikke tør næste dag, mangler der luft.</li></ul>
<h3>Ror og skrue</h3>
<p>Tag fat i roret nederst, og vrik. Slør betyder slidte lejer. Vrik også i skrueakslen. Se efter revner, bøjede blade og lyserøde pletter på skruen, som er tegn på tæring.</p>
${H('Kig til båden hver 14. dag, og altid efter storm og sne.')}` },

  { n: 'Rig, el, gas og sikkerhedsudstyr', k: 'Rig og udstyr', x: 0, h: () => `
<h3>Rig</h3>
${F('ill:rig', '1 er mastetop og skiver, 2 er salingshorn, 3 er vantskruer og røstjern, 4 er mastefod, og 5 er bomkobling.')}
<ul><li>Kør en klud langs wirerne. Hænger den fast, er der en knækket tråd, og wiren skal skiftes.</li><li>Se efter revner i terminaler og vantskruer og efter tæring ved beslagene på masten.</li><li>Tjek, at alle splitter sidder der, og tape de skarpe ender.</li><li>Dansk Sejlunion anbefaler at tage masten ned hvert andet år og se det hele efter.</li></ul>
<p>Bliver masten stående, så tag sejl og løbende rig ned, og slæk kun lidt. Riggen må ikke kunne slå og vibrere i blæst.</p>
${P('Gå aldrig op i masten, når båden står på land. Se dig også for efter højspændingsledninger, når båden eller masten flyttes.')}
<h3>Sejl og tovværk</h3>
<p>Skyl sejl og tovværk i ferskvand, og tør dem helt. Se syninger, hjørner og lige-stropper efter. Opbevar sejlene tørt og luftigt, uden mus.</p>
<h3>Batterier</h3>
<ul><li>Lad dem helt op, og kobl dem fra. Et afladet batteri kan fryse i stykker.</li><li>Mål et par gange i løbet af vinteren. Lad op, hvis spændingen falder til <b>12,1 volt</b>. Det er cirka halvt afladet.</li><li>Rens polerne, og smør dem med polfedt.</li></ul>
<h3>Gas</h3>
${Mk('Luk ventilen på flasken, når du forlader båden.', 'Bøj slangen, og se efter revner. Er den revnet eller over datoen, skal den skiftes.', 'Tryk på lækagetesteren. Bobler betyder læk.', 'Tjek, at afløbet i gaskassen ikke er stoppet.')}
<p>Brug aldrig ild til at finde en læk. Er du i tvivl, så få en autoriseret gasmontør til at se på anlægget.</p>
<h3>Sikkerhedsudstyr</h3>
${T(['Udstyr', 'Tjek'], ['Oppustelig vest', 'Mindst hvert år. Pust den op med munden, og lad den ligge et døgn. Vej patronen, og se datoen på udløseren'], ['Nødblus', 'Datoen på blusset. Aflever gamle blus til forhandleren eller kommunen. Smid dem aldrig ud'], ['Brandslukker', 'Nålen skal stå i grønt. Vend en pulverslukker, og følg datoen for eftersyn'], ['Kuliltealarm', 'Tryk på testknappen, og se udløbsdatoen'], ['VHF og lanterner', 'Prøv dem, før du sejler ud'], ['Førstehjælp', 'Skift det, der er åbnet eller for gammelt'])}
<p>Skriv datoerne i <a href="#/bog">servicebogen</a>, så kan appen vise, hvad der snart udløber.</p>
${H('Udstyr, der aldrig bliver brugt, bliver heller aldrig opdaget defekt. Prøv det en gang om året.')}` },

  { n: 'Forår og søsætning', k: 'Forår', x: 0, h: () => `
<h3>Før båden løftes</h3>
${Mk('Sæt impelleren i med ny pakning.', 'Luk alle aftapningshaner og propper.', 'Tjek slanger og spændebånd. Klem på slangerne: De må ikke være bløde, hårde eller revnede.', 'Drej alle søhaner, og sæt dem i den stilling, de skal have ved søsætning.', 'Tjek olie i motor og gear, kølervæske og kilerem.', 'Monter fuldt ladede batterier. Plus først, minus sidst.', 'Sæt nye zinkanoder på, og lad dem være umalede.', 'Smør skrueakslens gummipakdåse, hvis din type skal smøres.', 'Sæt bundproppen i, og åbn indsugning og udstødning igen.')}
<h3>Mens båden hænger i kranen</h3>
<p>Bed kranføreren vente. Gå ned i båden, når den er i vandet, men stadig hænger i stropperne. Se på <b>hver eneste</b> søhane, akselgennemføringen, S-drevets gummi og log og ekkolod. Drypper det, skal båden op igen med det samme.</p>
${P('Stå aldrig under en båd i kran, og hold hænder væk fra stropper og bolværk.')}
<h3>Første start</h3>
${Mk('Udluft gummipakdåsen: Klem om den, til der kommer vand.', 'Åbn søhanen til motoren og brændstofhanen.', 'Udluft brændstoffet, hvis filteret er skiftet.', 'Start, og se efter olietryk, ladning og kølevand agter.', 'Lad motoren blive varm i gear ved kajen, med gode fortøjninger.', 'Led efter læk af diesel, olie, vand og udstødning.', 'Prøv frem, bak og stop, før du slipper kajen.')}
<h3>De første dage</h3>
<ul><li>Kig i kølsvinet igen efter en time, om aftenen og næste dag.</li><li>Skyl vandtank og slanger, til vandet er rent. Desinficér med et middel til drikkevandstanke.</li><li>Tag første tur tæt på havnen, i dagslys og roligt vejr.</li></ul>
<p class="knapper"><a class="btn" href="#/saeson">Åbn tjeklisterne</a><a class="btn lys" href="#/luft/7">Øv rækkefølgen</a></p>
${H('Ingen forlader båden, før alle søhaner er set tørre.')}` }
];
TOPALL.push(...VTOP);

const VTJEK = [
  { n: 'Efterår, mens båden er i vandet', t: ['Motor kørt varm', 'Motorolie og oliefilter skiftet', 'Finfilter og forfilter skiftet og udluftet', 'Dieseltank fyldt helt op eller tømt helt', 'Holdingtank tømt', 'Sejl taget ned, skyllet og tørret', 'Forsikring og aftale med havnen tjekket'] },
  { n: 'Efterår, båden på land', t: ['Bunden renset, før den blev tør', 'Stativ og støtter set efter', 'Søvandssiden skyllet og frostsikret', 'Kølervæskens frostpunkt målt', 'Impeller taget ud eller set efter', 'Olie i gear eller S-drev tjekket', 'Vandtank, vandvarmer og haner tømt', 'Toilet og slanger frostsikret', 'Søhaner tømt for vand og stillet åbne', 'Kølsvin tømt og tørret', 'Batterier ladet op og koblet fra', 'Gasflaske lukket og koblet fra', 'Tøj, hynder og veste taget med hjem', 'Værdier taget med hjem', 'Presenning på med luft i begge ender', 'Seddel ved nøglen om det, der er lukket eller taget ud'] },
  { n: 'Hvis båden bliver i vandet', t: ['Havnen tillader det, og forsikringen dækker', 'Dobbelte fortøjninger med rykdæmpere', 'Spring i begge sider', 'Slidbeskyttelse, hvor tovværket gnaver', 'Motor frostsikret', 'Søhaner frostsikret', 'Automatisk lænsepumpe prøvet', 'Aftale om tilsyn med en nabo'] },
  { n: 'Vintertilsyn hver 14. dag', t: ['Støtter eller fortøjninger er i orden', 'Presenning sidder fast', 'Sne og is fjernet', 'Intet vand i kølsvinet', 'Ingen fugt eller skimmel', 'Batterispænding over 12,1 volt'] },
  { n: 'Forår, før søsætning', t: ['Bund slebet og malet', 'Zinkanoder skiftet og umalede', 'Ror og aksel uden unormalt slør', 'Skrue ren og hel', 'Søhaner bevæger sig let', 'Slanger og spændebånd hele', 'Impeller og ny pakning monteret', 'Aftapningshaner lukket', 'Olie og kølervæske tjekket', 'Batterier ladet og monteret', 'Rig, splitter og vantskruer set efter', 'Bundprop sat i', 'Fortøjninger og fendere klar'] },
  { n: 'Søsætning og første tur', t: ['Alle søhaner set tørre, før kranen slap', 'Akseltætning udluftet og tæt', 'Kølevand kommer ud agter', 'Olie- og ladelampe slukket', 'Ingen læk ved motoren', 'Frem, bak og stop prøvet', 'Kølsvin set efter igen efter en time', 'Kølsvin set efter næste dag', 'Vandtank skyllet', 'VHF, lanterner og lænsepumpe prøvet'] },
  { n: 'Sikkerhedsudstyr hvert år', t: ['Veste pustet op og ligget et døgn', 'Patron og udløser tjekket', 'Nødblus inden for datoen', 'Brandslukkere tjekket', 'Gasslange uden revner og inden for datoen', 'Lækagetester prøvet', 'Kulilte- og gasalarm prøvet', 'Førstehjælpskasse fyldt op', 'Redningskrans og line hele', 'Badestige kan nås fra vandet'] }
];
RAEKKE.push(
  { n: 'Vinter: frostsikr motorens søvandsside', t: ['Luk søhanen', 'Tag sugeslangen af, og før en slange ned i en spand', 'Skyl med ferskvand, til motoren er varm', 'Skift til glykolblanding i spanden', 'Kør, til blandingen kommer ud af udstødningen', 'Stop, før spanden er tom', 'Hæng en seddel ved nøglen'] },
  { n: 'Forår: søsætning og første start', t: ['Tjek slanger, spændebånd og søhaner på land', 'Lad båden hænge i stropperne i vandet', 'Se efter vand ved alle gennemføringer', 'Giv kranføreren lov til at slippe', 'Åbn søhanen til motoren', 'Start motoren', 'Se efter kølevand agter', 'Tjek kølsvinet igen efter en time'] });

RAW.push(
// 20 Bådens år
[20,'Et filter skal skiftes hver 200 timer eller hvert år. Du har sejlet 40 timer på et år. Hvad gør du?','Skifter det nu','Venter 160 timer mere','Venter et år mere','Skifter det, når motoren går i stå','Det, der kommer først, gælder. Her er det tiden.','ill:aar'],
[20,'Hvilken dato bruger mange forsikringer som frist for optagning, hvis båden ikke ligger i en A-havn?','15. november','1. september','31. december','1. februar','Betingelserne varierer, så læs din egen police.'],
[20,'Hvad dækker en kaskoforsikring normalt ikke ifølge Dansk Sejlunion?','Is- og frostskader','Kollision med en anden båd','Skader ved grundstødning','Brand i motorrummet','Frostsikring er derfor dit eget ansvar.'],
[20,'Hvorfor er det smart at lave service om efteråret?','Du finder fejl, mens der er tid til at rette dem','Olien er billigst i oktober måned','Motoren må ikke røres om foråret','Værkstedet skal have båden hele vinteren','Og motoren står ikke vinteren over med gammel, sur olie.'],
[20,'Hvor ofte bør du mindst se til båden om vinteren?','Hver 14. dag','Hver tredje måned','Kun når den skal i vandet','Hver dag','Og altid ekstra efter storm og kraftig sne.'],
[20,'Hvad skriver du i servicebogen, når du har skiftet olie?','Dato og motortimer','Kun oliens pris','Vejret den dag','Bådens position','Så kan du regne ud, hvornår det er tid næste gang.'],
// 21 Motor om vinteren
[21,'Hvorfor skal motoren frostsikres?','Vand udvider sig og kan sprænge motoren','Diesel fryser til en fast blok ved nul grader','Olien bliver sur af kulde alene','Kileremmen krymper og knækker','Is fylder mere end vand og kan flække blok og varmeveksler.'],
[21,'Hvordan giver du motoren ferskvand, når den skal skylles?','Den suger selv fra en spand','Med haveslangen sat direkte på indtaget','Ved at hælde vand i oliepåfyldningen','Gennem luftfilteret med en kande','Trykket fra en haveslange kan presse vand ind i motoren.','ill:frost'],
[21,'Du fylder glykolblanding i motoren. Hvornår stopper du den?','Når blandingen kommer ud, og før spanden er tom','Når spanden har været tom i et minut','Når motoren er helt kold igen','Så snart motoren er startet','Søvandspumpen må ikke køre tør.','ill:frost'],
[21,'Kølesystemet er kun fyldt med vand og rustbeskytter. Hvad gælder i frost?','Det skal tømmes','Det er sikret ned til minus 20 grader','Det skal blot varmes en gang om måneden','Det skal fyldes op med diesel','Rustbeskyttelse giver ingen frostbeskyttelse.'],
[21,'Hvilken glykol anbefaler Dansk Sejlunion?','Propylenglykol','Etylenglykol','Den billigste, uanset type','Ingen af dem','Den er langt mindre giftig for både mennesker og miljø.'],
[21,'Hvorfor fylder du dieseltanken helt op før vinteren?','For at undgå kondensvand','For at gøre båden tungere i stativet','For at holde motoren varm','For at beskytte mod tyveri af diesel','Mindre luft giver mindre fugt. Alternativet er at tømme den helt.'],
[21,'Motoren er ferskvandskølet. Hvad skal sikres mod frost?','Både søvandssiden og den lukkede kreds','Kun den lukkede kreds','Kun søvandssiden','Ingen af delene','Søvandssiden har stadig havvand i varmeveksler og udstødning.','ill:ferskvand'],
[21,'Hvad gør du med vandet i en Yanmar 1GM10 før vinteren ifølge manualen?','Tapper det af ved termostathus og pumpe','Lader det stå, for saltvand fryser ikke','Blander det op med motorolie','Koger det ved at køre med lukket søhane','Husk at lukke hane og dæksel igen.'],
// 22 Motorservice
[22,'Gearolien er grå og mælket. Hvad betyder det?','Der er vand i olien','Olien er af ekstra god kvalitet','Gearet er lige smurt','Olien er for varm','Find årsagen, ofte en utæt pakning eller tætning.'],
[22,'Hvor ofte skal gummitætningen på S-drev 110S skiftes ifølge bogen til MD11C?','Hvert 5. år','Hvert 15. år','Hvert år','Aldrig','For 2001-2003 og MD2010-2040 skriver Volvo Penta 7 år.'],
[22,'Hvorfor renser du fladen til blankt metal, før du sætter zink på?','Zinken virker kun med god kontakt','Zinken ser pænere ud','Malingen hæfter bedre på zinken','Skruen drejer lettere','Uden elektrisk forbindelse beskytter zinken ikke.','ill:zink'],
[22,'Hvad renser du en zinkanode med?','Smergellærred','Stålbørste','Syre fra batteriet','Bundmaling','Stål kan ødelægge den galvaniske beskyttelse.','ill:zink'],
[22,'Hvor stram skal en ny kilerem være?','Den skal give cirka 5 mm efter','Den skal være helt stiv','Den skal give cirka 4 cm efter','Den skal kunne løftes af med hånden','Tjek den igen efter et par timers sejlads.','ill:kilerem'],
[22,'Motoren bliver lidt varmere for hvert år. Hvad er sandsynligt?','Varmeveksler eller kanaler kalker til','Batteriet er ved at blive gammelt','Skruen er blevet mere ren','Dieselen er blevet tyndere','En langsom stigning tyder på belægninger. En pludselig stigning tyder på impeller eller indtag.'],
[22,'Hvilket arbejde bør du overlade til et værksted?','Indsprøjtningspumpe og dyser','Tjek af oliestand','Skift af kilerem','Rens af søvandsfilter','Det kræver specialværktøj, og trykket er farligt højt.'],
// 23 Vand og søhaner
[23,'Hvad må du bruge til at frostsikre drikkevandssystemet?','Et middel beregnet til drikkevand','Kølervæske til biler','Diesel blandet med vand','Sprinklervæske','Skyl grundigt igennem om foråret.'],
[23,'Hvilken del af vandsystemet bliver ofte glemt og kan holde mange liter?','Vandvarmeren','Opvaskebørsten','Bundproppen','Kompasset','Sluk for strømmen, før du tømmer den.'],
[23,'Hvorfor kan en lukket kuglehane sprænge i frost?','Der står vand inde i kuglen','Metallet bliver magnetisk af kulde','Hanen drejer selv, når det fryser','Havvandet trykker hårdere om vinteren','På land åbnes og lukkes hanen et par gange, så vandet løber ud.'],
[23,'Hvilken messing bør du undgå i søhaner til havvand?','CW617N','CW602N','DZR','Bronze','Den har højt zinkindhold og kan blive skør.'],
[23,'En messinghane er blevet lyserød og smuldrer lidt. Hvad gør du?','Skifter den før søsætning','Pudser den blank','Maler den med bundmaling','Venter til næste vinter','Zinken er tæret ud, og hanen kan knække.'],
[23,'Hvordan ved du, at frostvæsken er nået hele vejen rundt i vandsystemet?','Den kommer ud af alle haner','Tanken føles kold','Pumpen larmer mindre','Vandvarmeren bliver varm','Husk både den varme og den kolde side.'],
[23,'Hvad gælder for frostvæske i toilettet?','Den skal pumpes gennem kumme, pumpe og slanger','Den skal kun hældes på brættet','Den er unødvendig i saltvand','Den skal blandes med blegemiddel','Tøm og skyl holdingtanken først.'],
// 24 Bund og skrog
[24,'Hvornår er det lettest at rense bunden?','Straks efter optagning','Når den har tørret en uge','Midt om vinteren','Lige før søsætning','Begroning bliver hård, når den tørrer.'],
[24,'Hvordan skal støtterne på et bådstativ stå?','Skråt ind mod skroget','Helt lodret','Skråt væk fra skroget','Vandret mod kølen','Dansk Sejlunion nævner 10-15 grader.','ill:stativ'],
[24,'Skroget buler lidt ind ved en støtte. Hvad betyder det?','Støtten trykker for hårdt eller forkert','Skroget er sundt og smidigt','Båden er for let','Presenningen er for stram','Støt ved et skot, og få hjælp til at flytte støtten.','ill:stativ'],
[24,'Hvor må du aldrig binde presenningen fast?','I støtterne','I klamperne','I søgelænderet','I en line under skroget','Vinden kan rive støtten væk, så båden vælter.'],
[24,'Hvorfor må kobberholdig bundmaling ikke bruges på et S-drev?','Drevet kan tære','Malingen kan ikke tørre på det','Farven smitter af på skruen','Det er for dyrt','Kobber og aluminium giver galvanisk tæring.'],
[24,'Må du bruge bundmaling med biocid på en fritidsbåd, der mest sejler på en sø?','Nej, det er forbudt','Ja, altid','Ja, hvis båden er over 200 kg','Kun hvert andet år','Forbuddet gælder fritidsbåde, der mest bruges i søer og vandløb.'],
[24,'Hvilken bundmaling foreslår Dansk Sejlunion til en sejlbåd under 20 knob?','Selvpolerende','Hård','Blød','Almindelig vægmaling','Hård maling er til hurtige både og blød til træbåde.'],
[24,'Hvordan sliber du gammel bundmaling?','Vådt eller med støvsuger og maske','Tørt og hurtigt i blæsevejr','Med stålbørste uden handsker','Med højtryksrenser over græsset','Støvet er giftigt og skal samles op.'],
[24,'Hvad er tegn på, at der mangler luft i båden om vinteren?','En vredet klud er stadig våd næste dag','Presenningen blafrer i vinden','Batteriet holder spændingen','Der er støv på bordet','Lav åbninger i begge ender af presenningen.'],
// 25 Rig og udstyr
[25,'Hvordan finder du en knækket tråd i en wire?','Kører en klud langs wiren','Lytter til wiren i blæst','Måler wiren med en lineal','Maler wiren hvid','Kluden hænger fast. Brug ikke den bare hånd.','ill:rig'],
[25,'Må du gå op i masten, når båden står på land?','Nej, aldrig','Ja, hvis det er vindstille','Ja, med hjelm på','Ja, hvis båden er under 30 fod','Båden kan vælte i stativet.'],
[25,'Ved hvilken spænding bør du lade et 12 volts batteri op om vinteren?','12,1 volt','13,8 volt','9,0 volt','14,4 volt','Det svarer til cirka halvt afladet.'],
[25,'Lækagetesteren på gasanlægget bobler, selv om alt er slukket. Hvad gør du?','Lukker flasken og finder læken','Tænder komfuret for at brænde gassen af','Skruer op for regulatoren','Venter, til boblerne holder op','Bobler betyder, at der strømmer gas ud et sted.'],
[25,'Hvordan prøver du, om en oppustelig vest er tæt?','Puster den op og lader den ligge et døgn','Holder den under vand i et sekund','Trykker på den, mens den er pakket','Vejer den før og efter sejlads','Tjek også patronens vægt og datoen på udløseren.'],
[25,'Hvad gør du med nødblus, der er blevet for gamle?','Afleverer dem til forhandler eller kommune','Smider dem i havnens affaldscontainer','Affyrer dem nytårsaften','Kaster dem over bord','Brug aldrig nødsignaler, når der ikke er nød.'],
[25,'Hvornår skal en gasslange med dato skiftes?','Inden datoen udløber','Når den er begyndt at lugte','Hvert 25. år','Kun ved salg af båden','Revner den, når du bøjer den, skal den skiftes med det samme.'],
// 26 Forår
[26,'Båden er sat i vandet med kran. Hvornår må kranen slippe?','Når du har set alle gennemføringer tørre','Så snart båden flyder','Når motoren er varm','Når regningen er betalt','Er der en læk, kan båden løftes op igen med det samme.'],
[26,'Hvad skal du huske, før impellerens dæksel skrues på om foråret?','Ny pakning','Bundmaling på impelleren','Motorolie i søhanen','Glykol på kileremmen','En gammel pakning kan suge luft, så pumpen ikke trækker.','ill:impeller'],
[26,'Hvorfor udlufter du gummipakdåsen efter søsætning?','Så der kommer vand ind og smører','Så luften kan holde båden oppe','Så skruen drejer den rigtige vej','Så batteriet lader hurtigere','Uden vand løber tætningen tør og bliver varm.'],
[26,'Hvad skal du se efter lige efter første start?','Olietryk, ladning og kølevand agter','Farven på bundmalingen','Vindretningen i mastetoppen','Vandstanden i drikkevandstanken','Mangler en af dem, så stop motoren.'],
[26,'Hvornår kigger du i kølsvinet efter søsætning?','Straks, efter en time og næste dag','Kun samme øjeblik båden flyder','Efter den første måned','Når lænsepumpen er gået i stykker','Små læk viser sig først efter noget tid.'],
[26,'Hvilken batteripol sætter du på først om foråret?','Plus','Minus','Den korteste','Det er lige meget','Når du tager batteriet ud, er det omvendt: minus først.'],
[26,'Hvordan prøver du motoren, før du slipper kajen?','I gear med gode fortøjninger','Med fuld gas i frigear','Med lukket søhane','Kun ved at tænde nøglen','Så bliver den varm under belastning, og du tester frem, bak og stop.']
);
