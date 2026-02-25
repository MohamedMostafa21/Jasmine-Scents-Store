// ===========================
// Product Details Page Script
// ===========================

import { renderNavbar, renderFooter, showToast, updateCartBadge, getBasePath } from "./components.js";
import { fetchProductById, fetchProducts } from "./data.js";
import { addToCart } from "./storage.js";

const basePath = getBasePath();

let quantity = 1;

// --- Init ---
const init = async () => {
  renderNavbar();

  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");

  if (!productId) {
    showError();
    renderFooter();
    return;
  }

  await loadProductDetails(productId);
  await loadRelatedProducts(productId);

  renderFooter();
};

// --- Show Error ---
const showError = () => {
  const container = document.getElementById("productDetailsContainer");
  if (container) {
    container.innerHTML = `
      <div class="no-products" style="grid-column: 1 / -1; text-align: center; padding: 60px;">
        <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: var(--primary); margin-bottom: 15px;"></i>
        <h3>المنتج غير موجود</h3>
        <p>عذراً، لم نتمكن من العثور على المنتج المطلوب</p>
        <a href="products.html" class="btn-primary-custom" style="margin-top: 20px;">تصفح المنتجات</a>
      </div>
    `;
  }
};

// --- Load Product Details ---
const loadProductDetails = async (id) => {
  const container = document.getElementById("productDetailsContainer");
  if (!container) return;

  container.innerHTML = '<div class="loading-spinner" style="grid-column: 1 / -1;"><div class="spinner"></div></div>';

  try {
    const product = await fetchProductById(id);

    // Update page title
    document.title = `${product.name} - عطور الياسمين`;

    // Update breadcrumb
    const breadcrumbName = document.getElementById("breadcrumbProduct");
    if (breadcrumbName) breadcrumbName.textContent = product.name;

    container.innerHTML = `
      <div class="product-details-img">
        <img src="${basePath}${product.image}" alt="${product.name}">
      </div>
      <div class="product-details-info">
        <span class="product-details-category"><i class="fas fa-tag"></i> ${product.category}</span>
        <h1 class="product-details-name">${product.name}</h1>
        <p class="product-details-desc">${product.description}</p>
        <div class="product-details-meta">
          <div class="meta-item">
            <i class="fas fa-ruler-combined"></i>
            <span>الحجم: ${product.size}</span>
          </div>
          <div class="meta-item">
            <i class="fas fa-star"></i>
            <span>التقييم: ${product.rating}/5</span>
          </div>
          <div class="meta-item">
            <i class="fas fa-check-circle"></i>
            <span>${product.inStock ? "متوفر" : "غير متوفر"}</span>
          </div>
        </div>
        <div class="product-details-price">${product.price} <span class="currency" style="font-size: 1rem;">ر.س</span></div>
        
        <div class="quantity-selector">
          <label>الكمية:</label>
          <div class="quantity-controls">
            <button id="qtyMinus">−</button>
            <input type="number" id="qtyInput" value="1" min="1" max="10" readonly>
            <button id="qtyPlus">+</button>
          </div>
        </div>

        <div class="product-details-actions">
          <button class="btn-primary-custom" id="addToCartBtn" data-id="${product.id}">
            <i class="fas fa-cart-plus"></i> أضف إلى السلة
          </button>
          <a href="products.html" class="btn-outline-custom">
            <i class="fas fa-arrow-right"></i> تابع التسوق
          </a>
        </div>
      </div>
    `;

    // Quantity controls
    const qtyInput = document.getElementById("qtyInput");
    const qtyMinus = document.getElementById("qtyMinus");
    const qtyPlus = document.getElementById("qtyPlus");

    qtyMinus.addEventListener("click", () => {
      if (quantity > 1) {
        quantity--;
        qtyInput.value = quantity;
      }
    });

    qtyPlus.addEventListener("click", () => {
      if (quantity < 10) {
        quantity++;
        qtyInput.value = quantity;
      }
    });

    // Add to cart
    const addBtn = document.getElementById("addToCartBtn");
    addBtn.addEventListener("click", () => {
      addToCart(product, quantity);
      updateCartBadge();
      showToast(`تم إضافة "${product.name}" (${quantity}) إلى السلة`, "success");
    });
  } catch (error) {
    showError();
    console.error(error);
  }
};

// --- Related Products ---
const loadRelatedProducts = async (currentId) => {
  const grid = document.getElementById("relatedGrid");
  if (!grid) return;

  try {
    const products = await fetchProducts();
    const currentProduct = products.find((p) => p.id === parseInt(currentId));
    if (!currentProduct) return;

    const related = products
      .filter((p) => p.id !== parseInt(currentId) && p.category === currentProduct.category)
      .slice(0, 3);

    if (related.length === 0) {
      // Show other products if no same-category products
      const others = products.filter((p) => p.id !== parseInt(currentId)).slice(0, 3);
      renderRelated(others, grid);
    } else {
      renderRelated(related, grid);
    }
  } catch (error) {
    console.error(error);
  }
};

const renderRelated = (products, grid) => {
  grid.innerHTML = products
    .map(
      (product) => `
      <div class="product-card" data-id="${product.id}" style="cursor: pointer;" onclick="window.location.href='product-details.html?id=${product.id}'">
        <div class="product-card-img">
          <img src="${basePath}${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-card-body">
          <span class="product-card-category">${product.category}</span>
          <h3 class="product-card-name">${product.name}</h3>
          <div class="product-card-price">${product.price} <span class="currency">ر.س</span></div>
        </div>
      </div>
    `
    )
    .join("");
};

// Run
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
