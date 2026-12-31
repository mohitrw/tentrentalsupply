(() => {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const i18n = window.SITE_I18N || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let currentLang = "hi";
  try {
    currentLang = sessionStorage.getItem("ssth_lang") === "en" ? "en" : "hi";
  } catch (_) {
    currentLang = "hi";
  }
  const t = (key) => (i18n[currentLang] && i18n[currentLang][key]) || (i18n.en && i18n.en[key]) || "";

  let updateOpenStatusRef = null;
  let lastEnquiryStatusKey = "";

  function applyLanguage(lang) {
    currentLang = lang === "hi" ? "hi" : "en";
    document.documentElement.lang = currentLang;

    const dict = i18n[currentLang];
    if (dict) {
      if (dict.pageTitle) document.title = dict.pageTitle;

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key] !== undefined) el.textContent = dict[key];
      });

      document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        if (dict[key] !== undefined) el.innerHTML = dict[key];
      });

      const enquiryInput = document.getElementById("enquiryCombined");
      if (enquiryInput && dict.enquiryAria) {
        enquiryInput.setAttribute("aria-label", dict.enquiryAria);
      }

      if (fabLangBtn) {
        const compactEl = document.getElementById("fabLangCompact");
        const labelText = dict.fabLabel || (currentLang === "hi" ? "EN" : "Hi");
        if (compactEl) compactEl.textContent = labelText;
        else fabLangBtn.textContent = labelText;
        const hintEl = document.getElementById("fabLangHint");
        if (hintEl) {
          hintEl.textContent = currentLang === "hi"
            ? "वेबसाइट की भाषा बदलें · Change language"
            : "Change site language · भाषा बदलें";
        }
        fabLangBtn.setAttribute("aria-label", dict.fabSwitchAria || "Switch language");
      }

      if (headerMenuBtn) {
        const isMenuOpen = menuViewport && menuViewport.classList.contains("is-open");
        const label = isMenuOpen ? dict.menuCloseAria : dict.menuOpenAria;
        if (label) headerMenuBtn.setAttribute("aria-label", label);
      }

      if (typeof updateOpenStatusRef === "function") updateOpenStatusRef();

      const statusEl = document.getElementById("enquiryStatus");
      if (statusEl && lastEnquiryStatusKey && dict[lastEnquiryStatusKey]) {
        statusEl.textContent = dict[lastEnquiryStatusKey];
      }
    }
  }

  const body = document.body;
  const loader = document.getElementById("siteLoader");
  const header = document.getElementById("siteHeader");
  const headerLogoLink = document.getElementById("headerLogoLink");
  const headerMenuBtn = document.getElementById("headerMenuBtn");
  const menuViewport = document.getElementById("menuViewport");
  const menuOverlay = document.getElementById("menuOverlay");
  const hero = document.getElementById("hero");
  const heroStars = document.getElementById("heroStars");
  const servicesStars = document.getElementById("servicesStars");
  const heroCallBtn = document.getElementById("heroCallBtn");
  const heroWhatsappBtn = document.getElementById("heroWhatsappBtn");
  const floatingActions = document.getElementById("floatingActions");
  const fabLangBtn = document.getElementById("fabLangBtn");
  const fabWhatsappBtn = document.getElementById("fabWhatsappBtn");
  const whatsappModal = document.getElementById("whatsappModal");
  const whatsappModalClose = document.getElementById("whatsappModalClose");
  const whatsappContinueLink = document.getElementById("whatsappContinueLink");
  const mapPopupBtn = document.getElementById("mapPopupBtn");
  const mapOpenBtn = document.getElementById("mapOpenBtn");
  const mapSection = document.getElementById("mapSection");
  const siteFooter = document.getElementById("siteFooter");
  const footerEmailLink = document.getElementById("footerEmailLink");
  const footerEmailText = document.getElementById("footerEmailText");
  const footerPhoneLink = document.getElementById("footerPhoneLink");
  const footerPhoneText = document.getElementById("footerPhoneText");
  const footerCallBtn = document.getElementById("footerCallBtn");
  const footerWhatsappBtn = document.getElementById("footerWhatsappBtn");
  const mapModal = document.getElementById("mapModal");
  const mapModalClose = document.getElementById("mapModalClose");
  const mapContinueLink = document.getElementById("mapContinueLink");
  const toastEl = document.getElementById("toast");

  /* ------------------------------------------------------------------------
     1. Scatter subtle star dots in the hero left panel
     ------------------------------------------------------------------------ */
  function buildHeroStars() {
    if (!heroStars) return;
    // Curated positions echoing the airy constellation feel in the reference design
    const stars = [
      { x: "5%", y: "16%", s: 1.7, o: 0.4, d: "5.2s", dl: "0.3s" },
      { x: "88%", y: "19%", s: 2.5, o: 0.85, d: "4.6s", dl: "1.1s" },
      { x: "93%", y: "27%", s: 1.9, o: 0.6, d: "6.0s", dl: "0.8s" },
      { x: "11%", y: "29%", s: 1.6, o: 0.42, d: "5.8s", dl: "2.0s" },
      { x: "91%", y: "39%", s: 2.1, o: 0.72, d: "4.9s", dl: "0.5s" },
      { x: "9%", y: "43%", s: 2.0, o: 0.65, d: "5.4s", dl: "1.7s" },
      { x: "84%", y: "48%", s: 2.4, o: 0.88, d: "6.2s", dl: "2.6s" },
      { x: "22%", y: "51%", s: 1.7, o: 0.5, d: "5.0s", dl: "0.9s" },
      { x: "68%", y: "54%", s: 1.8, o: 0.55, d: "4.4s", dl: "1.4s" },
      { x: "32%", y: "59%", s: 1.5, o: 0.38, d: "6.5s", dl: "2.9s" },
      { x: "88%", y: "62%", s: 2.2, o: 0.78, d: "5.1s", dl: "0.2s" },
      { x: "13%", y: "69%", s: 1.9, o: 0.52, d: "5.6s", dl: "1.8s" },
      { x: "77%", y: "74%", s: 1.8, o: 0.58, d: "4.7s", dl: "2.3s" },
      { x: "89%", y: "80%", s: 2.3, o: 0.72, d: "5.9s", dl: "0.6s" },
      { x: "44%", y: "84%", s: 1.7, o: 0.42, d: "6.1s", dl: "1.5s" },
      { x: "9%", y: "90%", s: 2.0, o: 0.52, d: "5.3s", dl: "2.1s" }
    ];

    const frag = document.createDocumentFragment();
    stars.forEach((st) => {
      const dot = document.createElement("span");
      dot.className = "star";
      dot.style.setProperty("--star-x", st.x);
      dot.style.setProperty("--star-y", st.y);
      dot.style.setProperty("--star-s", st.s);
      dot.style.setProperty("--star-o", st.o);
      dot.style.setProperty("--star-dur", st.d);
      dot.style.setProperty("--star-delay", st.dl);
      frag.appendChild(dot);
    });
    heroStars.appendChild(frag);
  }

  /* ------------------------------------------------------------------------
     1b. Scatter clearly visible dark star dots in the Services section
     ------------------------------------------------------------------------ */
  function buildServicesStars() {
    if (!servicesStars) return;
    const stars = [
      { x: "88%", y: "4%", s: 4.8, o: 0.88, d: "4.6s", dl: "0.2s" },
      { x: "71%", y: "6%", s: 3.4, o: 0.75, d: "5.4s", dl: "1.0s" },
      { x: "55%", y: "8%", s: 3.0, o: 0.65, d: "6.0s", dl: "1.8s" },
      { x: "94%", y: "12%", s: 3.6, o: 0.78, d: "4.9s", dl: "0.7s" },
      { x: "62%", y: "14%", s: 4.2, o: 0.85, d: "5.2s", dl: "2.1s" },
      { x: "79%", y: "17%", s: 3.0, o: 0.68, d: "5.8s", dl: "0.4s" },
      { x: "52%", y: "21%", s: 4.6, o: 0.9, d: "4.7s", dl: "1.5s" },
      { x: "90%", y: "23%", s: 3.2, o: 0.72, d: "6.1s", dl: "2.4s" },
      { x: "50%", y: "33%", s: 3.8, o: 0.8, d: "5.1s", dl: "0.6s" },
      { x: "22%", y: "37%", s: 4.0, o: 0.84, d: "4.8s", dl: "1.9s" },
      { x: "8%", y: "40%", s: 3.2, o: 0.7, d: "5.7s", dl: "1.1s" },
      { x: "38%", y: "43%", s: 4.4, o: 0.88, d: "5.0s", dl: "0.3s" },
      { x: "14%", y: "46%", s: 3.0, o: 0.68, d: "6.2s", dl: "2.6s" },
      { x: "47%", y: "48%", s: 3.4, o: 0.72, d: "5.5s", dl: "1.3s" },
      { x: "28%", y: "50%", s: 3.8, o: 0.82, d: "4.6s", dl: "2.0s" },
      { x: "78%", y: "52%", s: 3.6, o: 0.78, d: "5.3s", dl: "0.8s" },
      { x: "6%", y: "54%", s: 3.2, o: 0.66, d: "5.9s", dl: "1.7s" },
      { x: "66%", y: "55%", s: 4.2, o: 0.86, d: "4.9s", dl: "0.5s" },
      { x: "88%", y: "58%", s: 3.0, o: 0.68, d: "6.0s", dl: "2.3s" },
      { x: "18%", y: "60%", s: 3.6, o: 0.76, d: "5.1s", dl: "1.4s" },
      { x: "72%", y: "62%", s: 3.2, o: 0.7, d: "5.6s", dl: "0.9s" },
      { x: "94%", y: "64%", s: 4.0, o: 0.84, d: "4.8s", dl: "2.2s" },
      { x: "10%", y: "68%", s: 3.4, o: 0.72, d: "5.4s", dl: "1.6s" },
      { x: "30%", y: "72%", s: 2.8, o: 0.62, d: "6.3s", dl: "0.2s" }
    ];

    const frag = document.createDocumentFragment();
    stars.forEach((st) => {
      const dot = document.createElement("span");
      dot.className = "star star--dark";
      dot.style.setProperty("--star-x", st.x);
      dot.style.setProperty("--star-y", st.y);
      dot.style.setProperty("--star-s", st.s);
      dot.style.setProperty("--star-o", st.o);
      dot.style.setProperty("--star-dur", st.d);
      dot.style.setProperty("--star-delay", st.dl);
      frag.appendChild(dot);
    });
    servicesStars.appendChild(frag);
  }

  /* ------------------------------------------------------------------------
     1c. Scatter small stars inside the Info Grid brand & timings tiles
     ------------------------------------------------------------------------ */
  function buildInfoStars() {
    const scatter = (containerId, list, isDark) => {
      const el = document.getElementById(containerId);
      if (!el) return;
      const frag = document.createDocumentFragment();
      list.forEach((st) => {
        const dot = document.createElement("span");
        dot.className = isDark ? "star star--dark" : "star";
        dot.style.setProperty("--star-x", st.x);
        dot.style.setProperty("--star-y", st.y);
        dot.style.setProperty("--star-s", st.s);
        dot.style.setProperty("--star-o", st.o);
        dot.style.setProperty("--star-dur", st.d);
        dot.style.setProperty("--star-delay", st.dl);
        frag.appendChild(dot);
      });
      el.appendChild(frag);
    };

    scatter(
      "infoBrandStars",
      [
        { x: "78%", y: "10%", s: 2.8, o: 0.72, d: "4.8s", dl: "0.3s" },
        { x: "90%", y: "22%", s: 2.2, o: 0.58, d: "5.6s", dl: "1.2s" },
        { x: "66%", y: "28%", s: 2.4, o: 0.65, d: "5.1s", dl: "2.0s" },
        { x: "86%", y: "48%", s: 2.6, o: 0.7, d: "6.0s", dl: "0.8s" },
        { x: "18%", y: "74%", s: 2.2, o: 0.55, d: "5.3s", dl: "1.6s" }
      ],
      true
    );

    scatter(
      "infoTimingsStars",
      [
        { x: "12%", y: "12%", s: 2.2, o: 0.55, d: "5.0s", dl: "0.4s" },
        { x: "42%", y: "18%", s: 2.8, o: 0.75, d: "4.5s", dl: "1.3s" },
        { x: "82%", y: "14%", s: 2.4, o: 0.65, d: "5.7s", dl: "2.1s" },
        { x: "91%", y: "34%", s: 2.6, o: 0.7, d: "4.9s", dl: "0.9s" },
        { x: "68%", y: "44%", s: 2.0, o: 0.55, d: "6.1s", dl: "1.7s" },
        { x: "16%", y: "66%", s: 2.4, o: 0.6, d: "5.2s", dl: "0.6s" },
        { x: "30%", y: "82%", s: 2.2, o: 0.52, d: "5.8s", dl: "2.3s" }
      ],
      false
    );

    scatter(
      "footerArtStars",
      [
        { x: "5%", y: "10%", s: 3.8, o: 0.85, d: "5.2s", dl: "0.3s" },
        { x: "28%", y: "7%", s: 3.2, o: 0.74, d: "4.7s", dl: "1.1s" },
        { x: "38%", y: "16%", s: 4.0, o: 0.88, d: "5.6s", dl: "2.0s" },
        { x: "66%", y: "12%", s: 4.4, o: 0.9, d: "5.5s", dl: "1.8s" },
        { x: "78%", y: "24%", s: 3.2, o: 0.76, d: "4.9s", dl: "0.6s" },
        { x: "91%", y: "14%", s: 3.6, o: 0.8, d: "5.3s", dl: "1.4s" },
        { x: "26%", y: "44%", s: 4.0, o: 0.86, d: "5.8s", dl: "2.1s" },
        { x: "48%", y: "48%", s: 3.0, o: 0.7, d: "4.6s", dl: "0.8s" },
        { x: "64%", y: "46%", s: 3.8, o: 0.84, d: "5.0s", dl: "0.9s" },
        { x: "74%", y: "36%", s: 2.8, o: 0.68, d: "6.1s", dl: "2.4s" },
        { x: "86%", y: "58%", s: 3.6, o: 0.78, d: "6.0s", dl: "1.5s" },
        { x: "56%", y: "78%", s: 3.4, o: 0.75, d: "5.4s", dl: "1.2s" },
        { x: "70%", y: "86%", s: 4.2, o: 0.85, d: "4.8s", dl: "0.4s" },
        { x: "8%", y: "52%", s: 3.0, o: 0.68, d: "5.7s", dl: "1.9s" }
      ],
      true
    );
  }

  /* ------------------------------------------------------------------------
     2. Loading Screen -> Reveal Hero
     ------------------------------------------------------------------------ */
  function runLoader() {
    const duration = prefersReducedMotion ? 220 : (config.loader?.durationMs ?? 1000);
    const fadeMs = prefersReducedMotion ? 200 : (config.loader?.fadeMs ?? 420);

    const finish = () => {
      body.classList.remove("is-loading");
      body.classList.add("is-ready");
      if (loader) {
        loader.classList.add("is-done");
        window.setTimeout(() => {
          loader.remove();
        }, fadeMs + 60);
      }
    };

    // Wait only the short brand intro timer — never block on videos or below-fold assets
    window.setTimeout(finish, duration);
  }

  /* ------------------------------------------------------------------------
     3. Fixed Header Hide on Scroll Down / Reveal on Scroll Up (PRD rules)
     ------------------------------------------------------------------------ */
  function initHeaderScroll() {
    if (!header) return;
    let lastScrollY = window.scrollY;
    let ticking = false;
    const deltaThreshold = 8;

    const update = () => {
      const currentY = window.scrollY;
      const diff = currentY - lastScrollY;

      if (currentY <= 40) {
        header.classList.remove("is-hidden");
        lastScrollY = currentY;
      } else if (Math.abs(diff) >= deltaThreshold) {
        if (diff > 0) {
          header.classList.add("is-hidden");
        } else {
          header.classList.remove("is-hidden");
        }
        lastScrollY = currentY;
      }
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );

    if (headerLogoLink) {
      headerLogoLink.addEventListener("click", (e) => {
        e.preventDefault();
        if (menuViewport && menuViewport.classList.contains("is-open")) {
          menuViewport.classList.remove("is-open");
          menuViewport.setAttribute("aria-hidden", "true");
          if (header) header.classList.remove("menu-is-open");
          if (headerMenuBtn) headerMenuBtn.setAttribute("aria-expanded", "false");
          if (!document.querySelector(".modal-backdrop.is-open")) {
            body.classList.remove("modal-open");
          }
        }
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Call Now (opens dialer + copies phone number with subtle toast)
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // Fall through to legacy textarea copy
    }
    try {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      const ok = document.execCommand("copy");
      temp.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }

  function initCTAs() {
    const wireCallLink = (el) => {
      if (!el || !config.phoneHref) return;
      el.setAttribute("href", config.phoneHref);
      el.addEventListener("click", () => {
        if (config.phoneDisplay) {
          copyText(config.phoneDisplay).then((copied) => {
            if (copied) showToast(`${t("toastCopied") || "Number copied: "}${config.phoneDisplay}`);
          });
        }
      });
    };

    wireCallLink(heroCallBtn);
    wireCallLink(footerCallBtn);
    wireCallLink(footerPhoneLink);

    if (footerPhoneText && config.phoneDisplay) {
      footerPhoneText.textContent = config.phoneDisplay;
    }
    if (footerEmailLink && config.email) {
      footerEmailLink.setAttribute("href", `mailto:${config.email}`);
    }
    if (footerEmailText && config.email) {
      footerEmailText.textContent = config.email;
    }

    if (whatsappContinueLink && config.whatsappNumber) {
      const encoded = encodeURIComponent(config.whatsappMessage || "");
      const waUrl = encoded
        ? `https://wa.me/${config.whatsappNumber}?text=${encoded}`
        : `https://wa.me/${config.whatsappNumber}`;
      whatsappContinueLink.setAttribute("href", waUrl);
    }

    if (mapContinueLink && config.googleMapsUrl) {
      mapContinueLink.setAttribute("href", config.googleMapsUrl);
    }
    if (mapOpenBtn && config.googleMapsUrl) {
      mapOpenBtn.setAttribute("href", config.googleMapsUrl);
    }

    let lastModalTrigger = null;

    const openDialog = (modalEl, closeBtn, trigger) => {
      if (!modalEl) return;
      lastModalTrigger = trigger || null;
      modalEl.classList.add("is-open");
      modalEl.setAttribute("aria-hidden", "false");
      body.classList.add("modal-open");
      if (closeBtn) closeBtn.focus();
    };

    const closeDialog = (modalEl) => {
      if (!modalEl || !modalEl.classList.contains("is-open")) return;
      modalEl.classList.remove("is-open");
      modalEl.setAttribute("aria-hidden", "true");
      if (!document.querySelector(".modal-backdrop.is-open")) {
        body.classList.remove("modal-open");
      }
      if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
        lastModalTrigger.focus();
      }
    };

    if (heroWhatsappBtn) {
      heroWhatsappBtn.addEventListener("click", () =>
        openDialog(whatsappModal, whatsappModalClose, heroWhatsappBtn)
      );
    }
    if (fabWhatsappBtn) {
      fabWhatsappBtn.addEventListener("click", () =>
        openDialog(whatsappModal, whatsappModalClose, fabWhatsappBtn)
      );
    }
    if (footerWhatsappBtn) {
      footerWhatsappBtn.addEventListener("click", () =>
        openDialog(whatsappModal, whatsappModalClose, footerWhatsappBtn)
      );
    }
    if (whatsappModalClose) {
      whatsappModalClose.addEventListener("click", () => closeDialog(whatsappModal));
    }
    if (whatsappModal) {
      whatsappModal.addEventListener("click", (e) => {
        if (e.target === whatsappModal) closeDialog(whatsappModal);
      });
    }

    if (mapPopupBtn) {
      mapPopupBtn.addEventListener("click", () =>
        openDialog(mapModal, mapModalClose, mapPopupBtn)
      );
    }
    if (mapModalClose) {
      mapModalClose.addEventListener("click", () => closeDialog(mapModal));
    }
    if (mapModal) {
      mapModal.addEventListener("click", (e) => {
        if (e.target === mapModal) closeDialog(mapModal);
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDialog(whatsappModal);
        closeDialog(mapModal);
      }
    });

    // Floating language button (switches all text + fonts + popups live without reload)
    if (fabLangBtn) {
      fabLangBtn.addEventListener("click", () => {
        const nextLang = currentLang === "hi" ? "en" : "hi";
        try {
          sessionStorage.setItem("ssth_lang", nextLang);
        } catch (_) {}
        applyLanguage(nextLang);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4b. Floating Buttons Visibility (hidden on hero, fade in past hero)
     ------------------------------------------------------------------------ */
  function initFloatingButtons() {
    if (!floatingActions || !hero) return;

    let hasPlayedLangIntro = false;
    let expandTimer = null;
    let collapseTimer = null;

    const triggerLangIntro = () => {
      if (hasPlayedLangIntro || !fabLangBtn || prefersReducedMotion) return;
      hasPlayedLangIntro = true;
      window.clearTimeout(expandTimer);
      window.clearTimeout(collapseTimer);
      expandTimer = window.setTimeout(() => {
        if (!floatingActions.classList.contains("is-visible")) return;
        fabLangBtn.classList.add("is-expanded");
        collapseTimer = window.setTimeout(() => {
          fabLangBtn.classList.remove("is-expanded");
        }, 4000);
      }, 320);
    };

    const setVisible = (visible) => {
      floatingActions.classList.toggle("is-visible", visible);
      floatingActions.setAttribute("aria-hidden", String(!visible));
      const tabVal = visible ? "0" : "-1";
      if (fabLangBtn) fabLangBtn.setAttribute("tabindex", tabVal);
      if (fabWhatsappBtn) fabWhatsappBtn.setAttribute("tabindex", tabVal);
      if (visible) triggerLangIntro();
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            // Show floating buttons once the hero is mostly scrolled past
            setVisible(!entry.isIntersecting || entry.intersectionRatio < 0.25);
          });
        },
        { threshold: [0, 0.25, 0.5] }
      );
      obs.observe(hero);
    } else {
      window.addEventListener(
        "scroll",
        () => {
          const rect = hero.getBoundingClientRect();
          setVisible(rect.bottom <= window.innerHeight * 0.25);
        },
        { passive: true }
      );
    }
  }

  /* ------------------------------------------------------------------------
     5. Reusable On-Reveal Scroll Animation Observer (for all sections)
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -16px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Glimpses Of Our Work — Rotating Photos, Video Playlist & Gallery Icon
     ------------------------------------------------------------------------ */
  function initGlimpses() {
    const grid = document.getElementById("glimpsesGrid");
    const slots = Array.from(document.querySelectorAll(".glimpse-slot"));
    const videoEl = document.getElementById("glimpseVideo");
    const videoWrap = document.getElementById("glimpseVideoWrap");
    const iconStage = document.getElementById("galleryIconStage");

    if (!grid) return;

    // --- 6a. Rotating photos (random slot every 3–5s, no dupes, no repeat slot) ---
    const pool = Array.isArray(config.glimpsesPool) ? config.glimpsesPool : [];
    let isGridVisible = false;
    let rotateTimer = null;
    let lastSlotIndex = -1;

    const getActiveSrcs = () =>
      slots.map((slot) => {
        const active = slot.querySelector(".glimpse-img.is-active");
        return active ? active.getAttribute("src") : "";
      });

    const scheduleNextSwap = () => {
      window.clearTimeout(rotateTimer);
      if (prefersReducedMotion || !isGridVisible || slots.length < 2 || pool.length <= slots.length) {
        return;
      }
      const delay = 3600 + Math.random() * 1800; // calm 3.6–5.4s cadence
      rotateTimer = window.setTimeout(swapRandomSlot, delay);
    };

    const swapRandomSlot = () => {
      if (!isGridVisible || prefersReducedMotion) return;

      const currentSrcs = new Set(getActiveSrcs());
      const candidates = pool.filter((item) => !currentSrcs.has(item.src));
      if (!candidates.length) {
        scheduleNextSwap();
        return;
      }

      // Pick a random slot different from the previous swap
      let slotIdx = Math.floor(Math.random() * slots.length);
      if (slotIdx === lastSlotIndex) {
        slotIdx = (slotIdx + 1 + Math.floor(Math.random() * (slots.length - 1))) % slots.length;
      }
      lastSlotIndex = slotIdx;

      const nextPhoto = candidates[Math.floor(Math.random() * candidates.length)];
      const slot = slots[slotIdx];
      const imgs = slot.querySelectorAll(".glimpse-img");
      const activeImg = slot.querySelector(".glimpse-img.is-active");
      const bufferImg = Array.from(imgs).find((img) => img !== activeImg);

      if (!activeImg || !bufferImg) {
        scheduleNextSwap();
        return;
      }

      // Preload next photo before crossfading to avoid blank flashes
      const preloader = new Image();
      preloader.onload = () => {
        if (!isGridVisible) return;
        bufferImg.src = nextPhoto.src;
        bufferImg.alt = nextPhoto.alt || "Event setup by Shiv Shankar Tent House";
        bufferImg.removeAttribute("aria-hidden");

        // Fluid layered cross-dissolve + gentle settle zoom
        window.requestAnimationFrame(() => {
          bufferImg.classList.remove("is-leaving");
          bufferImg.classList.add("is-active");
          activeImg.classList.remove("is-active");
          activeImg.classList.add("is-leaving");
          activeImg.setAttribute("aria-hidden", "true");
          window.setTimeout(() => {
            activeImg.classList.remove("is-leaving");
          }, 1250);
        });
        scheduleNextSwap();
      };
      preloader.onerror = () => {
        scheduleNextSwap();
      };
      preloader.src = nextPhoto.src;
    };

    // --- 6b. Sequential video playback (muted, inline, plays only when on screen) ---
    const videos = Array.isArray(config.glimpsesVideos) ? config.glimpsesVideos : [];
    let currentVideoIdx = 0;
    let videoLoaded = false;

    const loadVideo = (idx) => {
      if (!videoEl || !videos.length) return;
      currentVideoIdx = idx % videos.length;
      videoEl.src = videos[currentVideoIdx];
      if (videos.length === 1) {
        videoEl.loop = true;
      }
      videoEl.load();
      videoLoaded = true;
    };

    const playVideoIfVisible = () => {
      if (!videoEl || !videos.length || !isGridVisible) return;
      if (!videoLoaded) loadVideo(0);
      const p = videoEl.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (videoWrap) videoWrap.classList.remove("is-paused");
        }).catch(() => {
          if (videoWrap) videoWrap.classList.add("is-paused");
        });
      }
    };

    if (videoEl && videos.length) {
      if (config.glimpsesVideoPoster) {
        videoEl.setAttribute("poster", config.glimpsesVideoPoster);
      }
      videoEl.muted = true;
      videoEl.playsInline = true;
      videoEl.addEventListener("ended", () => {
        if (videos.length > 1) {
          loadVideo(currentVideoIdx + 1);
          playVideoIfVisible();
        }
      });
      videoEl.addEventListener("pause", () => {
        if (videoWrap && !isGridVisible) videoWrap.classList.add("is-paused");
      });
      videoEl.addEventListener("playing", () => {
        if (videoWrap) videoWrap.classList.remove("is-paused");
      });
    }

    // --- 6c. View Gallery tile rotating icon (every 2.5s) ---
    const rotIcons = iconStage ? Array.from(iconStage.querySelectorAll(".gallery-rot-icon")) : [];
    let iconIdx = 0;
    let iconTimer = null;

    const startIconCycle = () => {
      if (prefersReducedMotion || rotIcons.length < 2 || iconTimer) return;
      iconTimer = window.setInterval(() => {
        rotIcons[iconIdx].classList.remove("is-active");
        iconIdx = (iconIdx + 1) % rotIcons.length;
        rotIcons[iconIdx].classList.add("is-active");
      }, 2500);
    };

    const stopIconCycle = () => {
      if (iconTimer) {
        window.clearInterval(iconTimer);
        iconTimer = null;
      }
    };

    // Pause photo swaps, video, and icon cycling whenever off screen
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isGridVisible = entry.isIntersecting;
            if (isGridVisible) {
              scheduleNextSwap();
              playVideoIfVisible();
              startIconCycle();
            } else {
              window.clearTimeout(rotateTimer);
              stopIconCycle();
              if (videoEl && !videoEl.paused) videoEl.pause();
            }
          });
        },
        { threshold: 0.1 }
      );
      obs.observe(grid);
    } else {
      isGridVisible = true;
      scheduleNextSwap();
      playVideoIfVisible();
      startIconCycle();
    }
  }

  /* ------------------------------------------------------------------------
     7. Info Grid — Timings, Open Days & Live IST "Open Now" / "Closed Now"
     ------------------------------------------------------------------------ */
  function initInfoGrid() {
    const timingsEl = document.getElementById("infoTimingsValue");
    const daysEl = document.getElementById("infoDaysValue");
    const statusEl = document.getElementById("infoOpenStatus");

    const openHour = config.timings?.openHour ?? 9;
    const closeHour = config.timings?.closeHour ?? 22;

    if (timingsEl && config.timings?.label) timingsEl.textContent = config.timings.label;
    if (daysEl && config.timings?.days) daysEl.textContent = config.timings.days;

    if (!statusEl) return;

    const updateOpenStatus = () => {
      let hourIST = 12;
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour12: false,
          hour: "2-digit"
        }).format(new Date());
        hourIST = parseInt(formatted, 10) % 24;
      } catch (_) {
        const now = new Date();
        const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
        hourIST = new Date(utcMs + 5.5 * 3600000).getHours();
      }

      const isOpen = hourIST >= openHour && hourIST < closeHour;
      statusEl.innerHTML = isOpen
        ? t("openNow") || "Open<br />Now"
        : t("closedNow") || "Closed<br />Now";
      statusEl.classList.toggle("is-closed", !isOpen);
    };

    updateOpenStatusRef = updateOpenStatus;
    updateOpenStatus();
    window.setInterval(updateOpenStatus, 60000);
  }

  /* ------------------------------------------------------------------------
     8. Enquiry Form (single auto-expanding Email & Message box, Web3Forms-ready)
     ------------------------------------------------------------------------ */
  function initEnquiryForm() {
    const form = document.getElementById("enquiryForm");
    const card = document.getElementById("enquiryCard");
    const messageInput = document.getElementById("enquiryCombined");
    const submitBtn = document.getElementById("enquirySubmitBtn");
    const statusEl = document.getElementById("enquiryStatus");
    if (!form || !card || !messageInput || !submitBtn || !statusEl) return;

    const autoGrow = () => {
      messageInput.style.height = "auto";
      messageInput.style.height = `${messageInput.scrollHeight}px`;
      card.classList.toggle("has-content", messageInput.value.trim().length > 0);
    };

    messageInput.addEventListener("input", autoGrow);
    autoGrow();

    const setStatus = (key, kind) => {
      lastEnquiryStatusKey = key || "";
      statusEl.textContent = key ? t(key) : "";
      statusEl.classList.remove("is-success", "is-error");
      if (kind) statusEl.classList.add(kind);
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const message = messageInput.value.trim();
      if (message.length < 3) {
        setStatus("statusEmpty", "is-error");
        messageInput.focus();
        return;
      }

      // Extract optional email inside the single passage so Web3Forms reply-to works automatically
      const emailMatch = message.match(/[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+/);
      const replyEmail = emailMatch ? emailMatch[0] : "";

      // Honeypot check
      const botcheck = form.querySelector('input[name="botcheck"]');
      if (botcheck && botcheck.checked) return;

      const accessKey = config.enquiry?.accessKey || "";
      const endpoint = config.enquiry?.endpoint || "https://api.web3forms.com/submit";

      if (!accessKey) {
        setStatus("statusNoKey", "is-error");
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = t("sendingBtn") || "Sending...";
      setStatus("statusSending", "");

      try {
        const payload = {
          access_key: accessKey,
          subject: config.enquiry?.subject || "New Enquiry — Shiv Shankar Tent House",
          from_name: config.businessName || "Shiv Shankar Tent House Website",
          message
        };
        if (replyEmail) {
          payload.email = replyEmail;
          payload.replyto = replyEmail;
        }

        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setStatus("statusSuccess", "is-success");
          form.reset();
          autoGrow();
        } else {
          setStatus("statusError", "is-error");
        }
      } catch (_) {
        setStatus("statusError", "is-error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = t("sendMessage") || "Send Message";
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Sticky Map Reveal Offset & Disable Floating Buttons When Footer Covers Them
     ------------------------------------------------------------------------ */
  function initFooterReveal() {
    if (!mapSection) return;

    const syncStickyTop = () => {
      const mapHeight = mapSection.offsetHeight;
      const topOffset = Math.min(0, window.innerHeight - mapHeight);
      mapSection.style.setProperty("--map-sticky-top", `${topOffset}px`);
    };

    syncStickyTop();
    window.addEventListener("resize", syncStickyTop, { passive: true });
    if ("ResizeObserver" in window) {
      new ResizeObserver(syncStickyTop).observe(mapSection);
    }

    // Mark floating buttons inert / unfocusable once the footer slides over them
    if (siteFooter && floatingActions) {
      const checkCoverage = () => {
        const footerRect = siteFooter.getBoundingClientRect();
        const fabRect = floatingActions.getBoundingClientRect();
        const covered = footerRect.top < fabRect.bottom;
        floatingActions.classList.toggle("is-covered", covered);
        if (covered) {
          floatingActions.setAttribute("aria-hidden", "true");
          if (fabLangBtn) fabLangBtn.setAttribute("tabindex", "-1");
          if (fabWhatsappBtn) fabWhatsappBtn.setAttribute("tabindex", "-1");
        } else if (floatingActions.classList.contains("is-visible")) {
          floatingActions.setAttribute("aria-hidden", "false");
          if (fabLangBtn) fabLangBtn.setAttribute("tabindex", "0");
          if (fabWhatsappBtn) fabWhatsappBtn.setAttribute("tabindex", "0");
        }
      };
      window.addEventListener("scroll", checkCoverage, { passive: true });
      window.addEventListener("resize", checkCoverage, { passive: true });
      checkCoverage();
    }
  }

  /* ------------------------------------------------------------------------
     10. Full-Screen Slide-In Menu (header text click + mobile edge swipe)
     ------------------------------------------------------------------------ */
  function initMenu() {
    if (!menuViewport || !menuOverlay) return;

    const isOpen = () => menuViewport.classList.contains("is-open");

    const openMenu = () => {
      if (isOpen()) return;
      menuViewport.classList.add("is-open");
      menuViewport.setAttribute("aria-hidden", "false");
      body.classList.add("modal-open");
      if (header) {
        header.classList.remove("is-hidden");
        header.classList.add("menu-is-open");
      }
      if (headerMenuBtn) {
        headerMenuBtn.setAttribute("aria-expanded", "true");
        headerMenuBtn.setAttribute("aria-label", t("menuCloseAria") || "Close navigation menu");
      }
    };

    const closeMenu = (restoreFocus = true) => {
      if (!isOpen()) return;
      menuViewport.classList.remove("is-open");
      menuViewport.setAttribute("aria-hidden", "true");
      if (header) header.classList.remove("menu-is-open");
      if (!document.querySelector(".modal-backdrop.is-open")) {
        body.classList.remove("modal-open");
      }
      if (headerMenuBtn) {
        headerMenuBtn.setAttribute("aria-expanded", "false");
        headerMenuBtn.setAttribute("aria-label", t("menuOpenAria") || "Open navigation menu");
        if (restoreFocus) headerMenuBtn.focus();
      }
    };

    // Toggle menu ONLY on clicking the "Shiv Shankar" text in the fixed header
    if (headerMenuBtn) {
      headerMenuBtn.addEventListener("click", () => {
        if (isOpen()) {
          closeMenu(false);
        } else {
          openMenu();
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) closeMenu(true);
    });

    // Mobile swipe gestures:
    // - Swipe RIGHT -> LEFT starting near the right edge to open
    // - Swipe LEFT -> RIGHT anywhere on the open menu to close
    let touchStartX = 0;
    let touchStartY = 0;
    let touchTracking = false;

    document.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        const touch = e.touches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;

        if (isOpen()) {
          touchTracking = true;
        } else {
          // Right edge zone of the visible shell (56px wide)
          const shellWidth = Math.min(window.innerWidth, 430);
          const shellRight = (window.innerWidth + shellWidth) / 2;
          touchTracking = touch.clientX >= shellRight - 56;
        }
      },
      { passive: true }
    );

    document.addEventListener(
      "touchend",
      (e) => {
        if (!touchTracking || e.changedTouches.length !== 1) return;
        touchTracking = false;

        const touch = e.changedTouches[0];
        const dx = touch.clientX - touchStartX;
        const dy = touch.clientY - touchStartY;

        // Ignore vertical scrolls
        if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.35) return;

        if (!isOpen() && dx < -55) {
          openMenu();
        } else if (isOpen() && dx > 55) {
          closeMenu(false);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  buildHeroStars();
  buildServicesStars();
  buildInfoStars();
  initHeaderScroll();
  initCTAs();
  initFloatingButtons();
  initGlimpses();
  initInfoGrid();
  initEnquiryForm();
  initFooterReveal();
  initMenu();
  initScrollReveals();
  applyLanguage(currentLang);
  runLoader();
})();
