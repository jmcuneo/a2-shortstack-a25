// FRONT-END (CLIENT) JAVASCRIPT HERE

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()
  
  const nameinput = document.querySelector( "#name")
  const bookinput = document.querySelector( "#btitle")
  const checkedinput = document.querySelector( "#checkeddate")
  const returninput = document.querySelector( "#returndate")

  json = { 
    name: nameinput.value, 
    btitle: bookinput.value, 
    checkeddate: checkedinput.value, 
    returndate: returninput.value },
    
  body = JSON.stringify( json )

  const response = await fetch( "/submit", {
    method:"POST",
    body,
  })

  const text = await response.json()

  await updateTable()
  
  console.log( "text:", text )
}

window.onload = function() {
   const button = document.querySelector("button")
  button.onclick = submit;

  updateTable()
}


//This function keeps the table up to date with appdata
async function updateTable() {
  const response = await fetch("/getdata")
  const data = await response.json()

  const tableBody = document.getElementById("LibraryTable")
  //clears the table body
  tableBody.innerHTML = ""

  data.forEach((entry, index) => {
    const newRow = document.createElement("tr")

    const namecell = document.createElement("td")
    namecell.textContent = entry.name

    const bookcell = document.createElement("td")
    bookcell.textContent = entry.btitle

    const checkedcell = document.createElement("td")
    checkedcell.textContent = entry.checkeddate

    const returncell = document.createElement("td")
    returncell.textContent = entry.returndate

    const dayscell = document.createElement("td")
    //makes sure they all have dates
    if(entry.dayscheckedout != null) {
        if (isNaN(entry.dayscheckedout) == true) {
        dayscell.textContent = "Book has not been returned."
      } else if (entry.dayscheckedout < 0) {
        dayscell.textContent = "The book has time traveled."
      } else {
        dayscell.textContent = entry.dayscheckedout
      }
    } else {
      const checkedout = new Date(entry.checkeddate)
      const returned = new Date(entry.returndate)
      
      const subtractdates = returned - checkedout
      const countdays = subtractdates / (1000 * 60 * 60 * 24)

      if (isNaN(countdays) == true) {
        dayscell.textContent = "Book has not been returned."
      } else if (countdays < 0) {
        dayscell.textContent = "The book has time traveled."
      } else {
        dayscell.textContent = countdays
      }
    }

    const deletecell = document.createElement("td")
    const deleteButton = document.createElement("button")
    deleteButton.textContent = "Delete"
    deleteButton.onclick = async function() {
      await fetch("/delete", {
        method: "POST",
        body: JSON.stringify({index})
      })
      updateTable()
    }
    deletecell.appendChild(deleteButton)


    newRow.appendChild(namecell);
    newRow.appendChild(bookcell);
    newRow.appendChild(checkedcell);
    newRow.appendChild(returncell);
    newRow.appendChild(dayscell);
    newRow.appendChild(deletecell);
    tableBody.appendChild(newRow);

  })

}