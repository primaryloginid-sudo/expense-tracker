let total = 0;
function addExpense() {
  const item = document.getElementById('item').value;
  const amount = Number(document.getElementById('amount').value);
  if (!item || amount <= 0) return alert('Enter valid item and amount!');

  const li = document.createElement('li');
  li.textContent = item + ' - Rs ' + amount;
  document.getElementById('list').appendChild(li);

  total += amount;
  document.getElementById('total').textContent = total;
  document.getElementById('item').value = '';
  document.getElementById('amount').value = '';
}
