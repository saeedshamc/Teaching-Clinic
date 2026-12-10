const out = (t) => document.getElementById('result').textContent = t;
const expEl = document.getElementById('expenses');
const sumEl = document.getElementById('summary');
const catSel = document.getElementById('category');

async function init() {
  const cats = await window.api.expenses.categories();
  catSel.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join('');
  render();
}

async function render() {
  const [expenses, total, byCat] = await Promise.all([
    window.api.expenses.list(),
    window.api.expenses.total(),
    window.api.expenses.byCategory(),
  ]);

  sumEl.innerHTML = `
    <div class="stat"><b>$${total.toFixed(2)}</b>Total</div>
    <div class="stat"><b>${expenses.length}</b>Count</div>
    ${Object.entries(byCat).map(([c,v])=>`<div class="stat"><b>$${v.toFixed(2)}</b>${c}</div>`).join('')}
  `;

  expEl.innerHTML = expenses.map(e =>
    `<div class="expense" data-id="${e.id}">
      <span><b>$${e.amount.toFixed(2)}</b> ${e.description} <span class="cat">${e.category}</span></span>
      <button class="del" data-id="${e.id}">×</button>
    </div>`
  ).join('') || '<i>No expenses</i>';
}

async function addExpense() {
  const amount = parseFloat(document.getElementById('amount').value);
  const category = document.getElementById('category').value;
  const desc = document.getElementById('desc').value;
  try {
    await window.api.expenses.add(amount, category, desc);
    document.getElementById('desc').value = '';
    render();
  } catch(e) { out('ERR: ' + e.message); }
}

expEl.addEventListener('click', async (e) => {
  if (e.target.classList.contains('del')) {
    await window.api.expenses.delete(e.target.dataset.id);
    render();
  }
});

init();
