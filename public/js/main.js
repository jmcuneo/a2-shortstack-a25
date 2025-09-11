// FRONT-END (CLIENT) JAVASCRIPT HERE

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault();
  // get form fields
  const name = document.querySelector( "#name" );
  const prog_lang = document.querySelector( "#prog-lang" );
  const yrs_experience = document.querySelector( "#yrs-of-exp" );
  // parse into json
  json = { 
    name: name.value,
    programming_language: prog_lang.value,
    years_of_experience: yrs_experience.value 
  };
  body = JSON.stringify( json );
  
  // request POST to server
  const response = await fetch( "/submit", {
    method:"POST",
    headers: { "Content-Type": "application/json" },
    body 
  });

  // handle response
  const text = await response.text();
  popupConfirmation(text);
  console.log( "text:", text );
}

/**
 * Maps the form Submission to the html button element.
 */
window.onload = function() {
   const button = document.querySelector("form");
  button.onsubmit = submit;
}

/**
 * Displays a pop-up window with the results from the submitted employee application. 
 * @param {The message to display on the pop-up} message 
 */
const popupConfirmation = function(message) {
  popup = window.open("", null, "height=120, width=75, status=yes, toolbar=no, menubar=no, location=no");
  popup.document.write(`
    <h3>${message}</h3>
    <button onclick="window.close()">Ok</button>  
  `);
}

/**
 * Creates a table to view from the server data on employee applicants. The table
 * is toggled to be viewed or not by pushing the button. 
 */
const toggleViewableApplicantData = async function() {
  // get elements
  const applicant_container = document.getElementById("applicant-container");
  const existingTable = document.getElementById("applicant-query");
  // check for existing table
  if (existingTable === null) {
    // no table; create one starting with a response format
    const response = await fetch("/data", {
      method: "GET",
      headers: { "Accept": "application/json" }
    });
    // handle server err
    if (!response.ok) {
      console.error("Server error:", response.status);
      return;
    }

    // retrieve server data
    const data = await response.json();
    // create a table with specific id and CSS
    const table = document.createElement("table");
    table.id = "applicant-query";
    table.style.margin = "1em";
    table.border = "1";

    // create a table header
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");
    Object.keys(data[0]).forEach(key => {
      const th = document.createElement("th");
      th.textContent = key;
      headerRow.appendChild(th);
    });
    // append header to table 
    thead.appendChild(headerRow);
    table.appendChild(thead);

    // body
    const tbody = document.createElement("tbody");
    data.forEach(applicant => {
      const row = document.createElement("tr");
      Object.values(applicant).forEach(value => {
        const td = document.createElement("td");
        td.textContent = value;
        row.appendChild(td);
      });
      tbody.appendChild(row);
    });

    table.appendChild(tbody);
    // add new table to given container 
    applicant_container.append(table);
  }
  else {
    existingTable.remove();
  }
};
