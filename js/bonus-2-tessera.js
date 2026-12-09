// Bonus 2 · La tessera fedeltà
// La consegna è nel README, alla voce "Bonus 2 · La tessera fedeltà".

/*
  STEPS
  1 - il programma chiede il prezzo del prodotto (senza decimali) e poi se ha la tessera fedeltà
  2 - se la risposta e si allora applica lo sconto del 10% al prezzo del prodotto (quindi fa un calcolo)
  3 - e risponde quanto è il prezzo da pagare con lo sconto applicato e con i 2 decimali (centesimi)
  4 - se invece la risposta è diversa da si il programma risponde quanto è il prezzo con i 2 decimali (centesimi) ma senza sconto
*/

// # Fase di preparazione
let risposta = " ";
let sconto = 10;
let prezzoSenzaSconto = 0;
let prezzoDaPagare = 0;

// # Fase di raccolta dati
let richiestaPrezzo = parseInt(prompt("prezzo del prodotto"));
const richiestaTessera = (prompt("hai la tessera fedeltà?"));
// # Fase di elaborazione
prezzoDaPagare = richiestaPrezzo;
if (richiestaTessera === "si") {
  sconto = (prezzoDaPagare * sconto) / 100;
  prezzoDaPagare = prezzoDaPagare - sconto;
  risposta = ("Prezzo da pagare: " + prezzoDaPagare.toFixed(2) + " €");
} else {
  prezzoSenzaSconto = richiestaPrezzo
  risposta = ("Prezzo da pagare: " + prezzoSenzaSconto.toFixed(2) + " €");
};

// # Fase di output
alert(risposta);
