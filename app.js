(function () {
  const cfg = window.SITE_CONFIG || {};

  // 1. Dynamic Amazon Paperback & Kindle buttons
  const paperbackCta = document.getElementById("amazon-paperback-cta");
  const kindleCta = document.getElementById("amazon-kindle-cta");

  if (paperbackCta && cfg.amazonPaperbackUrl && cfg.amazonPaperbackUrl.trim() !== "") {
    paperbackCta.href = cfg.amazonPaperbackUrl.trim();
    paperbackCta.target = "_blank";
    paperbackCta.rel = "noopener noreferrer";
    paperbackCta.textContent = "Buy Paperback on Amazon";
  }

  if (kindleCta && cfg.amazonKindleUrl && cfg.amazonKindleUrl.trim() !== "") {
    kindleCta.href = cfg.amazonKindleUrl.trim();
    kindleCta.target = "_blank";
    kindleCta.rel = "noopener noreferrer";
    kindleCta.hidden = false;
  }

  // 2. Freebie PDF download link
  const downloadPdfLink = document.getElementById("download-pdf-link");
  if (downloadPdfLink && cfg.freebiePdfUrl) {
    downloadPdfLink.href = cfg.freebiePdfUrl;
  }

  // 3. Pageclip email capture form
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
