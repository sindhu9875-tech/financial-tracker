// ====== EXPENSE TRACKER LOGIC ======
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let totalIncome = Number(localStorage.getItem("totalIncome")) || 0;

const incomeInput = document.getElementById("income");
const expenseInput = document.getElementById("expense");
const categoryInput = document.getElementById("category");
const totalIncomeEl = document.getElementById("totalIncome");
const totalExpensesEl = document.getElementById("totalExpenses");
const balanceEl = document.getElementById("balance");
const expenseTableBody = document.querySelector("#expenseTable tbody");

const ctx = document.getElementById("expenseChart").getContext("2d");

// Pie chart for Dashboard
let chart = new Chart(ctx, {
    type: 'pie',
    data: { 
        labels: [], 
        datasets:[{
            label:'Expenses', 
            data: [], 
            backgroundColor:['#1dbf73','#4caf50','#81c784','#fbc02d','#ff7043','#c8e6c9'] 
        }]
    },
    options: { 
        responsive:true, 
        plugins:{legend:{position:'bottom'}} 
    }
});

// Add new expense
function addExpense(){
    const income = Number(incomeInput.value);
    const amount = Number(expenseInput.value);
    const category = categoryInput.value;

    if(!income && totalIncome===0){
        alert("Please enter your income");
        return;
    }

    if(!amount){
        alert("Please enter an expense amount");
        return;
    }

    if(totalIncome === 0) {
        totalIncome = income;
        localStorage.setItem("totalIncome", totalIncome);
    }

    const expense = { 
        date: new Date().toISOString().split('T')[0], 
        category, 
        amount 
    };

    expenses.push(expense);
    localStorage.setItem("expenses", JSON.stringify(expenses));

    expenseInput.value = "";

    updateDashboard();
}

// Update Dashboard summary
function updateDashboard(){
    const totalExpenses = expenses.reduce((sum,e)=>sum+e.amount,0);
    const balance = totalIncome - totalExpenses;

    totalIncomeEl.innerText = totalIncome;
    totalExpensesEl.innerText = totalExpenses;
    balanceEl.innerText = balance;

    // Category totals
    const categoryTotals = {};
    expenses.forEach(e => categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount);

    // Update chart
    chart.data.labels = Object.keys(categoryTotals);
    chart.data.datasets[0].data = Object.values(categoryTotals);
    chart.update();

    // Update table
    expenseTableBody.innerHTML = "";
    expenses.forEach(e=>{
        const row = document.createElement("tr");
        row.innerHTML = `<td>${e.date}</td><td>${e.category}</td><td>${e.amount}</td>`;
        expenseTableBody.appendChild(row);
    });

    // Advice row
    let highest = {cat:"", amount:0}, lowest={cat:"",amount:Infinity};
    for(let cat in categoryTotals){
        if(categoryTotals[cat]>highest.amount) highest={cat, amount:categoryTotals[cat]};
        if(categoryTotals[cat]<lowest.amount) lowest={cat, amount:categoryTotals[cat]};
    }

    if(Object.keys(categoryTotals).length > 0){
        const adviceRow = document.createElement("tr");
        adviceRow.innerHTML = `<td colspan="3" style="background:#f0f0f0; font-weight:bold;">
            ⚠ Highest spending: ${highest.cat} (₹${highest.amount}) | Try to reduce this. 
            ✅ Lowest spending: ${lowest.cat} (₹${lowest.amount})
        </td>`;
        expenseTableBody.appendChild(adviceRow);
    }
}

// Initialize dashboard
updateDashboard();
