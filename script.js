// ===== Configuration =====
// Numéro WhatsApp de l'église, format international sans « + » ni espaces
const WHATSAPP_NUMBER = "243000000000";

// ===== Menu mobile =====
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
}

burger.addEventListener("click", () => {
  setMenu(!nav.classList.contains("is-open"));
});

// Fermer le menu après un clic sur un lien
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Fermer avec la touche Échap
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// ===== Année automatique dans le footer =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Formulaire : envoi du message sur WhatsApp =====
const form = document.getElementById("contact-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const text =
    "Bonjour, je vous écris depuis le site.\n\n" +
    "Nom : " + data.get("nom") + "\n" +
    "Contact : " + data.get("contact") + "\n\n" +
    "Message : " + data.get("message");

  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
  window.open(url, "_blank", "noopener");
  form.reset();
});