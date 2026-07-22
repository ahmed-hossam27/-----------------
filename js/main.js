document.getElementById("year").textContent = new Date().getFullYear();

var backTop = document.getElementById("backTop");
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backTop.classList.add("show");
  } else {
    backTop.classList.remove("show");
  }
});

var navLinks = document.querySelectorAll(".nav-link");
var navMenu = document.getElementById("navMenu");
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (navMenu.classList.contains("show")) {
      new bootstrap.Collapse(navMenu).hide();
    }
  });
});
