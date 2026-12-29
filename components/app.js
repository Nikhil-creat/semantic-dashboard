import { setupModal } from './modal.js';
import { addRow } from './table.js';

const $ = (s) => document.querySelector(s);
const add = $('#add');
if (add) {
  setupModal($('#modal'), $('#open'), $('#close'));
  add.addEventListener('submit', () => {
    const d = new FormData(add);
    addRow($('#rows'), [d.get('name'), d.get('role'), d.get('email')]);
    $('#status').textContent = `${d.get('name')} added`;
    add.reset();
  });
}
$('#profile')?.addEventListener('submit', (e) => {
  e.preventDefault();
  $('#status').textContent = 'Profile checked. This demo does not store it.';
});
