# Duelighedstræner

Gratis dansk træningsapp til duelighedsbevis og livet om bord. Den virker på iPhone, Android og computer, uden konto og uden reklamer.

**[Åbn appen](https://ta10101.github.io/duelighedstraener/)**

<p>
<img src="billeder/teori.jpg" width="240" alt="Forsiden med de 12 teoriemner på et søkort">
<img src="billeder/paeleplads.jpg" width="240" alt="Lektionen om pælepladser med genveje">
<img src="billeder/knob.jpg" width="240" alt="Tegning af pælestik trin for trin">
</p>

## Det kan den

- **Teori:** 12 illustrerede emner, quizzer, trænere til lys, vigeregler, kurs og søkort, og en prøveeksamen med 60 spørgsmål
- **På vandet:** pælepladser, knob trin for trin, sejltrim, sejlads alene og VHF
- **Min båd:** servicebog, budget, tjeklister og ældre dieselmotorer fra Volvo Penta og Yanmar
- **Prøve:** prøveeksamen, motorprøve og øvelsesliste til den praktiske prøve

## Få den som app

Når du har åbnet appen én gang fra det nye ikon, virker den også uden internet.

### iPhone og iPad

1. Åbn [linket](https://ta10101.github.io/duelighedstraener/) i Safari.
2. Tryk på **Del**, firkanten med en pil op. Kan du ikke se den, så tryk først på de tre prikker.
3. Vælg **Føj til hjemmeskærm**, og tryk på **Tilføj**.
4. Åbn appen fra det nye ikon, før du skriver noget ind. Den har sine egne data, adskilt fra Safari.

### Android

1. Åbn [linket](https://ta10101.github.io/duelighedstraener/) i Chrome.
2. Tryk på de tre prikker øverst.
3. Vælg **Installer app** eller **Føj til startskærm**.

### Computer

Åbn linket i Chrome eller Edge, og tryk på installer-ikonet i adresselinjen. Du kan også hente `Duelighedstraener.html` under [Releases](https://github.com/ta10101/duelighedstraener/releases/latest) og åbne den med et dobbeltklik.

Åbn ikke filen på en telefon. Den viser kun en forhåndsvisning, hvor knapperne ikke virker. Brug linket.

## Dine data

Alt bliver i din egen browser. Der er ingen konto, og appen sender ikke dine svar eller bådoplysninger til nogen. Skift telefon eller tag en sikkerhedskopi under **Min båd → Gem og flyt**.

## Godt at vide

- Spørgsmålene er skrevet til appen og er ikke de officielle.
- Brug aldrig appen til navigation. Følg altid instruktionsbogen til din egen båd og motor.
- Kilderne står i appen under **Installer, del og om appen**.
- Har du fundet en fejl? Opret et [issue](https://github.com/ta10101/duelighedstraener/issues).

## For udviklere

Ren HTML, CSS og JavaScript uden afhængigheder. Kræver kun Node.js.

```sh
node src/build.mjs   # samler src/ til docs/ og én HTML-fil
node src/test.mjs    # tjekker spørgsmål, tegninger og beregninger
```

GitHub Pages viser mappen `docs/`. Ikonerne tegnes med `python src/ikon.py` (kræver Pillow).

## Licens

[MIT](LICENSE). Du må bruge, ændre og dele appen frit, når licensteksten følger med.
