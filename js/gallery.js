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
  document.documentElement.lang = lang;

  /* All 4 supplied highlight videos cycled sequentially in Row 5 */
  const VIDEOS = [
    "./Media/Videos/VID-20250625-WA0022.mp4",
    "./Media/Videos/VID-20250625-WA0023.mp4",
    "./Media/Videos/VID-20250625-WA0025.mp4",
    "./Media/Videos/VID-20250625-WA0026.mp4"
  ];

  const COPY = {
    en: {
      docTitle: "Glimpses Of Our Work — Shiv Shankar Tent House",
      pageTitle: "Glimpses Of Our Work",
      topCaption:
        "Beautifully planned weddings and celebrations, from the first setup to the final details.",
      bottomCaption:
        "Quality catering essentials, tent decorations, and event equipment available on rent.",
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
      docTitle: "हमारा काम — शिव शंकर टेंट हाउस",
      pageTitle: "हमारे काम की झलकियाँ",
      topCaption:
        "पहली सजावट से लेकर आखिरी तैयारी तक — खूबसूरती से आयोजित शादियाँ और समारोह।",
      bottomCaption:
        "किराये पर उपलब्ध बेहतरीन कैटरिंग का सामान, टेंट सजावट और इवेंट उपकरण।",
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
  const galleryPin = document.getElementById("catererGalleryPin");
  const fabBar = document.getElementById("galleryFabBar");
  const contactNowBtn = document.getElementById("contactNowBtn");
  const footer = document.getElementById("catererFooter");
  const whatsappModal = document.getElementById("whatsappModal");
  const whatsappModalClose = document.getElementById("whatsappModalClose");
  const whatsappContinueLink = document.getElementById("whatsappContinueLink");
  const lightbox = document.getElementById("galleryLightbox");
  const lightboxImg = document.getElementById("galleryLightboxImg");
  const lightboxClose = document.getElementById("galleryLightboxClose");
  const toastEl = document.getElementById("toast");

  document.querySelectorAll("[data-copy]").forEach((el) => {
    const key = el.getAttribute("data-copy");
    if (copy[key] !== undefined) el.textContent = copy[key];
  });

  /* Sequential auto-playing video reel cycling through all 4 clips */
  const videoEl = document.getElementById("galleryVideo");
  const badgeEl = document.getElementById("galleryVideoBadge");
  if (videoEl && VIDEOS.length > 0) {
    let vidIdx = 0;
    let errCount = 0;

    const updateBadge = () => {
      if (badgeEl) badgeEl.textContent = `${vidIdx + 1} / ${VIDEOS.length}`;
    };

    const playNext = () => {
      vidIdx = (vidIdx + 1) % VIDEOS.length;
      videoEl.classList.add("is-switching");
      window.setTimeout(() => {
        videoEl.src = VIDEOS[vidIdx];
        videoEl.load();
        const p = videoEl.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
        videoEl.classList.remove("is-switching");
        updateBadge();
      }, 220);
    };

    videoEl.addEventListener("ended", () => {
      errCount = 0;
      playNext();
    });

    videoEl.addEventListener("error", () => {
      errCount += 1;
      if (errCount < VIDEOS.length) playNext();
    });

    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const vObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const p = videoEl.play();
              if (p && typeof p.catch === "function") p.catch(() => {});
            } else {
              videoEl.pause();
            }
          });
        },
        { threshold: 0.25 }
      );
      vObs.observe(videoEl);
    }

    updateBadge();
  }

  /* Photo Lightbox */
  let lastFocusedTile = null;
  const openLightbox = (src, alt, btn) => {
    if (!lightbox || !lightboxImg) return;
    lastFocusedTile = btn;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    body.classList.add("modal-open");
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-backdrop.is-open") && (!menuViewport || !menuViewport.classList.contains("is-open"))) {
      body.classList.remove("modal-open");
    }
    if (lastFocusedTile) {
      lastFocusedTile.focus();
      lastFocusedTile = null;
    }
  };

  document.querySelectorAll(".gallery-tile-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      openLightbox(btn.getAttribute("data-full") || (img && img.src) || "", img ? img.alt : "", btn);
    });
  });
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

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
      if (!document.querySelector(".modal-backdrop.is-open") && (!lightbox || !lightbox.classList.contains("is-open"))) {
        body.classList.remove("modal-open");
      }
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

  /* Sticky bottom gallery + disable Contact Now when covered by footer */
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
