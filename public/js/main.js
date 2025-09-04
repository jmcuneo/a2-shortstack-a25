// FRONT-END (CLIENT) JAVASCRIPT HERE

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()
  
  const date = document.querySelector( "#eventDate" ),
        thing = document.querySelector( "#eventThing" ),
        json = { date: date.value, thing: thing.value, done: false },
        body = JSON.stringify( json )

  const response = await fetch( "/submit", {
    method:"POST",
    body 
  })

  const text = await response.text()
  console.log( "text:", text )

  const table = document.querySelector("#todoTable")
  const data = JSON.parse(text)
  table.innerHTML = `<tr>
        <th>Due Date</th>
        <th>Done</th>
        <th>Days Remaining</th>
        <th>Thing</th>
        <th>Delete</th>
      </tr>`
  for( let item of data ) {
    const row = document.createElement("tr")
    row.innerHTML = `<td>${item.date}</td>
                     <td><input type="checkbox" ${item.done ? "checked" : ""} disabled></td>
                     <td>${item.dayRemaining}</td>
                     <td>${item.thing}</td>
                     <td><button onclick="deleteItem(${item.id})">Delete</button></td>`
    table.appendChild(row)
  }
}

window.onload = function() {
   const button = document.querySelector("button");
  button.onclick = submit;
}