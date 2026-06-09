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

// ── SCROLL ANIMATIONER MED PROJEKTERNE ──
const animerElementer = document.querySelectorAll(".projekter-overskrift, .projektbillede, .projekttekst");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Lille forsinkelse på billedet så tekst og billede ikke rammer samtidig
        const forsinkelse = entry.target.classList.contains("projektbillede") ? 150 : 0;
        setTimeout(() => {
          entry.target.classList.add("synlig");
        }, forsinkelse);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 },
);

animerElementer.forEach((el) => observer.observe(el));

// ── POPUP OVERLAY ──

const popupAabenKnapper = document.querySelectorAll(".popup-aaben");
const popupLukKnapper = document.querySelectorAll(".popup-luk");
const allePopups = document.querySelectorAll(".popup-overlay");

// Åbn popup
popupAabenKnapper.forEach((knap) => {
  knap.addEventListener("click", () => {
    const popupId = knap.dataset.popup;
    const popup = document.getElementById(popupId);
    if (popup) {
      popup.classList.add("aktiv");
      popup.removeAttribute("inert");
      document.body.style.overflow = "hidden";
    }
  });
});

// Luk popup via ✕ knap
popupLukKnapper.forEach((knap) => {
  knap.addEventListener("click", () => {
    const popup = knap.closest(".popup-overlay");
    if (popup) {
      popup.classList.remove("aktiv");
      popup.setAttribute("inert", "");
      document.body.style.overflow = "";
    }
  });
});

// Luk popup med Escape-tasten
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    allePopups.forEach((popup) => {
      popup.classList.remove("aktiv");
    });
    document.body.style.overflow = "";
  }
});
