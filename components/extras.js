const $ = (s) => document.querySelector(s);
const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const root = document.documentElement;

const saved = read('theme');
if (saved) root.style.colorScheme = saved;
$('#theme').addEventListener('click', () => {
  const dark = (root.style.colorScheme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  root.style.colorScheme = dark ? 'light' : 'dark';
  write('theme', root.style.colorScheme);
});

const body = $('#rows');
if (body) {
  const data = () => [...body.rows].map((r) => [...r.cells].map((c) => c.textContent));
  try {
    const stored = JSON.parse(read('rows'));
    if (stored) {
      const { addRow } = await import('./table.js');
      body.replaceChildren();
      stored.forEach((row) => addRow(body, row));
    }
  } catch {}
  $('#add').addEventListener('submit', () => write('rows', JSON.stringify(data())));
  $('#search').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    for (const r of body.rows) r.hidden = !r.textContent.toLowerCase().includes(q);
  });
  $('#sort').addEventListener('click', () => {
    body.append(...[...body.rows].sort((a, b) => a.cells[0].textContent.localeCompare(b.cells[0].textContent)));
    $('#status').textContent = 'Sorted by name';
  });
  $('#export').addEventListener('click', () => {
    const cell = (v) => `"${v.replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`;
    const csv = [['Name', 'Role', 'Email'], ...data()].map((r) => r.map(cell).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'employees.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

const list = $('#repos');
if (list) {
  try {
    const res = await fetch('https://api.github.com/users/Nikhil-creat/repos?sort=updated&per_page=5');
    if (!res.ok) throw new Error(res.status);
    for (const repo of await res.json()) {
      const li = document.createElement('li');
      const link = Object.assign(document.createElement('a'), { href: repo.html_url, textContent: repo.name });
      li.append(link);
      list.append(li);
    }
    $('#gh-status').textContent = 'Loaded from GitHub';
  } catch {
    $('#gh-status').textContent = 'Could not load repositories. Try again later.';
  }
}
