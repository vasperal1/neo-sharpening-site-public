/* NEO Sharpening LLC — Minimal Vanilla JS (no dependencies) */

(function () {
  "use strict";

  // 1. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Gallery Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  let lastTrigger = null;

  function openLightbox(trigger) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lastTrigger = trigger;
    const fullSrc = trigger.getAttribute("data-src");
    const caption = trigger.getAttribute("data-caption") || "";
    const alt = trigger.getAttribute("data-alt") || caption;
    lightboxImg.src = fullSrc;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lightboxImg) lightboxImg.src = "";
    if (lastTrigger) lastTrigger.focus();
  }

  document.querySelectorAll(".gallery-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openLightbox(btn);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  // 3. Contact Form -> Instant SMS / Email / Copy (works for free with zero backend)
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const emailBtn = document.getElementById("send-email-btn");
  const copyBtn = document.getElementById("copy-message-btn");

  function buildMessage() {
    const name = (document.getElementById("contact-name").value || "").trim();
    const reply = (document.getElementById("contact-reply").value || "").trim();
    const msg = (document.getElementById("contact-message").value || "").trim();

    if (!msg && !name) {
      return null;
    }

    const lines = [];
    lines.push("Hi Matt,");
    if (msg) lines.push(msg);
    if (name || reply) {
      lines.push("");
      if (name) lines.push("Name: " + name);
      if (reply) lines.push("Reply to: " + reply);
    }
    return lines.join("\n");
  }

  function showStatus(text) {
    if (!statusEl) return;
    statusEl.textContent = text;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const body = buildMessage();
      if (!body) {
        showStatus("Please enter a quick message first.");
        return;
      }
      const smsUrl = "sms:+15550100199?&body=" + encodeURIComponent(body);
      window.location.href = smsUrl;
      showStatus("Opening your texting app with your message ready to send.");
    });
  }

  if (emailBtn) {
    emailBtn.addEventListener("click", function () {
      const body = buildMessage();
      if (!body) {
        showStatus("Please enter a quick message first.");
        return;
      }
      const subject = "Sharpening Inquiry — NEO Sharpening LLC";
      const mailtoUrl =
        "mailto:contact@example.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
      window.location.href = mailtoUrl;
      showStatus("Opening your email app with your message ready to send.");
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      const body = buildMessage();
      if (!body) {
        showStatus("Please enter a quick message first.");
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(body)
          .then(function () {
            showStatus("Message copied! Paste it into a text to (555) 010-0199.");
          })
          .catch(function () {
            showStatus("Could not copy automatically — please select and copy your message.");
          });
      } else {
        showStatus("Could not copy automatically — please select and copy your message.");
      }
    });
  }
})();
