
/* SpendWise Interactive Budget Tracker */

// Application data
let monthlyBudget = 0;

const expenses = [];

// Select HTML elements
const budgetForm = document.getElementById("budget-form");
const budgetInput = document.getElementById("budget-input");

const expenseForm = document.getElementById("expense-form");
const expenseName = document.getElementById("expense-name");
const expenseAmount = document.getElementById("expense-amount");
const expenseCategory = document.getElementById("expense-category");
const expenseDate = document.getElementById("expense-date");

const budgetDisplay = document.getElementById("budget-display");
const expensesDisplay = document.getElementById("expenses-display");
const balanceDisplay = document.getElementById("balance-display");
const statusMessage = document.getElementById("status-message");
const expenseList = document.getElementById("expense-list");

// Set today's date as the default
expenseDate.value = new Date().toISOString().split("T")[0];

// Format money in Kenyan shillings
function formatMoney(amount) {
    return "KES " + amount.toLocaleString("en-KE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Calculate total expenses using a loop
function calculateTotalExpenses() {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    return total;
}

// Calculate the remaining budget
function calculateBalance() {
    return monthlyBudget - calculateTotalExpenses();
}

// Check the budget and provide feedback
function updateBudgetStatus() {
    const total = calculateTotalExpenses();
    const balance = calculateBalance();

    statusMessage.className = "";

    if (monthlyBudget <= 0) {
        statusMessage.textContent = "Please set a monthly budget.";
    } else if (total > monthlyBudget) {
        statusMessage.textContent =
            "Warning: You have exceeded your budget by " +
            formatMoney(Math.abs(balance)) + ".";
        statusMessage.classList.add("status-warning");
    } else if (total === monthlyBudget) {
        statusMessage.textContent =
            "You have used your entire monthly budget.";
        statusMessage.classList.add("status-warning");
    } else {
        statusMessage.textContent =
            "You are within budget. Remaining balance: " +
            formatMoney(balance);
        statusMessage.classList.add("status-good");
    }
}

// Update dashboard values
function updateDashboard() {
    const total = calculateTotalExpenses();
    const balance = calculateBalance();

    budgetDisplay.textContent = formatMoney(monthlyBudget);
    expensesDisplay.textContent = formatMoney(total);
    balanceDisplay.textContent = formatMoney(balance);

    updateBudgetStatus();
    displayExpenses();
}

// Display expense records on the webpage
function displayExpenses() {
    expenseList.textContent = "";

    if (expenses.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.textContent = "No expenses added yet.";

        row.appendChild(cell);
        expenseList.appendChild(row);

        return;
    }

    // Loop through the array and display each expense
    for (let i = 0; i < expenses.length; i++) {
        const expense = expenses[i];

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = expense.name;

        const amountCell = document.createElement("td");
        amountCell.textContent = formatMoney(expense.amount);

        const categoryCell = document.createElement("td");
        categoryCell.textContent = expense.category;

        const dateCell = document.createElement("td");
        dateCell.textContent = expense.date;

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.dataset.index = i;
        deleteButton.type = "button";

        actionCell.appendChild(deleteButton);

        row.appendChild(nameCell);
        row.appendChild(amountCell);
        row.appendChild(categoryCell);
        row.appendChild(dateCell);
        row.appendChild(actionCell);

        expenseList.appendChild(row);
    }
}

// Collect and save the monthly budget
budgetForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const enteredBudget = Number(budgetInput.value);

    if (!Number.isFinite(enteredBudget) || enteredBudget <= 0) {
        alert("Please enter a valid budget greater than zero.");
        return;
    }

    monthlyBudget = enteredBudget;

    updateDashboard();

    alert("Monthly budget saved successfully.");
});

// Collect and save a new expense
expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;
    const date = expenseDate.value;

    if (name === "" || category === "" || date === "") {
        alert("Please complete all expense fields.");
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid expense amount.");
        return;
    }

    // Store the expense as an object inside the array
    const newExpense = {
        name: name,
        amount: amount,
        category: category,
        date: date
    };

    expenses.push(newExpense);

    // Refresh the dashboard
    updateDashboard();

    // Clear the form after adding
    expenseForm.reset();
    expenseDate.value = new Date().toISOString().split("T")[0];

    console.log("Expense added:", newExpense);
    console.log("Total expenses:", calculateTotalExpenses());
    console.log("Remaining balance:", calculateBalance());
});

// Handle delete button clicks
expenseList.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-button")) {
        const index = Number(event.target.dataset.index);

        // Remove the selected record from the array
        expenses.splice(index, 1);

        // Refresh the dashboard
        updateDashboard();

        console.log("Expense deleted. Updated records:", expenses);
    }
});

// Initial dashboard display
updateDashboard();
