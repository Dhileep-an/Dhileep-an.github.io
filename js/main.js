/* ==========================================================================
   AETHER // OS — Main Entry Point
   ========================================================================== */

import { PROFILE } from "./data.js?v=2";
import {
  initNeuralCanvas,
  initMagneticCursor,
  initCardEffects,
  setMatrixActive,
  toggleMatrix
} from "./fx.js";
import { initBootSequence } from "./boot.js";
import {
  initSkillsSection,
  initProjectsSection,
  initTimelineSection,
  initCredentialsSection
} from "./sections.js";
import {
  initModals,
  openProjectInspector,
  openResumeModal,
  openFastTrackDrawer
} from "./modals.js";
import { initTerminal } from "./terminal.js";
import { initClock, initScrollSpyDock, toggleOverclockMode, initEasterEggs } from "./navigation.js";
import { initContact } from "./contact.js";

/**
 * Configures the profile avatar with an automatic SVG fallback when
 * assets/images/profile.png is not yet provided.
 */
function initProfileAvatarFallback() {
  const img = document.getElementById("profile-avatar-img");
  const svgFallback = document.getElementById("profile-avatar-svg");
  const credlyLink = document.getElementById("profile-credly-link");

  if (credlyLink) {
    credlyLink.href = PROFILE.links.credly;
  }

  if (!img || !svgFallback) return;

  const showFallback = () => {
    img.classList.add("hidden");
    svgFallback.classList.remove("hidden");
  };

  img.addEventListener("error", showFallback);

  if (img.complete && img.naturalWidth === 0) {
    showFallback();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const toggleOverclock = () => toggleOverclockMode(setMatrixActive);

  initProfileAvatarFallback();
  initBootSequence();
  initNeuralCanvas();
  initMagneticCursor();
  initCardEffects();
  initClock();
  initScrollSpyDock();

  initSkillsSection();
  initProjectsSection(openProjectInspector);
  initTimelineSection();
  initCredentialsSection();

  initModals({
    toggleMatrix,
    toggleOverclock
  });

  initTerminal({
    toggleMatrix,
    toggleOverclock,
    openResumeModal,
    openFastTrackDrawer,
    openProjectInspector
  });

  initEasterEggs(setMatrixActive, openFastTrackDrawer);
  initContact();
});
