/* REGISTRO DELLE SEZIONI – ogni sezione (scrittura, specchio, arte, viaggi, fusione…) vive in un suo file
   dentro js/sezioni/ e si "registra" qui. Per aggiungerne una nuova: copia un file di sezione, cambia i dati
   e aggiungi la sua riga script in index.html (prima di interfaccia.js).
   Campi: id, order (posizione nell’elenco delle fermate), name{it,en}, icon, pos [x%,y%] (dove sta l’icona
   nell’oasi), text{it,en} e chips{it,en} (finestra semplice), enabled:false (fermata spenta),
   oppure open/close/draw/onLang per sezioni speciali (come l’albero di carta). */
const SECTIONS=[];
function registraSezione(s){SECTIONS.push(s);SECTIONS.sort((a,b)=>a.order-b.order)}
const sezione=id=>SECTIONS.find(s=>s.id===id);
