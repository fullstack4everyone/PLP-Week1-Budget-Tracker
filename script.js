
// SpendWise Budget Application

// Application variables
const appName = "SpendWise";
let monthlyBudget = 0;
let totalExpenses = 0;
let remainingBalance = 0;

// Collect user input
function collectBudgetInformation() {
    const budgetInput = prompt("Enter your monthly budget in KES:");

    if (budgetInput === null || budgetInput.trim() === "") {
        console.log("Budget entry cancelled or empty.");
        return false;
    }

    monthlyBudget = Number(budgetInput);

    if (!Number.isFinite(monthlyBudget) || monthlyBudget < 0) {
        console.log("Please enter a valid budget amount.");
        return false;
    }

    const expenseInput = prompt("Enter your total expenses in KES:");

    if (expenseInput === null || expenseInput.trim() === "") {
        console.log("Expense entry cancelled or empty.");
        return false;
    }

    totalExpenses = Number(expenseInput);

    if (!Number.isFinite(totalExpenses) || totalExpenses < 0) {
        console.log("Please enter a valid expense amount.");
        return false;
    }

    return true;
}

// Calculate remaining balance
function calculateRemainingBalance(budget, expenses) {
    return budget - expenses;
}

// Display budget results
function displayBudgetResults() {
    remainingBalance = calculateRemainingBalance(
        monthlyBudget,
        totalExpenses
    );

    console.log("===== " + appName + " Budget Summary =====");
    console.log("Monthly Budget: KES " + monthlyBudget);
    console.log("Total Expenses: KES " + totalExpenses);
    console.log("Remaining Balance: KES " + remainingBalance);

    if (remainingBalance > 0) {
        console.log("Status: You are within your budget.");
    } else if (remainingBalance === 0) {
        console.log("Status: You have used your entire budget.");
    } else {
        console.log("Status: You have exceeded your budget.");
    }
}

// Run the application
if (collectBudgetInformation()) {
    displayBudgetResults();
} else {
    console.log("SpendWise could not complete the budget calculation.");
}
