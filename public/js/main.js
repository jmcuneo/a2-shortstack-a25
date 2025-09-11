// FRONT-END (CLIENT) JAVASCRIPT HERE

async function loadData() {
  const res = await fetch("/data")
  const { units, fridge } = await res.json()

  const unitSelect = document.getElementById("unit")
  unitSelect.innerHTML = ""
  units.forEach(u => {
    const option = document.createElement("option")
    option.value = u
    option.textContent = u
    unitSelect.appendChild(option)
  })

  // Show fridge contents
  updateFridge(fridge)
}

function updateFridge(fridge) {
  const tbody = document.querySelector("#fridgeTable tbody")
  tbody.innerHTML = ""
  fridge.forEach(item => {
    const row = document.createElement("tr")
    row.innerHTML = `
      <td>${item.ingredient}</td>
      <td>${item.quantity}</td>
      <td>${item.unit}</td>
      <td>${item.expiration_date}</td>
      <td><button data-name="${item.ingredient}" class="delete">Remove</button></td>
    `
    tbody.appendChild(row)
  })

  document.querySelectorAll(".delete").forEach(btn => {
    btn.onclick = async function() {
      const ingredient = this.getAttribute("data-name")
      const response = await fetch("/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredient: ingredient })
      })
      const updatedFridge = await response.json();
      updateFridge(updatedFridge);
    }
  })
}

async function addIngredient(event) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()

  const ingredient = document.getElementById("ingredient").value
  const quantity = parseInt(document.getElementById("quantity").value)
  const unit = document.getElementById("unit").value;

  const body = JSON.stringify({ ingredient, quantity, unit });

  const response = await fetch("/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body
  });

  const updatedFridge = await response.json();
  updateFridge(updatedFridge);
}



window.onload = function() {
  loadData();

  document.getElementById("addForm").onsubmit = addIngredient;
}