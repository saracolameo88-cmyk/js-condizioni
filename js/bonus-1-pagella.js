// Bonus 1 · La pagella
// La consegna è nel README, alla voce "Bonus 1 · La pagella".

/*
  STEPS
  1 - il programma chiede con il prompt il voto "Inserisci qui il tuo voto"
  2 - poi controlla se il dato inserito e valido se i dati sono >= 11 oppure <=0 oppure non sono numeri
  3 - il programma risponde "Voto non valido"
  4 - se invece il voto inserito è minore di 6 il programma risponde "Insufficiente"
  5 - se il voto è === a 6 oppure ===7 programma risponde "Sufficiente"
  6 - se il voto è === a 8 oppure ===9 programma risponde "Buono"
  7 - altrimeti è  "Ottimo"
*/

// # Fase di preparazione
let risposta = "";

// # Fase di raccolta dati
const richiestaVoto = parseInt(prompt("inserisci il voto"));
console.log(typeof richiestaVoto);

// # Fase di elaborazione
if (isNaN(richiestaVoto) || richiestaVoto >= 11 || richiestaVoto <= 0) {
  risposta = "Voto non valido";
} else if (richiestaVoto < 6) {
  risposta = "Insufficiente";
} else if (richiestaVoto === 6 || richiestaVoto === 7) {
  risposta = "Sufficiente";
} else if (richiestaVoto === 8 || richiestaVoto === 9) {
  risposta = "Buono";
} else {
  risposta = "Ottimo";
};

// # Fase di output

alert(risposta);