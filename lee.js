
// SLIDER
let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 5000);

// MENU MOBILE
function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("show");
}
