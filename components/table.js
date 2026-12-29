export function addRow(tbody, values) {
  const tr = tbody.insertRow();
  values.forEach((value, i) => {
    const cell = document.createElement(i ? 'td' : 'th');
    if (!i) cell.scope = 'row';
    cell.textContent = value;
    tr.append(cell);
  });
}
