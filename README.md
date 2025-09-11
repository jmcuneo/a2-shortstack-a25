# Car Tracker • a2-JosephAbata

A simple two-tier application that lets you track cars in memory.  
Uses flexbox for layout, a Google-hosted Roboto font, and a dynamic table.

https://a2-josephabata.onrender.com

## Usage

1. Fork & clone the repo.
2. `npm install mime`
3. `node server.improved.js`
4. Visit http://localhost:3000/
5. Add cars via the form; view & delete them in the table.  
   The server computes each car’s **age** dynamically (derived field).

## Baseline Features

- Server holds an in-memory table of `{ model, year, mpg }`
- **Derived Field**: `age = currentYear - year` added on every GET `/data`
- **Results**: Table shows all cars and ages (via GET `/data`)
- **Form**: `/add` endpoint lets clients add new cars
- **Delete**: `/delete` endpoint removes cars by index
- Single-page app: the form and results live together; client JS keeps them in sync

## Technical Achievements

- Built a single-page interface that:
  - Fetches updated data (with derived `age`) after every add/delete
  - Renders the table dynamically
- Implemented server-side logic to derive `age` on each request

## Design Achievements

- Styled layout with **flexbox** for responsive form + table
- Used **Roboto** from Google Fonts for all text
