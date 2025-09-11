// FRONT-END (CLIENT) JAVASCRIPT HERE

let expenseData = [];

const budgetLimits = {
  "Food": 300,
  "Transportation": 200,
  "Entertainment": 150,
  "Utilities": 250,
  "Shopping": 200,
  "Other": 100
};

// Submit form function
const submitExpense = async function(event) {
  event.preventDefault();
  
  const form = document.querySelector("#expense-form");
  const formData = new FormData(form);
  
  const expenseData = {
    action: "add",
    description: formData.get("description"),
    amount: formData.get("amount"),
    category: formData.get("category"),
    date: formData.get("date")
  };

  try {
    const response = await fetch("/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(expenseData)
    });

    if (response.ok) {
      const updatedData = await response.json();
      updateExpenseDisplay(updatedData);
      form.reset();
      
     
      document.querySelector("#date").value = new Date().toISOString().split('T')[0];
    } else {
      console.error("Error submitting expense:", response.statusText);
    }
  } catch (error) {
    console.error("Network error:", error);
  }
};

// Delete expense function
const deleteExpense = async function(index) {
  try {
    const response = await fetch("/submit", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ index: index })
    });

    if (response.ok) {
      const updatedData = await response.json();
      updateExpenseDisplay(updatedData);
    } else {
      console.error("Error deleting expense:", response.statusText);
    }
  } catch (error) {
    console.error("Network error:", error);
  }
};

// Load initial data from server
const loadExpenseData = async function() {
  try {
    const response = await fetch("/results");
    if (response.ok) {
      const data = await response.json();
      updateExpenseDisplay(data);
    } else {
      console.error("Error loading data:", response.statusText);
    }
  } catch (error) {
    console.error("Network error:", error);
  }
};

// Update the expense display
const updateExpenseDisplay = function(data) {
  expenseData = data;
  updateExpenseTable();
  updateBudgetSummary();
};

// Update the expense table
const updateExpenseTable = function() {
  const tableBody = document.querySelector("#expense-list");
  tableBody.innerHTML = "";

  expenseData.forEach((expense, index) => {
    const row = document.createElement("tr");
 
    const formattedAmount = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(expense.amount);

    
    const formattedDate = new Date(expense.date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

    
    let statusClass = "status-within";
    let statusText = expense.budgetStatus;
    
    if (expense.budgetStatus.includes("over")) {
      statusClass = "status-over";
    } else if (expense.budgetStatus.includes("near")) {
      statusClass = "status-near";
    }

    row.innerHTML = `
      <td>${expense.description}</td>
      <td>${formattedAmount}</td>
      <td>${expense.category}</td>
      <td>${formattedDate}</td>
      <td><span class="status-badge ${statusClass}">${statusText}</span></td>
      <td><button class="delete-btn" onclick="deleteExpense(${index})">Delete</button></td>
    `;
    
    tableBody.appendChild(row);
  });
};

// Update budget summary
const updateBudgetSummary = function() {
  const summaryContainer = document.querySelector("#budget-summary");
  summaryContainer.innerHTML = "";

  
  const categorySpending = {};
  
  Object.keys(budgetLimits).forEach(category => {
    categorySpending[category] = expenseData
      .filter(expense => expense.category === category)
      .reduce((total, expense) => total + expense.amount, 0);
  });

  
  Object.keys(budgetLimits).forEach(category => {
    const spent = categorySpending[category] || 0;
    const limit = budgetLimits[category];
    const percentage = (spent / limit * 100).toFixed(1);
    
    const budgetItem = document.createElement("div");
    budgetItem.className = "budget-item";
    
   
    let borderColor = "#667eea"; // default blue
    if (spent > limit) {
      borderColor = "#e53e3e"; // red for over budget
    } else if (spent > limit * 0.8) {
      borderColor = "#ed8936"; // orange for near limit
    } else if (spent > limit * 0.5) {
      borderColor = "#38a169"; // green for moderate spending
    }
    
    budgetItem.style.borderLeftColor = borderColor;
    
    budgetItem.innerHTML = `
      <h4>${category}</h4>
      <div class="amount">$${spent.toFixed(2)}</div>
      <div class="limit">of $${limit.toFixed(2)} (${percentage}%)</div>
    `;
    
    summaryContainer.appendChild(budgetItem);
  });
};

// Initialize the application
window.onload = function() {
  const form = document.querySelector("#expense-form");
  form.addEventListener("submit", submitExpense);
  
  const dateInput = document.querySelector("#date");
  dateInput.value = new Date().toISOString().split('T')[0];
  
  loadExpenseData();
  
  console.log("Personal Finance Tracker loaded successfully!");
};