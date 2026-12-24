# Il sito di Anna – oasi

Sito interattivo: si parte dal finestrino di un treno in corsa, si sceglie dove scendere e si arriva in un'oasi abitata da piccole creature. Tutto il codice è in file piccoli e ordinati; le immagini sono file veri nella cartella `assets/` (niente è incollato dentro al codice).

## Cosa fa il sito

- **Il treno** – la foto del finestrino: cornice e vetro (graffi e riflessi) restano fissi, il paesaggio scorre da sinistra a destra in loop. In alternativa, un tuo video (`assets/train/treno.mp4`): si ripete in loop con la fine sfumata nell'inizio, così sembra continuo. Si sceglie in cima a `js/treno.js` (`TRENO_MODO`). Si sceglie la fermata: *L'oasi* (tutto insieme) oppure direttamente una sezione.
- **La discesa** – zoom che taglia la cornice, poi l'oasi appare in dissolvenza dietro il vetro mentre il treno rallenta e si ferma. Con *Risali sul treno* si torna indietro (dissolvenza inversa, poi lo zoom si allarga fino a rivedere la cornice).
- **L'oasi** – sfondo fotografico, puntini di luce, disegni a livelli che si dispiegano come carta (`MY_LAYERS`), icone luminose che aprono le sezioni.
- **Il cursore** – un'aureola di luce che segue il mouse e crea onde che deformano lo sfondo (non le creature, che stanno su uno schermo separato). Le onde nascono piccole, si allargano un poco e si dissolvono.
- **Le creature** – tutte indipendenti: batuffolini che saltellano (le gambe si muovono), triangolini che camminano, fatine che volano lentamente con un leggero effetto di profondità (si allontanano e tornano). Le fatine possono avere più disegni che si alternano con dissolvenza.
- **Le sezioni** – *L'albero di carta* (scrittura: quattro rami, toccando un ramo la vista si avvicina e compaiono i titoli, che aprono il tuo sito di scrittura), *Lo specchio* (modella), *Arte*, *Viaggi*, *Fusione nucleare* (da costruire).
- **Lingua** – interruttore ITA / ENG in alto a destra.

## Struttura

```
index.html                  la pagina (si tocca solo per aggiungere una nuova sezione)
css/stile.css               colori, pulsanti, finestre di carta
js/
  configurazione.js         sfondo dell'oasi (SFONDO_OASI), immagini principali, I TUOI DISEGNI A LIVELLI (MY_LAYERS)
  lingue.js                 testi generali ITA / ENG
  nucleo.js                 base tecnica (schermi, variabili)
  onde.js, puntatore.js     cursore: aureola di luce e onde (dimensione e durata delle onde sono in onde.js)
  treno.js                  scena del finestrino (vetro fisso + paesaggio che scorre)
  oasi.js                   sfondo dell'oasi, disegni che si dispiegano, puntini di luce
  creature.js               batuffolini, triangolini, fatine
  rami.js                   rami e foglie animati che scendono dall'alto (destra e, specchiati, sinistra)
  sezioni/
    registro.js             elenco delle sezioni
    scrittura.js            L'albero di carta
    specchio.js             Lo specchio (modella)
    arte.js                 Arte
    viaggi.js               Viaggi
    fusione.js              Fusione nucleare (da costruire)
  interfaccia.js            fermate, icone, finestre, lingua, scendere e risalire
  principale.js             tempi del viaggio (treno <-> oasi) e ciclo di disegno (caricato per ultimo)
assets/
  train/                    finestrino: la foto, il paesaggio che scorre, i riflessi fissi, la maschera del vetro
  oasi/                     sfondi dell'oasi: oasi1.jpg, oasi2.jpg, ...
  rami/                     ramo1.png... e foglie1.png... (frame dei rami e delle foglie)
  mostrini/                 mostro1.png...  trian1.png...  fatina1.png...  (e i disegni extra delle fatine)
  disegni/ specchio/ arte/ viaggi/ scrittura/     cartelle per i tuoi file
```

## Come aggiungere le tue cose

**Sfondo dell'oasi** – metti i file in `assets/oasi/` (`oasi1.jpg`, `oasi2.jpg`, ...) e in `js/configurazione.js` cambia la riga `const SFONDO_OASI='oasi1.jpg';` con il nome del file da usare.

**Video del treno** – metti il tuo mp4 orizzontale in `assets/train/` con il nome `treno.mp4` (o cambia `TRENO_VIDEO`), poi in cima a `js/treno.js` scrivi `const TRENO_MODO='video';`. Per tornare all'animazione dalla foto scrivi `'animazione'`. Si regolano anche `DISSOLVENZA_VIDEO` (secondi di sfumatura tra fine e inizio) e `ZOOM_VIDEO` (zoom prima di scendere: 1 = nessuno, 1.5 se nel video si vede la cornice del finestrino). Se il video non si trova o non parte, il sito usa da solo l'animazione. Il treno che rallenta e si ferma rallenta anche il video.

