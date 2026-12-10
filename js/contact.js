/* ==========================================================================
   AETHER // OS — Validated Contact Form & One-Click Email Copy
   ========================================================================== */

import { PROFILE } from "./data.js";
import { copyToClipboard, showToast } from "./utils.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Initializes contact form validation, mailto fallback, and email copy button.
 */
export function initContact() {
  const emailDisplay = document.getElementById("contact-email-display");
  const copyBtn = document.getElementById("copy-email-btn");
  const form = document.getElementById("contact-form");
  const mailtoBtn = document.getElementById("mailto-fallback-btn");
  const statusEl = document.getElementById("contact-status");

  if (emailDisplay) {
    emailDisplay.textContent = PROFILE.email;
  }

  copyBtn?.addEventListener("click", async () => {
    const ok = await copyToClipboard(PROFILE.email);
    if (ok) {
      copyBtn.textContent = "Copied ✓";
      showToast(`Email copied: ${PROFILE.email}`);
      window.setTimeout(() => {
        copyBtn.innerHTML = "<span>Copy Email</span>";
      }, 2000);
    } else {
      showToast("Copy unavailable — please copy address manually.");
    }
  });

  if (!form) return;

  const fields = {
    name: {
      input: document.getElementById("contact-name"),
      error: document.getElementById("error-name"),
      validate: (val) => (val.trim().length >= 2 ? "" : "Enter at least 2 characters.")
    },
    email: {
      input: document.getElementById("contact-email"),
      error: document.getElementById("error-email"),
      validate: (val) => (EMAIL_REGEX.test(val.trim()) ? "" : "Enter a valid email address.")
    },
    subject: {
      input: document.getElementById("contact-subject"),
      error: document.getElementById("error-subject"),
      validate: (val) => (val.trim().length >= 3 ? "" : "Enter a brief subject (3+ chars).")
    },
    message: {
      input: document.getElementById("contact-message"),
      error: document.getElementById("error-message"),
      validate: (val) => (val.trim().length >= 10 ? "" : "Enter a message of at least 10 characters.")
    }
  };

  function validateField(key) {
    const field = fields[key];
    if (!field?.input || !field?.error) return true;
    const msg = field.validate(field.input.value);
    field.error.textContent = msg;
    field.input.classList.toggle("is-invalid", Boolean(msg));
    return !msg;
  }

  Object.keys(fields).forEach((key) => {
    fields[key].input?.addEventListener("input", () => validateField(key));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const allValid = Object.keys(fields).every((key) => validateField(key));
    if (!allValid) {
      showToast("Please fix highlighted uplink fields.");
      return;
    }

    const sender = fields.name.input.value.trim();
    if (statusEl) {
      statusEl.classList.remove("hidden");
      statusEl.textContent = `✓ Packet validated for ${sender}. Ready to dispatch via your mail client or direct uplink.`;
    }
    showToast("Message packet validated!");
    form.reset();
    Object.keys(fields).forEach((key) => {
      fields[key].input?.classList.remove("is-invalid");
      if (fields[key].error) fields[key].error.textContent = "";
    });
  });

  mailtoBtn?.addEventListener("click", () => {
    const subject = encodeURIComponent(fields.subject.input?.value.trim() || "Portfolio Inquiry — AETHER // OS");
    const name = fields.name.input?.value.trim() || "";
    const msg = fields.message.input?.value.trim() || "";
    const body = encodeURIComponent(`${name ? `From: ${name}\n\n` : ""}${msg}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  });
}
