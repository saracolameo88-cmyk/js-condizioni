// Traccia 06 · Il login
// La consegna è nel README, alla voce "06 · Il login".

/*
  STEPS
  1 - prima deve chiedere lo lo username
  2 - poi deve chiedere la password
  4 - i due dati vengono confrontati per vedere se sono esattamente uguali
  5 - infine fa usciure l'alert con la risposta Login effettuato solo se tutti i dati sono corretti
  6 - altrimenti se solo uno dei due non è corretto farà uscire Credenziali errate
*/

// # Fase di preparazione
const nome = "admin";
const idAccesso = "1234";
let accessoLogin = "Login effettuato";

// # Fase di raccolta dati
const userName = prompt("inserisci il tuo username");
const passWord = prompt("inserisci la password");

// # Fase di elaborazione

if (userName === nome && passWord === idAccesso) {
  console.log(accessoLogin);
} else {
  accessoLogin = "Credenziali errate";
}

// # Fase di output

alert(`${accessoLogin}`);