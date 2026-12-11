# Student Laptop Finder

A five-page laptop browser built with plain JavaScript, ES modules and Tailwind CSS 4.
Laptop data lives in `data/laptops.json` and is loaded with `fetch()`.

GitHub repository: <https://github.com/r4g4b/student-laptop-finder>

## Run

```bash
npm install
npm run build
npm start
```

Open <http://localhost:8000>. The site needs a local server because browsers block
`fetch()` on pages opened directly from disk.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home page with live statistics and three top picks |
| `laptops.html` | Laptops with search, filters, sorting and favorites |
| `details.html` | Full details for one laptop, opened with `?id=` |
| `favorites.html` | Saved laptops with total and average price |
| `compare.html` | Side-by-side comparison of two to four favorites |

## Notes

- 22 laptops with prices in Egyptian pounds.
- Favorites, comparison selections and the theme are saved in `localStorage`.
- Battery Saver uses a light background with green accents. Performance uses a dark
  background with orange accents.

## Structure

```
laptop_finder_ahmed/
├── index.html
├── laptops.html
├── details.html
├── favorites.html
├── compare.html
├── src/
│   ├── input.css
│   └── js/
│       ├── theme-init.js
│       ├── api.js
│       ├── storage.js
│       ├── ui.js
│       ├── compare.js
│       ├── home.js
│       ├── catalogue.js
│       ├── details.js
│       ├── favorites.js
│       └── comparePage.js
├── data/laptops.json
├── dist/output.css
├── assets/
├── package.json
└── README.md
```
