/* ==========================================================================
   Shiv Shankar Tent House — Shared Quantity Picker Modal (1 to 120)
   Exposes window.openQtyPicker({ itemName, currentQty, onSelect })
   ========================================================================== */
(() => {
  "use strict";

  const MIN_QTY = 1;
  const MAX_QTY = 120;

  let backdrop = null;
  let titleEl = null;
  let subtitleEl = null;
  let gridEl = null;
  let closeBtn = null;
  let activeCallback = null;
  let lastTrigger = null;

  const isHindi = () => document.documentElement.lang === "hi";

  function ensureModal() {
    if (backdrop) return;

    backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.id = "qtyPickerModal";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "qtyModalTitle");
    backdrop.setAttribute("aria-hidden", "true");

    backdrop.innerHTML = `
      <div class="modal-card qty-modal-card">
        <button type="button" class="modal-close" id="qtyModalClose" aria-label="Close popup">&times;</button>
        <h2 class="modal-title" id="qtyModalTitle">Select Quantity</h2>
        <p class="qty-modal-subtitle" id="qtyModalSubtitle"></p>
        <div class="qty-grid" id="qtyModalGrid" role="listbox" aria-label="Quantity from 1 to 120"></div>
      </div>
    `;

    document.body.appendChild(backdrop);

    titleEl = backdrop.querySelector("#qtyModalTitle");
    subtitleEl = backdrop.querySelector("#qtyModalSubtitle");
    gridEl = backdrop.querySelector("#qtyModalGrid");
    closeBtn = backdrop.querySelector("#qtyModalClose");

    const frag = document.createDocumentFragment();
    for (let n = MIN_QTY; n <= MAX_QTY; n += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "qty-option-btn";
      btn.setAttribute("data-qty", String(n));
      btn.setAttribute("role", "option");
      btn.textContent = String(n);
      btn.addEventListener("click", () => {
        if (typeof activeCallback === "function") activeCallback(n);
        closeModal();
      });
      frag.appendChild(btn);
    }
    gridEl.appendChild(frag);

    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  function closeModal() {
    if (!backdrop || !backdrop.classList.contains("is-open")) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-backdrop.is-open") && !document.querySelector(".menu-viewport.is-open")) {
      document.body.classList.remove("modal-open");
    }
    activeCallback = null;
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  window.QTY_LIMITS = { min: MIN_QTY, max: MAX_QTY };

  window.openQtyPicker = ({ itemName, currentQty, onSelect, trigger }) => {
    ensureModal();
    activeCallback = onSelect;
    lastTrigger = trigger || null;

    const hi = isHindi();
    titleEl.textContent = hi ? "मात्रा चुनें" : "Select Quantity";
    subtitleEl.textContent = itemName
      ? (hi ? `${itemName} — 1 से 120 चुनें` : `${itemName} — choose 1 to 120`)
      : (hi ? "1 से 120 तक चुनें" : "Choose a quantity from 1 to 120");

    const clamped = Math.max(MIN_QTY, Math.min(MAX_QTY, Number(currentQty) || 1));
    let selectedBtn = null;
    gridEl.querySelectorAll(".qty-option-btn").forEach((btn) => {
      const active = Number(btn.getAttribute("data-qty")) === clamped;
      btn.classList.toggle("is-selected", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
      if (active) selectedBtn = btn;
    });

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    window.requestAnimationFrame(() => {
      if (selectedBtn && typeof selectedBtn.scrollIntoView === "function") {
        selectedBtn.scrollIntoView({ block: "center" });
      }
      if (closeBtn) closeBtn.focus();
    });
  };
})();
