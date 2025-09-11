// FRONT-END (CLIENT) JAVASCRIPT HERE

const submit = async function( event ) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault();

  console.log("Submit button clicked");

  const item = document.querySelector("#item").value.trim();
  const cost = parseFloat(document.querySelector("#cost").value);
  const category = document.querySelector("#category").value.trim();

  if (!item || isNaN(cost) || !category) {
    alert("Please fill in all fields with valid data.");
    return;
  }

  const json = {item, cost, category};
  const body = JSON.stringify(json);

  console.log("sending:", json);

  const response = await fetch( "/submit", {
    method:"POST",
    headers: { "Content-Type": "application/json" },
    body 
  });

  const expenses = await response.json();
  console.log("response:", expenses);
  renderTable(expenses);

  document.querySelector("#item").value = "";
  document.querySelector("#cost").value = "";
  document.querySelector("#category").value = "";
};

function renderTable(expenses) {
  const tbody = document.querySelector("#expenseTable tbody");
  tbody.innerHTML = "";

  expenses.forEach( (expense, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${expense.item}</td>
      <td>${Number(expense.cost).toFixed(2)}</td>
      <td>${expense.category}</td>
      <td>${expense.dateAdded}</td>
      <td><button class="deleteBtn" data-index="${index}">Delete</button></td>
    `;
    tbody.appendChild(row);
  });
  document.querySelectorAll(".deleteBtn").forEach( btn => {
    btn.onclick = async function() {
      const index = btn.getAttribute("data-index");
      const response = await fetch(`/delete/${index}`, { method: "POST" });
      const UpdatedExpenses = await response.json();
      renderTable(UpdatedExpenses);
    };
  });
}

window.onload = function() {
  document.querySelector("form").onsubmit = submit;
}