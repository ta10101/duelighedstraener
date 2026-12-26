/* Lektioner. F = tegning med billedtekst, FS = flere små tegninger, H = huskeregel, T = tabel, P = vigtigt til prøven */
const F = (k, c) => `<figure class="fig${/^(mode|ill):/.test(k) ? ' hel' : ''}">${img(k)}<figcaption>${c}</figcaption></figure>`;
const FS = (...a) => `<div class="figs">${a.map(([k, c]) => F(k, c)).join('')}</div>`;
const H = s => `<aside class="husk"><b>Husk</b><p>${s}</p></aside>`;
const P = s => `<aside class="krit"><b>Vigtigt til prøven</b><p>${s}</p></aside>`;
const T = (h, ...r) => `<div class="tw"><table><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(q => `<tr>${q.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const TOPICS = [
  { n: 'Søvejsregler: grundbegreber', k: 'Søvejsregler', x: 2, h: () => `
<p>De internationale søvejsregler gælder for <b>alle skibe</b> på havet og i de farvande, der hænger sammen med havet. Din jolle følger de samme regler som et containerskib.</p>
<h3>Hvad er et skib?</h3>
<p>Et skib er ethvert fartøj, der bruges eller kan bruges til transport på vandet. Det gælder også joller, kajakker, vandscootere og vandflyvere på vandet.</p>
${T(['Begreb', 'Betyder'],
  ['Maskindrevet skib', 'Alle skibe, der drives frem af maskineri'],
  ['Sejlskib', 'Et skib under sejl, når en eventuel motor <b>ikke</b> bruges til fremdrift'],
  ['Skib, der fisker', 'Fisker med net, liner, trawl eller andet, der <b>begrænser</b> manøvreevnen. En dørg eller fiskestang tæller ikke'],
  ['Ikke under kommando', 'Kan på grund af noget usædvanligt ikke manøvrere, fx motorstop eller rorskade'],
  ['Begrænset i sin evne til at manøvrere', '<b>Arbejdets art</b> gør det svært at vige, fx kabellægning, uddybning eller dykkerarbejde'],
  ['Hæmmet af sin dybgang', 'Et maskindrevet skib, der næsten ikke kan afvige fra kursen, fordi vandet er for lavt'],
  ['Let', 'Skibet er hverken til ankers, fortøjet eller på grund. Et skib kan være let uden at gøre fart'],
  ['I sigte af hinanden', 'Det ene skib kan <b>ses med øjnene</b> fra det andet. Radar er ikke nok'],
  ['Nedsat sigtbarhed', 'Tåge, dis, sne, kraftig regn, sandstorm og lignende'])}
<h3>Ansvar og godt sømandskab</h3>
<p>Reglerne fritager aldrig skipper, reder eller besætning for følgerne af forsømmelser. Du skal altid vise den forsigtighed, som godt sømandskab kræver.</p>
<p>Er der umiddelbar fare, må og skal du afvige fra reglerne, hvis det er nødvendigt for at undgå ulykken.</p>
${H('Sejl oppe og motor i gear betyder motorbåd. Så gælder reglerne for maskindrevne skibe.')}` },

  { n: 'Skibslys og signalfigurer', k: 'Skibslys', x: 7, h: () => `
<p>Lys fortæller andre, hvad du er, hvilken vej du vender, og om du kan vige. De skal tændes <b>fra solnedgang til solopgang</b> og i nedsat sigtbarhed om dagen.</p>
${F('ill:lysvinkler', 'Toplys og sidelys dækker tilsammen forfra, agterlyset resten. 225° + 135° = 360°.')}
<h3>Læs retningen</h3>
<p>Ser du både rødt og grønt, peger skibet mod dig. Ser du kun rødt, ser du skibets bagbords side. Ser du kun grønt, ser du styrbords side. Ser du kun ét hvidt lys, kan det være et agterlys eller et ankerlys.</p>
${FS(['lysv:motorstor:s', 'Styrbords side af et stort skib. Det høje toplys sidder agterst, så skibet går mod højre'], ['lysv:motor:f', 'Lige forfra: grønt til venstre for dig og rødt til højre'], ['lysv:sejl:p', 'Sejlskib fra bagbord: intet toplys'])}
<h3>Små både</h3>
<ul><li><b>Sejlskib under 20 meter</b> må samle sidelys og agterlys i én trefarvet lanterne i mastetoppen. Den må ikke bruges sammen med rød over grøn og ikke, når du går for motor.</li>
<li><b>Motorbåd under 12 meter</b> må vise ét hvidt rundtlysende lys plus sidelys.</li>
<li><b>Motorbåd under 7 meter, der højst kan sejle 7 knob</b>, må nøjes med ét hvidt rundtlysende lys. Den skal vise sidelys, hvis det kan lade sig gøre.</li>
<li><b>Sejlbåd under 7 meter og robåd</b> må nøjes med en lygte, der vises i tide.</li></ul>
${T(['Skibets længde', 'Toplys', 'Sidelys', 'Agterlys'], ['Under 12 m', '2 sm', '1 sm', '2 sm'], ['12 til 20 m', '3 sm', '2 sm', '2 sm'], ['20 til 50 m', '5 sm', '2 sm', '2 sm'], ['50 m og derover', '6 sm', '3 sm', '3 sm'])}
<h3>Særlige skibe om natten</h3>
${FS(['lysv:trawl:s', 'Trawler: grøn over hvid'], ['lysv:fisk:s', 'Andet fiskeri: rød over hvid'], ['lysv:nuc:s', 'Ikke under kommando: rød over rød'], ['lysv:ram:s', 'Begrænset manøvreevne: rød, hvid, rød'], ['lysv:dybgang:s', 'Hæmmet af dybgang: tre røde'], ['lysv:slaeb:s', 'Slæbebåd: to toplys lodret'], ['lysv:slaeb:a', 'Slæbebåd agterfra: gult over hvidt'], ['lysv:ankerstor:s', 'Stort skib til ankers: højest forrest'], ['lysv:lods:s', 'Lods: hvid over rød'])}
${H('Rød over grøn: sejler i måneskin. Grøn over hvid: trawler med flid. Rød over hvid: fisker med garn. Hvid over rød: lods om bord. Rød over rød: skipper i nød med roret.')}
<h3>Signalfigurer om dagen</h3>
<p>Om dagen bruges sorte figurer. Går du for sejl og motor samtidig, skal du vise en <b>kegle med spidsen nedad</b> forude.</p>
${FS(['fig:anker', 'Til ankers: én kugle'], ['fig:nuc', 'Ikke under kommando: to kugler'], ['fig:grund', 'På grund: tre kugler'], ['fig:ram', 'Begrænset: kugle, diamant, kugle'], ['fig:dybgang', 'Hæmmet af dybgang: cylinder'], ['fig:fisk', 'Fisker: to kegler, spids mod spids'], ['fig:slaeb', 'Slæb over 200 meter: diamant'], ['fig:motorsejler', 'Sejl og motor: kegle med spids nedad'], ['ill:flagA', 'Signalflag A: dykker nede, hold god afstand og lav fart'])}` },

  { n: 'Styring og sejlads: hvem viger?', k: 'Vigeregler', x: 7, h: () => `
${P('Hos Duelighedsklubben dumper du, hvis du svarer forkert på vigepligt, også selv om resten er rigtigt.')}
<h3>Er der fare for sammenstød?</h3>
<p>Pejl det andet skib flere gange. <b>Ændrer pejlingen sig ikke kendeligt, mens afstanden bliver mindre, er der fare for sammenstød.</b> Er du i tvivl, skal du regne med, at der er fare.</p>
<h3>Rangorden</h3>
<p>Den, der kan manøvrere bedst, viger for den, der kan mindre. Læs listen nedefra: hver viger for alle over sig.</p>
<ol class="rang"><li>Ikke under kommando og begrænset i evnen til at manøvrere</li><li>Hæmmet af sin dybgang (må ikke hindres)</li><li>Skib, der fisker</li><li>Sejlskib</li><li>Maskindrevet skib</li></ol>
${H('Indhentning slår rangordenen. Den, der indhenter, viger altid, også når det er en sejlbåd, der indhenter en motorbåd.')}
<h3>To motorbåde</h3>
${FS(['mode:kryds', 'Skærende kurser: A har B om styrbord og viger'], ['mode:modsat', 'Modsatte kurser: begge drejer til styrbord'], ['mode:indhent', 'Indhentning: A viger'])}
<p>Den vigende bør undgå at gå <b>foran om</b> den anden. Vig tidligt og så tydeligt, at den anden ser det. Mange små kursændringer er dårligt sømandskab.</p>
${F('ill:indhentning', 'Kommer du fra det lilla felt, er du indhenter. Om natten ser du kun agterlyset. Er du i tvivl, er du indhenter.')}
<h3>To sejlbåde</h3>
${FS(['ill:halser', 'Halsen er den side, vinden kommer ind over. Storsejlet står i den modsatte side'], ['mode:halse', 'Forskellig halse: bagbord halse viger'], ['mode:luv', 'Samme halse: luv viger for læ'])}
<p>Er du på bagbord halse og ser en sejlbåd til luv, hvor du ikke kan afgøre halsen, skal du vige.</p>
<h3>Skibet, der skal holde kurs og fart</h3>
<p>Det skib, der ikke skal vige, holder kurs og fart. Viger den anden ikke, <b>må</b> du selv manøvrere, og bliver I så tæt på, at den anden ikke kan klare det alene, <b>skal</b> du gøre det, der bedst hjælper. Drej helst ikke til bagbord for et motorskib på din bagbords side.</p>
<h3>Snævre løb og trafiksepareringer</h3>
<ul><li>Hold så langt til <b>styrbord</b> i et snævert løb, som det er sikkert.</li>
<li>Skibe under 20 meter og sejlskibe må ikke være til hinder for skibe, der kun kan sejle sikkert i løbet.</li>
<li>Kryds en trafikrute med <b>stævnen vinkelret</b> på trafikretningen, også selv om strømmen sætter dig skævt.</li>
<li>Skibe under 20 meter og sejlskibe må bruge kysttrafikzonen.</li></ul>
${F('ill:trafiksep', 'Hold til styrbord i ruterne, og brug kysttrafikzonen med en lille båd.')}
<h3>Sikker fart og nedsat sigt</h3>
<p>Sikker fart er den fart, hvor du kan nå at handle og stoppe i tide. Den afhænger af sigtbarhed, trafik, manøvreevne, lys fra land, vind, sø, strøm og dybgang.</p>
<p>I tåge er <b>ingen automatisk forkørselsberettiget</b>. Hører du et tågesignal forude, skal du sætte farten ned til det mindst mulige, hvor du stadig kan styre, og stoppe om nødvendigt. Undgå at dreje til bagbord for et skib forude, medmindre du indhenter det.</p>` },

  { n: 'Lyd- og nødsignaler', k: 'Signaler', x: 6, h: () => `
${P('Nødsignaler skal sidde fast. Hos Duelighedsklubben dumper du ved en fejl her.')}
<h3>Manøvresignaler</h3>
<p>En kort tone varer cirka 1 sekund, en lang 4 til 6 sekunder. Prøv dem her:</p>
${T(['Signal', 'Betyder', 'Lyt'],
  ['1 kort', 'Jeg drejer til styrbord', SND('.')], ['2 korte', 'Jeg drejer til bagbord', SND('..')], ['3 korte', 'Min maskine går bak', SND('...')],
  ['Mindst 5 korte', 'Jeg forstår dig ikke, eller jeg tvivler på, at du viger i tide', SND('.....')], ['1 lang', 'Jeg nærmer mig et sving eller sted uden udsyn', SND('-')],
  ['2 lange, 1 kort', 'Jeg vil overhale dig om styrbord (snævert løb)', SND('--.')], ['2 lange, 2 korte', 'Jeg vil overhale dig om bagbord (snævert løb)', SND('--..')], ['Lang, kort, lang, kort', 'Jeg er enig i overhalingen', SND('-.-.')])}
${H('1 for styrbord, 2 for bagbord, 3 for bak. Mindst 5 er spørgsmålstegnet.')}
<h3>Tågesignaler</h3>
${T(['Signal', 'Hvem', 'Lyt'],
  ['1 lang hvert 2. minut', 'Maskindrevet skib, der gør fart', SND('-')], ['2 lange hvert 2. minut', 'Maskindrevet skib, der er let, men ligger stille', SND('--')],
  ['1 lang, 2 korte hvert 2. minut', 'Sejlskib, fiskeskib, slæbebåd, ikke under kommando, begrænset eller hæmmet af dybgang', SND('-..')], ['1 lang, 3 korte', 'Det sidste skib i et slæb', SND('-...')],
  ['Klokke i 5 sekunder hvert minut', 'Til ankers. Er skibet 100 m eller længere, også gongong agter', ''], ['3 slag, hurtig klokke, 3 slag', 'På grund', ''], ['4 korte', 'Lodsfartøj (ekstra kendingssignal)', SND('....')])}
<p>Både under 12 meter behøver ikke give præcis disse signaler, men skal så give et andet tydeligt lydsignal mindst hvert 2. minut. Skibe på 12 meter eller mere skal have fløjte, og fra 20 meter også klokke.</p>
<h3>Nødsignaler</h3>
${F('ill:nod', 'Otte nødsignaler. Ét er nok til at bede om hjælp.')}
<p>Andre nødsignaler er skud med cirka ét minuts mellemrum, vedvarende lyd fra et tågehorn, røde stjerneraketter, flammer om bord, nødkald med DSC og signal fra en EPIRB. Et <b>hvidt blus er ikke et nødsignal</b>. Det bruges til at gøre opmærksom på dig selv.</p>
<p>Du må kun bruge nødsignaler, når du er i nød og har brug for hjælp.</p>
<h3>Nødkald på VHF</h3>
${T(['Kald', 'Bruges ved'], ['<b>Mayday</b> (3 gange)', 'Alvorlig og overhængende fare for skib eller liv'], ['<b>Pan-pan</b> (3 gange)', 'Vigtigt hastekald, fx motorstop eller sygdom, men ikke livsfare'], ['<b>Sécurité</b> (3 gange)', 'Sikkerhedsmelding, fx vejrvarsel eller drivende container'])}
<p>Kanal 16 er nød- og kaldekanal. Kanal 70 bruges kun til digitale kald (DSC). Sig hvem du er, hvor du er, hvad der er galt, hvor mange I er, og hvilken hjælp du har brug for. Lyngby Radio lytter døgnet rundt. Uden VHF ringer du 112.</p><p>Vil du vide mere? <a href="#/vhf">Tag VHF-kurset</a>.</p>` },

  { n: 'Ansvar, vagt og udstyr', k: 'Ansvar', x: 5, h: () => `
<h3>Skipperen har ansvaret</h3>
<p>Skipper skal før turen sørge for, at båden er sødygtig, godt nok bemandet og udstyret. Under sejladsen har skipper stadig ansvaret, også når en anden står til rors.</p>
<h3>Udkig</h3>
<p>Der skal <b>altid</b> holdes godt udkig med syn, hørelse og alle andre midler, der passer til situationen. Autopilot, plotter og radar erstatter ikke et menneske, der kigger ud.</p>
<h3>Alkohol</h3>
<p>Der er en fast grænse på <b>0,50 promille</b> for fritidsfartøjer på 15 meter eller mere, for speedbåde, der kræver bevis, og for vandscootere og lignende. For alle andre gælder, at du skal kunne sejle på <b>fuldt betryggende måde</b>. Promillen vejer tungt i vurderingen. Reglerne kan også ramme rorgænger, navigatør og udkig.</p>
<h3>Beviser</h3>
${T(['Fartøj', 'Krav'], ['Under 15 m, ikke speedbåd eller vandscooter', 'Intet bevis'], ['Speedbåd og vandscooter', 'Særligt bevis'], ['15 til under 24 m', 'Fører: sønæringsbevis som yachtskipper af 3. grad. Styrmand: duelighedsbevis'])}
<h3>Udstyr</h3>
<ul><li>Der skal være <b>mindst én godkendt rednings- eller svømmevest pr. person</b>, og den skal passe i størrelse og vægt.</li>
<li>Hav nødblus, lygte, tågehorn, førstehjælp, ildslukker, lænsepumpe eller pøs, anker med line, slæbetov, kompas og søkort med.</li>
<li>Radarreflektoren skal hænge højt og frit. En glasfiberbåd ses ellers dårligt på radar.</li></ul>
<h3>CE-kategorier</h3>
${T(['Kategori', 'Bygget til', 'Vind', 'Bølger'], ['A', 'Ocean', 'over styrke 8', 'over 4 m'], ['B', 'Åbent hav', 'til og med styrke 8', 'til og med 4 m'], ['C', 'Kystnært', 'til og med styrke 6', 'til og med 2 m'], ['D', 'Beskyttet farvand', 'til og med styrke 4', 'til og med 0,3 m'])}
<h3>Bøger og publikationer</h3>
${T(['Navn', 'Indhold'], ['Søkort', 'Dybder, kyst, sømærker og fyr. Skal være rettet'], ['Kort 1 (INT 1)', 'Forklarer tegn og forkortelser i søkort'], ['Dansk Fyrliste', 'Oplysninger om fyr'], ['Den danske Havnelods', 'Havne: indsejling, dybde og faciliteter'], ['Den danske Lods', 'Beskrivelse af farvande og regler'], ['Efterretninger for Søfarende', 'Nye ændringer, skydeøvelser og rettelser til søkort'])}
<h3>Før du sejler</h3>
<p>Tjek vejr, søkort, brændstof, motor, lænsepumpe og veste. Vis alle, hvor sikkerhedsudstyret er, og hvordan det bruges. Fortæl nogen i land, hvor I sejler hen, og hvornår I kommer.</p>
${H('Brug en tredjedel af brændstoffet ud, en tredjedel hjem og hav en tredjedel i reserve.')}` },

  { n: 'Kompas og kursretning', k: 'Kompas', x: 6, h: () => `
${P('Opgaven med kursretning skal være rigtig hos Duelighedsklubben. Øv den i <a href="#/kurs">kurstræneren</a>, indtil den sidder.')}
<h3>Gradnettet</h3>
${F('ill:gradnet', 'Bredde måles 0 til 90° nord eller syd. Længde måles 0 til 180° øst eller vest.')}
<p>1 grad er 60 minutter. <b>1 breddeminut er 1 sømil (1852 meter).</b> Mål derfor altid afstand på breddeskalaen i siden af kortet, ud for det sted du sejler. Længdeminutter bliver kortere, jo længere du kommer fra ækvator.</p>
<h3>Kompasset</h3>
${F('ill:kompas', 'Kurser skrives med tre cifre: 045°, ikke 45°.')}
<p><b>Misvisning</b> er vinklen mellem retvisende og misvisende nord. Den afhænger af, <b>hvor</b> du er, og ændrer sig lidt hvert år. Find den i søkortets kompasrose.</p>
<p><b>Deviation</b> skyldes jern, elektronik og magneter om bord. Den afhænger af, <b>hvilken kurs</b> du styrer. Find den i bådens deviationstabel.</p>
${F('ill:kurser', 'Samme båd, forskellige nordretninger. Kursen måles fra den nordretning, den hører til.')}
<h3>Fra kompas til den kurs, du faktisk sejler</h3>
<div class="stige"><span>Devierende kurs <b>dk</b><small>det kompasset viser</small></span><i>± deviation</i><span>Misvisende kurs <b>mk</b></span><i>± misvisning</i><span>Retvisende kurs <b>rk</b><small>bådens stævn i kortet</small></span><i>± afdrift ± strøm</i><span>Beholden kurs <b>bk</b><small>kursen over grunden</small></span></div>
<ul><li>Østlig deviation og misvisning er <b>plus</b>, vestlig er <b>minus</b>.</li>
<li>Bliver du sat mod <b>styrbord</b> af vind eller strøm, er det <b>plus</b>. Mod <b>bagbord</b> er <b>minus</b>. Vind ind om bagbord giver altså afdrift til styrbord.</li>
<li>Fra kompas til kort bruger du fortegnene, som de er. <b>Fra kort til kompas vender du dem alle om.</b></li></ul>
<div class="eks"><b>Eksempel: dk til bk</b><p>dk 085°, deviation 3° øst, misvisning 4° øst, vind ind om styrbord giver 5° afdrift.</p><p>085 + 3 = 088 (mk), 088 + 4 = 092 (rk), 092 − 5 = <b>087° (bk)</b></p></div>
<div class="eks"><b>Eksempel: bk til dk</b><p>Du vil holde bk 210°. Strømmen sætter dig 6° mod styrbord, misvisning 4° øst, deviation 2° vest.</p><p>210 − 6 = 204 (rk), 204 − 4 = 200 (mk), 200 + 2 = <b>202° (dk)</b></p></div>
${H('Kommer du over 360°, så træk 360 fra. Kommer du under 000°, så læg 360 til.')}
<h3>Strøm</h3>
${F('ill:stromtrekant', 'Læg strømmen til din fart gennem vandet, så får du den beholdne kurs og fart.')}
<p>Strøm navngives efter, hvor den løber <b>hen</b>. Vind navngives efter, hvor den kommer <b>fra</b>. En nordgående strøm løber mod nord, en nordenvind kommer fra nord.</p>` },

  { n: 'Fart, distance og søkort', k: 'Søkort', x: 6, h: () => `
<h3>Fart, tid og distance</h3>
<p>1 knob er 1 sømil i timen. Regn med minutter, så slipper du for decimaltimer:</p>
<div class="formel"><span>Distance = fart × minutter ÷ 60</span><span>Fart = distance × 60 ÷ minutter</span><span>Minutter = distance × 60 ÷ fart</span></div>
<div class="eks"><b>Eksempel</b><p>12 sømil med 5 knob: 12 × 60 ÷ 5 = 144 minutter = <b>2 timer og 24 minutter</b>.</p></div>
${H('6 minutter er en tiendedel time. Sejler du 7 knob, kommer du 0,7 sømil på 6 minutter.')}
<h3>Ekkolod</h3>
${F('ill:ekkolod', 'Ekkoloddet måler fra svingeren, ikke fra vandoverfladen.')}
<p><b>Vanddybde</b> = målt dybde + svingerens dybde under vandlinjen.<br><b>Vand under kølen</b> = vanddybde − dybgang.</p>
<div class="eks"><b>Eksempel</b><p>Svingeren sidder 0,4 m under vandet, dybgangen er 1,6 m, og ekkoloddet viser 2,0 m. Der er 2,4 m vand og <b>0,8 m under kølen</b>.</p></div>
<h3>Kimingsafstand</h3>
${F('ill:kiming', 'Jorden er rund: jo højere fyr og øje, jo længere væk ser du fyret.')}
<div class="formel"><span>Afstand i sømil = 2,08 × (√H + √h)</span></div>
<p>H er fyrets højde og h din øjenhøjde, begge i meter. Fyr på 25 m og øje i 4 m højde: 2,08 × (5 + 2) = <b>14,6 sømil</b>. Et svagt lys kan have kortere lysevne og ses så ikke så langt.</p>
<h3>Søkortet</h3>
<ul><li>Læs kortets titelfelt: målestok, <b>dybdeenhed</b>, dybdernes referenceniveau og kortdatum. Er plotter og kort begge WGS 84, passer positionerne sammen.</li>
<li>Et kort i målestok 1:50.000 viser flere detaljer end 1:200.000. Brug det mest detaljerede.</li>
<li>Vandstanden skifter. Kraftig vind kan give meget lavere vand, end kortet viser.</li>
<li>Et rettet kort er et sikkert kort. Rettelser står i Efterretninger for Søfarende.</li></ul>
${T(['I kortet', 'Betyder'], ['S', 'Sand, god ankerbund'], ['M', 'Mudder'], ['Cy', 'Ler'], ['St', 'Sten'], ['R', 'Klippe'], ['Wd', 'Tang og ålegræs, dårlig ankerbund'], ['Understreget tal', 'Højde på noget, der tørrer ved lavvande'], ['Lilla streger og tekst', 'Oplysninger, der ikke er fysiske ting: ruter, forbud og kabler'])}
<p>Øv positioner, kurs og distance på <a href="#/kort">øvekortet</a>.</p>` },

  { n: 'Bestik, GPS, radar og vejr', k: 'Navigation', x: 6, h: () => `
<h3>Bestik og observation</h3>
<p>Et <b>bestik</b> er din beregnede plads ud fra kurs, fart og tid. En <b>observeret plads</b> er målt, fx med pejlinger eller GPS. Sæt klokkeslæt ved begge, og før bestik også med plotter. Så ved du, hvor du er, når strømmen går.</p>
<h3>Stedlinjer</h3>
<p>En stedlinje er en linje, du ved, du er på: en pejling, et overét, en dybdekurve eller en afstand. Du skal bruge <b>mindst to</b> for at få en plads.</p>
${F('ill:krydspejling', 'Krydspejling. Pejl først det, der ændrer retning langsomst, altså næsten forude eller agter.')}
<ul><li>Bedst er en vinkel tæt på 90° mellem to pejlinger, eller cirka 60° mellem tre.</li>
<li><b>Overét</b> er to kendte ting på linje. Det er den bedste stedlinje, for den kræver ikke kompas. Den kan også bruges til at kontrollere deviationen.</li>
<li>Pejlinger rettes for misvisning og deviation, før de lægges i kortet.</li></ul>
${F('ill:dobbelt', 'Fire-streg-pejling: når pejlingen vokser fra 45° til 90°, er afstanden til fyret lig den distance, du har sejlet.')}
<h3>GPS og plotter</h3>
<ul><li><b>COG</b> og <b>SOG</b> er kurs og fart over grunden. Loggen viser fart gennem vandet. Forskellen skyldes strøm.</li>
<li><b>XTE</b> er, hvor langt du er ved siden af ruten.</li>
<li>Kontrollér en rute på papirkort eller helt zoomet ind. En direkte linje kan gå over en grund.</li>
<li>Brug aldrig ét hjælpemiddel alene.</li></ul>
<h3>Radar og AIS</h3>
<p>Radar måler <b>afstand mere præcist end retning</b>. Regn med skygge bag øer, falske ekkoer og støj fra sø og regn. AIS viser kun dem, der sender. Små både ses ofte ikke.</p>
<h3>Vejret</h3>
<p>Vinden blæser <b>mod uret rundt om et lavtryk</b> på den nordlige halvkugle. Tætte isobarer betyder megen vind. Falder barometeret hurtigt, er dårligt vejr på vej.</p>
${F('ill:front', 'Når en koldfront passerer, kommer der byger og vindstød, og vinden drejer til højre, ofte fra sydvest til nordvest.')}
${T(['Beaufort', 'Navn', 'm/s'], ['3', 'Let vind', '3,4 til 5,4'], ['4', 'Jævn vind', '5,5 til 7,9'], ['5', 'Frisk vind', '8,0 til 10,7'], ['6', 'Hård vind', '10,8 til 13,8'], ['7', 'Stiv kuling', '13,9 til 17,1'], ['8', 'Hård kuling', '17,2 til 20,7'], ['9', 'Stormende kuling', '20,8 til 24,4'], ['10', 'Storm', '24,5 til 28,4'])}
<p>Vind mod strøm giver korte, stejle bølger. Søbrise opstår på varme dage, når luften stiger op over land og køligere luft trækkes ind fra havet. Tåge om foråret opstår ofte, når varm, fugtig luft glider ind over koldt vand.</p>
<p>Find gode vejr- og søkortapps under <a href="#/apps">Nyttige apps til havet</a>.</p>
${H('1 m/s er næsten 2 knob. 10 m/s er altså cirka 20 knob.')}` },

  { n: 'Afmærkning af danske farvande', k: 'Afmærkning', x: 6, h: () => `
<h3>Sideafmærkning</h3>
${F('ill:retning', 'For indgående: grønt om styrbord og rødt om bagbord.')}
<p>Du er <b>for indgående</b>, når du sejler fra søen ind mod havn eller ind i en fjord. På vej ud er det omvendt. Grønne mærker har <b>ulige</b> numre, røde har <b>lige</b> numre.</p>
<p>I flere danske farvande skifter retningen undervejs: Limfjorden skifter ved Hestehage vest for Aalborg, farvandet syd for Fyn ved Svendborg Havn, Als Sund ved Kong Chr. X’s Bro, Bøgestrøm ved Dronning Alexandrines Bro og Vadehavet syd for Esbjerg.</p>
${FS(['buoy:stb', 'Styrbord: grøn, spids'], ['buoy:bag', 'Bagbord: rød, stump'], ['buoy:skg', 'Grønt skillepunkt: hovedløb om bagbord'], ['buoy:skr', 'Rødt skillepunkt: hovedløb om styrbord'])}
<h3>Kompasafmærkning (kardinal)</h3>
${F('ill:kardinal', 'Mærket fortæller, hvor det dybe vand er. Nordkardinal: sejl nord om mærket.')}
${FS(['buoy:nord', 'Nord'], ['buoy:ost', 'Øst'], ['buoy:syd', 'Syd'], ['buoy:vest', 'Vest'])}
${H('Keglernes spidser peger mod det sorte på mærket. Lyset følger uret: 3 blink klokken 3 (øst), 6 blink plus et langt klokken 6 (syd), 9 blink klokken 9 (vest). Nord blinker uafbrudt.')}
<h3>Se dem om natten</h3>
<p>Mærkerne blinker her i den rigtige rytme.</p>
${FS(['nat:nord', 'Nord: Q, uafbrudt'], ['nat:ost', 'Øst: Q(3)10s'], ['nat:syd', 'Syd: Q(6)+LFl.15s'], ['nat:vest', 'Vest: Q(9)15s'], ['nat:fare', 'Isoleret fare: Fl(2)5s'], ['nat:midt', 'Midtfarvand: Iso.4s'], ['nat:stb', 'Styrbord: Fl.G.3s'], ['nat:bag', 'Bagbord: Fl.R.3s'], ['nat:vrag', 'Nyt vrag: gult og blåt på skift'])}
<h3>Øvrige mærker</h3>
${FS(['buoy:fare', 'Isoleret fare: kan passeres på alle sider, men hold afstand'], ['buoy:midt', 'Midtfarvand: sejlbart hele vejen rundt'], ['buoy:spec', 'Special: fx kabel, skydeområde eller kapsejlads'], ['buoy:vrag', 'Nyt vrag'])}
<h3>Fyr</h3>
${T(['Forkortelse', 'Betyder'], ['F', 'Fast lys'], ['Fl', 'Blink: lyset er kortere end mørket'], ['LFl', 'Langt blink, mindst 2 sekunder'], ['Q / VQ', 'Hurtige blink, cirka 60 / 120 i minuttet'], ['Iso', 'Lige lang lys og mørke'], ['Oc', 'Formørkelse: lyset er længere end mørket'], ['Mo(U)', 'Morsebogstav'], ['W R G Y', 'Hvid, rød, grøn, gul'], ['Fl(3)G.10s 12m 5M', '3 grønne blink hvert 10. sekund, fyret er 12 m højt og kan ses 5 sømil'])}
${F('ill:ledefyr', 'Ledefyr: hold det høje bagfyr lodret over det lave forfyr. Drej mod den side, forfyret (det laveste) er forskudt til.')}
${F('ill:vinkelfyr', 'Vinkelfyr: hold dig i den hvide vinkel. Normalt ser du grønt på styrbords side og rødt på bagbords side for indgående.')}
<h3>Båker på land</h3>
${T(['Udseende', 'Betyder'], ['To trekanter overét', 'Sejladsbåker, ledelinje'], ['Hvide cirkler med rødt centrum', 'Kabelbåker: ankring frarådes eller forbudt ved kablet'], ['Gul firkant på spidsen', 'Rørledning'], ['Gule krydser', 'Fredningsområde eller havnegrænse'], ['Sort- og gulstribede trekanter', 'Militært forbuds- eller skydeområde'])}
<p>Før en militær skydning vises signal fra en time før, og til den er slut. Om dagen hejses kugler eller diamanter på en mast. Om natten vises rødt lys eller rødt og hvidt vekselblink.</p>` },

  { n: 'Søsikkerhed', k: 'Søsikkerhed', x: 3, h: () => `
<h3>Mand over bord</h3>
${F('ill:mob', 'Mist aldrig personen af syne. Kom til sidst langsomt op mod vinden.')}
<ol><li>Råb “mand over bord”, og udpeg én, der <b>kun peger og holder øje</b>.</li><li>Kast redningskrans eller andet, der flyder.</li><li>Tryk på MOB på plotteren.</li><li>Sejl tilbage, og læg båden til. Sæt motoren i frigear, når du er ved personen, så skruen ikke skader.</li><li>Kald mayday, hvis du ikke har personen om bord med det samme.</li></ol>
<h3>Veste</h3>
${F('ill:veste', '1 newton svarer til cirka 100 gram opdrift.')}
<p>En <b>redningsvest</b> kan vende en bevidstløs person om på ryggen. En <b>svømmevest</b> (50 N) kan ikke og kræver, at du kan svømme. En oppustelig vest skal efterses jævnligt: gaspatron, udløser og tæthed. Børn skal have veste i deres egen størrelse, gerne med skridtstrop.</p>
<h3>Koldt vand</h3>
${T(['Tid', 'Hvad sker der?'], ['Første minut', 'Kuldechok: du gisper og hyperventilerer. Hold dig oppe, og få ro på vejrtrækningen'], ['Cirka 10 minutter', 'Du kan stadig bruge hænder og arme. Red dig selv nu'], ['Cirka 1 time', 'Du bliver gradvist nedkølet og kan miste bevidstheden'])}
<p>Bliv ved båden. Den er lettere at få øje på end et hoved. Træk benene op mod kroppen, eller saml jer tæt for at holde på varmen.</p>
<h3>Nedkølet person</h3>
${F('ill:tab', 'Vær forsigtig, hold vandret, få våde klæder af, og varm langsomt.')}
<p>Kropstemperatur under 35° er hypotermi. Løft helst personen <b>vandret</b> op, og undgå massage, varmt bad og alkohol. Giv kun lun drik til en, der er vågen og kan synke. Trækker personen ikke vejret normalt, giver du hjerte-lunge-redning: 30 tryk og 2 indblæsninger.</p>
<h3>Redningsflåde og helikopter</h3>
<ul><li>Gå først i flåden, når båden er ved at synke. Båden er som regel det sikreste sted.</li>
<li>Bind flådens line til båden, før du kaster den ud og udløser den.</li>
<li>Lad helikopterens wire røre vand eller dæk først, for den kan give stød. <b>Bind den aldrig fast til båden.</b></li></ul>
<h3>Stabilitet, dødmandsknap og anker</h3>
<p>Fordel vægten lavt og jævnt. En jolle, hvor alle rejser sig, kan kæntre. Brug altid dødmandsknap på påhængsmotor.</p>
${F('ill:ankring', 'Jo mere kæde og line, jo bedre holder ankeret, fordi trækket bliver vandret.')}
<p>Kontrollér med pejlinger, at ankeret holder, og regn med, at båden svinger rundt.</p>` },

  { n: 'Brand om bord', k: 'Brand', x: 3, h: () => `
<h3>Brandtrekanten</h3>
${F('ill:brand', 'Fjern én side, og ilden går ud: køl, kvæl eller fjern brændstoffet.')}
<h3>Slukningsmidler</h3>
${T(['Klasse', 'Brænder', 'Sluk med'], ['A', 'Træ, tøj, papir', 'Vand, skum, ABC-pulver'], ['B', 'Benzin, diesel, sprit i væskeform', 'Skum, pulver, CO₂, brandtæppe'], ['C', 'Gas', 'Luk for gassen, pulver'], ['F', 'Madolie og fedt', 'Brandtæppe eller låg, F-slukker'], ['Elektrisk udstyr', 'Afbryd strømmen', 'CO₂ eller pulver'])}
${H('Aldrig vand på brændende olie eller fedt. Vandet fordamper med et brag og spreder ilden.')}
<p>Hæng slukkeren, så du kan nå den på vej ud, fx ved nedgangen og ikke inde ved motoren. Tjek trykket, og få den efterset. Sigt mod <b>bunden af flammerne</b>. En pulverslukker på 2 kg er tømt på få sekunder.</p>
<h3>Brand i motorrummet</h3>
<ol><li>Stop motoren, luk for brændstof, og sluk hovedafbryderen.</li><li><b>Åbn ikke lemmen</b>. Det giver ilden ny luft. Brug slukkehullet, hvis der er et.</li><li>Få alle i vest og væk fra ilden, og kald hjælp i tide.</li><li>Drej båden, så vinden fører røg og flammer <b>væk</b> fra folk og resten af båden.</li></ol>
<h3>Gas</h3>
<p>Flaskegas er <b>tungere end luft</b> og samler sig i bunden af båden. Lugter der af gas: luk flasken, sluk ild, rør ikke elkontakter, og luft ud. Øs om nødvendigt gassen ud med en pøs. Gasflasken skal stå i en kasse med afløb ud over siden. Luk på flasken, når du ikke bruger gas.</p>
<h3>Benzin</h3>
<ul><li>Benzindampe er også tungere end luft. <b>Kør blæseren cirka 4 minutter</b>, eller luft godt ud, før du starter en indenbords benzinmotor.</li>
<li>Når du tanker: stop motoren, sluk ild, luk luger, og send gæsterne i land. Løse tanke fyldes på land.</li>
<li>Tør spild op, og luft ud, før du starter.</li></ul>
<h3>Kulilte og forbrændinger</h3>
<p>Kulilte fra motor, varmeapparat eller komfur kan hverken ses eller lugtes. Hovedpine og kvalme er faretegn: ud i frisk luft. Skyl forbrændinger med tempereret vand, og træk ikke fastbrændt tøj af.</p>` },

  { n: 'Havmiljø', k: 'Havmiljø', x: 3, h: () => `
<h3>Toiletaffald</h3>
${F('ill:zoner', 'Afstanden regnes fra nærmeste kyst. I de fleste danske farvande når du aldrig 12 sømil ud.')}
${T(['Båd med fast toilet', 'Regel'], ['Bygget efter år 2000', 'Skal have holdingtank og dæksgennemføring'], ['Bygget 1980 til 2000 og over 10,5 m lang og over 2,8 m bred', 'Skal også have holdingtank og dæksgennemføring'], ['Både med krav om holdingtank', 'Tømmes i land eller mindst <b>12 sømil</b> fra kysten'], ['Øvrige både', 'Må tømme mindst <b>2 sømil</b> fra kysten'], ['Alle både i havn', 'Udledning er helt forbudt'])}
<p>Havnen skal sørge for, at du kan få tømt tanken. Sverige forbyder udledning i alle svenske farvande, og flere andre lande ved Østersøen har strenge regler. Tjek dem, før du sejler dertil.</p>
<h3>Affald</h3>
<p>Alt affald tages med i land. <b>Plastik må aldrig smides ud</b>, uanset afstanden. Det gælder også tov, fiskenet og poser. Danske farvande er særligt beskyttede områder.</p>
<h3>Olie og brændstof</h3>
<ul><li>Olie må ikke ledes ud. Lænsevand med olie afleveres i land.</li>
<li>Læg en opsugende måtte under motoren, og hold øje, når du tanker.</li>
<li>Hæld aldrig sæbe på et oliespild. Det gemmer olien i vandet og skader livet. Sug den op.</li>
<li>Ser du olie på havet, så meld det til myndighederne, i en akut situation via 112 eller Lyngby Radio.</li></ul>
<h3>Bundmaling og vask</h3>
<p>Bundmaling er gift for livet i vandet. Brug kun godkendte produkter, og skrab og vask, hvor havnen samler resterne op. Maling med tinforbindelsen TBT er forbudt.</p>
<h3>Hensyn til natur</h3>
<ul><li>Hold afstand til sæler, fugleøer og reservater. Mange steder er adgang forbudt i yngletiden.</li>
<li>Undgå at ankre i ålegræs. Ankeret river planterne op og holder i øvrigt dårligt.</li>
<li>Sejl langsomt nær kyst, badende og små både. Du har ansvar for skader, dit hækvand laver.</li></ul>
${H('Kom det ikke op af havet, skal det heller ikke i havet. Tag det med i land.')}` }
];
function SND(p) { return `<button class="snd" data-snd="${p}" aria-label="Afspil signal">▶ Afspil</button>`; }
const CARDS = [
  ['1 kort tone', 'Jeg drejer til styrbord', 'Lyd'], ['2 korte toner', 'Jeg drejer til bagbord', 'Lyd'], ['3 korte toner', 'Min maskine går bak', 'Lyd'], ['Mindst 5 korte toner', 'Jeg er i tvivl om, hvad du vil, eller om du viger', 'Lyd'], ['2 lange, 1 kort', 'Jeg vil overhale om styrbord', 'Lyd'], ['2 lange, 2 korte', 'Jeg vil overhale om bagbord', 'Lyd'], ['Lang, kort, lang, kort', 'Enig i overhalingen', 'Lyd'],
  ['Tåge: 1 lang hvert 2. minut', 'Motorskib, der gør fart', 'Lyd'], ['Tåge: 2 lange hvert 2. minut', 'Motorskib, let, men uden fart', 'Lyd'], ['Tåge: 1 lang, 2 korte', 'Sejl, fisk, slæb, ikke under kommando, begrænset, dybgang', 'Lyd'], ['Tåge: hurtig klokke i 5 sekunder', 'Skib til ankers', 'Lyd'],
  ['Luv', 'Den side, vinden kommer fra', 'Ord'], ['Læ', 'Den side, vinden blæser hen mod', 'Ord'], ['Styrbord', 'Højre side, når du ser fremad. Grøn', 'Ord'], ['Bagbord', 'Venstre side, når du ser fremad. Rød', 'Ord'], ['Dybgang', 'Fra vandlinjen til bådens dybeste punkt', 'Ord'], ['Fribord', 'Fra vandlinjen til dækket', 'Ord'], ['Bestik', 'Beregnet plads ud fra kurs, fart og tid', 'Ord'], ['Overét', 'To kendte ting set på samme linje', 'Ord'], ['Agten for tværs', 'Skråt bagud for bådens midte', 'Ord'], ['Let', 'Ikke til ankers, fortøjet eller på grund', 'Ord'], ['Kiming', 'Horisonten, hvor hav og himmel mødes', 'Ord'], ['Afdrift', 'Vinden skubber båden sidelæns', 'Ord'], ['Krængning', 'Båden hælder til siden', 'Ord'], ['Kovending', 'Vending med stævnen gennem vinden', 'Ord'], ['Bomning', 'Vending med agterenden gennem vinden', 'Ord'], ['Vaterstag, vant og stag', 'Wirer, der holder riggen. Vant til siden, stag for og agter', 'Ord'], ['Spring', 'Fortøjning, der hindrer båden i at gå frem eller tilbage', 'Ord'],
  ['Misvisning afhænger af', 'Hvor du er. Find den i søkortet', 'Kompas'], ['Deviation afhænger af', 'Bådens kurs. Find den i deviationstabellen', 'Kompas'], ['Øst og styrbord er', 'Plus, når du går fra kompas til kort', 'Kompas'], ['Fra kort til kompas', 'Vend alle fortegn', 'Kompas'], ['1 breddeminut', '1 sømil = 1852 meter', 'Kompas'],
  ['Mayday', 'Alvorlig og overhængende fare', 'Nød'], ['Pan-pan', 'Hastekald uden umiddelbar livsfare', 'Nød'], ['Sécurité', 'Sikkerhedsmelding om vejr eller sejlads', 'Nød'], ['VHF kanal 16', 'Nød- og kaldekanal', 'Nød'], ['VHF kanal 70', 'Kun digitale kald (DSC)', 'Nød'], ['Flagene N over C', 'Nødsignal', 'Nød'], ['Orange røg', 'Nødsignal, bedst om dagen', 'Nød'], ['Hvidt håndblus', 'Ikke nødsignal. Gør opmærksom på dig selv', 'Nød'],
  ...Object.keys(BUOY).map(k => [img('buoy:' + k), BUOY[k].n + '<br><small>' + BUOY[k].kar + '</small>', 'Sømærker']),
  ...Object.keys(FIG).map(k => [img('fig:' + k), FIG[k][0], 'Signalfigurer'])
];
