/* ================================================
   KAMILLA KRATTET — javascript.js
   ================================================ */

/* ── MENU ── */

const burgerKnap = document.querySelector(".burger-knap");
const menu = document.querySelector(".menu");
const krydsKnap = document.querySelector(".kryds-knap");

// Sæt initial aria-hidden state via JS (ikke i HTML, for at undgå accessibility fejl)
menu.setAttribute("aria-hidden", "true");

function aabneMenu() {
  burgerKnap.classList.add("aktiv");
  menu.classList.add("aktiv");
  burgerKnap.setAttribute("aria-expanded", "true");
  menu.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function lukMenu() {
  burgerKnap.classList.remove("aktiv");
  menu.classList.remove("aktiv");
  burgerKnap.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

burgerKnap.addEventListener("click", aabneMenu);
krydsKnap.addEventListener("click", lukMenu);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lukMenu();
});

/* ── AKTIV SIDE I MENU ── */

const aktuelSti = window.location.pathname.split("/").pop();
document.querySelectorAll(".link-menu").forEach((link) => {
  if (link.getAttribute("href") === aktuelSti) {
    link.classList.add("aktiv-side");
  }
});

/* ── PIL TIL TOPPEN ── */

const topPil = document.querySelector(".top-pil");

if (topPil) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      topPil.classList.add("synlig");
    } else {
      topPil.classList.remove("synlig");
    }
  });
}
/* ── KLIK PÅ PIL TIL TOPPEN ── */

if (topPil) {
  topPil.addEventListener("click", (e) => {
    e.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
/* ── HEADER SKJULES VED SCROLL ── */

const header = document.querySelector(".header");
let sidsteScroll = 0;

window.addEventListener("scroll", () => {
  const nuvaerendeScroll = window.scrollY;

  if (nuvaerendeScroll > sidsteScroll && nuvaerendeScroll > 100 && !menu.classList.contains("aktiv")) {
    header.classList.add("skjult");
  } else {
    header.classList.remove("skjult");
  }

  sidsteScroll = nuvaerendeScroll;
});
