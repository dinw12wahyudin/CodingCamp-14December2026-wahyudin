# Design: To-Do List Life Dashboard

## Folder Structure
- `index.html` — Semantic layout containing Theme Toggle, Greeting Card, Focus Timer, To-Do List, and Quick Links.
- `css/style.css` — Single stylesheet using CSS custom properties (`:root` and `body.dark-mode`) and responsive CSS Grid/Flexbox.
- `js/script.js` — Single Vanilla JavaScript file handling DOM manipulation, timers, and Local Storage persistence.

## Local Storage Keys
- `dashboard_theme` — Stores `"light"` or `"dark"`.
- `dashboard_name` — Stores custom user name string.
- `dashboard_tasks` — Stores JSON array of task objects (`{ id, text, completed }`).
- `dashboard_links` — Stores JSON array of quick link objects (`{ id, name, url }`).
