// ===========================
// Home Page Script
// ===========================

import { renderNavbar, renderFooter, showToast, getBasePath, updateCartBadge } from "./components.js";
import { sliderData, fetchProducts, fetchCategories } from "./data.js";
import { addToCart } from "./storage.js";
import { initSlider } from "./slider.js";

const basePath = getBasePath();

// Initialize page
const init = async () => {
  renderNavbar();

  // Init slider
  initSlider(sliderData, basePath);

  // Load categories
  await loadCategories();

  // Load featured products
  await loadFeaturedProducts();

  renderFooter();
};

// --- Categories Section ---
const loadCategories = async () => {
  try {
    const categories = await fetchCategories();
    const grid = document.getElementById("categoriesGrid");
    if (!grid) return;

    grid.innerHTML = categories
      .map(
        (cat) => `
        <a href="${basePath}pages/products.html?category=${encodeURIComponent(cat.name)}" class="category-card">
          <i class="${cat.icon}"></i>
          <h3>${cat.name}</h3>
          <p>${cat.count} منتجات</p>
        </a>
      `
      )
      .join("");
  } catch (error) {
    console.error("Error loading categories:", error);
  }
};

// --- Featured Products ---
const loadFeaturedProducts = async () => {
  const grid = document.getElementById("featuredGrid");
  if (!grid) return;

  // Show loading
  grid.innerHTML = '<div class="loading-spinner"><div class="spinner"></div></div>';

  try {
    const products = await fetchProducts();
    // Show top 3 rated products
    const featured = [...products].sort((a, b) => b.rating - a.rating).slice(0, 3);

    grid.innerHTML = featured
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
            <span class="product-card-badge">مميز</span>
          </div>
          <div class="product-card-body">
            <span class="product-card-category">${product.category}</span>
            <h3 class="product-card-name">
              <a href="${basePath}pages/product-details.html?id=${product.id}">${product.name}</a>
            </h3>
            <div class="product-card-price">${product.price} <span class="currency">ر.س</span></div>
            <div class="product-card-size">${product.size}</div>
          </div>
        </div>
      `
      )
      .join("");

    // Attach events
    attachProductEvents();
  } catch (error) {
    grid.innerHTML = '<p class="no-products">حدث خطأ في تحميل المنتجات</p>';
    console.error(error);
  }
};

// --- Product Card Events ---
const attachProductEvents = () => {
  // View buttons
  document.querySelectorAll(".btn-view").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      window.location.href = `${basePath}pages/product-details.html?id=${id}`;
    });
  });

  // Add to cart buttons
  document.querySelectorAll(".btn-add-cart").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      const products = await fetchProducts();
      const product = products.find((p) => p.id === id);
      if (product) {
        addToCart(product);
        updateCartBadge();
        showToast(`تم إضافة "${product.name}" إلى السلة`, "success");
      }
    });
  });

  // Card clicks
  document.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".overlay-btn")) return;
      const id = card.dataset.id;
      window.location.href = `${basePath}pages/product-details.html?id=${id}`;
    });
    card.style.cursor = "pointer";
  });
};

// Run
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
