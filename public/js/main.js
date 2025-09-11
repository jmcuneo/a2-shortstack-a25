// FRONT-END (CLIENT) JAVASCRIPT HERE

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()

  // const input = document.querySelector( "#yourname" ),
  //       json = { yourname: input.value },
  //       body = JSON.stringify( json )
  const item = document.querySelector("#item").value.trim()
  const category = document.querySelector("#category").value.trim()
  const expirationDate = document.querySelector("#expirationDate").value

  if (!item || !category || !expirationDate) {
    alert("ERROR: please fill in all fields")
    return
  }

  const json = { item, category, expirationDate }
  const body = JSON.stringify(json)

  const response = await fetch( "/submit", {
    method:"POST",
    body 
  })

  // const text = await response.text()

  // console.log( "text:", text )

  const data = await response.json()
  updateTable(data)
}

const updateTable = function(data) {
  const tableBody = document.querySelector("#groceryListTable tbody")
  tableBody.innerHTML = "" // clear current rows

  data.forEach(entry => {
    const row = document.createElement("tr")

    row.innerHTML = `
    <td>${entry.item}</td>
    <td>${entry.category}</td>
    <td>${entry.expirationDate}</td>
    <td>${entry.daysUntilExpiration} day(s) </td>
    `

    tableBody.appendChild(row)

  })
}

window.onload = function() {
   const form = document.querySelector("#groceryForm");
  form.onsubmit = submit;
}