/* =========================================================
   IS BUILT — Main JavaScript
   Luxury Architecture | Cinematic Experience | Interactive
   ========================================================= */

(function () {
  "use strict";

  const $ = (selector, scope = document) =>
    scope.querySelector(selector);

  const $$ = (selector, scope = document) =>
    [...scope.querySelectorAll(selector)];

  const config = window.ISB || {};

  const whatsapp = String(config.whatsapp || "201271179643")
    .replace(/\D/g, "");

  const email = config.email || "isbuiltofficial@gmail.com";

  const phone = config.phone || "01271179643";

  /* ---------------------------------------------------------
     1. YEAR
  --------------------------------------------------------- */

  const year = $("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------------------
     2. PAGE LOADER
  --------------------------------------------------------- */

  const loader = $("#loader");

  function hideLoader() {
    if (!loader) return;

    loader.classList.add("hidden");

    setTimeout(() => {
      loader.style.display = "none";
    }, 800);
  }

  window.addEventListener("load", hideLoader);

  setTimeout(hideLoader, 3500);

  /* ---------------------------------------------------------
     3. HEADER SCROLL
  --------------------------------------------------------- */

  const header = $("#header");

  function updateHeader() {
    if (!header) return;

    header.classList.toggle(
      "scrolled",
      window.scrollY > 40
    );
  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();

  /* ---------------------------------------------------------
     4. MOBILE NAVIGATION
  --------------------------------------------------------- */

  const burger = $("#burger");
  const drawer = $("#drawer");
  const overlay = $("#drawerOverlay");
  const drawerClose = $("#drawerClose");

  function openMenu() {
    if (!drawer) return;

    drawer.classList.add("active");
    overlay?.classList.add("active");

    burger?.classList.add("active");

    drawer.setAttribute("aria-hidden", "false");
    burger?.setAttribute("aria-expanded", "true");

    document.body.classList.add("no-scroll");
  }

  function closeMenu() {
    if (!drawer) return;

    drawer.classList.remove("active");
    overlay?.classList.remove("active");

    burger?.classList.remove("active");

    drawer.setAttribute("aria-hidden", "true");
    burger?.setAttribute("aria-expanded", "false");

    document.body.classList.remove("no-scroll");
  }

  burger?.addEventListener("click", openMenu);
  drawerClose?.addEventListener("click", closeMenu);
  overlay?.addEventListener("click", closeMenu);

  $$("#drawer a, #mainNav a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  /* ---------------------------------------------------------
     5. SMOOTH SCROLL
  --------------------------------------------------------- */

  $$('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = $(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });

  /* ---------------------------------------------------------
     6. SCROLL REVEAL
  --------------------------------------------------------- */

  const revealElements = $$(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  /* ---------------------------------------------------------
     7. LANGUAGE SWITCHER
  --------------------------------------------------------- */

  const langBtn = $("#langBtn");

  let currentLang =
    localStorage.getItem("isb-language") || "ar";

  function setLanguage(lang) {
    currentLang = lang;

    document.documentElement.lang = lang;
    document.documentElement.dir =
      lang === "ar" ? "rtl" : "ltr";

    $$("[data-ar][data-en]").forEach(element => {
      const value = element.dataset[lang];

      if (value && value.indexOf("<br>") !== -1) {
        element.innerHTML = value;
      } else {
        element.textContent = value;
      }
    });

    $$("[data-ar-placeholder][data-en-placeholder]")
      .forEach(element => {
        element.placeholder =
          element.dataset[`${lang}Placeholder`];
      });

    if (langBtn) {
      langBtn.textContent =
        lang === "ar" ? "EN" : "AR";

      langBtn.setAttribute(
        "aria-label",
        lang === "ar" ? "Switch to English" : "التبديل للعربية"
      );
    }

    localStorage.setItem("isb-language", lang);
  }

  langBtn?.addEventListener("click", () => {
    setLanguage(currentLang === "ar" ? "en" : "ar");
  });

  setLanguage(currentLang);

  /* ---------------------------------------------------------
     8. WHATSAPP LINKS
  --------------------------------------------------------- */

  const whatsappURL =
    `https://wa.me/${whatsapp}`;

  ["#waDirect", "#floatingWhatsApp"].forEach(selector => {
    const element = $(selector);

    if (element) {
      element.href = whatsappURL;
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }
  });

  /* ---------------------------------------------------------
     9. EMAIL LINKS
  --------------------------------------------------------- */

  $$("#emailCard, #emailLink").forEach(element => {
    element.href = `mailto:${email}`;
  });

  /* ---------------------------------------------------------
     10. PROJECT FILTERS
  --------------------------------------------------------- */

  const filterButtons = $$(".filter-btn");
  const projectCards = $$(".project-card");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter || "all";

      filterButtons.forEach(item => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      projectCards.forEach(card => {
        const category = card.dataset.category || "all";

        const visible =
          filter === "all" || category === filter;

        card.hidden = !visible;
      });
    });
  });

  /* ---------------------------------------------------------
     11. BEFORE / AFTER SLIDER
  --------------------------------------------------------- */

  $$(".before-after").forEach(container => {
    const slider = $(".ba-range", container);

    if (!slider) return;

    function updateSlider() {
      container.style.setProperty(
        "--position",
        `${slider.value}%`
      );
    }

    slider.addEventListener("input", updateSlider);

    updateSlider();
  });

  /* ---------------------------------------------------------
     12. CONTACT FORM
  --------------------------------------------------------- */

  const form = $("#visitForm");
  const result = $("#result");

  form?.addEventListener("submit", event => {
    event.preventDefault();

    const name = $("#name")?.value.trim() || "";
    const clientPhone = $("#phone")?.value.trim() || "";
    const governorate = $("#gov")?.value || "";
    const projectType = $("#type")?.value || "";
    const notes = $("#notes")?.value.trim() || "";

    if (!name || !clientPhone) {
      if (result) {
        result.textContent =
          currentLang === "ar"
            ? "من فضلك أدخل الاسم ورقم الهاتف."
            : "Please enter your name and phone number.";

        result.classList.add("is-visible");
      }

      return;
    }

    const message = [
      "طلب استشارة جديدة — IS BUILT",
      "",
      `الاسم: ${name}`,
      `رقم الهاتف: ${clientPhone}`,
      `المحافظة: ${governorate}`,
      `نوع المشروع: ${projectType}`,
      `التفاصيل: ${notes || "لا توجد تفاصيل إضافية"}`,
      "",
      "تم الإرسال من الموقع الرسمي."
    ].join("\n");

    const url =
      `${whatsappURL}?text=${encodeURIComponent(message)}`;

    if (result) {
      result.textContent =
        currentLang === "ar"
          ? "سيتم فتح واتساب لإرسال طلبك."
          : "WhatsApp will open to send your request.";

      result.classList.add("is-visible");
    }

    window.open(url, "_blank", "noopener,noreferrer");
  });

  /* ---------------------------------------------------------
     13. HERO VIDEO
  --------------------------------------------------------- */

  const heroVideo = $(".hero-video");

  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.playsInline = true;

    const playVideo = heroVideo.play();

    if (playVideo?.catch) {
      playVideo.catch(() => {
        heroVideo.classList.add("video-unavailable");
      });
    }
  }

  /* ---------------------------------------------------------
     14. IMAGE LAZY LOADING
  --------------------------------------------------------- */

  $$("img").forEach(image => {
    if (!image.hasAttribute("loading")) {
      image.loading = "lazy";
    }

    image.decoding = "async";
  });

  /* ---------------------------------------------------------
     15. ACTIVE NAVIGATION
  --------------------------------------------------------- */

  const sections = $$("main section[id]");
  const navLinks = $$("#mainNav a, #drawer a");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          navLinks.forEach(link => {
            const active =
              link.getAttribute("href") ===
              `#${entry.target.id}`;

            link.classList.toggle("active", active);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px"
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });
  }

  /* ---------------------------------------------------------
     16. EXTERNAL LINKS SECURITY
  --------------------------------------------------------- */

  $$('a[target="_blank"]').forEach(link => {
    link.rel = "noopener noreferrer";
  });

  /* ---------------------------------------------------------
     17. CONSOLE BRAND MESSAGE
  --------------------------------------------------------- */

  console.log(
    "%c IS BUILT ",
    "background:#b89a65;color:#111;padding:8px 16px;font-weight:bold;"
  );

  console.log(
    "From Design to Execution — Quality Built to Last."
  );

})();
