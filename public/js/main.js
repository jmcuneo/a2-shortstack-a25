// FRONT-END (CLIENT) JAVASCRIPT HERE

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()
  const input1 = document.querySelector( "#movieName" )
  const input2 = document.querySelector( "#releaseYear" )
  const input3 = document.querySelector( "#starRating" )
  const input4 = document.querySelector( "#review" ),
        json = {"movieName": input1.value, "releaseYear": input2.value, "numStars": input3.value, "review": input4.value, "ranking": 1},
        body = JSON.stringify( json )
  const response = await fetch( "/submit", {
    method:"POST",
    body 
  }).then(function(response) {return response.json();})
  .then(function(json){
    const star = "&#9733;";
    const noStar = "&#9734";
    const oldTable = document.getElementById("displayData");
    oldTable.remove();
    //create new table. yes this is probably the least efficient way, but nothing else worked so...
    let table = document.createElement("table");
    table.setAttribute("id", "displayData")
    let headRow = table.insertRow();
    const head1 = headRow.insertCell();
    head1.innerText = "Movie Name";
    const head2 = headRow.insertCell();
    head2.innerText = "Release Date";
    const head3 = headRow.insertCell();
    head3.innerText = "Rating";
    const head4 = headRow.insertCell();
    head4.innerText = "Review";
    const head5 = headRow.insertCell();
    head5.innerText = "Ranking";

    //for each json item, put all the objects in their own cell
    json.forEach( item => {
      const row = table.insertRow();
      const name = row.insertCell();
      name.innerText = item.movieName;
      const year = row.insertCell();
      year.innerText = item.releaseYear;
      const stars = row.insertCell();
      let starPics = "";
      for (let i = 0; i < item.numStars; i++){
          starPics = starPics + star;
      }
      for (let j = 0; j < (10 - item.numStars); j++){
          starPics = starPics + noStar;
      }
      stars.innerHTML = starPics;
      const review = row.insertCell();
      review.innerText = item.review;
      const ranking = row.insertCell();
      ranking.innerText = item.ranking;
    })
    document.getElementById("middle").appendChild(table);
    document.getElementById("myForm").reset()
  })
}

const remove = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()
  const input1 = document.querySelector( "#movieName" )
  const input2 = document.querySelector( "#releaseYear" ),
    json = {"movieName": input1.value, "releaseYear": input2.value},
        body = JSON.stringify( json )
  const response = await fetch( "/delete", {
    method:"POST",
    body 
  }).then(function(response) {return response.json();})
  .then(function(json){
    const star = "&#9733;";
    const noStar = "&#9734";
    const oldTable = document.getElementById("displayData");
    oldTable.remove();
    //create new table. yes this is probably the least efficient way, but nothing else worked so...
    let table = document.createElement("table");
    table.setAttribute("id", "displayData")
    let headRow = table.insertRow();
    const head1 = headRow.insertCell();
    head1.innerText = "Movie Name";
    const head2 = headRow.insertCell();
    head2.innerText = "Release Date";
    const head3 = headRow.insertCell();
    head3.innerText = "Rating";
    const head4 = headRow.insertCell();
    head4.innerText = "Review";
    const head5 = headRow.insertCell();
    head5.innerText = "Ranking";

    //for each json item, put all the objects in their own cell
    json.forEach( item => {
      const row = table.insertRow();
      const name = row.insertCell();
      name.innerText = item.movieName;
      const year = row.insertCell();
      year.innerText = item.releaseYear;
      const stars = row.insertCell();
      let starPics = "";
      for (let i = 0; i < item.numStars; i++){
          starPics = starPics + star;
      }
      for (let j = 0; j < (10 - item.numStars); j++){
          starPics = starPics + noStar;
      }
      stars.innerHTML = starPics;
      const review = row.insertCell();
      review.innerText = item.review;
      const ranking = row.insertCell();
      ranking.innerText = item.ranking;
    })
    document.getElementById("middle").appendChild(table);
    document.getElementById("myForm").reset()
  })
}
window.onload = function() {
    const button = document.querySelector("#submitEntry");
    const button2 = document.querySelector("#deleteButton")
    button.onclick = submit;
    button2.onclick = remove;
}