**Creature** – in `assets/mostrini/`, PNG con sfondo trasparente, numerati di seguito senza buchi:

- `mostro1.png`, `mostro2.png`, ... batuffolini che saltellano
- `trian1.png`, `trian2.png`, ... triangolini che camminano
- `fatina1.png`, `fatina2.png`, ... fatine che volano

Il sito li trova da solo. In `js/creature.js` ci sono le tabelle (`MOSTRI_DATI`, `TRIAN_DATI`, `FATINE_DATI`) con `sz` (grandezza), `hip` (da che altezza partono le gambe), `xc` (dove si dividono le gambe), `dir` (direzione dei triangolini). Per vedere le linee guida delle gambe apri il sito con `#regola` in fondo all'indirizzo (le due linee verdi su ogni creatura).

**Fatine con più disegni (ali che si muovono)** – oltre a `fatina2.png` aggiungi `fatina2_2.png`, `fatina2_3.png`, `fatina2_4.png`, ... (stessa tela, corpo nello stesso punto, cambiano solo ali/braccia/gambe). Vengono mostrati avanti e indietro (1, 2, 3, 4, 3, 2...) con dissolvenza. In `FATINA_BASE` (o in `FATINE_DATI` per una sola fatina) si regolano `fps` (quanti disegni al secondo) e `blend` (0 = cambio netto, 1 = sempre in dissolvenza).

**Rami e foglie** – in `assets/rami/` metti `ramo1.png`, `ramo1_2.png` … `ramo1_6.png` e `foglie1.png`, `foglie1_2.png` … `foglie1_6.png` (stessa tela per rami e foglie, così si sovrappongono esattamente). Compaiono in alto a destra e, specchiati, in alto a sinistra, scendendo dall'alto quando arrivi nell'oasi. I disegni vanno in ciclo (1, 2, 3, 4, 5, 6, 1, 2...) con dissolvenza, mai avanti e indietro. In cima a `js/rami.js` si regolano `RAMI_LARGHEZZA` (grandezza), `RAMI_FPS` (velocità), `RAMI_BLEND` (dissolvenza) e `RAMI_SFASAMENTO_SX` (ritardo del lato sinistro).

**Disegni a livelli** (si dispiegano come carta) – PNG in `assets/disegni/` e una riga in `MY_LAYERS` (`js/configurazione.js`):

```js
{src:'assets/disegni/fiore.png', x:.3, y:.9, hh:.3, depth:40, dl:.4},
```

**Una nuova sezione** – copia uno dei file in `js/sezioni/`, cambia i dati e aggiungi la sua riga `<script>` in `index.html` prima di `interfaccia.js`.

## Cose da ritoccare facilmente

| Cosa | Dove |
| --- | --- |
| grandezza e durata delle onde | `js/onde.js`, riga con `f=g*.133*s` (raggio) e `exp(-g*1.1)` (dissolvenza) |
| onda del click | `js/puntatore.js`, il numero in `ripple(mu[0],mu[1],1.0)` |
| durata dissolvenza treno/oasi e zoom | `js/principale.js`, funzione `TS` (i secondi) |
| altezza delle fatine, profondità | `js/creature.js`, funzione `drawC`, riga con `if(c.type==='wing')` |
| velocità del paesaggio dal treno | `js/principale.js`, `scr+=dt*T.sp*70` (70 = velocità; vale per l'animazione, non per il video) |
| scegliere video o animazione | `js/treno.js`, in cima (`TRENO_MODO`) |

## Pubblicare

1. Su GitHub apri il repository e clicca *Add file → Upload files*; trascina TUTTO il contenuto della cartella decompressa (anche `css`, `js`, `assets`, `.nojekyll`) e conferma con *Commit changes*. I file con lo stesso nome vengono sostituiti.
2. Aspetta uno o due minuti e ricarica il sito (Ctrl+Maiusc+R).

Se il sito mostra un messaggio sui file mancanti, nel repository mancano le cartelle `css`, `js` o `assets`. Per capire cosa non si carica: F12 → scheda *Console*.

## Provarlo sul tuo computer

Non aprire `index.html` con un doppio clic: i browser bloccano le immagini. Apri un terminale nella cartella e scrivi `python3 -m http.server`, poi vai su `http://localhost:8000`. Oppure prova direttamente online dopo averlo caricato.

## Crediti

La foto del finestrino del treno è di @khvost.art: per la pubblicazione serve il permesso dell'artista oppure va sostituita con una foto propria.
