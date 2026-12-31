(() => {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const CART_KEY = "ssth_cart";

  let lang = "hi";
  try {
    lang = sessionStorage.getItem("ssth_lang") === "en" ? "en" : "hi";
  } catch (_) {
    lang = "hi";
  }
  const isHi = lang === "hi";
  document.documentElement.lang = lang;

  const COPY = {
    en: {
      docTitle: "Cart — Shiv Shankar Tent House",
      pageTitle: "Cart",
      note: 'Note: Your cart items will be cleared when you close or leave this browser session. To confirm your booking enquiry, please click the "Book Items" button below.',
      catererTitle: "Caterer Items",
      eventTitle: "Event Items",
      total: "Total",
      grandTotal: "Grand\nTotal",
      addMore: "Add More",
      bookItems: "Book Items",
      emptyTitle: "Your cart is empty",
      emptyDesc: 'Tap "Add More" below to choose Caterer Items or Event Items for your booking enquiry.',
      addModalTitle: "Add More Items",
      addModalDesc: "Choose which list you would like to add items from.",
      addCatererBtn: "Add More Caterer Items",
      addEventBtn: "Add More Event Items",
      bookModalTitle: "Send Booking Enquiry",
      bookModalDesc:
        "Continue by sending your selected items to our WhatsApp number. Your full item list and estimated per-day total will automatically appear in the message box so you can review and send it directly.",
      bookNameLabel: "Your Name",
      bookNamePlaceholder: "Enter your full name",
      bookPhoneLabel: "Phone Number",
      bookPhonePlaceholder: "Enter your phone number",
      bookAddressLabel: "Event / Delivery Address",
      bookAddressPlaceholder: "Enter full address where items are needed",
      bookHint: "Please enter your name, phone number, and address to continue.",
      bookContinue: "Continue on WhatsApp",
      waTitle: "Chat on WhatsApp",
      waDesc: "Start a quick conversation with Shiv Shankar Tent House for availability and pricing.",
      waContinue: "Continue on WhatsApp",
      footerHeading1: "Let’s Plan Your Next",
      footerHeadingWord: "Event",
      msgWhatsapp: "Msg On WhatsApp",
      callNow: "Call Now",
      footerBrand: "Shiv Shankar",
      footerSub: "Tent Supply",
      copied: "Number copied: ",
      removeAria: "Remove item",
      headerShiv: "Shiv",
      headerShankar: "Shankar",
      menuCaterer: "Caterer Items",
      menuEventItems: "Event Items",
      menuPlanning: "Event Planning",
      menuWork: "Our Work",
      menuCart: "Cart",
      menuTerms: "Terms & conditions"
    },
    hi: {
      docTitle: "कार्ट — शिव शंकर टेंट हाउस",
      pageTitle: "कार्ट",
      note: 'नोट: इस ब्राउज़र सेशन को बंद करने या छोड़ने पर कार्ट में चुने गए सभी सामान हट जाएँगे। अपनी बुकिंग भेजने के लिए नीचे "बुक करें" बटन दबाएँ।',
      catererTitle: "कैटरिंग का सामान",
      eventTitle: "इवेंट आइटम्स",
      total: "कुल",
      grandTotal: "कुल\nयोग",
      addMore: "और जोड़ें",
      bookItems: "बुक करें",
      emptyTitle: "आपका कार्ट खाली है",
      emptyDesc: 'कैटरिंग या इवेंट सामान जोड़ने के लिए नीचे "और जोड़ें" बटन दबाएँ।',
      addModalTitle: "और सामान जोड़ें",
      addModalDesc: "चुनें कि आप किस सूची से और सामान जोड़ना चाहते हैं।",
      addCatererBtn: "कैटरिंग का सामान जोड़ें",
      addEventBtn: "इवेंट आइटम्स जोड़ें",
      bookModalTitle: "व्हाट्सऐप पर बुकिंग भेजें",
      bookModalDesc:
        "जारी रखने पर आपका व्हाट्सऐप खुलेगा और आपके चुने गए सभी सामान व अनुमानित प्रति-दिन कुल राशि अपने आप संदेश में लिखकर आ जाएगी। आप जाँचकर सीधे हमें भेज सकते हैं।",
      bookNameLabel: "आपका नाम",
      bookNamePlaceholder: "अपना पूरा नाम लिखें",
      bookPhoneLabel: "फ़ोन नंबर",
      bookPhonePlaceholder: "अपना फ़ोन नंबर लिखें",
      bookAddressLabel: "कार्यक्रम / डिलीवरी का पता",
      bookAddressPlaceholder: "जहाँ सामान चाहिए वह पूरा पता लिखें",
      bookHint: "जारी रखने के लिए कृपया नाम, फ़ोन नंबर और पता भरें।",
      bookContinue: "व्हाट्सऐप पर जारी रखें",
      waTitle: "व्हाट्सऐप पर बात करें",
      waDesc: "उपलब्धता और कीमत के लिए शिव शंकर टेंट हाउस से तुरंत बात करें।",
      waContinue: "व्हाट्सऐप पर जारी रखें",
      footerHeading1: "आइए, आपके अगले",
      footerHeadingWord: "आयोजन की योजना बनाएँ",
      msgWhatsapp: "व्हाट्सऐप पर संदेश भेजें",
      callNow: "अभी कॉल करें",
      footerBrand: "शिव शंकर",
      footerSub: "टेंट किराया सेवा",
      copied: "नंबर कॉपी हो गया: ",
      removeAria: "आइटम हटाएँ",
      headerShiv: "शिव",
      headerShankar: "शंकर",
      menuCaterer: "कैटरिंग का सामान",
      menuEventItems: "इवेंट आइटम्स",
      menuPlanning: "इवेंट प्लानिंग",
      menuWork: "हमारा काम",
      menuCart: "कार्ट",
      menuTerms: "नियम और शर्तें"
    }
  };
  const copy = COPY[lang];
  document.title = copy.docTitle;

  const body = document.body;
  const header = document.getElementById("siteHeader");
  const headerMenuBtn = document.getElementById("headerMenuBtn");
  const menuViewport = document.getElementById("menuViewport");
  const contentEl = document.getElementById("cartContent");
  const grandTotalEl = document.getElementById("cartGrandTotal");
  const addMoreBtn = document.getElementById("addMoreBtn");
  const bookItemsBtn = document.getElementById("bookItemsBtn");
  const addMoreModal = document.getElementById("addMoreModal");
  const addMoreModalClose = document.getElementById("addMoreModalClose");
  const bookModal = document.getElementById("bookModal");
  const bookModalClose = document.getElementById("bookModalClose");
  const bookContinueLink = document.getElementById("bookContinueLink");
  const bookNameInput = document.getElementById("bookNameInput");
  const bookPhoneInput = document.getElementById("bookPhoneInput");
  const bookAddressInput = document.getElementById("bookAddressInput");
  const bookHint = document.getElementById("bookHint");
  const whatsappModal = document.getElementById("whatsappModal");
  const whatsappModalClose = document.getElementById("whatsappModalClose");
  const whatsappContinueLink = document.getElementById("whatsappContinueLink");
  const footerWhatsappBtn = document.getElementById("footerWhatsappBtn");
  const footerCallBtn = document.getElementById("footerCallBtn");
  const footerEmailLink = document.getElementById("footerEmailLink");
  const footerPhoneLink = document.getElementById("footerPhoneLink");
  const toastEl = document.getElementById("toast");

  document.querySelectorAll("[data-copy]").forEach((el) => {
    const key = el.getAttribute("data-copy");
    if (copy[key] !== undefined) el.textContent = copy[key];
  });
  document.querySelectorAll("[data-placeholder-copy]").forEach((el) => {
    const key = el.getAttribute("data-placeholder-copy");
    if (copy[key] !== undefined) el.setAttribute("placeholder", copy[key]);
  });
  const grandLabelEl = document.getElementById("cartGrandLabel");
  if (grandLabelEl) grandLabelEl.innerHTML = copy.grandTotal.replace("\n", "<br />");

  /* ------------------------------------------------------------------------
     Session-Based Cart Helpers (clears automatically when browser/tab closes)
     ------------------------------------------------------------------------ */
  function readCart() {
    try {
      const parsed = JSON.parse(sessionStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function writeCart(items) {
    try {
      sessionStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (_) {}
  }

  function parseRateRange(rateStr) {
    const nums = String(rateStr || "").match(/\d+/g);
    if (!nums || !nums.length) return { min: 0, max: 0 };
    const values = nums.map((n) => parseInt(n, 10)).filter((n) => !Number.isNaN(n));
    return {
      min: Math.min(...values),
      max: Math.max(...values)
    };
  }

  const clampQty = (v) => Math.max(1, Math.min(120, parseInt(v, 10) || 1));

  function sumItems(items) {
    return items.reduce(
      (acc, item) => {
        const qty = clampQty(item.qty);
        const range = parseRateRange(item.rateEn || item.rateHi);
        return { min: acc.min + range.min * qty, max: acc.max + range.max * qty };
      },
      { min: 0, max: 0 }
    );
  }

  function formatTotal(range) {
    if (range.min === 0 && range.max === 0) return "₹0";
    if (range.min === range.max) return `₹${range.min}`;
    return `₹${range.min}–₹${range.max}`;
  }

  function getCustomerDetails() {
    const name = bookNameInput ? bookNameInput.value.trim() : "";
    const phone = bookPhoneInput ? bookPhoneInput.value.trim() : "";
    const address = bookAddressInput ? bookAddressInput.value.trim() : "";
    const phoneDigits = phone.replace(/\D/g, "").length;
    const valid = name.length > 0 && phoneDigits >= 7 && address.length > 0;
    return { name, phone, address, valid };
  }

  function buildWhatsAppBookingUrl(items) {
    const { name, phone, address } = getCustomerDetails();
    const caterer = items.filter((it) => it.category === "caterer");
    const events = items.filter((it) => it.category === "event");
    const divider = "──────────────────";

    const lines = [
      isHi ? "🧾 *शिव शंकर टेंट हाउस — बुकिंग बिल*" : "🧾 *Shiv Shankar Tent House — Booking Bill*",
      divider,
      isHi
        ? "नमस्ते! मैं निम्नलिखित सामान किराये पर बुक करना चाहता/चाहती हूँ:"
        : "Hello! I would like to book the following rental items:"
    ];

    if (name || phone || address) {
      lines.push(
        "",
        isHi ? "*ग्राहक विवरण:*" : "*Customer Details:*",
        isHi ? `• नाम: ${name}` : `• Name: ${name}`,
        isHi ? `• फ़ोन: ${phone}` : `• Phone: ${phone}`,
        isHi ? `• पता: ${address}` : `• Address: ${address}`
      );
    }

    const pushGroup = (title, group) => {
      lines.push("", `*${title}*`);
      group.forEach((it, i) => {
        const qty = clampQty(it.qty);
        const range = parseRateRange(it.rateEn || it.rateHi);
        const lineTotal = formatTotal({ min: range.min * qty, max: range.max * qty });
        const rateLabel = isHi ? it.rateHi : it.rateEn;
        lines.push(`${i + 1}. ${isHi ? it.nameHi : it.nameEn}`);
        lines.push(`\u00A0\u00A0\u00A0\u00A0${qty} × ${rateLabel} = ${lineTotal}`);
        lines.push("");
      });
      lines.push(`*${copy.total}: ${formatTotal(sumItems(group))}*`);
    };

    if (caterer.length) pushGroup(isHi ? "कैटरिंग का सामान" : "Caterer Items", caterer);
    if (events.length) pushGroup(isHi ? "इवेंट आइटम्स" : "Event Items", events);

    const grand = sumItems(items);
    lines.push(
      "",
      divider,
      isHi
        ? `*कुल अनुमानित राशि (प्रति दिन): ${formatTotal(grand)}*`
        : `*Estimated Grand Total (per day): ${formatTotal(grand)}*`,
      divider,
      isHi
        ? "कृपया उपलब्धता और अंतिम किराये की पुष्टि करें। धन्यवाद! 🙏"
        : "Please confirm availability and final charges. Thank you! 🙏"
    );

    const num = config.whatsappNumber || "916350568581";
    return `https://wa.me/${num}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  /* ------------------------------------------------------------------------
     Render Cart Categories, Live Quantity Controls, Totals & Grand Total
     ------------------------------------------------------------------------ */
  function syncTotalsOnly() {
    const items = readCart();
    const caterer = items.filter((it) => it && it.category === "caterer");
    const events = items.filter((it) => it && it.category === "event");

    const catTotalEl = document.querySelector('[data-subtotal-cat="caterer"]');
    const evtTotalEl = document.querySelector('[data-subtotal-cat="event"]');
    if (catTotalEl) catTotalEl.textContent = formatTotal(sumItems(caterer));
    if (evtTotalEl) evtTotalEl.textContent = formatTotal(sumItems(events));

    if (grandTotalEl) grandTotalEl.textContent = formatTotal(sumItems(items));
    syncBookFormState();
  }

  function createCategorySection(title, items, categoryKey) {
    const qtyLabel = isHi ? "मात्रा" : "Quantity";
    const section = document.createElement("section");
    section.className = "cart-category";

    const heading = document.createElement("h2");
    heading.className = "cart-category-title";
    heading.textContent = title;
    section.appendChild(heading);

    const ul = document.createElement("ul");
    ul.className = "cart-list";

    items.forEach((item) => {
      const qty = clampQty(item.qty);
      const itemLabel = isHi ? item.nameHi : item.nameEn;

      const li = document.createElement("li");
      li.className = "cart-row";
      li.innerHTML = `
        <div class="cart-row-inner">
          <span class="cart-item-name">${itemLabel}</span>
          <span class="cart-item-rate">${isHi ? item.rateHi : item.rateEn}</span>
          <button type="button" class="cart-delete-btn" aria-label="${copy.removeAria}: ${itemLabel}">
            <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
              <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.5">
                <path d="M7 9h50"/>
                <path d="M12 9l4 43c.3 3 2.500 5 5.500 5h21c3 0 5.200-2 5.500-5l4-43"/>
              </g>
            </svg>
          </button>
        </div>
        <div class="qty-collapse is-open">
          <div class="qty-collapse-inner">
            <div class="qty-pill" role="group" aria-label="${qtyLabel}: ${itemLabel}">
              <button type="button" class="qty-seg-left" aria-label="${isHi ? "मात्रा बढ़ाएँ" : "Increase quantity"}: ${itemLabel}">
                <span>${qtyLabel}</span>
                <span class="qty-plus-glyph" aria-hidden="true">+</span>
              </button>
              <button type="button" class="qty-seg-num" aria-label="${isHi ? "1 से 120 तक चुनें" : "Choose quantity from 1 to 120"}">${qty}</button>
              <button type="button" class="qty-seg-minus" aria-label="${isHi ? "मात्रा घटाएँ" : "Decrease quantity"}: ${itemLabel}">&minus;</button>
            </div>
          </div>
        </div>
      `;

      const plusBtn = li.querySelector(".qty-seg-left");
      const numBtn = li.querySelector(".qty-seg-num");
      const minusBtn = li.querySelector(".qty-seg-minus");

      const updateItemQty = (nextQty) => {
        const val = clampQty(nextQty);
        item.qty = val;
        numBtn.textContent = String(val);
        const all = readCart().map((entry) =>
          entry.id === item.id ? { ...entry, qty: val } : entry
        );
        writeCart(all);
        syncTotalsOnly();
      };

      plusBtn.addEventListener("click", () => updateItemQty(clampQty(item.qty) + 1));
      minusBtn.addEventListener("click", () => updateItemQty(clampQty(item.qty) - 1));
      numBtn.addEventListener("click", () => {
        if (typeof window.openQtyPicker === "function") {
          window.openQtyPicker({
            itemName: itemLabel,
            currentQty: clampQty(item.qty),
            trigger: numBtn,
            onSelect: (chosen) => updateItemQty(chosen)
          });
        }
      });

      const delBtn = li.querySelector(".cart-delete-btn");
      delBtn.addEventListener("click", () => {
        li.classList.add("is-removing");
        window.setTimeout(() => {
          const updated = readCart().filter((entry) => entry.id !== item.id);
          writeCart(updated);
          renderCart();
        }, 200);
      });

      ul.appendChild(li);
    });

    section.appendChild(ul);

    const subtotal = document.createElement("div");
    subtotal.className = "cart-subtotal-row";
    subtotal.innerHTML = `<span>${copy.total}</span><span data-subtotal-cat="${categoryKey}">${formatTotal(sumItems(items))}</span>`;
    section.appendChild(subtotal);

    const rule = document.createElement("div");
    rule.className = "cart-double-rule";
    rule.setAttribute("aria-hidden", "true");
    section.appendChild(rule);

    return section;
  }

  function renderCart() {
    if (!contentEl) return;
    const items = readCart();
    const caterer = items.filter((it) => it && it.category === "caterer");
    const events = items.filter((it) => it && it.category === "event");

    contentEl.innerHTML = "";

    if (!items.length) {
      const empty = document.createElement("div");
      empty.className = "cart-empty";
      empty.innerHTML = `
        <p class="cart-empty-title">${copy.emptyTitle}</p>
        <p class="cart-empty-desc">${copy.emptyDesc}</p>
      `;
      contentEl.appendChild(empty);
    } else {
      if (caterer.length) contentEl.appendChild(createCategorySection(copy.catererTitle, caterer, "caterer"));
      if (events.length) contentEl.appendChild(createCategorySection(copy.eventTitle, events, "event"));
    }

    if (grandTotalEl) grandTotalEl.textContent = formatTotal(sumItems(items));
    if (bookItemsBtn) bookItemsBtn.disabled = items.length === 0;
    syncBookFormState();
  }

  /* ------------------------------------------------------------------------
     Modals (Add More, Book Items WhatsApp, Footer WhatsApp)
     ------------------------------------------------------------------------ */
  let lastTrigger = null;
  function openModal(modal, closeBtn, trigger) {
    if (!modal) return;
    lastTrigger = trigger || null;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    body.classList.add("modal-open");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-backdrop.is-open") && (!menuViewport || !menuViewport.classList.contains("is-open"))) {
      body.classList.remove("modal-open");
    }
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  }

  if (addMoreBtn) addMoreBtn.addEventListener("click", () => openModal(addMoreModal, addMoreModalClose, addMoreBtn));
  if (addMoreModalClose) addMoreModalClose.addEventListener("click", () => closeModal(addMoreModal));
  if (addMoreModal) addMoreModal.addEventListener("click", (e) => { if (e.target === addMoreModal) closeModal(addMoreModal); });

  function syncBookFormState() {
    const items = readCart();
    const { valid } = getCustomerDetails();
    const canContinue = valid && items.length > 0;

    if (bookContinueLink) {
      bookContinueLink.classList.toggle("is-disabled", !canContinue);
      bookContinueLink.setAttribute("aria-disabled", String(!canContinue));
      bookContinueLink.setAttribute("tabindex", canContinue ? "0" : "-1");
      if (canContinue) {
        bookContinueLink.setAttribute("href", buildWhatsAppBookingUrl(items));
      } else {
        bookContinueLink.removeAttribute("href");
      }
    }
    if (bookHint) bookHint.classList.toggle("is-ready", valid);
  }

  [bookNameInput, bookPhoneInput, bookAddressInput].forEach((input) => {
    if (input) input.addEventListener("input", syncBookFormState);
  });

  if (bookContinueLink) {
    bookContinueLink.addEventListener("click", (e) => {
      if (!getCustomerDetails().valid || readCart().length === 0) {
        e.preventDefault();
        syncBookFormState();
      }
    });
  }

  if (bookItemsBtn) {
    bookItemsBtn.addEventListener("click", () => {
      const items = readCart();
      if (!items.length) return;
      syncBookFormState();
      openModal(bookModal, bookModalClose, bookItemsBtn);
      if (bookNameInput && !bookNameInput.value.trim()) bookNameInput.focus();
    });
  }
  if (bookModalClose) bookModalClose.addEventListener("click", () => closeModal(bookModal));
  if (bookModal) bookModal.addEventListener("click", (e) => { if (e.target === bookModal) closeModal(bookModal); });

  if (whatsappContinueLink && config.whatsappNumber) {
    const encoded = encodeURIComponent(config.whatsappMessage || "");
    whatsappContinueLink.setAttribute(
      "href",
      encoded ? `https://wa.me/${config.whatsappNumber}?text=${encoded}` : `https://wa.me/${config.whatsappNumber}`
    );
  }
  if (footerWhatsappBtn) footerWhatsappBtn.addEventListener("click", () => openModal(whatsappModal, whatsappModalClose, footerWhatsappBtn));
  if (whatsappModalClose) whatsappModalClose.addEventListener("click", () => closeModal(whatsappModal));
  if (whatsappModal) whatsappModal.addEventListener("click", (e) => { if (e.target === whatsappModal) closeModal(whatsappModal); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(addMoreModal);
      closeModal(bookModal);
      closeModal(whatsappModal);
    }
  });

  /* ------------------------------------------------------------------------
     Footer Contact & Stars + Toast
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  function wireCall(el) {
    if (!el || !config.phoneHref) return;
    el.setAttribute("href", config.phoneHref);
    el.addEventListener("click", () => {
      if (config.phoneDisplay && navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(config.phoneDisplay).then(() => showToast(`${copy.copied}${config.phoneDisplay}`)).catch(() => {});
      }
    });
  }

  if (footerEmailLink && config.email) {
    footerEmailLink.setAttribute("href", `mailto:${config.email}`);
    const span = footerEmailLink.querySelector("span");
    if (span) span.textContent = config.email;
  }
  if (footerPhoneLink && config.phoneDisplay) {
    const span = footerPhoneLink.querySelector("span");
    if (span) span.textContent = config.phoneDisplay;
  }
  wireCall(footerPhoneLink);
  wireCall(footerCallBtn);

  const botStars = document.getElementById("cartBotStars");
  if (botStars) {
    [
      { x: "60%", y: "34%", s: 3.0, o: 0.75, d: "5.0s", dl: "0.2s" },
      { x: "82%", y: "24%", s: 2.4, o: 0.6, d: "5.9s", dl: "1.5s" },
      { x: "93%", y: "58%", s: 2.6, o: 0.66, d: "4.7s", dl: "0.9s" }
    ].forEach((st) => {
      const d = document.createElement("span");
      d.className = "star";
      d.style.setProperty("--star-x", st.x);
      d.style.setProperty("--star-y", st.y);
      d.style.setProperty("--star-s", st.s);
      d.style.setProperty("--star-o", st.o);
      d.style.setProperty("--star-dur", st.d);
      d.style.setProperty("--star-delay", st.dl);
      botStars.appendChild(d);
    });
  }

  /* ------------------------------------------------------------------------
     Fixed Header Hide/Show + Slide-In Menu
     ------------------------------------------------------------------------ */
  if (header) {
    let lastY = window.scrollY;
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const diff = y - lastY;
        if (menuViewport && menuViewport.classList.contains("is-open")) {
          header.classList.remove("is-hidden");
        } else if (y <= 40) {
          header.classList.remove("is-hidden");
          lastY = y;
        } else if (Math.abs(diff) >= 8) {
          header.classList.toggle("is-hidden", diff > 0);
          lastY = y;
        }
        ticking = false;
      });
    }, { passive: true });
  }

  if (menuViewport) {
    const isOpen = () => menuViewport.classList.contains("is-open");
    const openMenu = () => {
      menuViewport.classList.add("is-open");
      menuViewport.setAttribute("aria-hidden", "false");
      body.classList.add("modal-open");
      if (header) { header.classList.remove("is-hidden"); header.classList.add("menu-is-open"); }
      if (headerMenuBtn) headerMenuBtn.setAttribute("aria-expanded", "true");
    };
    const closeMenu = () => {
      if (!isOpen()) return;
      menuViewport.classList.remove("is-open");
      menuViewport.setAttribute("aria-hidden", "true");
      if (header) header.classList.remove("menu-is-open");
      if (!document.querySelector(".modal-backdrop.is-open")) body.classList.remove("modal-open");
      if (headerMenuBtn) headerMenuBtn.setAttribute("aria-expanded", "false");
    };

    if (headerMenuBtn) headerMenuBtn.addEventListener("click", () => (isOpen() ? closeMenu() : openMenu()));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) closeMenu(); });

    let startX = 0, startY = 0, tracking = false;
    document.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = isOpen() ? true : startX >= (window.innerWidth + Math.min(window.innerWidth, 430)) / 2 - 56;
    }, { passive: true });
    document.addEventListener("touchend", (e) => {
      if (!tracking || e.changedTouches.length !== 1) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
      if (!isOpen() && dx < -55) openMenu();
      else if (isOpen() && dx > 55) closeMenu();
    }, { passive: true });
  }

  renderCart();
})();
