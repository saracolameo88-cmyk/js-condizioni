// Traccia 02 · Il conto alla romana
// La consegna è nel README, alla voce "02 · Il conto alla romana".

/*
  STEPS
  1 - prima chiedo il costo totale
  2 - poi chiedo quante persono sono
  3 - poi aggiungo 10 euro di mancia
  4 - e divido il costo totale + la mancia per il numero di persone
  5 - infine comunico quanto è il prezzo 
*/

// # Fase di preparazione
const mancia = 10;

// # Fase di raccolta dati
const contoTotale = parseInt(prompt("quanto è il totale della cena?"));
const personeTotali = parseInt(prompt("quante persone sono?"));


// # Fase di elaborazione
const calcoloDellaSpesa = (contoTotale + mancia) / personeTotali;

// # Fase di output
alert(`il conto a persona vine: ${calcoloDellaSpesa.toFixed(2)} euro`);
