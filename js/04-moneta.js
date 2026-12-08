// Traccia 04 · Testa o croce
// La consegna è nel README, alla voce "04 · Testa o croce".

/*
  STEPS
  1 - prima creo una variabile valoreCasuale tra 0 e 1
  2 - poi gli do una condizione se è miore di 0.5
  3 - stampa testa
  4 - altrimenti stampa croce
*/

// # Fase di preparazione
const valoreCasuale = Math.random()

// # Fase di raccolta dati


// # Fase di elaborazione
let risultato = 0;
if (valoreCasuale < 0.5) {
  risultato = "testa";
} else {
  risultato = "croce";
};

// # Fase di output

console.log(risultato);