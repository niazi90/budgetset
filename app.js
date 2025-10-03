

// Initialize variables to track the application state
let currentBudget = 0;
let totalExpenses = 0;
let expenses = [];

// Function to set the total budget
function setBudget() {
    const budgetInput = document.getElementById("input1").value;
    const budgetValue = parseFloat(budgetInput);

    if (isNaN(budgetValue) || budgetValue <= 0) {
        alert("Please enter a valid budget amount.");
        return;
    }

    currentBudget = budgetValue;
    document.getElementById("tbudget").textContent = currentBudget.toFixed(2);
    document.getElementById("input1").value = "";

    updateBalance();
    renderExpenses(); // Ensure table is updated
}


// Function to add a new expense
function checkAmount() {
    
    const expenseTitle = document.getElementById("top").value.trim();
    const expenseCost = document.getElementById("cop").value;
    const expenseAmount = parseFloat(expenseCost);

    // Validate the inputs
    if (expenseTitle === "") {
        alert("Please enter a title for the expense.");
        return;
    }
    if (isNaN(expenseAmount) || expenseAmount <= 0) {
        alert("Please enter a valid cost for the product.");
        return;
    }

    // Check if the expense exceeds the available balance
    const currentBalance = currentBudget - totalExpenses;
    if (expenseAmount > currentBalance) {
        alert("This expense exceeds your available balance!");
        return;
    }

    // Add the expense to the list and update the display
    addExpense(expenseTitle, expenseAmount);

    // Clear the input fields
    document.getElementById("top").value = "";
    document.getElementById("cop").value = "";
}

// Core function to add an expense to the table and update totals
function addExpense(title, amount) {
    // Update total
    totalExpenses += amount;
    document.getElementById("Expense").textContent = totalExpenses.toFixed(2);
    updateBalance();

    const newExpense = { id: Date.now(), title: title, amount: amount };
    expenses.push(newExpense);

    // Re-render the updated expense list
    renderExpenses();
}


// Function to update the balance display
function updateBalance() {
    const balance = currentBudget - totalExpenses;
    const balanceElement = document.getElementById("balance");
    balanceElement.textContent = balance.toFixed(2);

    // Change color based on balance status
    if (balance < 0) {
        balanceElement.style.color = "#e74c3c"; // Red for negative
    } else if (balance < (currentBudget * 0.2)) { // Less than 20% left
        balanceElement.style.color = "#f39c12"; // Orange for warning
    } else {
        balanceElement.style.color = "#2ecc71"; // Green for healthy
    }
}

// Function to delete a specific expense
function deleteExpense(expenseId) {
    // Find the expense in the array
    const expenseIndex = expenses.findIndex(expense => expense.id === expenseId);
    
    if (expenseIndex === -1) return;

    // Get the amount before removal
    const expenseAmount = expenses[expenseIndex].amount;

    // Remove from the array
    expenses.splice(expenseIndex, 1);

    // Update the total expenses
    totalExpenses -= expenseAmount;
    document.getElementById("Expense").textContent = totalExpenses.toFixed(2);

    // Update the display
    updateBalance();
    renderExpenses();
}

// Function to re-render the entire expense list
function renderExpenses() {
    const tableBody = document.querySelector("#Elist tbody");
    tableBody.innerHTML = ""; // Clear the current table

    if (expenses.length === 0) {
        const noRecordRow = document.createElement("tr");
        const noRecordCell = document.createElement("td");
        noRecordCell.colSpan = 5;
        noRecordCell.textContent = "No records found";
        noRecordCell.style.textAlign = "center";
        noRecordCell.style.color = "#040000ff";
         noRecordCell.style.fontSize = "30px";
         noRecordCell.style.fontWeight = "bold";
        noRecordRow.appendChild(noRecordCell);
        tableBody.appendChild(noRecordRow);
        return;
    }

    expenses.forEach(expense => {
        

        

        const newRow = document.createElement("tr");


  const emptyCell = document.createElement("td");
    emptyCell.textContent = "";
    emptyCell.className = "line";


        const titleCell = document.createElement("td");
        titleCell.textContent = expense.title;




        const amountCell = document.createElement("td");
        amountCell.textContent = expense.amount.toFixed(2);

        const editCell = document.createElement("td");
        const editIcon = document.createElement("i");
        editIcon.className = "material-icons";
        editIcon.textContent = "edit";
        editIcon.onclick = function () { editExpense(expense.id); };
        editCell.appendChild(editIcon);

        const deleteCell = document.createElement("td");
        const deleteIcon = document.createElement("i");
        deleteIcon.className = "material-icons";
        deleteIcon.textContent = "delete";
        deleteIcon.onclick = function () { deleteExpense(expense.id); };
        deleteCell.appendChild(deleteIcon);
       newRow.appendChild(emptyCell);
        newRow.appendChild(titleCell);
        newRow.appendChild(amountCell);
        newRow.appendChild(editCell);
        newRow.appendChild(deleteCell);

        tableBody.appendChild(newRow);
    });
}


// Function to edit an expense (basic implementation)
function editExpense(expenseId) {
    const expense = expenses.find(exp => exp.id === expenseId);
    if (!expense) return;
      const newTitle = prompt("Edit Title of Product:", expense.title);
    // const newTitle = prompt("Edit Expense Title:", expense.title);
    if (newTitle === null) return; // User clicked cancel

    const newAmountInput = prompt("Edit Cost of Product:", expense.amount);
    if (newAmountInput === null) return;

    const newAmount = parseFloat(newAmountInput);
    if (isNaN(newAmount) || newAmount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    // Calculate the difference to check against balance
    const amountDifference = newAmount - expense.amount;
    if (amountDifference > (currentBudget - totalExpenses)) {
        alert("The new amount exceeds your available balance!");
        return;
    }

    // Update the expense
    expense.title = newTitle.trim();
    expense.amount = newAmount;

    // Update totals and display
    totalExpenses += amountDifference;
    document.getElementById("Expense").textContent = totalExpenses.toFixed(2);
    updateBalance();
    renderExpenses();




}
    document.addEventListener("DOMContentLoaded", function () {
    renderExpenses();
});