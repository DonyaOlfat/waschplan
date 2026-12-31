# Waschplan client

The React frontend for Waschplan. Residents log in, join their building and book laundry slots on a weekly grid. Admins also manage machines and members.

Built with React, Vite, JavaScript and plain CSS.

## Start

Start the database and the API first, as described in the [main README](../README.md). Then, from the repo root:

```bash
npm install --prefix client
npm run dev --prefix client
```

Open `http://localhost:5173`. The demo logins are in the main README.

## Structure

- `src/App.jsx`: app state, API requests and page layout.
- `src/components/`: forms, lists and the week grid.
- `src/utils/dates.js`: date helpers for Europe/Berlin.
- `src/index.css`: all styles, mobile first.