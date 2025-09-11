const populateResults = async function() {
  const resultsTable = document.querySelector("#results-body");
  const response = await fetch("/data");
  const data = await response.json();

  console.log("Fetched data:", data);

  resultsTable.innerHTML = '';

  data.forEach(item => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.id}</td>
      <td><input type="number" value="${item.cost}" id="cost-${item.id}" step="0.01"></td>
      <td><input type="number" value="${item.gallons}" id="gallons-${item.id}" step="0.1"></td>
      <td><input type="number" value="${item.total_milage}" id="milage-${item.id}"></td>
      <td>${item.cpg.toFixed(2)}</td>
      <td><input type="date" value="${item.date}" id="date-${item.id}"></td>
      <td>
        <button onclick="updateItem(${item.id})" style="background-color: #337ab7; margin-right: 5px;">Update</button>
        <button onclick="deleteItem(${item.id})" style="background-color: #d9534f;">Delete</button>
      </td>
    `;
    resultsTable.appendChild(row);
  });
}

const updateItem = async function(id) {
  const cost = document.querySelector(`#cost-${id}`).value;
  const gallons = document.querySelector(`#gallons-${id}`).value;
  const total_milage = document.querySelector(`#milage-${id}`).value;
  const date = document.querySelector(`#date-${id}`).value;

  const json = { id, cost: parseFloat(cost), gallons: parseFloat(gallons), total_milage: parseInt(total_milage), date };
  const body = JSON.stringify(json);

  const response = await fetch("/submit", {
    method: "POST",
    body
  });

  const text = await response.text();
  console.log("Update data:", text);
  
  populateResults();
}

const deleteItem = async function(id) {
  if (confirm("Are you sure you want to delete this item?")) {
    const json = { id };
    const body = JSON.stringify(json);

    const response = await fetch("/submit", {
      method: "DELETE",
      body
    });

    const text = await response.text();
    console.log("Delete data:", text);
    
    populateResults();
  }
}

window.onload = populateResults;