// ===========================
// Order Success Page Script
// ===========================

import { renderNavbar, renderFooter, getBasePath } from "./components.js";

const basePath = getBasePath();

const init = () => {
  renderNavbar();

  const urlParams = new URLSearchParams(window.location.search);
  const orderNumber = urlParams.get("order") || "YAS-00000000";

  const orderEl = document.getElementById("orderNumber");
  if (orderEl) {
    orderEl.textContent = orderNumber;
  }

  // Update links with basePath
  const homeLink = document.getElementById("homeLink");
  const productsLink = document.getElementById("productsLink");

  if (homeLink) homeLink.href = `${basePath}index.html`;
  if (productsLink) productsLink.href = "products.html";

  renderFooter();
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
