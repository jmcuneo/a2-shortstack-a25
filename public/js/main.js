window.onload = async function() {
    await getData();
    }

async function getData() {
  const res = await fetch("/data");
  const cars = await res.json();
  renderTable(cars);
}

function renderTable(cars) {
  const tbody = document.querySelector("#carTable tbody");
  tbody.innerHTML = "";
  cars.forEach((car, i) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${car.model}</td>
      <td>${car.year}</td>
      <td>${car.mpg}</td>
      <td>${car.age}</td>
      <td><button onclick="deleteCar(${i})">❌</button></td>
    `;
    tbody.appendChild(row);
  });
}

document.getElementById("carForm").onsubmit = async function (e) {
  e.preventDefault();
  const model = document.getElementById("model").value;
  const year = parseInt(document.getElementById("year").value);
  const age = new Date().getFullYear() - year;
  const mpg = parseInt(document.getElementById("mpg").value);

  const res = await fetch("/add", {
    method: "POST",
    body: JSON.stringify({ action: "add", model, year, mpg, age }),
  });
  const cars = await res.json();
  renderTable(cars);

  e.target.reset();
};

async function deleteCar(index) {
  const res = await fetch("/delete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },    
    body: JSON.stringify({ action: "delete", index }),
  });
  const cars = await res.json();
  renderTable(cars);
}


