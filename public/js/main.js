// FRONT-END (CLIENT) JAVASCRIPT HERE

const renderTable = function(data) {
  const table = document.querySelector("#todoTable")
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
                     <td><input type="checkbox" ${item.done ? "checked" : ""} onchange="doneThing(${item.id}, this.checked)"></td>
                     <td>${item.dayRemaining}</td>
                     <td>${item.thing}</td>
                     <td><button onclick="deleteItem(${item.id})">Delete</button></td>`
    table.appendChild(row)
  }
}

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()
  
  const date = document.querySelector( "#eventDate" ),
        thing = document.querySelector( "#eventThing" )

  if ( date.value === "" || thing.value === "" ) {
    alert( "Please fill in both fields." )
    return
  }
  const json = { date: date.value, thing: thing.value, done: false },
        body = JSON.stringify( json ),
        form = document.querySelector("form")

  const response = await fetch( "/submit", {
    method:"POST",
    body 
  })

  const text = await response.text()
  console.log( "text:", text )

  
  form.reset()

  const data = JSON.parse(text)
  renderTable(data)
}



const deleteItem = async function(id) {
  const json = { id: id },
        body = JSON.stringify( json )

  const response = await fetch( "/delete", {
    method:"DELETE",
    body 
  })

  const text = await response.text()
  console.log( "text:", text )

  const data = JSON.parse(text)
  renderTable(data)
}

const doneThing = async function(id) {

  const response = await fetch( `/done/${id}`, {
    method:"PUT",
  })

  const text = await response.text()
  console.log( "text:", text )

  const data = JSON.parse(text)
  renderTable(data)
}

window.onload = function() {
   const button = document.querySelector("#submitData");
  button.onclick = submit;
}