
# SpendWise Interactive Budget Tracker

## Project Overview

SpendWise is a personal budgeting application that helps users set a monthly budget, record expenses, track spending and calculate their remaining balance.

This project introduces JavaScript interactivity to the dashboard.

## Features

- Set a monthly budget.
- Add expenses with a name, amount, category and date.
- View expense records in a table.
- Calculate total expenses automatically.
- Display the remaining budget.
- Receive feedback when spending is within or over budget.
- Delete expense records.
- Update dashboard information after user actions.

## JavaScript Concepts Implemented

### Variables
The application uses let to store the monthly budget and const to store the expense array and HTML element references.

### Conditional Statements
If and else statements check whether the budget is missing, exceeded, fully used or still available.

### Arrays
An array named expenses stores multiple expense records. Each record is represented by an object containing its name, amount, category and date.

### Loops
A for loop calculates the total expenses and another loop displays all expense records on the webpage.

### DOM Manipulation
JavaScript selects HTML elements and updates their text content. It creates table rows and cells dynamically to display expense information.

### Event Listeners
Event listeners handle budget form submissions, expense form submissions and delete button clicks.

### Functions
Reusable functions calculate total expenses, calculate the remaining balance, update the budget status, format money and display expense records.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- CSS Grid
- Flexbox

## Project Files
- index.html: Dashboard structure and forms.
- style.css: Dashboard design and responsive layout.
- script.js: Budget calculations, expense records and interactive behavior.
- README.md: Project documentation.

## How to Run
1. Open index.html in a web browser.
2. Enter your monthly budget and click Save Budget.
3. Fill in the expense form.
4. Click Add Expense.
5. View the updated dashboard and expense table.
6. Use the Delete button to remove an expense.

## Challenges and Solutions

One challenge was updating the dashboard whenever expense records changed.

This was solved by creating reusable functions that calculate totals, display records and refresh the dashboard after adding or deleting expenses.

## Developer
Mohamed Sirad Farah
