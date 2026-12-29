# OpsDesk: Semantic HTML5 and accessible components

## Structure
- `index.html`, `employees.html`, `settings.html`: header, nav, main, aside, footer
- `components/`: `modal.js` (native dialog), `table.js` (accessible rows), `app.js`
- `assets/style.css`: responsive layout, visible focus, light and dark

## Accessibility
Skip link, `aria-current`, table captions and scope, labels, fieldsets, native validation, status messages, focus returns after the dialog closes.

## Run
`python -m http.server 8000` then open http://localhost:8000
Employee data is sample data; added rows are saved in this browser only.

## Add-ons
- Search, sort and CSV export for the employee table
- Saved rows (localStorage) and a light/dark theme toggle
- GitHub REST API integration showing latest repositories
- GitHub Actions workflow that validates the HTML
