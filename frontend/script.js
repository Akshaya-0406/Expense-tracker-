const API_URL = "http://localhost:5000/api/expenses";
let allExpenses = [];

// Fetch Expenses
async function fetchExpenses() {
  const res = await fetch(API_URL);
  allExpenses = await res.json();
  renderExpenses(allExpenses);
}

// Add Expense
async function addExpense() {
  const amount = document.getElementById("amount").value.trim();
  const category = document.getElementById("category").value.trim();
  const note = document.getElementById("note").value.trim();

  if (!amount || !category) return alert("Amount and category are required!");

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount, category, note })
  });

  const newExpense = await res.json();
  allExpenses.unshift(newExpense);

  document.getElementById("amount").value = "";
  document.getElementById("category").value = "";
  document.getElementById("note").value = "";

  renderExpenses(allExpenses);
}

// Edit Expense
async function editExpense(id, oldAmount, oldCategory, oldNote) {
  const amount = prompt("Edit amount:", oldAmount);
  const category = prompt("Edit category:", oldCategory);
  const note = prompt("Edit note:", oldNote);

  if (amount && category) {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount, category, note })
    });
    fetchExpenses();
  }
}

// Delete Expense
async function deleteExpense(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  allExpenses = allExpenses.filter(exp => exp._id !== id);
  renderExpenses(allExpenses);
}

// Search
function searchExpenses() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = allExpenses.filter(exp => exp.category.toLowerCase().includes(query));
  renderExpenses(filtered);
}

// Render
function renderExpenses(expenses) {
  const list = document.getElementById("expenseList");
  list.innerHTML = "";
  expenses.forEach(exp => {
    const li = document.createElement("li");
    li.classList.add("expense");
    li.innerHTML = `
      <span>💰 ${exp.amount} | 📂 ${exp.category} | 📝 ${exp.note || ""} | 📅 ${new Date(exp.date).toLocaleDateString()}</span>
      <div class="actions">
        <button onclick="editExpense('${exp._id}', '${exp.amount}', '${exp.category}', '${exp.note || ""}')">✏️</button>
        <button onclick="deleteExpense('${exp._id}')">❌</button>
      </div>
    `;
    list.appendChild(li);
  });
}

// Init
fetchExpenses();
