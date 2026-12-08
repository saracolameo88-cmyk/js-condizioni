// Traccia 08 · Il parcheggio
// La consegna è nel README, alla voce "08 · Il parcheggio".

/*
  STEPS
  1 - il programma deve raccogliere i dati chiedendo: quante ore si ferma la macchina?
  2 - raccoglie i dato e lo manda al motore che lo controlla e lo confronta
  3 - quindi prima controlla se il dato non è numerico oppure se è minore di 1
  4 - se una delle risposte non supera il primo controllo stampa "Scrivi il numero di ore"
  5 - se lo supera confronta il dato: se è minore uguale a 2 ore il programma stampa costa 5 €
  6 - invece se il dato è minore uguale a 5 ore il programma stampa costa 10 €
  7 - altrimenti se il dato è maggiore a 5 ore il programma stampa costa 15 €
*/

// # Fase di preparazione
let risposta = " ";

// # Fase di raccolta dati
const richiestaOre = parseInt(prompt('Quante ore ti fermi?'));
console.log(typeof richiestaOre);

// # Fase di elaborazione
if (isNaN(richiestaOre) || richiestaOre < 1) {
  risposta = "Scrivi il numero di ore";
} else if (richiestaOre <= 2) {
  risposta = "Da pagare: 5 €";
} else if (richiestaOre <= 5) {
  risposta = "Da pagare: 10 €";
} else {
  risposta = "Da pagare: 15 €";
};

// # Fase di output
console.log(risposta);


