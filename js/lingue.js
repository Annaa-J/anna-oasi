/* LINGUE – testi generali del sito (italiano / inglese).
   I testi di ogni sezione sono nel file della sezione, dentro js/sezioni/. */
let lang='it';
const TX={
  it:{h:'',sub:'Dove scendi?',oasi:'L’oasi',back:'Risali sul treno',close:'Chiudi',
      say:'Viaggiare è ascoltare senza giudicare: le persone sono la cosa più bella da scoprire.'},
  en:{h:'',sub:'Where do you get off?',oasi:'The oasis',back:'Back on the train',close:'Close',
      say:'Travelling is listening without judging: people are the most wonderful thing to discover.'}
};
const tr=k=>TX[lang][k];
