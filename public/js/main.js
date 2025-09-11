// FRONT-END (CLIENT) JAVASCRIPT HERE

let currentEditId = null;

const updateTable = function(cars) {
  const tableBody = document.querySelector("#carTable tbody");
  tableBody.innerHTML = ''; // Clear current table body

  // Check if cars is an array
  if (!Array.isArray(cars)) {
    console.error("Expected an array of cars but got:", cars);
    return;
  }

  cars.forEach(car => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${car.id}</td>
      <td>${car.model}</td>
      <td>${car.year}</td>
      <td>${car.mpg}</td>
      <td>${car.efficiency}</td>
      <td>${car.age}</td>
      <td>
        <button class="edit" data-id="${car.id}">Edit</button>
        <button class="delete" data-id="${car.id}">Delete</button>
      </td>
    `;

    tableBody.appendChild(row);
  });

  // Add event listeners to edit buttons
  document.querySelectorAll('.edit').forEach(button => {
    button.addEventListener('click', function() {
      const id = this.getAttribute('data-id');
      const car = cars.find(c => c.id == id);
      if (car) {
        // Populate form with car data
        document.querySelector("#model").value = car.model;
        document.querySelector("#year").value = car.year;
        document.querySelector("#mpg").value = car.mpg;

        // Change submit button to update
        const submitBtn = document.querySelector("#carForm button[type='submit']");
        submitBtn.textContent = "Update Car";
        submitBtn.classList.add("update");

        // Set current edit ID
        currentEditId = id;
      }
    });
  });

  // Add event listeners to delete buttons
  document.querySelectorAll('.delete').forEach(button => {
    button.addEventListener('click', function() {
      const id = this.getAttribute('data-id');
      if (confirm("Are you sure you want to delete this car?")) {
        deleteCar(id);
      }
    });
  });
};

const fetchCars = async function() {
  try {
    const response = await fetch("/api/data");

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}: ${response.statusText}`);
    }

    const cars = await response.json();
    updateTable(cars);
  } catch (error) {
    console.error("Error fetching cars:", error);
  }
};

const addCar = async function(model, year, mpg) {
  try {
    const response = await fetch("/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        action: "add",
        model: model,
        year: year,
        mpg: mpg
      })
    });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}: ${response.statusText}`);
    }

    const result = await response.json();
    if (result.success) {
      // Refresh the table
      fetchCars();
      // Reset the form
      document.getElementById("carForm").reset();
    } else {
      alert("Error adding car: " + result.message);
    }
  } catch (error) {
    console.error("Error adding car:", error);
    alert("Error adding car: " + error.message);
  }
};

const editCar = async function(id, model, year, mpg) {
  try {
    const response = await fetch("/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        action: "update",
        id: id,
        model: model,
        year: year,
        mpg: mpg
      })
    });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}: ${response.statusText}`);
    }

    const result = await response.json();
    if (result.success) {
      // Refresh the table
      fetchCars();
      // Reset the form and button
      document.getElementById("carForm").reset();
      const submitBtn = document.querySelector("#carForm button[type='submit']");
      submitBtn.textContent = "Add Car";
      submitBtn.classList.remove("update");
      currentEditId = null;
    } else {
      alert("Error updating car: " + result.message);
    }
  } catch (error) {
    console.error("Error updating car:", error);
    alert("Error updating car: " + error.message);
  }
};

const deleteCar = async function(id) {
  try {
    const response = await fetch("/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ action: "delete", id: id })
    });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}: ${response.statusText}`);
    }

    const result = await response.json();
    if (result.success) {
      fetchCars();
    } else {
      alert("Error deleting car: " + result.message);
    }
  } catch (error) {
    console.error("Error deleting car:", error);
    alert("Error deleting car: " + error.message);
  }
};

const submit = async function(event) {
  event.preventDefault();

  const modelInput = document.querySelector("#model"),
      yearInput = document.querySelector("#year"),
      mpgInput = document.querySelector("#mpg");

  const model = modelInput.value,
      year = yearInput.value,
      mpg = mpgInput.value;

  if (!model || !year || !mpg) {
    alert("Please fill all fields");
    return;
  }

  if (currentEditId) {
    await editCar(currentEditId, model, year, mpg);
  } else {
    await addCar(model, year, mpg);
  }
};

window.onload = function() {
  const form = document.querySelector("#carForm");
  form.addEventListener("submit", submit);

  // Fetch and display cars on load
  fetchCars();
};
