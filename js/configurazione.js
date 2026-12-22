/* =====================================================================
   CONFIGURAZIONE – qui scegli le immagini principali e aggiungi i tuoi disegni
   ===================================================================== */

/* Immagini principali (i percorsi partono dalla cartella del sito). */
const IMG={
  train :'assets/train/finestrino.jpeg',              // la foto del finestrino (cornice compresa)
  rib   :'assets/train/paesaggio-scorrevole.jpg',     // il paesaggio che scorre (ricavato dalla foto)
  hi    :'assets/train/vetro-riflessi.jpg',           // graffi e riflessi sul vetro (restano fissi)
  mask  :'assets/train/maschera-vetro.png',           // forma del vetro
  garden:'assets/oasi/sfondo-giardino.jpg'            // sfondo dell’oasi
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
