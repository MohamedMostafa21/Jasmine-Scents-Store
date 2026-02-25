// ===========================
// Cart Page Script
// ===========================

import { renderNavbar, renderFooter, showToast, updateCartBadge, getBasePath } from "./components.js";
import { getCart, removeFromCart, updateCartQuantity, getCartTotal, clearCart, getCurrentUser } from "./storage.js";

const basePath = getBasePath();

// --- Init ---
const init = () => {
  renderNavbar();
  renderCart();
  renderFooter();
};

// --- Render Cart ---
const renderCart = () => {
  const container = document.getElementById("cartContainer");
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-cart"></i>
        <h2>سلة التسوق فارغة</h2>
        <p style="color: var(--text-muted); margin-bottom: 20px;">لم تقم بإضافة أي منتجات بعد</p>
        <a href="products.html" class="btn-primary-custom">
          <i class="fas fa-store"></i> تصفح المنتجات
        </a>
      </div>
    `;
    return;
  }

  const total = getCartTotal();
  const shipping = total >= 500 ? 0 : 30;
  const grandTotal = total + shipping;

  container.innerHTML = `
    <div class="cart-table-wrapper">
      <table class="cart-table">
        <thead>
          <tr>
            <th>المنتج</th>
            <th>السعر</th>
            <th>الكمية</th>
            <th>الإجمالي</th>
            <th>حذف</th>
          </tr>
        </thead>
        <tbody>
          ${cart
            .map(
              (item) => `
              <tr data-id="${item.id}">
                <td data-label="المنتج">
                  <div class="cart-item-info">
                    <div class="cart-item-img">
                      <img src="${basePath}${item.image}" alt="${item.name}">
                    </div>
                    <div>
                      <div class="cart-item-name">${item.name}</div>
                      <div class="cart-item-size">${item.size}</div>
                    </div>
                  </div>
                </td>
                <td data-label="السعر">
                  <span class="cart-item-price">${item.price} ر.س</span>
                </td>
                <td data-label="الكمية">
                  <div class="cart-item-quantity">
                    <div class="quantity-controls">
                      <button class="qty-minus" data-id="${item.id}">−</button>
                      <input type="number" value="${item.quantity}" min="1" max="10" readonly class="qty-value" data-id="${item.id}">
                      <button class="qty-plus" data-id="${item.id}">+</button>
                    </div>
                  </div>
                </td>
                <td data-label="الإجمالي">
                  <span class="cart-item-total">${item.price * item.quantity} ر.س</span>
                </td>
                <td data-label="حذف">
                  <button class="cart-item-remove" data-id="${item.id}" title="حذف">
                    <i class="fas fa-trash-alt"></i>
                  </button>
                </td>
              </tr>
            `
            )
            .join("")}
        </tbody>
      </table>
    </div>

    <div class="cart-summary">
      <h3><i class="fas fa-receipt"></i> ملخص الطلب</h3>
      <div class="cart-summary-row">
        <span>المجموع الفرعي</span>
        <span>${total} ر.س</span>
      </div>
      <div class="cart-summary-row">
        <span>الشحن</span>
        <span>${shipping === 0 ? "مجاني" : shipping + " ر.س"}</span>
      </div>
      ${shipping === 0 ? '<div class="cart-summary-row" style="color: var(--success); font-size: 0.85rem;"><span>🎉 شحن مجاني للطلبات فوق 500 ر.س</span></div>' : ""}
      <div class="cart-summary-row total">
        <span>الإجمالي الكلي</span>
        <span>${grandTotal} ر.س</span>
      </div>
      <button class="btn-primary-custom" id="checkoutBtn">
        <i class="fas fa-credit-card"></i> إتمام الطلب
      </button>
      <button class="btn-outline-custom" id="clearCartBtn" style="width: 100%; margin-top: 10px; padding: 10px; font-size: 0.9rem;">
        <i class="fas fa-trash"></i> تفريغ السلة
      </button>
    </div>
  `;

  attachCartEvents();
};

// --- Cart Events ---
const attachCartEvents = () => {
  // Quantity minus
  document.querySelectorAll(".qty-minus").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const input = document.querySelector(`.qty-value[data-id="${id}"]`);
      const currentQty = parseInt(input.value);
      if (currentQty > 1) {
        updateCartQuantity(id, currentQty - 1);
        updateCartBadge();
        renderCart();
      }
    });
  });

  // Quantity plus
  document.querySelectorAll(".qty-plus").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const input = document.querySelector(`.qty-value[data-id="${id}"]`);
      const currentQty = parseInt(input.value);
      if (currentQty < 10) {
        updateCartQuantity(id, currentQty + 1);
        updateCartBadge();
        renderCart();
      }
    });
  });

  // Remove item
  document.querySelectorAll(".cart-item-remove").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      removeFromCart(id);
      updateCartBadge();
      showToast("تم حذف المنتج من السلة", "info");
      renderCart();
    });
  });

  // Clear cart
  const clearBtn = document.getElementById("clearCartBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (confirm("هل تريد تفريغ السلة بالكامل؟")) {
        clearCart();
        updateCartBadge();
        showToast("تم تفريغ السلة", "info");
        renderCart();
      }
    });
  }

  // Checkout
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const user = getCurrentUser();
      if (!user) {
        showToast("يجب تسجيل الدخول أولاً لإتمام الطلب", "error");
        setTimeout(() => {
          window.location.href = "login.html";
        }, 1500);
        return;
      }

      // Generate order number
      const orderNumber = "YAS-" + Date.now().toString().slice(-8);
      
      // Clear cart
      clearCart();
      updateCartBadge();

      // Redirect to success
      window.location.href = `order-success.html?order=${orderNumber}`;
    });
  }
};

// Run
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
