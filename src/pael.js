/* Pælepladser: emne 44.
   Kilder: Dansk Sejlunion og Bådmagasinet (Vind i sejlene), Bådmagasinets 10 tips til havnemanøvrer, SejlOgVind og Aalborg Sejlklubs skilteregler. */
/* Bro øverst, pæle nederst, egen plads i midten mellem x=155 og 245. Linerne går fra bådens klamper */
const ppl = (x, y) => circ(x, y, 8, '#b98d3e', C.ink, 2), PSK = .62;
const phavn = (h, nabo = 1) => `<rect width="400" height="34" fill="${C.land}"/>` + line(0, 34, 400, 34, C.ink, 3) + (nabo ? bd(110, 112, -90, PSK, 0, .3) + bd(290, 112, -90, PSK, 0, .3) : '') + [65, 155, 245, 335].map(x => ppl(x, 210)).join('') + pul(172, 20) + pul(228, 20);
const PLU = { ag: tov([190, 166], [155, 210]), fo: tov([195, 56], [172, 20]) }, PLA = { ag: tov([210, 166], [245, 210]), fo: tov([205, 56], [228, 20]) };
Object.assign(ILL, {
  pind: () => svg(400, 400, phavn() + `<path d="M258 350H226Q190 350 188 256" fill="none" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 5"/>` + bd(318, 350, 180, PSK) + bd(188, 176, -92, PSK) + tov([176, 226], [155, 210]) + vind(18, 300, 84, 300, 50, 288) + nr(318, 384, 1) + nr(224, 206, 2) + nr(132, 224, 3) + txt(30, 238, 'Luv', { s: 14, w: 700 }) + txt(372, 238, 'Læ', { s: 14, w: 700 }), SO),
  phold: () => svg(400, 290, phavn() + bd(200, 112, -90, PSK, -28) + PLU.ag + fen(222, 112).replace('<rect', '<rect transform="rotate(90 222 112)"') + arrow(200, 140, 200, 84, C.g, 5) + vind(18, 258, 84, 258, 50, 246) + nr(148, 176, 1) + nr(224, 194, 2) + txt(256, 262, 'Motor langsomt frem', { s: 14, w: 700 }), SO),
  pfast: () => svg(400, 290, phavn() + bd(200, 112, -90, PSK) + PLU.ag + PLU.fo + PLA.ag + PLA.fo + vind(18, 258, 84, 258, 50, 246) + nr(158, 184, 1) + nr(160, 48, 2) + nr(242, 184, 3) + nr(240, 48, 4), SO),
  pud: () => svg(400, 410, phavn() + bd(188, 156, -90, PSK) + tov([176, 208], [155, 210]) + bd(190, 310, -86, PSK) + bd(312, 352, 12, PSK) + `<path d="M205 286Q216 318 242 330" fill="none" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 5"/>` + vind(18, 300, 84, 300, 50, 288) + nr(132, 224, 1) + nr(150, 330, 2) + nr(312, 392, 3), SO),
  ptvaers: () => svg(400, 330, phavn() + bd(200, 246, 0, 1) + fen(155, 219) + fen(245, 219) + tov([128, 226], [65, 210]) + tov([256, 224], [335, 210]) + arrow(60, 322, 60, 276, '#1f5fae', 5) + txt(76, 312, 'Vind', { s: 14, w: 700, f: '#1f5fae', a: 'start' }), SO),
  pskilt: () => svg(400, 130, [[14, C.g, 'Grøn', 'Du må lægge til'], [204, C.r, 'Rød', 'Pladsen er optaget']].map(([x, c, n, t]) => `<rect x="${x}" y="22" width="52" height="52" rx="3" fill="${c}" stroke="${C.ink}" stroke-width="2"/>` + line(x + 26, 74, x + 26, 114, C.ink, 5) + txt(x + 64, 46, n, { s: 16, w: 700, a: 'start' }) + txt(x + 64, 67, t, { s: 15, a: 'start' })).join(''), '#eef6f9')
});
STOP.push({ n: 'Pæleplads', k: 'Pæleplads', x: 0, h: () => `
<p>De fleste danske havne har pladser med en bro foran og to pæle bagved. Stævnen gøres fast til broen, og agterenden til pælene. Lærer du kun én havnemanøvre, så lær denne.</p>
<h3>Find en plads</h3>
${F('ill:pskilt', 'Skiltene sidder normalt på broen ved pladsen.')}
<ul><li>Ikke alle husker at vende skiltet. Spørg havnefogeden, hvis du er i tvivl.</li><li>Tjek bredde og dybde. Båden skal kunne komme mellem pælene med luft i begge sider.</li><li>Vælg gerne en plads, hvor vinden kommer fra broen eller let fra siden.</li><li>Vend selv dit skilt til grønt, når du er væk natten over.</li></ul>
<h3>Gør klar, før du går ind mellem broerne</h3>
${Mk('Læg to lange agterliner klar, én i hver side, gjort fast på klampen. De skal mindst være så lange som båden.', 'Bind en stor løkke med <a href="#/knob/1">pælestik</a> i enden, så den let kan komme over pælen.', 'Læg to forliner klar på fordækket, og hav en bådshage i hånden.', 'Hold fenderne oppe på dæk, hvis pladsen er smal. De kan sætte sig fast på pælene. Hæng dem ud, når du er inde.', 'Se på vinden nede ved vandet, og aftal, hvem der gør hvad.')}
<h3>Ind i sidevind</h3>
${F('ill:pind', '1: Sejl langsomt op mod vinden. 2: Drej ind tæt på pælen i luv. 3: Løkken over pælen, når den er ud for cockpittet.')}
${Mk('Kom mod vinden, hvis du kan. Så er det lettere at stoppe.', 'Hold tættest på pælen i <b>luv</b>. Vinden skubber dig alligevel mod læ.', 'Læg løkken over pælen, når du passerer, og lad linen løbe frit.', 'Hold lidt fart, til hele båden er mellem pælene. Uden fart driver du mod naboen.', 'Brems med motoren og lidt med agterlinen. Tag en tørn om klampen, og hold aldrig linen med hånden alene.', 'Sæt forlinen i luv først. Derefter har du god tid.', 'Tag linerne i læ til sidst, og stram op.')}
<h3>Tricket, når du er alene</h3>
${F('ill:phold', '1 er agterlinen i luv, og 2 er roret, der er drejet mod luv.')}
<p>Gør agterlinen i luv fast, så stævnen stopper lidt fra broen. Sæt motoren langsomt frem, og drej mod luv. Nu holder linen og motoren båden på plads, mens du går frem med forlinen. Øv det i stille vejr, og hav en fender ude mod naboen i læ.</p>
<p>Er der en line mellem pælen og broen, så tag fat i den i luv med bådshagen. Den er god at hale sig frem i.</p>
<h3>Sådan ligger du godt</h3>
${F('ill:pfast', 'Rækkefølgen i sidevind: 1 agter i luv, 2 for i luv, 3 agter i læ, 4 for i læ.')}
<ul><li>Stævnen skal være så langt fra broen, at den ikke rammer, når en båd laver bølger.</li><li>Giv lidt slæk til ændringer i vandstand, og sæt løkken, så den ikke glider ned ad pælen.</li><li>Kryds agterlinerne, hvis båden svajer meget fra side til side.</li><li>Sæt gummifjedre på linerne, hvis du skal ligge længe.</li></ul>
<h3>Vinden er ikke altid fra siden</h3>
${T(['Vinden kommer', 'Det vigtigste'], ['<b>Fra broen</b>', 'Nemt at stoppe. Hav forlinen klar, for stævnen blæser hurtigt til siden'], ['<b>Fra siden</b>', 'Hold til luv. Agter i luv først, så for i luv'], ['<b>Ind mod broen</b>', 'Sejl meget langsomt. Få begge agterliner på, for de er din bremse. Brug bak tidligt'])}
<h3>Ud igen</h3>
${F('ill:pud', '1: Linerne i læ er væk, og du bakker langs pælen i luv. 2: Løkken er af, og hele båden er fri. 3: Vinden drejer stævnen mod læ.')}
${Mk('Start motoren, og tag fendere ind.', 'Tag linerne i læ af først.', 'Læg forlinen i luv dobbelt, så du kan slippe den om bord fra.', 'Slip for, og bak langsomt, mens du haler agterlinen i luv ind.', 'Løft løkken af pælen, når den er ud for cockpittet. Hold linen ude af skruen.', 'Bak helt fri, før du drejer. Stævnen svinger ud til siden og kan ramme pælen.', 'Lad vinden hjælpe stævnen rundt mod læ, og sejl frem.')}
<h3>Kun for sejl</h3>
<ul><li><b>Vind fra broen:</b> Lav et opskud ind i pladsen. Tag agterlinen på pælen undervejs, og brems med den.</li><li><b>Vind fra siden:</b> Tag storsejlet ned først. Sejl ind på lidt fok, og slip skødet før pælene.</li><li><b>Vind ind mod broen:</b> Tag alle sejl ned uden for, og lad båden drive ind. Agterlinerne er din eneste bremse.</li></ul>
<p>Øv det ved en fri pæl først. Vælg en, der ligger mod vinden og har plads på begge sider. Kom på bidevind eller foran for tværs med slækkede skøder, og stop med stævnen i vindøjet ud for pælen.</p>
<h3>Hvis det går galt</h3>
${F('ill:ptvaers', 'Læg dig på tværs uden på pælene med fendere ud. Vinden holder båden på plads, mens du tænker.')}
<ul><li>Bryd af tidligt, og bak ud. Et nyt forsøg er godt sømandskab.</li><li>Er du på vej ned på en nabo, så få en fender imellem, og læg dig roligt op ad båden. Lav fart giver sjældent skader.</li><li>Råb efter hjælp. En på broen, der tager en forline, gør stor forskel.</li></ul>
${P('Brug aldrig hænder eller fødder mellem båd og pæl. En båd på flere ton kan ikke skubbes væk i sidste øjeblik.')}
<p class="knapper"><a class="btn" href="#/luft/14">Øv: ind i sidevind</a><a class="btn lys" href="#/luft/15">Øv: ud igen</a><a class="btn lys" href="#/quiz/44">Quiz om pælepladser</a></p>
${H('Luv først ind, luv sidst ud.')}` });
TOPALL.push(STOP[STOP.length - 1]);
STJEK.push({ n: 'Pæleplads: før du går ind', t: ['Pladsen er grøn, bred nok og dyb nok', 'Agterliner klar i begge sider med stor løkke', 'Forliner klar på fordækket', 'Bådshage fremme', 'Fendere oppe på dæk, klar til at hænge ud', 'Vind og strøm set nede ved vandet', 'Luv pæl udpeget', 'Bak prøvet', 'Plan for at bryde af'] }, { n: 'Øvelser: pæleplads', t: ['Stoppe ved en fri pæl og få løkken på', 'Ind med vind fra broen', 'Ind i let sidevind med hjælp', 'Holde båden med agterline og motor', 'Ud i sidevind uden at røre pælene', 'Ligge på tværs uden på to pæle', 'Ind alene i stille vejr'] });
RAEKKE.push(
  { n: 'Pæleplads: ind i sidevind', t: ['Gør agterliner og forliner klar', 'Sejl langsomt op mod vinden', 'Drej ind tæt på pælen i luv', 'Læg løkken over pælen i luv', 'Brems, når båden er inde mellem pælene', 'Sæt forlinen i luv', 'Sæt linerne i læ, og stram op'] },
  { n: 'Pæleplads: ud i sidevind', t: ['Start motoren', 'Tag linerne i læ af', 'Læg forlinen i luv dobbelt', 'Slip forlinen, og bak langsomt', 'Hal agterlinen i luv ind undervejs', 'Løft løkken af pælen', 'Bak helt fri, og drej så stævnen mod læ'] });
