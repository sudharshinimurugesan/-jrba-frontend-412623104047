# BUGS.md — Cart debugging record

The starter cart in the JRBA PDF contains six defects. The working `js/cart.js` in this project has the corrections below. Before submission, reproduce and test each defect/fix in your own Git history and replace the verification notes with what you actually observed.

| # | Function | What the user sees | Cause in starter code | Fix in this project | How I found it (complete after testing) |
|---|---|---|---|---|---|
| 1 | addToCart | Existing item matching can behave incorrectly; item IDs can be overwritten | `item.id = product.id` assigns instead of compares | Use strict equality: `item.id === product.id` | [Record your Console/breakpoint observation] |
| 2 | addToCart | Adding the same product again does not increase quantity | `existing.qty + 1` calculates but does not store the result | Use `existing.qty += 1` | [Record your test] |
| 3 | removeFromCart | Removing one item can also remove every later item | `cart.splice(index)` omits the delete count | Use `cart.splice(index, 1)` and guard missing IDs | [Record your test] |
| 4 | removeFromCart | Removing a product that is not in the cart can remove the last item | `findIndex` returns `-1`; `splice(-1)` removes the last item | Only splice when `index !== -1` | [Record your test] |
| 5 | getCartTotal | Cart total can become `NaN` / throw an error after the loop reaches the end | Loop condition uses `i <= cart.length`, accessing `cart[cart.length]` | Use `i < cart.length` | [Record your Console observation] |
| 6 | renderCart / cart summary | Header count does not represent total units when quantity is more than one | Starter uses `cart.length`, which counts distinct product rows | Sum each item's `qty` for the displayed item count | [Record your test] |

The six corrections are implemented in `js/cart.js`. Keep the required function names unchanged.
