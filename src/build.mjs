// Samler alt til én fil: node src/build.mjs
import { readFileSync as r, writeFileSync as w } from 'node:fs';
import { createHash } from 'node:crypto';
const URL_ = 'https://ta10101.github.io/duelighedstraener/';
const f = n => r(new URL(n, import.meta.url), 'utf8');
const html = `<!DOCTYPE html>
<html lang="da"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Duelighedstræner</title>
<meta name="claude:search" content="Dansk træningsapp til teoriprøven i duelighedsbevis for fritidssejlere. Læs 12 illustrerede lektioner, øv quizzer om søvejsregler, skibslys, sømærker, kompas og søkort, og tag en prøveeksamen med 60 spørgsmål. Et motorspor viser udluftning, filterskift og fejlfinding på ældre Volvo Penta- og Yanmar-dieselmotorer. En vedligeholdsdel har vinterklargøring, søsætning, servicebog og budget til egen båd. Udseendet er et søkort i gult, lyseblåt og lilla. Også kaldet sejlerquiz eller duelighedsprøve.">
<style>${f('style.css')}</style></head><body>
<header><div><a class="navn" href="#/">Duelighedstræner</a><nav aria-label="Hovedmenu"><a href="#/">Teori</a><a href="#/vandet">På vandet</a><a href="#/vedligehold">Min båd</a><a href="#/eksamen">Prøve</a></nav></div></header>
<main id="app"><p>Virker knapperne ikke? Så viser telefonen kun en forhåndsvisning. Åbn appen her: <a href="${URL_}">${URL_.slice(8, -1)}</a></p></main>
<footer><p>Til træning, ikke til navigation. Spørgsmålene er ikke de officielle.</p><p><a href="#/om">Installer, del og om appen</a></p></footer>
<script>const APPURL = '${URL_}';
${['illus.js', 'smal.js', 'lessons.js', 'questions.js', 'motor.js', 'mquest.js', 'vedl.js', 'baad.js', 'praksis.js', 'sejl.js', 'knob.js', 'pael.js', 'motorapp.js', 'app.js'].map(f).join('\n')}</script></body></html>`;
const d = n => new URL('../docs/' + n, import.meta.url);
w(new URL('../Duelighedstraener.html', import.meta.url), html);
new Function(html.split('<script>').pop().split('</script>')[0]); // fejler, hvis koden har en syntaksfejl

/* Webudgaven i docs/: samme app, som kan installeres og virker uden internet */
const web = html.replace('<style>', `<meta name="theme-color" content="#d6ebf3"><meta name="description" content="Gratis dansk træningsapp til duelighedsbevis, motor og praktisk sejlads."><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="ikon-192.png"><link rel="apple-touch-icon" href="ikon-180.png"><meta name="apple-mobile-web-app-title" content="Dueligheds">
<style>`).replace('</body></html>', `<script>if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});</script></body></html>`);
const ver = createHash('sha256').update(web).update(f('sw.js')).digest('hex').slice(0, 12);
w(d('index.html'), web); w(d('Duelighedstraener.html'), html); w(d('.nojekyll'), '');
w(d('sw.js'), f('sw.js').replace('VERSION', ver));
w(d('manifest.webmanifest'), JSON.stringify({ name: 'Duelighedstræner', short_name: 'Dueligheds', description: 'Træn til duelighedsbevis, og få hjælp på vandet.', lang: 'da', id: './', start_url: './', scope: './', display: 'standalone', background_color: '#f6fbfd', theme_color: '#d6ebf3', icons: [192, 512].flatMap(n => ['any', 'maskable'].map(purpose => ({ src: `ikon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png', purpose }))) }, null, 2));
console.log('Duelighedstraener.html', Math.round(html.length / 1024) + ' KB', 'docs', ver);
