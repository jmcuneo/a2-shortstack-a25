// FRONT-END (CLIENT) JAVASCRIPT HERE

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()
  
  const json = { record: document.getElementById("recordType").value, year: document.getElementById("year").value, holder: document.getElementById("name").value },
        body = JSON.stringify( json )

  const response = await fetch( "/submit", {
    method:"POST",
    body 
  })

  const text = await response.text()
  console.log( "text:", text )
  checkRecords()
}

const expunge = async function(record, holder, year) {



  const json = { record, holder, year: Number(year) }
  const body = JSON.stringify(json)

  try {
    const response = await fetch("/expunge", {
      method: "POST",
      body
    })

    const text = await response.text()
    console.log("Expunge response:", text)

    // refresh the displayed lists
    checkRecords()
  } catch (err) {
    console.error("Error expunging record:", err)
  }
}

window.onload = function() {
   document.querySelector("form").addEventListener("submit", submit)
   document.querySelector("#expungeButton").addEventListener("click", () => {
    expunge(
      document.getElementById("recordType").value,
      document.getElementById("name").value,
      document.getElementById("year").value
    )
   })
}

async function checkRecords() {
  try {
    const response = await fetch("/data")
    const data = await response.json()

    document.getElementById("pacmanEnt").innerHTML = ""
    document.getElementById("galagaEnt").innerHTML = ""
    document.getElementById("snakeEnt").innerHTML = ""

    data.forEach(record => {
      const newRecord = document.createElement("li")
      const br = document.createElement("br")
      newRecord.textContent = `${record.holder}, ${record.year}`

      if (record.currentlyHeld) {
        newRecord.style.fontWeight = "bold"
        newRecord.style.color = "#0ee60aff"
      }

      if (record.record === "pacman") {
        document.getElementById("pacmanEnt").appendChild(br)
        document.getElementById("pacmanEnt").appendChild(newRecord)
      } else if (record.record === "galaga") {
        document.getElementById("galagaEnt").appendChild(br)
        document.getElementById("galagaEnt").appendChild(newRecord)
      } else if (record.record === "snake") {
        document.getElementById("snakeEnt").appendChild(br)
        document.getElementById("snakeEnt").appendChild(newRecord)
      }
    });
  } catch (err) {
    console.error("Error fetchign data:", err)
  }
}

window.addEventListener("DOMContentLoaded", checkRecords)