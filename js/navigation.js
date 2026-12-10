/* ==========================================================================
   AETHER // OS — Scroll-Spy Dock, Clock, Konami Overclock & Triple-Click
   ========================================================================== */

import { showToast } from "./utils.js";

const KONAMI_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a"
];

/**
 * Starts the live OS status bar clock.
 */
export function initClock() {
  const clockEl = document.getElementById("os-clock");
  if (!clockEl) return;

  function update() {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }

  update();
  window.setInterval(update, 1000);
}

/**
 * Highlights the active section inside the floating scroll-spy dock.
 */
export function initScrollSpyDock() {
  const sections = document.querySelectorAll(".os-section[id]");
  const dockItems = document.querySelectorAll(".dock-item[data-target]");
  if (sections.length === 0 || dockItems.length === 0) return;

  function setActive(id) {
    dockItems.forEach((item) => {
      item.classList.toggle("active", item.dataset.target === id);
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    },
    {
      rootMargin: "-25% 0px -55% 0px",
      threshold: [0.1, 0.35, 0.6]
    }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/**
 * Toggles Konami Code "Overclock" theme mode and synchronized Matrix Rain.
 * @param {(active: boolean) => void} setMatrixActive
 * @returns {boolean}
 */
export function toggleOverclockMode(setMatrixActive) {
  const root = document.documentElement;
  const badge = document.getElementById("overclock-badge");
  const currentlyOverclock = root.getAttribute("data-theme") === "overclock";
  const nextState = !currentlyOverclock;

  root.setAttribute("data-theme", nextState ? "overclock" : "aether");
  badge?.classList.toggle("hidden", !nextState);
  setMatrixActive(nextState);
  showToast(nextState ? "⚡ OVERCLOCK MODE ENGAGED (Konami)" : "AETHER Default Theme Restored");
  return nextState;
}

/**
 * Listens for the Konami Code and triple-clicks to open Recruiter Fast-Track.
 * @param {(active: boolean) => void} setMatrixActive
 * @param {() => void} openFastTrackDrawer
 */
export function initEasterEggs(setMatrixActive, openFastTrackDrawer) {
  let konamiPos = 0;

  document.addEventListener("keydown", (e) => {
    const tag = e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const expected = KONAMI_SEQUENCE[konamiPos];

    if (key === expected) {
      konamiPos += 1;
      if (konamiPos === KONAMI_SEQUENCE.length) {
        konamiPos = 0;
        toggleOverclockMode(setMatrixActive);
      }
    } else {
      konamiPos = key === KONAMI_SEQUENCE[0] ? 1 : 0;
    }
  });

  // Triple-click anywhere outside interactive controls opens Recruiter Fast-Track
  document.addEventListener("click", (e) => {
    if (e.detail !== 3) return;
    if (e.target.closest("a, button, input, textarea, .os-modal")) return;
    openFastTrackDrawer();
    showToast("⚡ Recruiter Fast-Track Unlocked");
  });
}
