// ===========================
// Products Page Script
// ===========================

import { renderNavbar, renderFooter, showToast, updateCartBadge, getBasePath } from "./components.js";
import { fetchProducts } from "./data.js";
import { addToCart } from "./storage.js";

const basePath = getBasePath();

let allProducts = [];
let filteredProducts = [];

// --- Init ---
const init = async () => {
  renderNavbar();
  await loadProducts();
  setupFilters();
  renderFooter();
};

// --- Load Products ---
const loadProducts = async () => {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  grid.innerHTML = '<div class="loading-spinner"><div class="spinner"></div></div>';

  try {
    allProducts = await fetchProducts();
    filteredProducts = [...allProducts];

    // Check URL params for category filter
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get("category");
    if (categoryParam) {
      const categorySelect = document.getElementById("filterCategory");
      if (categorySelect) {
        categorySelect.value = categoryParam;
      }
      filteredProducts = allProducts.filter((p) => p.category === categoryParam);
    }

    renderProducts(filteredProducts);
  } catch (error) {
    grid.innerHTML = '<div class="no-products"><i class="fas fa-exclamation-triangle"></i><p>حدث خطأ في تحميل المنتجات</p></div>';
    console.error(error);
  }
};

// --- Render Products ---
const renderProducts = (products) => {
  const grid = document.getElementById("productsGrid");
  const countEl = document.getElementById("productsCount");

  if (!grid) return;

  if (countEl) {
    countEl.textContent = `عرض ${products.length} من ${allProducts.length} منتج`;
  }

  if (products.length === 0) {
    grid.innerHTML = `
      <div class="no-products" style="grid-column: 1 / -1;">
        <i class="fas fa-search"></i>
        <h3>لا توجد منتجات</h3>
        <p>حاول تغيير معايير البحث</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = products
    .map(
      (product) => `
      <div class="product-card" data-id="${product.id}">
        <div class="product-card-img">
          <img src="${basePath}${product.image}" alt="${product.name}" loading="lazy">
          <div class="product-card-overlay">
            <button class="overlay-btn btn-view" data-id="${product.id}" title="عرض التفاصيل">
              <i class="fas fa-eye"></i>
            </button>
            <button class="overlay-btn btn-add-cart" data-id="${product.id}" title="أضف للسلة">
              <i class="fas fa-cart-plus"></i>
            </button>
          </div>
        </div>
        <div class="product-card-body">
          <span class="product-card-category">${product.category}</span>
          <h3 class="product-card-name">
            <a href="product-details.html?id=${product.id}">${product.name}</a>
          </h3>
          <div class="product-card-price">${product.price} <span class="currency">ر.س</span></div>
          <div class="product-card-size">${product.size}</div>
        </div>
      </div>
    `
    )
    .join("");

  attachProductEvents();
};

// --- Product Events ---
const attachProductEvents = () => {
  document.querySelectorAll(".btn-view").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      window.location.href = `product-details.html?id=${btn.dataset.id}`;
    });
  });

  document.querySelectorAll(".btn-add-cart").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      const product = allProducts.find((p) => p.id === id);
      if (product) {
        addToCart(product);
        updateCartBadge();
        showToast(`تم إضافة "${product.name}" إلى السلة`, "success");
      }
    });
  });

  document.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".overlay-btn")) return;
      window.location.href = `product-details.html?id=${card.dataset.id}`;
    });
    card.style.cursor = "pointer";
  });
};

// --- Filters ---
const setupFilters = () => {
  const categorySelect = document.getElementById("filterCategory");
  const priceSelect = document.getElementById("filterPrice");
  const sizeSelect = document.getElementById("filterSize");
  const resetBtn = document.getElementById("filterReset");

  const applyFilters = () => {
    let results = [...allProducts];

    // Category filter
    const category = categorySelect?.value;
    if (category) {
      results = results.filter((p) => p.category === category);
    }

    // Price filter
    const priceRange = priceSelect?.value;
    if (priceRange) {
      const [min, max] = priceRange.split("-").map(Number);
      results = results.filter((p) => {
        if (max) {
          return p.price >= min && p.price <= max;
        }
        return p.price >= min;
      });
    }

    // Size filter
    const size = sizeSelect?.value;
    if (size) {
      results = results.filter((p) => p.size === size);
    }

    filteredProducts = results;
    renderProducts(filteredProducts);
  };

  categorySelect?.addEventListener("change", applyFilters);
  priceSelect?.addEventListener("change", applyFilters);
  sizeSelect?.addEventListener("change", applyFilters);

  resetBtn?.addEventListener("click", () => {
    if (categorySelect) categorySelect.value = "";
    if (priceSelect) priceSelect.value = "";
    if (sizeSelect) sizeSelect.value = "";
    filteredProducts = [...allProducts];
    renderProducts(filteredProducts);
  });
};

// Run
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