RAW.push(
[44,'Du sejler ind på en pæleplads i sidevind. Hvilken pæl holder du tættest på?','Pælen i luv','Pælen i læ','Præcis i midten','Det er lige meget','Vinden skubber dig mod læ på vej ind.','ill:pind'],
[44,'Hvilken line sætter du først i sidevind?','Agter i luv','For i læ','Agter i læ','Midterlinen til naboen','Pælen i luv er den første, du kommer forbi, og den bedste at blive holdt af.','ill:pfast'],
[44,'Vinden blæser ind mod broen. Hvad er din vigtigste bremse sammen med motoren?','Agterlinerne til pælene','Forlinerne til broen','Fenderne i stævnen','Bådshagen','Båden vil ellers fortsætte mod broen.'],
[44,'Hvad betyder et grønt skilt ved en bådplads?','Pladsen er ledig for gæster','Pladsen er kun for motorbåde','Ejeren kommer hjem i dag','Der er strøm på broen','Rødt betyder, at pladsen er optaget.','ill:pskilt'],
[44,'Hvorfor kan det være smart at holde fenderne oppe på vej ind på en smal plads?','De kan sætte sig fast på pælene','De bliver for våde','Loven kræver det','De trækker båden skæv i vinden','Hæng dem ud, når du er inde mellem naboerne.'],
[44,'Du er alene. Agterlinen i luv er fast. Hvordan holder du båden, mens du går frem?','Motor langsomt frem og ror mod luv','Motor i bak og ror mod læ','Motoren slukket og roret løst','Fuld kraft frem med ror mod læ','Linen holder igen, og roret holder stævnen op mod vinden.','ill:phold'],
[44,'Hvornår drejer du, når du bakker ud fra en pæleplads?','Når hele båden er fri af pælene','Så snart linerne er sluppet','Når stævnen er midt mellem pælene','Før du starter motoren','Stævnen svinger ud til siden, når du drejer.','ill:pud'],
[44,'Indsejlingen går galt, og vinden presser dig ned mod pælene. Hvad er en god nødløsning?','Læg dig på tværs uden på pælene','Spring over på naboens båd','Skub fra med fødderne','Giv fuld gas ind i pladsen','Med fendere ude får du ro til at planlægge igen.','ill:ptvaers']
);
