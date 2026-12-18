# MannVaasam Market — JRBA Front-end Developer Project

A responsive, accessible storefront for the fictional MannVaasam Market shop in Coimbatore. Built using **plain HTML, CSS and JavaScript only** (no framework).

## Features
- Semantic page structure and mobile-first 1 / 2 / 4-column product grid.
- Product data loaded asynchronously from `data/products.json` using `fetch`.
- Case-insensitive search combined with All, Millets, Oils, Spices and Snacks filters.
- Indian currency formatting, empty/loading/error states and out-of-stock handling.
- Keyboard-visible focus, connected search label, descriptive image alt text, `aria-pressed` filters and live result announcements.
- Working cart with quantity updates, item removal and correct total calculation.

## Run locally
1. Open this folder in VS Code.
2. Install/enable the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.
4. Do not open the file by double-clicking (`file://`), because `fetch()` needs a local web server.

## Required file structure
```text
index.html
css/style.css
js/app.js
js/cart.js
data/products.json
README.md
BUGS.md
```

## Cart Console checks
After the page loads, open Chrome DevTools Console:
```js
addToCart(productsForConsoleExample)
```
For the exact assessment check, add Foxtail Millet twice, Groundnut Oil once and Turmeric Powder once through the page. Expected header: `Cart: 4 items | ₹650.00`.
Then run `removeFromCart("P04")`: expected `Cart: 3 items | ₹330.00`.
Then run `removeFromCart("P99")`: no change.

## GitHub Pages
Create a **public** repository named exactly `jrba-frontend-<RegisterNumber>`. Push the files to the `main` branch and enable Settings → Pages → Deploy from a branch → `main` → `/ (root)`. Replace the live-site placeholder below after deployment.

Live site: `https://<your-username>.github.io/jrba-frontend-<RegisterNumber>/`

## Important assessment work still belongs to the student
- Test at 360px, 768px and 1280px in Chrome DevTools and capture screenshots.
- Run Lighthouse Accessibility on the live site; target 90+ and record actual findings and score.
- Test all filters/search/cart cases and verify there are no Console errors.
- Complete `submission-kit/AI_Log.csv` with your **exact prompts and real verification results**. Do not claim tests you have not performed.
- Complete the report template with your screenshots, actual Lighthouse result, links and genuine bug-discovery notes.
- Record a demo video (maximum 2 minutes) showing search, every category, an out-of-stock item, add-to-cart and mobile layout.
- Follow the assessment's Git history instructions: commit the supplied buggy starter cart first, then fix and test one bug at a time in six separate commits beginning with `Fix:`. This ZIP contains the corrected working cart; it cannot create your personal Git commit history for you.
