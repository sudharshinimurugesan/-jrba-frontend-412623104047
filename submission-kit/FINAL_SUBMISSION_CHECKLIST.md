# JRBA final submission checklist

## GitHub
- [ ] Public repository named `jrba-frontend-<RegisterNumber>`.
- [ ] Required seven root files are present.
- [ ] GitHub Pages enabled from `main` / root; live site opens publicly.
- [ ] Commit the original buggy starter cart first, then six separate tested `Fix:` commits. Do not squash them into one commit.

## Functional and quality checks
- [ ] Product data comes from `data/products.json` using `fetch`.
- [ ] Search is case-insensitive and combines with all five category filters.
- [ ] "Oils" shows 3; All + "millet" shows 4; Snacks + "MILLET" shows 1.
- [ ] "paneer" shows "No products match your search."
- [ ] Kodo Millet and Coconut Oil show "Out of stock" and disabled buttons.
- [ ] Cart check: 4 items / ₹650.00; remove P04 → 3 items / ₹330.00; remove P99 → no change.
- [ ] No Console errors.
- [ ] Test 360px, 768px and 1280px; no sideways scrolling at 360px.
- [ ] Exactly one h1; validate HTML.
- [ ] Keyboard-only navigation works and focus is visible.
- [ ] Check text contrast at least 4.5:1.
- [ ] Lighthouse Accessibility score is 90 or more; save screenshot and record actual score.

## Google Drive
Create `JRBA_FrontEnd_<CollegeCode>_<RegisterNumber>_<YourName>` and upload:
- [ ] `FE_<RegisterNumber>_Report` Google Doc with six exact headings and screenshots.
- [ ] `FE_<RegisterNumber>_AI_Log` Google Sheet, first tab `AI_Log`, at least six truthful entries and 3-line reflection.
- [ ] `FE_<RegisterNumber>_Demo` MP4, maximum 2 minutes, showing search, every category, out-of-stock item, add-to-cart and mobile width.
- [ ] Share folder as Anyone with the link — Viewer; test in incognito.

## Final form
- [ ] Submit the college-provided JRBA Google Form with public repository, live site, Lighthouse score and four Drive links (folder, report, AI log, demo).
- [ ] Submit before the deadline. Do not edit or push after the deadline.
