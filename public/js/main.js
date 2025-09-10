// FRONT-END (CLIENT) JAVASCRIPT HERE

var guesses = 0;
const secretNumber = Math.floor(Math.random() * 10) + 1;
var isCorrect = false;

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()
  
  const input = document.querySelector( "#yourguess" ),
        json = { "your guess": input.value },
        body = JSON.stringify( json )

  const response = await fetch( "/submit", {
    method:"POST",
    body
  })

  const text = await response.text()
  guesses += 1;
  if (text == secretNumber) {
    isCorrect = true;
  }
  else {
    isCorrect = false;
  }

  updateTable(guesses, text, isCorrect);
  document.getElementById("form").reset();

  console.log( "text:", text )
}

window.onload = function() {
   const button = document.querySelector("button");
  button.onclick = submit;
}

function updateTable(guesses, userGuess, isCorrect) {

  var table = document.getElementById("table");
  var row = table.insertRow(guesses);
  var guessesCell = row.insertCell(0);
  var userGuessCell = row.insertCell(1)
  var isCorrectCell = row.insertCell(2);
  guessesCell.innerHTML = guesses;
  userGuessCell.innerHTML = userGuess;
  isCorrectCell.innerHTML = isCorrect;

}