/* =====================================================================
   CONFIGURAZIONE – qui scegli le immagini principali e aggiungi i tuoi disegni
   ===================================================================== */

/* SFONDO DELL’OASI – scrivi il NOME del file da usare, preso dalla cartella assets/oasi/
   (oasi1.jpg, oasi2.jpg, oasi3.jpg…). Per provare un altro sfondo cambia solo questa riga,
   per esempio  const SFONDO_OASI='oasi2.jpg';  poi salva e ricarica il sito. */
const SFONDO_OASI='oasi2.jpg';

/* Immagini principali (i percorsi partono dalla cartella del sito). */
const IMG={
  train :'assets/train/finestrino.jpeg',              // la foto del finestrino (cornice compresa)
  rib   :'assets/train/paesaggio-scorrevole.jpg',     // il paesaggio che scorre (ricavato dalla foto)
  hi    :'assets/train/vetro-riflessi.jpg',           // graffi e riflessi sul vetro (restano fissi)
  mask  :'assets/train/maschera-vetro.png',           // forma del vetro
  garden:'assets/oasi/'+SFONDO_OASI                // sfondo dell’oasi (scelto qui sopra con SFONDO_OASI)
};

/* I TUOI DISEGNI A LIVELLI: si dispiegano come carta sopra lo sfondo dell’oasi.
   Una riga per ognuno, per esempio:
     {src:'assets/disegni/fiore.png', x:.3, y:.9, hh:.3, depth:40, dl:.4},
   x, y  = punto di appoggio in basso al centro (0–1 della pagina)
   w     = larghezza (0–1 della larghezza)  oppure  hh = altezza (0–1 dell’altezza)
   depth = profondità: 4 molto lontano … 80 molto vicino (si muove di più col mouse)
   dl    = ritardo in secondi prima che si dispieghi */
const MY_LAYERS=[
];
