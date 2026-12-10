/* ==========================================================================
   AETHER // OS — Skippable Boot Sequence
   ========================================================================== */

import { prefersReducedMotion } from "./utils.js";

const BOOT_STEPS = [
  { text: "[KERNEL] Initializing AETHER // OS v2.6 (Chennai Node)...", cls: "log-accent", pct: 16 },
  { text: "[OK] Loading user profile: Dhileepan Alagiri (Reg: 44110156)", cls: "log-ok", pct: 34 },
  { text: "[OK] Mounting Python, AI/ML & OpenCV neural modules...", cls: "log-ok", pct: 52 },
  { text: "[OK] Binding local Ollama endpoints (phi3:mini, qwen2.5-coder:3b, nomic-embed-text)", cls: "log-ok", pct: 70 },
  { text: "[OK] Verifying AWS Educate, OCI, NSDC & Blynk IoT telemetry bridges", cls: "log-ok", pct: 86 },
  { text: "[READY] Workspace shell online. Welcome to AETHER // OS.", cls: "log-accent", pct: 100 }
];

const SESSION_KEY = "aether_os_booted";

/**
 * Runs or skips the OS boot sequence and binds the replay control.
 */
export function initBootSequence() {
  const overlay = document.getElementById("boot-overlay");
  const logEl = document.getElementById("boot-log");
  const progressBar = document.getElementById("boot-progress-bar");
  const percentEl = document.getElementById("boot-percent");
  const skipBtn = document.getElementById("skip-boot-btn");
  const replayBtn = document.getElementById("replay-boot-btn");

  if (!overlay || !logEl || !progressBar || !percentEl) return;

  let timers = [];
  let finished = false;

  function clearBootTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  }

  function finishBoot() {
    if (finished) return;
    finished = true;
    clearBootTimers();
    progressBar.style.width = "100%";
    percentEl.textContent = "100%";
    overlay.classList.add("is-done");
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }

  function runBoot() {
    finished = false;
    clearBootTimers();
    logEl.innerHTML = "";
    progressBar.style.width = "0%";
    percentEl.textContent = "0%";
    overlay.classList.remove("is-done");

    if (prefersReducedMotion()) {
      BOOT_STEPS.forEach((step) => {
        const line = document.createElement("div");
        line.className = step.cls;
        line.textContent = step.text;
        logEl.appendChild(line);
      });
      progressBar.style.width = "100%";
      percentEl.textContent = "100%";
      timers.push(window.setTimeout(finishBoot, 220));
      return;
    }

    BOOT_STEPS.forEach((step, idx) => {
      const id = window.setTimeout(() => {
        if (finished) return;
        const line = document.createElement("div");
        line.className = step.cls;
        line.textContent = step.text;
        logEl.appendChild(line);
        logEl.scrollTop = logEl.scrollHeight;
        progressBar.style.width = `${step.pct}%`;
        percentEl.textContent = `${step.pct}%`;

        if (idx === BOOT_STEPS.length - 1) {
          timers.push(window.setTimeout(finishBoot, 360));
        }
      }, idx * 240);
      timers.push(id);
    });
  }

  skipBtn?.addEventListener("click", finishBoot);
  replayBtn?.addEventListener("click", runBoot);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.classList.contains("is-done")) {
      finishBoot();
    }
  });

  // Skip automatically on repeat loads within the same browser tab session
  let alreadyBooted = false;
  try {
    alreadyBooted = window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    alreadyBooted = false;
  }

  if (alreadyBooted) {
    overlay.classList.add("is-done");
    finished = true;
  } else {
    runBoot();
  }
}
