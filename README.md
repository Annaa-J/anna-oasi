# Il sito di Anna – oasi

Sito interattivo (treno → oasi). Tutto il codice è in file piccoli e ordinati; le immagini sono file veri nella cartella `assets/` (niente più immagini incollate dentro al codice).

## Struttura

```
index.html                  la pagina (non serve toccarla, tranne per aggiungere una nuova sezione)
css/stile.css               colori, pulsanti, finestre di carta
js/
  configurazione.js         immagini principali + I TUOI DISEGNI A LIVELLI (MY_LAYERS)
  lingue.js                 testi generali ITA / ENG
  nucleo.js                 base tecnica (schermo, variabili)
  onde.js, puntatore.js     cursore: aureola di luce e onde
  treno.js                  scena del finestrino (vetro fisso + paesaggio che scorre)
  oasi.js                   sfondo dell’oasi, disegni che si dispiegano, puntini di luce
  creature.js               batuffolini, triangolini, fatine
  sezioni/
    registro.js             elenco delle sezioni
    scrittura.js            L’albero di carta
    specchio.js             Lo specchio (modella)
    arte.js                 Arte
    viaggi.js               Viaggi
    fusione.js              Fusione nucleare (da costruire)
  interfaccia.js            fermate del treno, icone, finestre, lingua
  principale.js             tempi del viaggio e ciclo di disegno (caricato per ultimo)
assets/
  train/                    finestrino e vetro (la foto e i suoi strati)
  oasi/                     sfondi dell’oasi: oasi1.jpg, oasi2.jpg… (si sceglie in js/configurazione.js)
  creature/                 mostro1.png…  trian1.png…  fatina1.png…
  disegni/ specchio/ arte/ viaggi/ scrittura/    cartelle per i tuoi file
```

## Come aggiungere le tue cose

**Sfondo dell’oasi** – metti i file in `assets/oasi/` (`oasi1.jpg`, `oasi2.jpg`, …) e in `js/configurazione.js` cambia la riga `const SFONDO_OASI='oasi1.jpg';` con il nome del file che vuoi usare.

**Creature** – carica in `assets/mostrini/` PNG con sfondo trasparente, con questi nomi (numerati di seguito, senza buchi):

- `mostro1.png`, `mostro2.png`, … batuffolini che saltellano
- `trian1.png`, `trian2.png`, … triangolini che camminano
- `fatina1.png`, `fatina2.png`, … fatine che volano

Il sito li trova da solo. Se le gambe non si muovono bene, apri il sito con `#regola` in fondo all’indirizzo: vedi due linee verdi su ogni creatura (orizzontale = dove iniziano le gambe, verticale = dove si dividono) e correggi i numeri nelle tabelle in `js/creature.js`.

**Disegni a livelli** (si dispiegano come carta) – metti il PNG in `assets/disegni/` e aggiungi una riga in `js/configurazione.js`, nella lista `MY_LAYERS`:

```js
{src:'assets/disegni/fiore.png', x:.3, y:.9, hh:.3, depth:40, dl:.4},
```

**Una nuova sezione** – copia uno dei file in `js/sezioni/`, cambia i dati e aggiungi la sua riga `<script>` in `index.html` prima di `interfaccia.js`.

## Pubblicare

1. Su GitHub apri il repository e clicca *Add file → Upload files*; trascina TUTTO il contenuto di questa cartella (anche `css`, `js`, `assets`, `.nojekyll`) e conferma con *Commit changes*. `index.html` si sostituisce da solo.
2. Aspetta uno o due minuti e ricarica il sito (Ctrl+Maiusc+R).

## Provarlo sul tuo computer

Non aprire `index.html` con un doppio clic: i browser bloccano le immagini. Apri un terminale nella cartella e scrivi `python3 -m http.server`, poi vai su `http://localhost:8000`. Oppure prova direttamente online dopo averlo caricato.
