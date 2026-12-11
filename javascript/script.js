// const bouton = document.querySelector("#theme");
// bouton.addEventListener("click", () => document.body.classList.toggle("dark"));

// const menu = document.querySelector("#menu");
// const burger = document.querySelector("#burger");

// burger.addEventListener("click", () => menu.classList.toggle("ouverte"));

// const swiper = new Swiper(".swiper", {
//   effect: "cartes",
//   speed: 700,
//   loop: true,
//   pagination: { el: ".swiper-pagination", clickable: true },
//   navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
//   keyboard: { enabled: true }
// });

// 1. Gestion du thème sombre
const bouton = document.querySelector("#theme");
if (bouton) {
    bouton.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });
}

// 2. Gestion du menu burger
const menu = document.querySelector("#menu");
const burger = document.querySelector("#burger");
if (burger && menu) {
    burger.addEventListener("click", () => {
        menu.classList.toggle("ouverte");
    });
}

// 3. Initialisation du carrousel Swiper
const swiperElement = document.querySelector(".swiper");
if (swiperElement) {
    const swiper = new Swiper(".swiper", {
        effect: "cube", // Corrigé : "cards" en anglais au lieu de "cartes"
        speed: 700,
        loop: true,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        keyboard: {
            enabled: true,
        },
    });
}
