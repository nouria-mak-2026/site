const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const modal = document.querySelector(".modal");
const form = document.querySelector("#appointment-form");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll("[data-open-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector("input").focus();
  });
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.textContent = "Demande envoyée ✓";
  button.disabled = true;
  setTimeout(() => {
    modal.hidden = true;
    document.body.style.overflow = "";
    form.reset();
    button.textContent = "Demander un rendez-vous";
    button.disabled = false;
  }, 1400);
});
