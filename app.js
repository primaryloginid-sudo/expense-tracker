let total = 0;
function addExpense() {
  const item = document.getElementById('item').value;
  const amount = Number(document.getElementById('amount').value);
  if (!item || amount <= 0) return alert('Enter valid item and amount!');

  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = item + ' - Rs ' + amount;
  li.appendChild(span);

  const delBtn = document.createElement('button');
  delBtn.textContent = 'X';
  delBtn.className = 'del-btn';
  delBtn.onclick = function() {
    li.remove();
    total -= amount;
    document.getElementById('total').textContent = total;
  };

  li.appendChild(delBtn);
  document.getElementById('list').appendChild(li);

  total += amount;
  document.getElementById('total').textContent = total;
  document.getElementById('item').value = '';
  document.getElementById('amount').value = '';
}
