(() => {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CART_KEY = "ssth_cart";
  const CATEGORY = "event";

  /* ------------------------------------------------------------------------
     All 25 Event Items (verbatim from owner's Events sheet)
     Note: "event-" prefix prevents ID collisions with Caterer items (e.g. ceiling)
     ------------------------------------------------------------------------ */
  const EVENT_ITEMS = [
    { id: "event-kursi", en: "Kursi", hi: "कुर्सी", rateEn: "15-20/Day", rateHi: "15-20/दिन" },
    { id: "event-cooler", en: "Cooler", hi: "कूलर", rateEn: "500/Day", rateHi: "500/दिन" },
    { id: "event-toofan-pankha", en: "Toofan Pankha", hi: "तूफान पंखा", rateEn: "80/Day", rateHi: "80/दिन" },
    { id: "event-gadda", en: "Gadda", hi: "गद्दा", rateEn: "30-50/Day", rateHi: "30-50/दिन" },
    { id: "event-rui-gadda", en: "Rui ka Gadda", hi: "रुई का गद्दा", rateEn: "20/Day", rateHi: "20/दिन" },
    { id: "event-razai", en: "Razai", hi: "रजाई", rateEn: "20/Day", rateHi: "20/दिन" },
    { id: "event-takiya", en: "Takiya", hi: "तकिया", rateEn: "10-30/Day", rateHi: "10-30/दिन" },
    { id: "event-ceiling", en: "Ceiling", hi: "सीलिंग", rateEn: "300/Day", rateHi: "300/दिन" },
    { id: "event-parda", en: "Parda", hi: "पर्दा", rateEn: "150/Day", rateHi: "150/दिन" },
    { id: "event-kanat", en: "Kanat", hi: "कनात", rateEn: "50/Day", rateHi: "50/दिन" },
    { id: "event-matting", en: "Matting (5ft/10ft)", hi: "मैटिंग (5ft/10ft)", rateEn: "100-300/Day", rateHi: "100-300/दिन" },
    { id: "event-table-round", en: "Table (Round) + Cover", hi: "टेबल (गोल)+कवर", rateEn: "200/Day", rateHi: "200/दिन" },
    { id: "event-table", en: "Table", hi: "टेबल", rateEn: "50/Day", rateHi: "50/दिन" },
    { id: "event-kursi-cover", en: "Kursi (Cover)", hi: "कुर्सी (कवर)", rateEn: "10/Day", rateHi: "10/दिन" },
    { id: "event-latak", en: "Latak (30ft)", hi: "लटक (30ft)", rateEn: "150/Day", rateHi: "150/दिन" },
    { id: "event-safed-cover", en: "Safed Cover (Gadde)", hi: "सफेद कवर (गद्दे वाले)", rateEn: "150/Day", rateHi: "150/दिन" },
    { id: "event-rangin-cover", en: "Rangin Cover (Gadde)", hi: "रंगीन कवर (गद्दे वाले)", rateEn: "100/Day", rateHi: "100/दिन" },
    { id: "event-mandap", en: "Mandap", hi: "मंडप", rateEn: "500/Day", rateHi: "500/दिन" },
    { id: "event-sofa", en: "Sofa", hi: "सोफा", rateEn: "200/Day", rateHi: "200/दिन" },
    { id: "event-sofa-couple", en: "Sofa (Bride-Groom)", hi: "सोफा (दूल्हा-दुल्हन)", rateEn: "500-1000/Day", rateHi: "500-1000/दिन" },
    { id: "event-truss", en: "Truss", hi: "ट्रस", rateEn: "200/Day", rateHi: "200/दिन" },
    { id: "event-pipe-fanti", en: "Pipe Fanti", hi: "पाइप फांटी", rateEn: "200/Day", rateHi: "200/दिन" },
    { id: "event-galicha", en: "Galicha", hi: "गलीचा", rateEn: "200/Day", rateHi: "200/दिन" },
    { id: "event-thakhta", en: "Thakhta", hi: "ठकता", rateEn: "200/Day", rateHi: "200/दिन" },
    { id: "event-sidi", en: "Sidi", hi: "सिडी", rateEn: "200/Day", rateHi: "200/दिन" }
  ];

  // Default to Hindi on fresh open / tab reopen; persists during tab session
  let lang = "hi";
  try {
    lang = sessionStorage.getItem("ssth_lang") === "en" ? "en" : "hi";
  } catch (_) {
    lang = "hi";
  }
  const isHi = lang === "hi";
  document.documentElement.lang = lang;

  const PAGE_COPY = {
    en: {
      docTitle: "Event Items — Shiv Shankar Tent House",
      pageTitle: "Event Items",
      subtitle:
        "Premium tent decoration, catering items, wedding setups, birthday tents, - all under one roof.",
      viewCart: "View Cart",
      contactNow: "Contact Now",
      viewGallery: "View Gallery",
      footerHeading1: "Let’s Plan Your Next",
      footerHeadingWord: "Event",
      footerBrand: "Shiv Shankar",
      footerSub: "Tent Supply",
      waTitle: "Chat on WhatsApp",
      waDesc: "Start a quick conversation with Shiv Shankar Tent House for availability and pricing.",
      waContinue: "Continue on WhatsApp",
      copied: "Number copied: ",
      menuCaterer: "Caterer Items",
      menuEventItems: "Event Items",
      menuPlanning: "Event Planning",
      menuWork: "Our Work",
      menuCart: "Cart",
      menuTerms: "Terms & conditions",
      headerShiv: "Shiv",
      headerShankar: "Shankar"
    },
    hi: {
      docTitle: "इवेंट आइटम्स — शिव शंकर टेंट हाउस",
      pageTitle: "इवेंट आइटम्स",
      subtitle:
        "शानदार टेंट सजावट, कैटरिंग का सामान, शादी की व्यवस्था, जन्मदिन के टेंट - सब एक ही छत के नीचे।",
      viewCart: "कार्ट देखें",
      contactNow: "संपर्क करें",
      viewGallery: "गैलरी देखें",
      footerHeading1: "आइए, आपके अगले",
      footerHeadingWord: "आयोजन की योजना बनाएँ",
      footerBrand: "शिव शंकर",
      footerSub: "टेंट किराया सेवा",
      waTitle: "व्हाट्सऐप पर बात करें",
      waDesc: "उपलब्धता और कीमत के लिए शिव शंकर टेंट हाउस से तुरंत बात करें।",
      waContinue: "व्हाट्सऐप पर जारी रखें",
      copied: "नंबर कॉपी हो गया: ",
      menuCaterer: "कैटरिंग का सामान",
      menuEventItems: "इवेंट आइटम्स",
      menuPlanning: "इवेंट प्लानिंग",
      menuWork: "हमारा काम",
      menuCart: "कार्ट",
      menuTerms: "नियम और शर्तें",
      headerShiv: "शिव",
      headerShankar: "शंकर"
    }
  };
  const copy = PAGE_COPY[lang];
  document.title = copy.docTitle;

  const body = document.body;
  const header = document.getElementById("siteHeader");
  const headerMenuBtn = document.getElementById("headerMenuBtn");
  const menuViewport = document.getElementById("menuViewport");
  const listEl = document.getElementById("eventList");
  const fabBar = document.getElementById("catererFabBar");
  const viewCartBtn = document.getElementById("viewCartBtn");
  const cartCountBadge = document.getElementById("cartCountBadge");
  const contactNowBtn = document.getElementById("contactNowBtn");
  const galleryPin = document.getElementById("catererGalleryPin");
  const footer = document.getElementById("catererFooter");
  const whatsappModal = document.getElementById("whatsappModal");
  const whatsappModalClose = document.getElementById("whatsappModalClose");
  const whatsappContinueLink = document.getElementById("whatsappContinueLink");
  const toastEl = document.getElementById("toast");

  /* Apply static page text */
  document.querySelectorAll("[data-copy]").forEach((el) => {
    const key = el.getAttribute("data-copy");
    if (copy[key] !== undefined) el.textContent = copy[key];
  });

  /* ------------------------------------------------------------------------
     Shared Cart State (merges Event Items + Caterer Items in ssth_cart)
     ------------------------------------------------------------------------ */
  const readCart = () => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (_) {
      return [];
    }
  };

  const clampQty = (v) => Math.max(1, Math.min(120, parseInt(v, 10) || 1));

  let otherItems = readCart().filter((entry) => entry && entry.category !== CATEGORY);
  let selectedMap = new Map(
    readCart()
      .filter((entry) => entry && entry.category === CATEGORY && entry.id)
      .map((entry) => [entry.id, clampQty(entry.qty)])
  );

  function persistCart() {
    otherItems = readCart().filter((entry) => entry && entry.category !== CATEGORY);
    const mine = EVENT_ITEMS.filter((it) => selectedMap.has(it.id)).map((it) => ({
      id: it.id,
      category: CATEGORY,
      nameEn: it.en,
      nameHi: it.hi,
      rateEn: it.rateEn,
      rateHi: it.rateHi,
      qty: clampQty(selectedMap.get(it.id))
    }));
    try {
      sessionStorage.setItem(CART_KEY, JSON.stringify([...otherItems, ...mine]));
    } catch (_) {}
  }

  function syncCartButton() {
    const totalCount = otherItems.length + selectedMap.size;
    if (!viewCartBtn) return;
    const isCovered = fabBar && fabBar.classList.contains("is-covered");
    const shouldShow = totalCount > 0;
    viewCartBtn.classList.toggle("is-visible", shouldShow);
    viewCartBtn.setAttribute("aria-hidden", String(!shouldShow || isCovered));
    viewCartBtn.setAttribute("tabindex", shouldShow && !isCovered ? "0" : "-1");
    if (cartCountBadge) cartCountBadge.textContent = String(totalCount);
  }

  /* ------------------------------------------------------------------------
     Render 25 Checklist Rows (Tick.svg + overlapping Quantity + | N | – pill)
     ------------------------------------------------------------------------ */
  function renderItems() {
    if (!listEl) return;
    const qtyLabel = isHi ? "मात्रा" : "Quantity";
    const frag = document.createDocumentFragment();
    EVENT_ITEMS.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "caterer-row reveal";
      li.style.setProperty("--reveal-delay", `${Math.min(idx * 25, 220)}ms`);

      const checked = selectedMap.has(item.id);
      const currentQty = checked ? clampQty(selectedMap.get(item.id)) : 1;
      const itemLabel = isHi ? item.hi : item.en;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "caterer-item-btn";
      btn.setAttribute("aria-pressed", String(checked));
      btn.setAttribute("data-item-id", item.id);
      btn.innerHTML = `
        <span class="caterer-item-name">${itemLabel}</span>
        <span class="caterer-item-rate">${isHi ? item.rateHi : item.rateEn}</span>
        <span class="caterer-checkbox" aria-hidden="true">
          <svg class="caterer-tick" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path pathLength="1" d="M0.5 19.0163C8.57869 22.9904 9.98634 26.9947 9.68033 28.5001C17.3918 10.4356 25.4399 2.30657 28.5 0.500122" stroke-linecap="round"/>
          </svg>
        </span>
      `;

      const qtyWrap = document.createElement("div");
      qtyWrap.className = `qty-collapse${checked ? " is-open" : ""}`;
      qtyWrap.setAttribute("aria-hidden", String(!checked));
      qtyWrap.innerHTML = `
        <div class="qty-collapse-inner">
          <div class="qty-pill" role="group" aria-label="${qtyLabel}: ${itemLabel}">
            <button type="button" class="qty-seg-left" aria-label="${isHi ? "मात्रा बढ़ाएँ" : "Increase quantity"}: ${itemLabel}">
              <span>${qtyLabel}</span>
              <span class="qty-plus-glyph" aria-hidden="true">+</span>
            </button>
            <button type="button" class="qty-seg-num" aria-label="${isHi ? "1 से 120 तक चुनें" : "Choose quantity from 1 to 120"}">${currentQty}</button>
            <button type="button" class="qty-seg-minus" aria-label="${isHi ? "मात्रा घटाएँ" : "Decrease quantity"}: ${itemLabel}">&minus;</button>
          </div>
        </div>
      `;

      const plusBtn = qtyWrap.querySelector(".qty-seg-left");
      const numBtn = qtyWrap.querySelector(".qty-seg-num");
      const minusBtn = qtyWrap.querySelector(".qty-seg-minus");

      const updateQty = (nextQty) => {
        const val = clampQty(nextQty);
        selectedMap.set(item.id, val);
        numBtn.textContent = String(val);
        persistCart();
        syncCartButton();
      };

      btn.addEventListener("click", () => {
        if (selectedMap.has(item.id)) {
          selectedMap.delete(item.id);
          btn.setAttribute("aria-pressed", "false");
          qtyWrap.classList.remove("is-open");
          qtyWrap.setAttribute("aria-hidden", "true");
        } else {
          selectedMap.set(item.id, 1);
          numBtn.textContent = "1";
          btn.setAttribute("aria-pressed", "true");
          qtyWrap.classList.add("is-open");
          qtyWrap.setAttribute("aria-hidden", "false");
        }
        persistCart();
        syncCartButton();
      });

      plusBtn.addEventListener("click", () => updateQty((selectedMap.get(item.id) || 1) + 1));
      minusBtn.addEventListener("click", () => updateQty((selectedMap.get(item.id) || 1) - 1));
      numBtn.addEventListener("click", () => {
        if (typeof window.openQtyPicker === "function") {
          window.openQtyPicker({
            itemName: itemLabel,
            currentQty: selectedMap.get(item.id) || 1,
            trigger: numBtn,
            onSelect: (chosen) => updateQty(chosen)
          });
        }
      });

      li.appendChild(btn);
      li.appendChild(qtyWrap);
      frag.appendChild(li);
    });
    listEl.appendChild(frag);
  }

  /* ------------------------------------------------------------------------
     Footer Contact & Stars
     ------------------------------------------------------------------------ */
  function initFooterDetails() {
    const emailLink = document.getElementById("catererEmailLink");
    const phoneLink = document.getElementById("catererPhoneLink");
    if (emailLink && config.email) {
      emailLink.textContent = config.email;
      emailLink.setAttribute("href", `mailto:${config.email}`);
    }
    if (phoneLink && config.phoneDisplay) {
      phoneLink.textContent = config.phoneDisplay;
      if (config.phoneHref) phoneLink.setAttribute("href", config.phoneHref);
      phoneLink.addEventListener("click", () => {
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard
            .writeText(config.phoneDisplay)
            .then(() => showToast(`${copy.copied}${config.phoneDisplay}`))
            .catch(() => {});
        }
      });
    }

    const scatter = (id, dots, dark) => {
      const el = document.getElementById(id);
      if (!el) return;
      const frag = document.createDocumentFragment();
      dots.forEach((st) => {
        const d = document.createElement("span");
        d.className = dark ? "star star--dark" : "star";
        d.style.setProperty("--star-x", st.x);
        d.style.setProperty("--star-y", st.y);
        d.style.setProperty("--star-s", st.s);
        d.style.setProperty("--star-o", st.o);
        d.style.setProperty("--star-dur", st.d);
        d.style.setProperty("--star-delay", st.dl);
        frag.appendChild(d);
      });
      el.appendChild(frag);
    };

    scatter(
      "catererTopStars",
      [
        { x: "63%", y: "40%", s: 3.0, o: 0.72, d: "5.2s", dl: "0.4s" },
        { x: "52%", y: "52%", s: 2.6, o: 0.62, d: "4.8s", dl: "1.3s" },
        { x: "64%", y: "66%", s: 2.8, o: 0.7, d: "5.8s", dl: "2.1s" }
      ],
      true
    );

    scatter(
      "catererBotStars",
      [
        { x: "60%", y: "34%", s: 3.0, o: 0.75, d: "5.0s", dl: "0.2s" },
        { x: "82%", y: "24%", s: 2.4, o: 0.6, d: "5.9s", dl: "1.5s" },
        { x: "93%", y: "58%", s: 2.6, o: 0.66, d: "4.7s", dl: "0.9s" }
      ],
      false
    );
  }

  /* ------------------------------------------------------------------------
     Toast + Shared WhatsApp Popup Modal
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  function initWhatsappModal() {
    if (whatsappContinueLink && config.whatsappNumber) {
      const encoded = encodeURIComponent(config.whatsappMessage || "");
      whatsappContinueLink.setAttribute(
        "href",
        encoded
          ? `https://wa.me/${config.whatsappNumber}?text=${encoded}`
          : `https://wa.me/${config.whatsappNumber}`
      );
    }

    const openModal = () => {
      if (!whatsappModal) return;
      whatsappModal.classList.add("is-open");
      whatsappModal.setAttribute("aria-hidden", "false");
      body.classList.add("modal-open");
      if (whatsappModalClose) whatsappModalClose.focus();
    };

    const closeModal = () => {
      if (!whatsappModal || !whatsappModal.classList.contains("is-open")) return;
      whatsappModal.classList.remove("is-open");
      whatsappModal.setAttribute("aria-hidden", "true");
      if (!menuViewport || !menuViewport.classList.contains("is-open")) {
        body.classList.remove("modal-open");
      }
      if (contactNowBtn) contactNowBtn.focus();
    };

    if (contactNowBtn) contactNowBtn.addEventListener("click", openModal);
    if (whatsappModalClose) whatsappModalClose.addEventListener("click", closeModal);
    if (whatsappModal) {
      whatsappModal.addEventListener("click", (e) => {
        if (e.target === whatsappModal) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     Fixed Header Hide/Show + Slide-In Menu (same smooth right->left motion)
     ------------------------------------------------------------------------ */
  function initHeaderAndMenu() {
    if (header) {
      let lastY = window.scrollY;
      let ticking = false;
      window.addEventListener(
        "scroll",
        () => {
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
        },
        { passive: true }
      );
    }

    if (!menuViewport) return;
    const isOpen = () => menuViewport.classList.contains("is-open");

    const openMenu = () => {
      menuViewport.classList.add("is-open");
      menuViewport.setAttribute("aria-hidden", "false");
      body.classList.add("modal-open");
      if (header) {
        header.classList.remove("is-hidden");
        header.classList.add("menu-is-open");
      }
      if (headerMenuBtn) headerMenuBtn.setAttribute("aria-expanded", "true");
    };

    const closeMenu = () => {
      if (!isOpen()) return;
      menuViewport.classList.remove("is-open");
      menuViewport.setAttribute("aria-hidden", "true");
      if (header) header.classList.remove("menu-is-open");
      if (!document.querySelector(".modal-backdrop.is-open")) {
        body.classList.remove("modal-open");
      }
      if (headerMenuBtn) headerMenuBtn.setAttribute("aria-expanded", "false");
    };

    if (headerMenuBtn) {
      headerMenuBtn.addEventListener("click", () => (isOpen() ? closeMenu() : openMenu()));
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) closeMenu();
    });

    // Mobile edge swipe gestures
    let startX = 0;
    let startY = 0;
    let tracking = false;
    document.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        if (isOpen()) {
          tracking = true;
        } else {
          const w = Math.min(window.innerWidth, 430);
          tracking = startX >= (window.innerWidth + w) / 2 - 56;
        }
      },
      { passive: true }
    );

    document.addEventListener(
      "touchend",
      (e) => {
        if (!tracking || e.changedTouches.length !== 1) return;
        tracking = false;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
        if (!isOpen() && dx < -55) openMenu();
        else if (isOpen() && dx > 55) closeMenu();
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     Sticky Gallery Pin + Disable Bottom Buttons While Covered by Footer
     ------------------------------------------------------------------------ */
  function initStickyGalleryReveal() {
    if (!galleryPin) return;
    const syncTop = () => {
      const top = Math.min(0, window.innerHeight - galleryPin.offsetHeight);
      galleryPin.style.setProperty("--gallery-sticky-top", `${top}px`);
    };
    syncTop();
    window.addEventListener("resize", syncTop, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(syncTop).observe(galleryPin);

    if (footer && fabBar) {
      const checkCoverage = () => {
        const covered = footer.getBoundingClientRect().top < fabBar.getBoundingClientRect().bottom;
        fabBar.classList.toggle("is-covered", covered);
        if (contactNowBtn) contactNowBtn.setAttribute("tabindex", covered ? "-1" : "0");
        syncCartButton();
      };
      window.addEventListener("scroll", checkCoverage, { passive: true });
      window.addEventListener("resize", checkCoverage, { passive: true });
      checkCoverage();
    }
  }

  /* ------------------------------------------------------------------------
     On-Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initReveals() {
    const els = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );
    els.forEach((el) => obs.observe(el));
  }

  renderItems();
  syncCartButton();
  initFooterDetails();
  initWhatsappModal();
  initHeaderAndMenu();
  initStickyGalleryReveal();
  initReveals();
})();
