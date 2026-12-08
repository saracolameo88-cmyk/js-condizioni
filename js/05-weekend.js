// Traccia 05 · Che giorno è?
// La consegna è nel README, alla voce "05 · Che giorno è?".

/*
  STEPS
  1 - prima preparo la domanda "che giorno della settimana è oggi?"
  2 - dopo aver preparato la domanda, raccogli la risposta dell’utente;
  3 - crivi che il programma confronta la risposta con sabato e domenica;
  4 - alla fine mostra il messaggio con alert
  5 - E scrivi i messaggi esatti: Buon weekend! oppure Buon lavoro.
*/
// # Fase di preparazione


// # Fase di raccolta dati

const rispostaGiorno = prompt("che giorno della settimana è oggi?");
// # Fase di elaborazione
let messaggioDiRisposta = "Buon weekend!";
if (rispostaGiorno === "sabato" || rispostaGiorno === "domenica") {
  console.log(rispostaGiorno, typeof rispostaGiorno);
} else {
  messaggioDiRisposta = "Buon lavoro";
}

// # Fase di output
alert(`${messaggioDiRisposta}`);
