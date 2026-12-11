// Theme toggle (remembered per browser) and back-to-top button.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme");
  btn.addEventListener("click", function () {
    var next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  var up = document.querySelector(".totop");
  function toggleUp() { up.classList.toggle("show", window.scrollY > 600); }
  window.addEventListener("scroll", toggleUp, { passive: true });
  toggleUp();
})();
