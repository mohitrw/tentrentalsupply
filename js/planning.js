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
     All 5 Event Planning Categories (verbatim from owner's Events sheet)
     Pure English in EN mode, exact Hindi in HI mode
     ------------------------------------------------------------------------ */
  const PLANNING_CARDS = [
    {
      variant: "plan-card--light",
      titleEn: "Weddings",
      titleHi: "शादियाँ",
      introEn: "From intimate family rituals to grand wedding celebrations, planned with care.",
      introHi: "छोटे रस्मों से लेकर भव्य शादी समारोह तक — हर व्यवस्था एक ही जगह।",
      pointsEn: [
        "Traditional Weddings",
        "Destination Weddings",
        "Reception Parties",
        "Engagement Ceremonies",
        "Mehndi, Engagement & Haldi"
      ],
      pointsHi: [
        "पारंपरिक शादियाँ",
        "डेस्टिनेशन शादियाँ",
        "रिसेप्शन पार्टियाँ",
        "सगाई समारोह",
        "मेहंदी, सगाई, हल्दी"
      ]
    },
    {
      variant: "plan-card--black",
      titleEn: "Private Parties",
      titleHi: "प्राइवेट पार्टियाँ",
      introEn: "Stylish, comfortable setups tailored for every personal milestone and gathering.",
      introHi: "हर खास पारिवारिक पल के लिए सुंदर और आरामदायक व्यवस्था।",
      pointsEn: [
        "Birthday Parties",
        "Wedding Anniversaries",
        "Graduation Parties",
        "Family Reunions",
        "Surprise Parties"
      ],
      pointsHi: [
        "जन्मदिन की पार्टियाँ",
        "विवाह वार्षिकोत्सव",
        "स्नातक पार्टी",
        "पारिवारिक मिलन",
        "सरप्राइज पार्टियाँ"
      ]
    },
    {
      variant: "plan-card--charcoal",
      titleEn: "Festivals & Cultural Events",
      titleHi: "उत्सव और सांस्कृतिक आयोजन",
      introEn: "Vibrant tents, lighting, and stages built for joyful festive celebrations.",
      introHi: "त्योहारों और सांस्कृतिक कार्यक्रमों के लिए भव्य टेंट और सजावट।",
      pointsEn: [
        "Diwali Celebrations",
        "Christmas & New Year Parties",
        "Holi Gatherings",
        "Navratri & Durga Puja Events",
        "Music & Dance Festivals"
      ],
      pointsHi: [
        "दीवाली उत्सव",
        "क्रिसमस और न्यू ईयर पार्टी",
        "होली मिलन",
        "नवरात्रि और दुर्गा पूजा आयोजन",
        "संगीत और नृत्य महोत्सव"
      ]
    },
    {
      variant: "plan-card--stone",
      titleEn: "Religious Events",
      titleHi: "धार्मिक आयोजन",
      introEn: "Clean, peaceful pandals and seating arrangements for sacred gatherings.",
      introHi: "पूजा, हवन और धार्मिक कार्यक्रमों के लिए स्वच्छ और शांत व्यवस्था।",
      pointsEn: [
        "Puja & Havan Ceremonies",
        "Religious Fairs",
        "Community Puja Events"
      ],
      pointsHi: [
        "पूजा और हवन समारोह",
        "धार्मिक मेले",
        "सामुदायिक पूजा कार्यक्रम"
      ]
    },
    {
      variant: "plan-card--graphite",
      titleEn: "Exams & Educational Events",
      titleHi: "परीक्षाएँ और शैक्षिक कार्यक्रम",
      introEn: "Reliable tents, seating, and cooling setups for schools, colleges, and campuses.",
      introHi: "स्कूल, कॉलेज और शैक्षिक कार्यक्रमों के लिए भरोसेमंद व्यवस्था।",
      pointsEn: [
        "School & College Events",
        "Graduation Ceremonies",
        "Student Fairs"
      ],
      pointsHi: [
        "स्कूल/कॉलेज कार्यक्रम",
        "स्नातक समारोह",
        "छात्र मेला"
      ]
    }
  ];

  const COPY = {
    en: {
      docTitle: "Event Planning — Shiv Shankar Tent House",
      pageTitle: "Event Planning",
      subtitle:
        "Premium tent decoration, catering items, wedding setups, birthday tents, - all under one roof.",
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
      docTitle: "इवेंट प्लानिंग — शिव शंकर टेंट हाउस",
      pageTitle: "इवेंट प्लानिंग",
      subtitle:
        "शानदार टेंट सजावट, कैटरिंग का सामान, शादी की व्यवस्था, जन्मदिन के टेंट - सब एक ही छत के नीचे।",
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
  const cardsContainer = document.getElementById("planningCards");
  const fabBar = document.getElementById("planningFabBar");
  const contactNowBtn = document.getElementById("contactNowBtn");
  const galleryPin = document.getElementById("catererGalleryPin");
  const footer = document.getElementById("catererFooter");
  const whatsappModal = document.getElementById("whatsappModal");
  const whatsappModalClose = document.getElementById("whatsappModalClose");
  const whatsappContinueLink = document.getElementById("whatsappContinueLink");
  const toastEl = document.getElementById("toast");

  document.querySelectorAll("[data-copy]").forEach((el) => {
    const key = el.getAttribute("data-copy");
    if (copy[key] !== undefined) el.textContent = copy[key];
  });

  /* Render all 5 cards */
  if (cardsContainer) {
    const frag = document.createDocumentFragment();
    PLANNING_CARDS.forEach((card, idx) => {
      const article = document.createElement("article");
      article.className = `plan-card ${card.variant} reveal`;
      article.style.setProperty("--reveal-delay", `${Math.min(idx * 80, 260)}ms`);

      const title = isHi ? card.titleHi : card.titleEn;
      const intro = isHi ? card.introHi : card.introEn;
      const points = isHi ? card.pointsHi : card.pointsEn;

      article.innerHTML = `
        <h2 class="plan-card-title">${title}</h2>
        <p class="plan-card-intro">${intro}</p>
        <ul class="plan-card-list">
          ${points.map((pt) => `<li class="plan-card-point">${pt}</li>`).join("")}
        </ul>
      `;
      frag.appendChild(article);
    });
    cardsContainer.appendChild(frag);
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

  /* Sticky gallery reveal + disable Contact Now when covered by footer */
  if (galleryPin) {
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
      };
      window.addEventListener("scroll", checkCoverage, { passive: true });
      window.addEventListener("resize", checkCoverage, { passive: true });
      checkCoverage();
    }
  }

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
