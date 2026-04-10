const balanceEl = document.getElementById('balance');
const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');
const transactionList = document.getElementById('transaction-list');
const addBtn = document.getElementById('add-btn');
const descInput = document.getElementById('desc');
const amountInput = document.getElementById('amount');
const typeSelect = document.getElementById('type');

let transactions = [];

function updateSummary() {
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(function(transaction) {
    if (transaction.type === 'income') {
      totalIncome += transaction.amount;
    } else {
      totalExpense += transaction.amount;
    }
  });

  let balance = totalIncome - totalExpense;

  balanceEl.textContent = '₹' + balance.toFixed(2);
  totalIncomeEl.textContent = '₹' + totalIncome.toFixed(2);
  totalExpenseEl.textContent = '₹' + totalExpense.toFixed(2);
}

function renderTransactions() {
  transactionList.innerHTML = '';

  transactions.forEach(function(transaction) {
    const li = document.createElement('li');
    li.classList.add('transaction-item', transaction.type);

    li.innerHTML = `
      <span>${transaction.desc}</span>
      <span class="amount ${transaction.type}">
        ${transaction.type === 'income' ? '+' : '-'}₹${transaction.amount.toFixed(2)}
      </span>
      <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">✕</button>
    `;

    transactionList.appendChild(li);
  });

  updateSummary();
}



addBtn.addEventListener('click', function() {
  const desc = descInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const type = typeSelect.value;

  if (desc === '' || isNaN(amount) || amount <= 0) {
    alert('Please enter a valid description and amount!');
    return;
  }

  const newTransaction = {
    id: Date.now(),
    desc: desc,
    amount: amount,
    type: type
  };

  transactions.push(newTransaction);
  renderTransactions();

  descInput.value = '';
  amountInput.value = '';
});

function deleteTransaction(id) {
  transactions = transactions.filter(function(transaction) {
    return transaction.id !== id;
  });

  renderTransactions();
}