// FRONT-END (CLIENT) JAVASCRIPT HERE

let appdata = []

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()
  
  const task = document.querySelector( "#task" )
  const president = document.querySelector("#president")
  const vicePresident = document.querySelector("#vicePresident")
  const treasurer = document.querySelector("#treasurer")
  const secretary = document.querySelector("#secretary")

  const presForm = document.getElementById("presidentTasks");
  const viceForm = document.getElementById("vicePresidentTasks");
  const treForm = document.getElementById("treasurerTasks");
  const secForm = document.getElementById("secretaryTasks");
  json = { 
    "assignee": {
      "president": president.checked,
      "vice president": vicePresident.checked,
      "treasurer": treasurer.checked,
      "secretary": secretary.checked
    },
    "task": task.value,
    "complete": false,
    "partnerTask": false
  }
  body = JSON.stringify( json )

  appdata.push(json)

  const response = await fetch( "/submit", {
    method:"POST",
    body 
  })

  const text = await response.text()


  // Add new task to the appropriate forms
  for (const role in json.assignee) {
    if (json.assignee[role]) {
      const newInput = document.createElement("input");
      newInput.type = "checkbox";
      newInput.checked = json.complete;
      const label = document.createElement("label");
      label.textContent = json.task;
      label.prepend(newInput);
      label.appendChild(document.createElement("br"));

      if (role === "president") {
        presForm.append(label);
      } else if (role === "vicepresident") {
        viceForm.append(label);
      } else if (role === "treasurer") {
        treForm.append(label);
      } else if (role === "secretary") {
        secForm.append(label);
      }
    }
  }

  task.value = ""
  president.checked = false
  vicePresident.checked = false
  treasurer.checked = false
  secretary.checked = false

  console.log( "text:", text )
}


function createFormElements() {
  const presForm = document.getElementById("presidentTasks");
  const viceForm = document.getElementById("vicePresidentTasks");
  const treForm = document.getElementById("treasurerTasks");
  const secForm = document.getElementById("secretaryTasks");

  for (const item of appdata) {
    for (const role in item.assignee) {
      if(item.assignee[role]) {
        const newInput = document.createElement("input");
        newInput.type = "checkbox";
        newInput.checked = item.complete;
        const label = document.createElement("label");
        label.textContent = item.task;
        label.prepend(newInput);
        label.appendChild(document.createElement("br"));

        if (role === "president") {
          presForm.append(label);
        } else if (role === "vicepresident") {
          viceForm.append(label);
        } else if (role === "treasurer") {
          treForm.append(label);
        } else if (role === "secretary") {
          secForm.append(label);
        }
      }
    }
  }
}

async function fetchData() {
  const response = await fetch('/data');
  appdata = await response.json();
  console.log(appdata);

  createFormElements();
}

// Call this function inside the windows console to see the current data in the server
async function fetchCurrentData() {
  const response = await fetch('/data');
  const currentData = await response.json();
  return currentData;
}

window.onload = function() {
  const button = document.querySelector("button");
  button.onclick = submit;

  fetchData();
}

/*function displayTasks(){
  for(let i = 0; i < appData.length; i++){

  } 
}*/
