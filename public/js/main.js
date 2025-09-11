// FRONT-END (CLIENT) JAVASCRIPT HERE

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()
  
  const data = {
    yourname: document.querySelector("#yourname").value,
    event: document.querySelector("input[name='event']:checked")?.value || "",
    numAdditional: parseInt(document.querySelector("#numAdditional").value) || 0,
    phoneNumber: document.querySelector("#phoneNumber").value,
    emailAddress: document.querySelector("#emailAddress").value
  }

  const body = JSON.stringify(data)

  const response = await fetch( "/submit", {
    method:"POST",
    body 
  })

  const serverData = await response.json()

  if (response.ok) {
    alert("Success!")
    form.reset()
  } else {
    alert("Something went wrong. Please try again.")
  }
  //const text = await response.text()
  
  //console.log( "text:", text )
}

window.onload = function() {
   const button = document.querySelector("button");
  button.onclick = submit;
}