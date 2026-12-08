// Traccia 09 · Come mi vesto?
// La consegna è nel README, alla voce "09 · Come mi vesto?".

/*
  STEPS
  1 - il programma chiede chiede il dato con una domanda quanti gradi ci sono oggi?
  2 - raccoglie il dato e controlla se il dato non è un numero e restituisce true mostra: Scrivi la temperatura
  3 - una volta passato il controlli c'è il confronto se è almeno 15 gradi mostra Vai leggero
  4 - invece se è minore di 15 gradi il programma chiede un altro dato: piove?
  5 - se la risposta è si il programma mostra Metti l'impermeabile
  6 - altrimenti mostra metto Metti la giacca
  7 - infine ci sarà l'aler che risponde all'utente.
*/

// # Fase di preparazione
let risposta = " ";
let domandaPioggia = " ";

// # Fase di raccolta dati
const richiestaTemperatura = parseInt(prompt('quanti gradi ci sono oggi?'));
console.log(typeof richiestaTemperatura);

// # Fase di elaborazione
if (isNaN(richiestaTemperatura)) {
  risposta = "Scrivi la temperatura";
} else if (richiestaTemperatura >= 15) {
  risposta = "Vai leggero";
} else if (richiestaTemperatura < 15) {
  domandaPioggia = prompt("piove?");
  if (domandaPioggia === "si") {
    risposta = "Metti l'impermeabile";
  } else {
    risposta = "Metti la giacca";
  }
};
// # Fase di output

alert(risposta);
