// AI-assisted (ChatGPT), checked by me: corrected cart operations.
// Keep these function names: the JRBA evaluator checks them.
const cart = [];

function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: Number(product.price), qty: 1 });
  }
  renderCart();
}

function removeFromCart(id) {
  const index = cart.findIndex(item => item.id === id);
  if (index !== -1) {
    cart.splice(index, 1);
  }
  renderCart();
}

function getCartTotal() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].qty;
  }
  return total;
}

function renderCart() {
  const countElement = document.getElementById("cart-count");
  const totalElement = document.getElementById("cart-total");
  if (countElement) {
    countElement.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  }
  if (totalElement) {
    totalElement.textContent = getCartTotal().toLocaleString("en-IN", {
      style: "currency", currency: "INR"
    });
  }
}

// Expose functions for the JRBA Console checks and app.js.
window.cart = cart;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.getCartTotal = getCartTotal;
window.renderCart = renderCart;
