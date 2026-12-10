const bouton = document.querySelector("#theme")
bouton.addEventListener("click", () => document.body.classList.toggle("dark"))

const menu = document.querySelector("#menu");
const burger = document.querySelector("#burger");

burger.addEventListener("click", () => menu.classList.toggle("ouverte"));