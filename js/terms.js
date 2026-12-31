(() => {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let lang = "hi";
  try {
    lang = sessionStorage.getItem("ssth_lang") === "en" ? "en" : "hi";
  } catch (_) {
    lang = "hi";
  }
  const isHi = lang === "hi";
  document.documentElement.lang = lang;

  /* ------------------------------------------------------------------------
     All 12 Terms & Conditions (verbatim English provided by owner + Hindi)
     Item 01 opens by default; all others start closed.
     ------------------------------------------------------------------------ */
  const TERMS = [
    {
      num: "01",
      titleEn: "Rental Duration",
      titleHi: "किराये की अवधि",
      bodyEn:
        "All rented items are provided for a standard period of 24 hours, unless another duration is agreed upon beforehand. The rental period starts from the agreed delivery or collection time.",
      bodyHi:
        "सभी किराये की वस्तुएँ मानक रूप से 24 घंटे की अवधि के लिए दी जाती हैं, जब तक कि पहले से कोई अन्य अवधि तय न की गई हो। किराये की अवधि तय किए गए डिलीवरी या सामान ले जाने के समय से शुरू होती है।"
    },
    {
      num: "02",
      titleEn: "Late Return Policy",
      titleHi: "देर से वापसी की नीति",
      bodyEn:
        "All rented items must be returned within the agreed 24-hour period. If the items are not returned on time, the rental charges will be doubled. Any further delay may result in additional rental charges.",
      bodyHi:
        "सभी किराये की वस्तुएँ तय की गई 24 घंटे की अवधि के भीतर वापस करनी होंगी। यदि सामान समय पर वापस नहीं किया जाता है, तो किराया शुल्क दोगुना हो जाएगा। इसके बाद भी देरी होने पर अतिरिक्त किराया लग सकता है।"
    },
    {
      num: "03",
      titleEn: "Item Safety & Responsibility",
      titleHi: "सामान की सुरक्षा और जिम्मेदारी",
      bodyEn:
        "Customers are responsible for taking proper care of all rented items during the rental period. Any loss, misuse, or damage caused to the items will be the customer's responsibility.",
      bodyHi:
        "किराये की अवधि के दौरान सभी वस्तुओं की उचित देखभाल करने की जिम्मेदारी ग्राहक की है। सामान के खोने, दुरुपयोग या किसी भी नुकसान की जिम्मेदारी ग्राहक की होगी।"
    },
    {
      num: "04",
      titleEn: "Damaged or Missing Items",
      titleHi: "क्षतिग्रस्त या गुम सामान",
      bodyEn:
        "In case of damaged, broken, or missing items, the customer will be required to pay the applicable repair or replacement cost. Please check all items at the time of delivery or collection.",
      bodyHi:
        "यदि कोई वस्तु क्षतिग्रस्त, टूटी हुई या गुम हो जाती है, तो ग्राहक को उसकी मरम्मत या बदलने की लागू लागत चुकानी होगी। कृपया डिलीवरी या सामान लेते समय सभी वस्तुओं की जाँच कर लें।"
    },
    {
      num: "05",
      titleEn: "Booking & Confirmation",
      titleHi: "बुकिंग और पुष्टि",
      bodyEn:
        "Bookings are subject to item availability and confirmation. Customers are advised to book in advance, especially during wedding seasons, festivals, and other busy occasions.",
      bodyHi:
        "बुकिंग सामान की उपलब्धता और पुष्टि के अधीन है। ग्राहकों को सलाह दी जाती है कि खासकर शादी के सीजन, त्योहारों और व्यस्त अवसरों के लिए पहले से बुकिंग कराएँ।"
    },
    {
      num: "06",
      titleEn: "Payment & Rental Charges",
      titleHi: "भुगतान और किराया शुल्क",
      bodyEn:
        "All rental charges must be discussed and confirmed before the booking. Additional charges for transportation, setup, extra rental duration, or special arrangements will be communicated separately.",
      bodyHi:
        "बुकिंग से पहले सभी किराया शुल्कों पर चर्चा कर पुष्टि करना आवश्यक है। परिवहन, सेटअप, अतिरिक्त किराया अवधि या विशेष व्यवस्थाओं का शुल्क अलग से बताया जाएगा।"
    },
    {
      num: "07",
      titleEn: "Cancellation & Changes",
      titleHi: "रद्दीकरण और बदलाव",
      bodyEn:
        "Any changes or cancellations should be communicated as early as possible. Changes to the booking are subject to availability and may affect the final rental charges.",
      bodyHi:
        "बुकिंग में किसी भी बदलाव या रद्दीकरण की सूचना जितना जल्दी हो सके दी जानी चाहिए। बदलाव सामान की उपलब्धता पर निर्भर करेंगे और इससे अंतिम किराया शुल्क बदल सकता है।"
    },
    {
      num: "08",
      titleEn: "Delivery & Collection",
      titleHi: "डिलीवरी और वापसी",
      bodyEn:
        "Delivery, pickup, and transportation arrangements must be discussed during booking. Customers should ensure that the location is accessible and ready for the delivery or setup of rented items.",
      bodyHi:
        "बुकिंग के समय डिलीवरी, पिकअप और परिवहन की व्यवस्था तय की जानी चाहिए। ग्राहक यह सुनिश्चित करें कि स्थान पहुँच योग्य है और सामान रखने या सेटअप के लिए तैयार है।"
    },
    {
      num: "09",
      titleEn: "Event Planning & Decoration",
      titleHi: "इवेंट प्लानिंग और सजावट",
      bodyEn:
        "For complete event arrangements, customers should confirm the decoration, equipment, venue requirements, and other services in advance. Any changes requested after confirmation may involve additional charges.",
      bodyHi:
        "संपूर्ण इवेंट व्यवस्था के लिए ग्राहकों को सजावट, उपकरण, स्थान की आवश्यकताएँ और अन्य सेवाएँ पहले से तय करनी चाहिए। पुष्टि के बाद किए गए बदलावों पर अतिरिक्त शुल्क लग सकता है।"
    },
    {
      num: "10",
      titleEn: "Usage of Rented Items",
      titleHi: "किराये की वस्तुओं का उपयोग",
      bodyEn:
        "Rented items must be used only for their intended purpose. Customers should not transfer, lend, or rent out the items to another person without prior permission.",
      bodyHi:
        "किराये की वस्तुओं का उपयोग केवल उनके निर्धारित उद्देश्य के लिए ही किया जाना चाहिए। पूर्व अनुमति के बिना इन वस्तुओं को किसी अन्य व्यक्ति को देना, उधार देना या दोबारा किराये पर देना मना है।"
    },
    {
      num: "11",
      titleEn: "Inspection & Item Count",
      titleHi: "निरीक्षण और गिनती",
      bodyEn:
        "Customers are requested to verify the quantity and condition of all items at the time of delivery or collection. Any missing or damaged items should be reported immediately.",
      bodyHi:
        "ग्राहकों से अनुरोध है कि डिलीवरी या सामान लेते समय सभी वस्तुओं की संख्या और स्थिति की जाँच कर लें। किसी भी कमी या नुकसान की सूचना तुरंत दें।"
    },
    {
      num: "12",
      titleEn: "General Conditions",
      titleHi: "सामान्य शर्तें",
      bodyEn:
        "Shiv Shankar Tent House reserves the right to update rental prices, service details, and business policies when necessary. Any special arrangements or exceptions must be discussed and agreed upon before the booking.",
      bodyHi:
        "शिव शंकर टेंट हाउस आवश्यकतानुसार किराये की दरों, सेवा विवरण और नीतियों में बदलाव करने का अधिकार सुरक्षित रखता है। कोई भी विशेष व्यवस्था या अपवाद बुकिंग से पहले तय किया जाना चाहिए।"
    }
  ];

  const COPY = {
    en: {
      docTitle: "Terms & Conditions — Shiv Shankar Tent House",
      pageTitle: "Terms & Conditions",
      subtitle: "Please read before booking",
      introCopy:
        "At Shiv Shankar Tent House, we aim to make every celebration and event memorable. Before renting our items or booking our event services, please go through the following terms to ensure a smooth and hassle-free experience.",
      thankTitle: "Thank You!",
      thankBody:
        "Thank you for choosing Shiv Shankar Tent House. We appreciate your trust and look forward to being a part of your special occasions and celebrations.",
      contactNow: "Contact Now",
      footerHeading1: "Let’s Plan Your Next",
      footerHeadingWord: "Event",
      footerBrand: "Shiv Shankar",
      footerSub: "Tent Supply",
      waTitle: "Chat on WhatsApp",
      waDesc: "Start a quick conversation with Shiv Shankar Tent House for availability and pricing.",
      waContinue: "Continue on WhatsApp",
      copied: "Number copied: ",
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
      docTitle: "नियम और शर्तें — शिव शंकर टेंट हाउस",
      pageTitle: "नियम और शर्तें",
      subtitle: "कृपया बुकिंग से पहले पढ़ें",
      introCopy:
        "शिव शंकर टेंट हाउस में हमारा प्रयास है कि आपका हर समारोह और आयोजन यादगार बने। सामान किराये पर लेने या हमारी सेवाएँ बुक करने से पहले, कृपया नीचे दिए गए नियमों को ध्यान से पढ़ लें।",
      thankTitle: "धन्यवाद!",
      thankBody:
        "शिव शंकर टेंट हाउस को चुनने के लिए आपका धन्यवाद। हम आपके विश्वास की सराहना करते हैं और आपके खास अवसरों का हिस्सा बनने के लिए उत्सुक हैं।",
      contactNow: "संपर्क करें",
      footerHeading1: "आइए, आपके अगले",
      footerHeadingWord: "आयोजन की योजना बनाएँ",
      footerBrand: "शिव शंकर",
      footerSub: "टेंट किराया सेवा",
      waTitle: "व्हाट्सऐप पर बात करें",
      waDesc: "उपलब्धता और कीमत के लिए शिव शंकर टेंट हाउस से तुरंत बात करें।",
      waContinue: "व्हाट्सऐप पर जारी रखें",
      copied: "नंबर कॉपी हो गया: ",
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
  const termsList = document.getElementById("termsList");
  const termsPinTail = document.getElementById("termsPinTail");
  const fabBar = document.getElementById("termsFabBar");
  const contactNowBtn = document.getElementById("contactNowBtn");
  const footer = document.getElementById("catererFooter");
  const whatsappModal = document.getElementById("whatsappModal");
  const whatsappModalClose = document.getElementById("whatsappModalClose");
  const whatsappContinueLink = document.getElementById("whatsappContinueLink");
  const toastEl = document.getElementById("toast");

  document.querySelectorAll("[data-copy]").forEach((el) => {
    const key = el.getAttribute("data-copy");
    if (copy[key] !== undefined) el.textContent = copy[key];
  });

  /* Render all 12 accordion items (01 open by default; 02–12 closed) */
  if (termsList) {
    const frag = document.createDocumentFragment();
    TERMS.forEach((term, idx) => {
      const openByDefault = idx === 0;
      const item = document.createElement("article");
      item.className = `term-item${openByDefault ? " is-open" : ""}`;

      const panelId = `term-panel-${term.num}`;
      const title = isHi ? term.titleHi : term.titleEn;
      const text = isHi ? term.bodyHi : term.bodyEn;

      item.innerHTML = `
        <button
          type="button"
          class="term-trigger"
          aria-expanded="${openByDefault ? "true" : "false"}"
          aria-controls="${panelId}"
        >
          <span class="term-trigger-top">
            <span class="term-num">${term.num} /</span>
            <img
              src="./Illustrations/Icons/T%26C%20Arrow.svg"
              alt=""
              class="term-arrow"
              width="28"
              height="15"
              aria-hidden="true"
            />
          </span>
          <span class="term-heading">${title}</span>
        </button>
        <div class="term-panel" id="${panelId}" role="region">
          <div class="term-panel-inner">
            <p class="term-body">${text}</p>
          </div>
        </div>
      `;

      const trigger = item.querySelector(".term-trigger");
      trigger.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        item.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
        syncTailStickyTop();
        checkFabCoverage();
      });

      frag.appendChild(item);
    });
    termsList.appendChild(frag);
  }

  /* Footer contact & stars */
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
    dots.forEach((st) => {
      const d = document.createElement("span");
      d.className = dark ? "star star--dark" : "star";
      d.style.setProperty("--star-x", st.x);
      d.style.setProperty("--star-y", st.y);
      d.style.setProperty("--star-s", st.s);
      d.style.setProperty("--star-o", st.o);
      d.style.setProperty("--star-dur", st.d);
      d.style.setProperty("--star-delay", st.dl);
      el.appendChild(d);
    });
  };
  scatter("catererTopStars", [
    { x: "63%", y: "40%", s: 3.0, o: 0.72, d: "5.2s", dl: "0.4s" },
    { x: "52%", y: "52%", s: 2.6, o: 0.62, d: "4.8s", dl: "1.3s" },
    { x: "64%", y: "66%", s: 2.8, o: 0.7, d: "5.8s", dl: "2.1s" }
  ], true);
  scatter("catererBotStars", [
    { x: "60%", y: "34%", s: 3.0, o: 0.75, d: "5.0s", dl: "0.2s" },
    { x: "82%", y: "24%", s: 2.4, o: 0.6, d: "5.9s", dl: "1.5s" },
    { x: "93%", y: "58%", s: 2.6, o: 0.66, d: "4.7s", dl: "0.9s" }
  ], false);

  /* Toast & WhatsApp modal */
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  if (whatsappContinueLink && config.whatsappNumber) {
    const encoded = encodeURIComponent(config.whatsappMessage || "");
    whatsappContinueLink.setAttribute(
      "href",
      encoded ? `https://wa.me/${config.whatsappNumber}?text=${encoded}` : `https://wa.me/${config.whatsappNumber}`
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
    if (!menuViewport || !menuViewport.classList.contains("is-open")) body.classList.remove("modal-open");
    if (contactNowBtn) contactNowBtn.focus();
  };

  if (contactNowBtn) contactNowBtn.addEventListener("click", openModal);
  if (whatsappModalClose) whatsappModalClose.addEventListener("click", closeModal);
  if (whatsappModal) whatsappModal.addEventListener("click", (e) => { if (e.target === whatsappModal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  /* Fixed header hide/show + slide-in menu */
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

  /* Sticky Thank You tail + hide/disable Contact Now when covered by footer */
  function syncTailStickyTop() {
    if (!termsPinTail) return;
    const top = Math.min(0, window.innerHeight - termsPinTail.offsetHeight);
    termsPinTail.style.setProperty("--terms-sticky-top", `${top}px`);
  }

  function checkFabCoverage() {
    if (!footer || !fabBar) return;
    const covered = footer.getBoundingClientRect().top < fabBar.getBoundingClientRect().bottom;
    fabBar.classList.toggle("is-covered", covered);
    if (contactNowBtn) contactNowBtn.setAttribute("tabindex", covered ? "-1" : "0");
  }

  if (termsPinTail) {
    syncTailStickyTop();
    window.addEventListener("resize", syncTailStickyTop, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(syncTailStickyTop).observe(termsPinTail);
  }
  window.addEventListener("scroll", checkFabCoverage, { passive: true });
  window.addEventListener("resize", checkFabCoverage, { passive: true });
  checkFabCoverage();

  /* On-scroll reveals */
  const els = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
  } else {
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -12px 0px" }
    );
    els.forEach((el) => obs.observe(el));
  }
})();
