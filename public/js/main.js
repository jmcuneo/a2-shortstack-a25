// FRONT-END (CLIENT) JAVASCRIPT HERE

let id = 3;

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()

  /*
  
  const input = document.querySelector( "#yourname" ),
        json = { yourname: input.value },
        body = JSON.stringify( json )

  */

  const body = JSON.stringify({
    id: id++,
    title: document.querySelector("#title").value,
    description: document.querySelector("#description").value,
    date: document.querySelector("#date").value,
  })

  const response = await fetch( "/submit", {
    method:"POST",
    body 
  })

  const text = await response.text()
  document.querySelectorAll("input").forEach((element) => {
    element.value = "";
  })

  document.querySelector("textarea").value = ""

  console.log( "text:", text )
  updateTable();
}

const updateTable = async function(){
  const response = await fetch ("/data", {
    method: "GET",
  })

  const text = await response.text();
  const parsedData = JSON.parse(text);
  let tableHTML = '';
  parsedData.forEach(element => {
    tableHTML += `
      <tr>
        <td>${element.title}</td>
        <td>${element.description}</td>
        <td>${element.date}</td>
        <td>${element.urgency}</td>
        <td><button onclick="deleteByID(${element.id})">Delete</button>
      </tr>
    `
  });

  document.querySelector("#results-table").innerHTML = `
    <tr>
      <th>Title</th>
      <th>Description</th>
      <th>Due Date</th>
      <th>Urgency</th>
      <th>Actions</th>
    </tr>
    ${tableHTML}
  `
}

const deleteByID = async function(delID){
  const body = JSON.stringify({id: delID})

  const response = await fetch( `/data`, {
    method:"DELETE",
    body
  }).then(updateTable)

}


window.onload = function() {
  const button = document.querySelector("#submit-button");
  button.onclick = submit;

  updateTable();
}

