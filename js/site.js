(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        const isDark = root.getAttribute("data-theme") === "dark";
        const next = isDark ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
      });
    }

    // Publication year filter
    const filterButtons = document.querySelectorAll("[data-pub-filter]");
    const pubItems = document.querySelectorAll(".pub-item[data-year]");
    if (filterButtons.length && pubItems.length) {
      filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const year = btn.getAttribute("data-pub-filter");
          filterButtons.forEach(function (b) {
            b.classList.toggle("active", b === btn);
          });
          pubItems.forEach(function (item) {
            const matches = year === "all" || item.getAttribute("data-year") === year;
            item.classList.toggle("is-hidden", !matches);
          });
        });
      });
    }
  });
})();
