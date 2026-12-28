(function () {
  document.documentElement.classList.add("js-enabled");

  const cfg = window.SITE_CONFIG || {};

  // 1. Dynamic Amazon Paperback & Kindle buttons (preserved + synced with nav/drawer CTAs)
  const paperbackUrl = (cfg.amazonPaperbackUrl || "").trim();
  const kindleUrl = (cfg.amazonKindleUrl || "").trim();

  const paperbackCta = document.getElementById("amazon-paperback-cta");
  const kindleCta = document.getElementById("amazon-kindle-cta");

  if (paperbackCta && paperbackUrl !== "") {
    paperbackCta.href = paperbackUrl;
    paperbackCta.target = "_blank";
    paperbackCta.rel = "noopener noreferrer";
    paperbackCta.textContent = "Buy Paperback on Amazon";
  }

  if (paperbackUrl !== "") {
    document.querySelectorAll("[data-paperback-cta]").forEach(function (el) {
      el.href = paperbackUrl;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
      if (el.dataset.paperbackLabel) {
        el.textContent = el.dataset.paperbackLabel;
      }
    });
  }

  if (kindleCta && kindleUrl !== "") {
    kindleCta.href = kindleUrl;
    kindleCta.target = "_blank";
    kindleCta.rel = "noopener noreferrer";
    kindleCta.hidden = false;
  }

  // 2. Freebie PDF download link
  const downloadPdfLink = document.getElementById("download-pdf-link");
  if (downloadPdfLink && cfg.freebiePdfUrl) {
    downloadPdfLink.href = cfg.freebiePdfUrl;
  }

  // 3. Sticky header elevation on scroll
  const header = document.querySelector(".site-header");
  function syncHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  // 4. Mobile navigation drawer
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );
    mobileDrawer.hidden = !open;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", function () {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !mobileDrawer.hidden) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
  }

  // 5. "Peek Inside" graphic-novel scene filter chips
  const filterChips = Array.from(
    document.querySelectorAll(".scene-filter-bar .filter-chip")
  );
  const comicCards = Array.from(
    document.querySelectorAll("#comic-grid .comic-card")
  );

  filterChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      const scene = chip.dataset.scene || "all";

      filterChips.forEach(function (btn) {
        const active = btn === chip;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      comicCards.forEach(function (card) {
        const matches = scene === "all" || card.dataset.scene === scene;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // 6. Graphic-Novel Illustration Lightbox Modal
  const lightbox = document.getElementById("scene-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTag = document.getElementById("lightbox-tag");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  const scenes = comicCards.map(function (card) {
    const imgEl = card.querySelector(".comic-img");
    const tagEl = card.querySelector(".comic-panel-tag");
    const titleEl = card.querySelector(".comic-title");
    const captionEl = card.querySelector(".comic-caption");
    return {
      trigger: card.querySelector(".comic-card-btn"),
      src: imgEl ? imgEl.getAttribute("src") : "",
      alt: imgEl ? imgEl.getAttribute("alt") : "",
      tag: tagEl ? tagEl.textContent.trim() : "",
      title: titleEl ? titleEl.textContent.trim() : "",
      caption: captionEl ? captionEl.textContent.trim() : ""
    };
  });

  let activeIndex = 0;
  let lastFocusedTrigger = null;

  function renderLightboxScene(index) {
    if (!scenes.length) return;
    const safeIndex = ((index % scenes.length) + scenes.length) % scenes.length;
    activeIndex = safeIndex;
    const scene = scenes[safeIndex];
    if (!scene) return;

    if (lightboxImg) {
      lightboxImg.src = scene.src;
      lightboxImg.alt = scene.alt;
    }
    if (lightboxTag) lightboxTag.textContent = scene.tag;
    if (lightboxTitle) lightboxTitle.textContent = scene.title;
    if (lightboxCaption) lightboxCaption.textContent = scene.caption;
    if (lightboxCounter) {
      lightboxCounter.textContent = safeIndex + 1 + " / " + scenes.length;
    }
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    renderLightboxScene(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = lightbox.querySelector("button[data-lightbox-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  scenes.forEach(function (scene, idx) {
    if (!scene.trigger) return;
    scene.trigger.addEventListener("click", function () {
      openLightbox(idx, scene.trigger);
    });
  });

  if (lightbox) {
    lightbox.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      renderLightboxScene(activeIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      renderLightboxScene(activeIndex + 1);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      renderLightboxScene(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      renderLightboxScene(activeIndex + 1);
    }
  });

  // 7. Gentle scroll-reveal observer
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // 8. Pageclip email capture form (preserved 100%)
  const form = document.getElementById("freebie-form");
  const emailInput = document.getElementById("email-input");
  const submitBtn = document.getElementById("submit-btn");
  const statusEl = document.getElementById("form-status");
  const downloadBox = document.getElementById("download-box");

  if (!form || !emailInput || !submitBtn || !statusEl || !downloadBox) {
    return;
  }

  function setStatus(message, type) {
    statusEl.textContent = message;
    statusEl.className = "form-status" + (type ? " " + type : "");
  }

  function revealDownload() {
    form.hidden = true;
    downloadBox.hidden = false;
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const email = emailInput.value.trim();

    if (!isValidEmail(email)) {
      setStatus("Please enter a valid email address.", "error");
      emailInput.focus();
      return;
    }

    const pageclipKey = (cfg.pageclipKey || "").trim();
    const formName = (cfg.pageclipFormName || "").trim();

    if (!pageclipKey) {
      console.info(
        "[Bram Holloway site] pageclipKey is empty in config.js — revealing PDF locally for preview."
      );
      setStatus("Preview mode: revealing your download.", "success");
      revealDownload();
      return;
    }

    const endpoint =
      "https://send.pageclip.co/" +
      encodeURIComponent(pageclipKey) +
      (formName ? "/" + encodeURIComponent(formName) : "");

    const body = new URLSearchParams();
    body.append("email", email);
    body.append("source", "bramholloway");
    body.append("book", "Patch Enters the Ring!");

    submitBtn.disabled = true;
    const originalLabel = submitBtn.textContent;
    submitBtn.textContent = "Unlocking...";
    setStatus("", "");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: body.toString()
      });

      if (!response.ok) {
        throw new Error("Server returned " + response.status);
      }

      setStatus("You're in! Here is your free Ring-Bot Activity Pack.", "success");
      revealDownload();
    } catch (err) {
      console.error("Pageclip submission error:", err);
      setStatus(
        "Could not save your email right now. Please try again in a moment.",
        "error"
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });
})();
