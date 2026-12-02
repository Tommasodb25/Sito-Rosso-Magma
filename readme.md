# Rosso Magma

Sito statico ospitato su Netlify. Pagine, JavaScript, animazioni, font e dati delle collezioni sono serviti localmente. Le sole risorse ancora caricate dal CDN Framer sono le immagini non sostituite. Il logo e le immagini caricate per Box Burger e Surprise Bag sono locali. Le mappe della pagina contatti sono incorporate da Google Maps.

Le pagine HTML si trovano nella cartella principale e nelle sottocartelle. I moduli del sito sono in `assets/site/`, i font e le relative licenze in `assets/fonts/`, le copie statiche delle collezioni in `assets/cms/`. I dati CMS non sono sincronizzati con il progetto originale.

Sono stati rimossi editor, badge, inizializzazione delle statistiche e riferimenti al dominio originale nei metadati SEO. La sezione contatti contiene telefoni e collegamenti e non invia dati a servizi esterni.

La Content Security Policy configurata in `netlify.toml` consente immagini dal CDN Framer, mentre script, font e richieste di dati provengono dal sito stesso. Le cornici di Google Maps sono autorizzate separatamente per le sedi di Coteto, Ardenza e Montenero. I metadati canonical e social puntano al dominio Netlify di produzione; aggiornarli se viene collegato un dominio personalizzato.

Netlify pubblica direttamente la cartella principale, senza comando di build. Per una preview locale usare `netlify dev --port 8889`.
