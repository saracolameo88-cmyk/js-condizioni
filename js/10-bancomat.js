// Traccia 10 · Il bancomat
// La consegna è nel README, alla voce "10 · Il bancomat".



/*
  STEPS
  1 - il programma chiede il saldo e quanto si vuole ritirare
  2 - raccoglie il dato prima controlla se l'importo è valido quindi se non lo è risponde "Importo non valido"
  3 - se l'importo è valido ma il saldo non basta il programma risponde "Saldo insufficiente"
  4 - se lo è l'alert risponde "Prelievo effettuato. Nuovo saldo: «il nuovo saldo calcolato»"
*/

// # Fase di preparazione
let risposta = "";
let nuovoSaldo = "";
// # Fase di raccolta dati
const domandaSaldoDisponibile = parseInt(prompt('quanto è il tuo saldo?'));
const domandaQuantoRitirare = parseInt(prompt('quanto vuoi ritirare?'));
console.log(typeof domandaSaldoDisponibile, typeof domandaQuantoRitirare);


// # Fase di elaborazione
if (isNaN(domandaQuantoRitirare) || domandaQuantoRitirare <= 0) {
  risposta = "Importo non valido";
} else if (domandaSaldoDisponibile < domandaQuantoRitirare) {
  risposta = "Saldo insufficiente";
} else if (domandaSaldoDisponibile >= domandaQuantoRitirare) {
  nuovoSaldo = domandaSaldoDisponibile - domandaQuantoRitirare;
  risposta = (`Prelievo effettuato. Nuovo saldo: ${nuovoSaldo} €`);
};

// # Fase di output

alert(risposta);