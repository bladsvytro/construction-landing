/* main.js — навигация, калькулятор, reveal-анимации. Прогрессивное улучшение. */
"use strict";

/* ---------- Год в футере ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* ---------- Мобильное меню ---------- */
const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("nav-menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  // Закрывать меню при клике по ссылке
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* ---------- Калькулятор стоимости ---------- */
const calcForm = document.getElementById("calc-form");
if (calcForm) {
  const fmt = new Intl.NumberFormat("ru-RU");
  const totalEl = document.getElementById("calc-total");
  const recalc = () => {
    const area = Math.max(0, Number(calcForm.area.value) || 0);
    const rate = Number(calcForm.type.value) || 0;
    const extra = Number(calcForm.extra.value) || 0;
    const total = area * rate + extra;
    totalEl.textContent = `${fmt.format(total)} ₽`;
  };
  calcForm.addEventListener("input", recalc);
  recalc();
}

/* ---------- Reveal по скроллу (IntersectionObserver) ---------- */
const reveals = document.querySelectorAll("[data-reveal]");
if (reveals.length && "IntersectionObserver" in window
    && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((entries, obs) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -10% 0px" });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}
