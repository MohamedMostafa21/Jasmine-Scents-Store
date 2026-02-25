// ===========================
// Reusable Components - Navbar & Footer
// ===========================

import { getCurrentUser, logoutUser, getCartCount } from "./storage.js";

// Determine base path based on current page location
const getBasePath = () => {
  const path = window.location.pathname;
  if (path.includes("/pages/")) {
    return "../";
  }
  return "";
};

// --- Toast Notification ---
const showToast = (message, type = "success") => {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const iconMap = {
    success: "fas fa-check-circle",
    error: "fas fa-exclamation-circle",
    info: "fas fa-info-circle",
  };

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class="${iconMap[type] || iconMap.info}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-30px)";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
};

// --- Navbar ---
const renderNavbar = () => {
  const base = getBasePath();
  const user = getCurrentUser();
  const cartCount = getCartCount();

  // Determine active page
  const path = window.location.pathname.toLowerCase();
  const isHome = path.endsWith("index.html") || path.endsWith("/") || (!path.includes("pages/") && !path.includes(".html"));
  const isProducts = path.includes("products.html");
  const isCart = path.includes("cart.html");
  const isLogin = path.includes("login.html");
  const isRegister = path.includes("register.html");

  const userSection = user
    ? `
      <div class="user-menu">
        <span class="user-name"><i class="fas fa-user-circle"></i> ${user.name}</span>
        <button class="btn-logout" id="logoutBtn">تسجيل خروج</button>
      </div>
    `
    : `
      <div class="user-menu">
        <a href="${base}pages/login.html" class="btn-outline-custom" style="padding: 6px 16px; font-size: 0.85rem;">تسجيل دخول</a>
        <a href="${base}pages/register.html" class="btn-primary-custom" style="padding: 6px 16px; font-size: 0.85rem;">إنشاء حساب</a>
      </div>
    `;

  const navHTML = `
    <nav class="navbar-custom" id="mainNavbar">
      <div class="navbar-inner">
        <a href="${base}index.html" class="navbar-brand">
          <i class="fas fa-spray-can"></i>
          عطور الياسمين
        </a>

        <div class="navbar-links" id="navLinks">
          <a href="${base}index.html" class="${isHome ? "active" : ""}">الرئيسية</a>
          <a href="${base}pages/products.html" class="${isProducts ? "active" : ""}">المنتجات</a>
          <a href="${base}pages/cart.html" class="${isCart ? "active" : ""}">
            <span class="cart-icon">
              <i class="fas fa-shopping-cart"></i>
              ${cartCount > 0 ? `<span class="cart-badge" id="cartBadge">${cartCount}</span>` : '<span class="cart-badge" id="cartBadge" style="display:none">0</span>'}
            </span>
            السلة
          </a>
        </div>

        <div class="navbar-actions">
          ${userSection}
          <div class="menu-toggle" id="menuToggle">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </nav>
  `;

  // Insert navbar at the beginning of body
  document.body.insertAdjacentHTML("afterbegin", navHTML);

  // Event: Mobile toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  // Event: Logout
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      logoutUser();
      showToast("تم تسجيل الخروج بنجاح", "success");
      setTimeout(() => {
        window.location.href = `${base}index.html`;
      }, 500);
    });
  }

  // Navbar scroll effect
  window.addEventListener("scroll", () => {
    const navbar = document.getElementById("mainNavbar");
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }
  });
};

// --- Update Cart Badge ---
const updateCartBadge = () => {
  const badge = document.getElementById("cartBadge");
  if (badge) {
    const count = getCartCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? "flex" : "none";
  }
};

// --- Footer ---
const renderFooter = () => {
  const base = getBasePath();

  const footerHTML = `
    <footer class="footer-custom">
      <div class="container-custom">
        <div class="footer-grid">
          <div class="footer-col">
            <h4><i class="fas fa-spray-can"></i> عطور الياسمين</h4>
            <p>متجر متخصص في بيع أجود أنواع العطور العربية والعالمية. نقدم لكم تشكيلة فريدة من العطور الفاخرة التي تناسب جميع الأذواق.</p>
          </div>
          <div class="footer-col">
            <h4>روابط سريعة</h4>
            <ul>
              <li><a href="${base}index.html">الرئيسية</a></li>
              <li><a href="${base}pages/products.html">المنتجات</a></li>
              <li><a href="${base}pages/cart.html">سلة التسوق</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>تواصل معنا</h4>
            <ul>
              <li><i class="fas fa-phone-alt" style="color: var(--primary); margin-left: 8px;"></i> +966 50 123 4567</li>
              <li><i class="fas fa-envelope" style="color: var(--primary); margin-left: 8px;"></i> info@yasmin-perfumes.com</li>
              <li><i class="fas fa-map-marker-alt" style="color: var(--primary); margin-left: 8px;"></i> الرياض، المملكة العربية السعودية</li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>تابعنا</h4>
            <div class="footer-social">
              <a href="#"><i class="fab fa-instagram"></i></a>
              <a href="#"><i class="fab fa-twitter"></i></a>
              <a href="#"><i class="fab fa-snapchat-ghost"></i></a>
              <a href="#"><i class="fab fa-tiktok"></i></a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2026 عطور الياسمين - جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  `;

  document.body.insertAdjacentHTML("beforeend", footerHTML);
};

export { renderNavbar, renderFooter, updateCartBadge, showToast, getBasePath };
