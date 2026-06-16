/* form.js — отправка заявки без перезагрузки (fetch + FormData) + валидация + модалка.
 *
 * Поддерживается ДВА бэкенд-free способа отправки (см. README):
 *   1) FormSubmit  — action="https://formsubmit.co/EMAIL" (по умолчанию).
 *   2) Telegram-бот — заполните TELEGRAM ниже и форма отправит сообщение в чат.
 * Если JS отключён, форма отправляется обычным POST на FormSubmit (graceful).
 */
"use strict";

/* === Вариант 2: отправка в Telegram (опционально) ===
 * Чтобы включить: вставьте токен бота и chat_id, и раскомментируйте USE_TELEGRAM.
 * ВНИМАНИЕ: токен в публичном репозитории виден всем. Для продакшена используйте
 * прокси (Apps Script / Cloudflare Worker). Для лида/демо — допустимо. */
const TELEGRAM = {
  enabled: false,
  token: "YOUR_BOT_TOKEN",      // 123456:ABC...
  chatId: "YOUR_CHAT_ID",       // -100123... или ваш user id
};

const form = document.getElementById("lead-form");
const modal = document.getElementById("thanks-modal");
const modalClose = document.getElementById("thanks-close");

function showError(field, show) {
  const wrap = field.closest(".field");
  const err = wrap?.querySelector(".field__err");
  if (wrap) wrap.toggleAttribute("data-invalid", show);
  if (err) err.hidden = !show;
  if (show) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
}

function validPhone(value) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function openModal() {
  if (typeof modal?.showModal === "function") modal.showModal();
  else alert("Заявка принята! Мы перезвоним в течение 15 минут.");
}
modalClose?.addEventListener("click", () => modal.close());
modal?.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

async function sendTelegram(data) {
  const text =
    `🏗 Новая заявка (СтройРесурс)\n` +
    `👤 Имя: ${data.name}\n📞 Телефон: ${data.phone}\n💬 ${data.comment || "—"}`;
  const url = `https://api.telegram.org/bot${TELEGRAM.token}/sendMessage`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: TELEGRAM.chatId, text }),
  });
  if (!res.ok) throw new Error("Telegram error");
}

form?.addEventListener("submit", async (e) => {
  const name = form.elements.name;
  const phone = form.elements.phone;
  let ok = true;

  if (!name.value.trim()) { showError(name, true); ok = false; } else showError(name, false);
  if (!validPhone(phone.value)) { showError(phone, true); ok = false; } else showError(phone, false);

  // honeypot: если бот заполнил скрытое поле — тихо «успешно»
  if (form.elements._honey?.value) { e.preventDefault(); openModal(); return; }

  if (!ok) { e.preventDefault(); (name.value ? phone : name).focus(); return; }

  // Прогрессивное улучшение: перехватываем отправку только если есть fetch
  e.preventDefault();
  const btn = form.querySelector("button[type=submit]");
  const original = btn.textContent;
  btn.disabled = true; btn.textContent = "Отправляем…";

  const data = Object.fromEntries(new FormData(form).entries());

  try {
    if (TELEGRAM.enabled) {
      await sendTelegram(data);
    } else {
      // FormSubmit AJAX endpoint
      const res = await fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error("Network error");
    }
    form.reset();
    openModal();
  } catch (err) {
    // Фолбэк: обычная отправка формы (перезагрузка), чтобы лид не потерялся
    btn.textContent = original; btn.disabled = false;
    form.submit();
  } finally {
    btn.textContent = original; btn.disabled = false;
  }
});
