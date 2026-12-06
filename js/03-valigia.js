// Traccia 03 · La valigia
// La consegna è nel README, alla voce "03 · La valigia".

/*
  STEPS
  1 - prima si definisce il costo del biglietto
  2 - poi passiamo alla verifica del peso della valigia
  3 - poi si calcola l'aggiunta di 20 se supera un certo peso
  4 - poi il totale del prezzo del biglietto
*/

// # Fase di preparazione
const prezzoBaseBiglietto = 36;

// # Fase di raccolta dati
const pesoValigia = parseInt(prompt("quanto pesa la valigia?"));


// # Fase di elaborazione
let costoTotale = prezzoBaseBiglietto;
if (pesoValigia > 23) {
  costoTotale = prezzoBaseBiglietto + 20;
}

// # Fase di output

console.log(`il prezzo del biglietto: ${costoTotale}`);