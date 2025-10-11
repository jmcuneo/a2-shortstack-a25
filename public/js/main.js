let skateTricks = [];

async function loadTricks() {
  skateTricks = [];
  const response = await fetch( "/api/skate" );
  skateTricks = await response.json();
  console.log( "skateTricks:", skateTricks );
  const table = document.querySelector( "tbody" );
  console.log("table:", table);
  if (!table) return;
  table.innerHTML = skateTricks.map( trick => {

    const regular = trick.regularstance ? '(✓)' : '(x)';
    const fakie = trick.fakiestance ? '(✓)' : '(x)';
    const nollie = trick.nolliestance ? '(✓)' : '(x)';
    const switchStance = trick.switchstance ? '(✓)' : '(x)';

// id="name"
// id="days"
// id="regular"
// id="fakie"
// id="switch"
// id="nollie"

    return `
    <tr>
      <td>${trick.trick}</td>
      <td>${trick.daysSince} Days Ago</td>
      <td>${regular}</td>
      <td>${fakie}</td>
      <td>${switchStance}</td>
      <td>${nollie}</td>    
      <td>
          <button onclick="editTrick(${trick.id})">Edit</button>
          <button onclick="deleteTrick(${trick.id})">Delete</button>
      </td>  
    </tr>`;
  }).join("");
}

const editTrick = function(id) {
  const trick = skateTricks.find(trick => trick.id === id);
  const form = document.querySelector("form");
  if (trick) {
    document.querySelector("#trickname").value = trick.trick;
    document.querySelector("#trickdate").value = trick.date;
    document.querySelector("#trickRegular").checked = trick.regularstance;
    document.querySelector("#trickFakie").checked = trick.fakiestance;
    document.querySelector("#trickNollie").checked = trick.nolliestance;
    document.querySelector("#trickSwitch").checked = trick.switchstance;
    
    // Store the id of the trick being edited
    form.dataset.editingId = id;
  }
}

async function deleteTrick(id) {
  const response = await fetch("/delete", {
    method: "POST",
    body: JSON.stringify({ id: id })
  });
  if (response.ok) {
    console.log("trick deleted");
    await loadTricks(); 
  }
}


const submit = async function( event ) {
  event.preventDefault()
  
  const trick = document.querySelector( "#trickname" ).value;
  const date = document.querySelector( "#trickdate" ).value;
  const regularstance = document.querySelector( "#trickRegular" ).checked;
  const fakiestance = document.querySelector( "#trickFakie" ).checked;
  const nolliestance = document.querySelector( "#trickNollie" ).checked;
  const switchstance = document.querySelector( "#trickSwitch" ).checked;
  const json = {
    "trick": trick,
    "date": date,
    "regularstance": regularstance,
    "fakiestance": fakiestance,
    "nolliestance": nolliestance,
    "switchstance": switchstance
  }
  const form = document.querySelector("form");

  let url = "/submit";
  const editingId = form.dataset.editingId;
  if (editingId) {
    url = "/update";
    json.id = parseInt(editingId, 10);
    delete form.dataset.editingId;
  }

  const response = await fetch( url, {
    method:"POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify( json )
  })

  const text = await response.text()
  console.log( "text:", text )
  if ( response.ok ) {
    document.querySelector("form").reset();
    console.log("trick submitted");
        await loadTricks(); 

  } else {
    console.log("error submitting trick");
  }
}

window.onload = function() {
  const form = document.querySelector("form");
  form.addEventListener("submit", submit);

  loadTricks();
}