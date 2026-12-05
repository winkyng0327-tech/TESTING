/* =========================================================
   拾味餅室 Crumb & Tea — 主腳本 (js/main.js)
   包含：
   1. 手機版選單開關
   2. 產品頁分類篩選
   3. GTM dataLayer 事件追蹤：whatsapp_click (GA4)
   ========================================================= */

(function () {
  "use strict";

  // 確保 dataLayer 已初始化（即使 GTM 尚未載入也不會報錯）
  window.dataLayer = window.dataLayer || [];

  // 1. 手機版導覽列開關
  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. 產品頁分類篩選
  var filterButtons = document.querySelectorAll(".filter-btn");
  var productCards = document.querySelectorAll(".product-card[data-category]");

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var selected = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");

        productCards.forEach(function (card) {
          var category = card.getAttribute("data-category");
          if (selected === "all" || category === selected) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });
  }

  // 3. WhatsApp 點擊追蹤：發送 whatsapp_click 事件至 GTM dataLayer
  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href*="wa.me"]');
    if (!link) return;

    var payload = {
      event: "whatsapp_click",
      button_location: link.getAttribute("data-wa-location") || "unknown",
      product_name: link.getAttribute("data-product-name") || "general_inquiry",
      page_path: window.location.pathname,
      link_url: link.href
    };

    window.dataLayer.push(payload);
  });
})();
