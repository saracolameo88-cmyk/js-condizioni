// Traccia 07 · Le montagne russe
// La consegna è nel README, alla voce "07 · Le montagne russe".

/*
  STEPS
  1 - allora il programma deve fare due domande con il prompt
  2 - deve poi raccogliere le risposte ovvero i dati e mandarle al sistema di confronto
  3 - il sistema di confroto controlla i dati e fa due confronti
  4 - il programma prima confronta se uno dei dati manca e che non siano numeri
  5 - e risponde con Dati non validi
  6 - poi invece se i dati ci sono fa il confronto se l'altezza e gli anni non sono minori di 140 cm e 14 anni
  7 - il programma risponde Puoi salire!
  8 - altrimenti
  9 - il programma risponde Mi dispiace, non puoi salire

*/

// # Fase di preparazione
let altezzaMinima = 140;
let etaMinima = 14;
let risposta = " ";
// # Fase di raccolta dati
const richiestaAltezza = parseInt(prompt('Quanto sei alto/a?'));
const richiestaEta = parseInt(prompt('Quant anni hai?'));
console.log(typeof richiestaAltezza, typeof richiestaEta);

// # Fase di elaborazione
if (isNaN(richiestaAltezza) || isNaN(richiestaEta)) {
  risposta = "Dati non validi";
} else if (richiestaAltezza < 140 || richiestaEta < 14) {
  risposta = "Mi dispiace, non puoi salire";
} else {
  risposta = "Puoi salire!"
};
// # Fase di output

alert(risposta);