// FRONT-END (CLIENT) JAVASCRIPT HERE

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()
  
  const cost = document.querySelector( "#cost" ),
        gallons = document.querySelector( "#gallons" ),
        total_milage = document.querySelector( "#total_milage" ),
        date = new Date().toISOString().split('T')[0],
        json = { cost: cost.value, gallons: gallons.value, total_milage: total_milage.value, date: date },
        body = JSON.stringify( json )

  const response = await fetch( "/submit", {
    method:"POST",
    body 
  })

  const text = await response.text()

  console.log( "Add Data:", text )
  
  window.location.href = "/results.html"
}

window.onload = function() {
   const button = document.querySelector("button");
  button.onclick = submit;
}