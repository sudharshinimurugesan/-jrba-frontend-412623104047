// AI-assisted (ChatGPT), checked by me: JSON loading, rendering and combined filtering.
const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const filterContainer = document.getElementById("filter-buttons");
const resultCount = document.getElementById("result-count");
const statusMessage = document.getElementById("status");

let products = [];
let activeCategory = "All";

const formatINR = amount => Number(amount).toLocaleString("en-IN", {
  style: "currency",
  currency: "INR"
});

function createProductCard(product) {
  const article = document.createElement("article");
  article.className = "product-card";

  const image = document.createElement("img");
  image.className = "product-image";
  image.src = `https://placehold.co/300x200?text=${encodeURIComponent(product.id)}`;
  image.alt = product.name;
  image.loading = "lazy";

  const info = document.createElement("div");
  info.className = "product-info";

  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.category;

  const name = document.createElement("h3");
  name.textContent = product.name;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = formatINR(product.price);

  const bottom = document.createElement("div");
  bottom.className = "product-bottom";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "add-button";
  button.textContent = product.inStock ? "Add to cart" : "Unavailable";
  button.disabled = !product.inStock;
  button.setAttribute("aria-label", `${product.inStock ? "Add" : "Unavailable:"} ${product.name}`);
  button.addEventListener("click", () => window.addToCart(product));

  bottom.append(price, button);
  info.append(category, name);
  if (!product.inStock) {
    const stock = document.createElement("span");
    stock.className = "stock-label";
    stock.textContent = "Out of stock";
    info.append(stock);
  }
  info.append(bottom);
  article.append(image, info);
  return article;
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const visibleProducts = products.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.name.toLocaleLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  grid.replaceChildren();
  if (visibleProducts.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No products match your search.";
    grid.append(empty);
  } else {
    visibleProducts.forEach(product => grid.append(createProductCard(product)));
  }
  resultCount.textContent = `Showing ${visibleProducts.length} of ${products.length} products`;
}

filterContainer.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  filterContainer.querySelectorAll("button[data-category]").forEach(item => {
    const selected = item === button;
    item.setAttribute("aria-pressed", String(selected));
    item.classList.toggle("active", selected);
  });
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);

async function loadProducts() {
  statusMessage.textContent = "Loading products…";
  grid.setAttribute("aria-busy", "true");
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Product data must be an array");
    products = data;
    statusMessage.textContent = "";
    renderProducts();
  } catch (error) {
    console.error("Product loading failed:", error);
    statusMessage.textContent = "Sorry, products could not be loaded. Please refresh.";
    resultCount.textContent = "Products unavailable";
  } finally {
    grid.setAttribute("aria-busy", "false");
  }
}

loadProducts();
