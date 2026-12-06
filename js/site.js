// Small helpers for the demo page. Bootstrap does the menu and the FAQ.
(function () {
  "use strict";

  // Year in the footer, from local date parts.
  var year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = year; });

  // Close the phone menu after a tap on a link.
  var menu = document.getElementById("mainNav");
  if (menu && window.bootstrap) {
    menu.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        if (menu.classList.contains("show")) window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      });
    });
  }
})();
