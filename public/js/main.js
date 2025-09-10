// FRONT-END (CLIENT) JAVASCRIPT HERE

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault();
  
  const name = document.querySelector( "#name" );
  const prog_lang = document.querySelector( "#prog-lang" );
  const yrs_experience = document.querySelector( "#yrs-of-exp" );
        json = { 
          name: name.value,
          programming_language: prog_lang.value,
          years_of_experience: yrs_experience.value 
        };
        body = JSON.stringify( json );
  
  const response = await fetch( "/submit", {
    method:"POST",
    headers: { "Content-Type": "application/json" },
    body 
  });

  const text = await response.text();
  console.log( "text:", text );
}

window.onload = function() {
   const button = document.querySelector("form");
  button.onsubmit = submit;
}