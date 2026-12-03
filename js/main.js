(function () {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const header = document.getElementById("site-header");

  /* Mobile menu */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  function setMobileNavOpen(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileNav.classList.toggle("is-open", open);
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") !== "true";
      setMobileNavOpen(open);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileNavOpen(false));
    });
  }

  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Stats carousel */
  const track = document.getElementById("stats-track");
  const prevBtn = document.getElementById("stats-prev");
  const nextBtn = document.getElementById("stats-next");
  const slides = track ? track.querySelectorAll(".stats__slide") : [];

  let statsIndex = 0;
  let statsTimer = null;

  function goToStatsSlide(index) {
    if (!track || !slides.length) return;
    statsIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${statsIndex * 100}%)`;
  }

  function startStatsAutoplay() {
    if (prefersReducedMotion || slides.length < 2) return;
    stopStatsAutoplay();
    statsTimer = window.setInterval(() => {
      goToStatsSlide(statsIndex + 1);
    }, 6000);
  }

  function stopStatsAutoplay() {
    if (statsTimer !== null) {
      window.clearInterval(statsTimer);
      statsTimer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToStatsSlide(statsIndex - 1);
      startStatsAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToStatsSlide(statsIndex + 1);
      startStatsAutoplay();
    });
  }

  const statsSection = document.getElementById("stats");
  if (statsSection) {
    statsSection.addEventListener("mouseenter", stopStatsAutoplay);
    statsSection.addEventListener("mouseleave", startStatsAutoplay);
  }

  startStatsAutoplay();

  /* FAQ accordion */
  const faqItems = document.querySelectorAll(".faq__item");

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq__trigger");
    const panel = item.querySelector(".faq__panel");
    const icon = item.querySelector(".faq__icon");
    if (!trigger || !panel) return;

    function setOpen(open) {
      item.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
      if (icon) {
        icon.textContent = open ? "−" : "+";
      }
      if (open) {
        panel.style.maxHeight = panel.scrollHeight + "px";
      } else {
        panel.style.maxHeight = "0";
      }
    }

    trigger.addEventListener("click", () => {
      const willOpen = trigger.getAttribute("aria-expanded") !== "true";
      faqItems.forEach((other) => {
        if (other !== item) {
          const otherTrigger = other.querySelector(".faq__trigger");
          const otherPanel = other.querySelector(".faq__panel");
          const otherIcon = other.querySelector(".faq__icon");
          if (otherTrigger && otherPanel) {
            other.classList.remove("is-open");
            otherTrigger.setAttribute("aria-expanded", "false");
            otherPanel.hidden = true;
            otherPanel.style.maxHeight = "0";
            if (otherIcon) otherIcon.textContent = "+";
          }
        }
      });
      setOpen(willOpen);
    });
  });
})();