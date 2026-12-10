const bouton = document.querySelector("#theme")
bouton.addEventListener("click", () => document.body.classList.toggle("dark"))

const menu = document.querySelector("#menu");
const burger = document.querySelector("#burger");

burger.addEventListener("click", () => menu.classList.toggle("ouverte"));

const swiper = new Swiper(".swiper", {
  effect: "cards",
  speed: 700,
  loop: true,
  pagination: { el: ".swiper-pagination", clickable: true },
  navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
  keyboard: { enabled: true }
});