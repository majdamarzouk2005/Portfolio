var note;
// vérifie une question (numero va de 1 à 10)
function verifier(numero) {
  var question = document.getElementById("q" + numero);

  // "r" + numero est l'id de la bonne réponse
  if (document.getElementById("r" + numero).checked) {
    note = note + 1;
    question.style.border = "2px solid green";//la bordure devient verte si la reponse est correcte
  } else {
    question.style.border = "2px solid red"; //la bordure devient red si la reponse est fausse
  }
}
// appelée quand on clique sur le bouton
function corriger() {
  note = 0;
  for (var i = 1; i <= 10; i++) {
    verifier(i);
  }
  alert("Ta note : " + note + " / 10");
}