/* ==========================================================================
   AETHER // OS — Modals (App Inspector, Command Palette, Resume, Fast-Track)
   ========================================================================== */

import {
  PROFILE,
  SKILL_CATEGORIES,
  PROJECTS,
  TIMELINE,
  CREDENTIALS,
  buildResumeText
} from "./data.js";
import { escapeHtml, showToast, copyToClipboard } from "./utils.js";

/**
 * Opens any modal element by ID and focuses its close button or search input.
 * @param {string} modalId
 */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

/**
 * Closes any modal element by ID.
 * @param {string} modalId
 */
export function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add("hidden");
  const anyOpen = document.querySelector(".os-modal:not(.hidden)");
  if (!anyOpen) {
    document.body.style.overflow = "";
  }
}

/**
 * Opens the App Inspector Modal for a specific project.
 * @param {string} projectId
 */
export function openProjectInspector(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const pathEl = document.getElementById("inspector-window-path");
  const bodyEl = document.getElementById("inspector-body");
  if (!project || !pathEl || !bodyEl) return;

  pathEl.textContent = `~/projects/${project.id}/app-inspector.bin`;

  bodyEl.innerHTML = `
    <div class="inspector-top">
      <div>
        <span class="inspector-category">${escapeHtml(project.category)} · ${escapeHtml(project.status)}</span>
        <h2 id="inspector-title" class="inspector-title">${escapeHtml(project.title)}</h2>
      </div>
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;justify-content:flex-end;">
        ${
          project.liveUrl
            ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Live Demo ↗</a>`
            : ""
        }
        <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          View on GitHub ↗
        </a>
      </div>
    </div>

    <p class="hero-summary">${escapeHtml(project.description)}</p>

    <div class="inspector-metrics-grid">
      ${project.metrics
        .map(
          (m) => `
            <div class="inspector-stat">
              <span class="inspector-stat-label">${escapeHtml(m.label)}</span>
              <span class="inspector-stat-val">${escapeHtml(m.value)}</span>
            </div>
          `
        )
        .join("")}
    </div>

    <div>
      <div class="inspector-section-label">SYSTEM ARCHITECTURE</div>
      <p class="timeline-summary">${escapeHtml(project.architecture)}</p>
    </div>

    <div>
      <div class="inspector-section-label">KEY CAPABILITIES</div>
      <ul class="inspector-list">
        ${project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </div>

    <div>
      <div class="inspector-section-label">STACK &amp; MODULES</div>
      <div class="project-stack">
        ${project.stack.map((tag) => `<span class="stack-tag">${escapeHtml(tag)}</span>`).join("")}
      </div>
    </div>
  `;

  openModal("project-modal");
}

/**
 * Renders and opens the Interactive Resume Preview Modal.
 */
export function openResumeModal() {
  const content = document.getElementById("resume-preview-content");
  if (!content) return;

  content.innerHTML = `
    <div class="resume-doc-header">
      <h2>${escapeHtml(PROFILE.name)}</h2>
      <p class="resume-doc-sub">${escapeHtml(PROFILE.headline)}</p>
      <div class="resume-doc-meta">
        <span>${escapeHtml(PROFILE.location)}</span>
        <span>${escapeHtml(PROFILE.email)}</span>
        <span>GitHub: github.com/${escapeHtml(PROFILE.handle)}</span>
        <span>LinkedIn: /in/dhileepan-a-ab3509302</span>
      </div>
    </div>

    <div class="resume-block">
      <h3>Education</h3>
      <div class="resume-item">
        <div class="resume-item-head">
          <span>${escapeHtml(PROFILE.education.degree)}</span>
          <span>${escapeHtml(PROFILE.education.period)}</span>
        </div>
        <div class="resume-item-org">
          ${escapeHtml(PROFILE.education.institution)} — ${escapeHtml(PROFILE.education.section)} (Reg. No: ${escapeHtml(PROFILE.education.regNo)})
        </div>
      </div>
    </div>

    <div class="resume-block">
      <h3>Technical Skills</h3>
      ${SKILL_CATEGORIES.map(
        (cat) => `
          <div class="resume-item">
            <strong>${escapeHtml(cat.title)}:</strong>
            <span class="resume-item-org">${escapeHtml(cat.skills.join(", "))}</span>
          </div>
        `
      ).join("")}
    </div>

    <div class="resume-block">
      <h3>Experience &amp; Leadership</h3>
      ${TIMELINE.filter((t) => t.type !== "education")
        .map(
          (item) => `
            <div class="resume-item">
              <div class="resume-item-head">
                <span>${escapeHtml(item.role)} — ${escapeHtml(item.org)}</span>
                <span>${escapeHtml(item.period)}</span>
              </div>
              <p class="resume-item-org">${escapeHtml(item.summary)}</p>
            </div>
          `
        )
        .join("")}
    </div>

    <div class="resume-block">
      <h3>Featured Projects</h3>
      ${PROJECTS.map(
        (p) => `
          <div class="resume-item">
            <div class="resume-item-head">
              <span>${escapeHtml(p.title)}</span>
              <span>${escapeHtml(p.category)}</span>
            </div>
            <p class="resume-item-org">${escapeHtml(p.description)}</p>
          </div>
        `
      ).join("")}
    </div>

    <div class="resume-block">
      <h3>Certifications &amp; Credentials</h3>
      ${CREDENTIALS.map(
        (c) => `
          <div class="resume-item">
            <strong>${escapeHtml(c.title)}</strong>
            <span class="resume-item-org"> — ${escapeHtml(c.issuer)}</span>
          </div>
        `
      ).join("")}
    </div>
  `;

  openModal("resume-modal");
}

/**
 * Triggers download of Dhileepan_Alagiri_Resume.txt.
 */
export function downloadResumeTxt() {
  const text = buildResumeText();
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Dhileepan_Alagiri_Resume.txt";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("Downloaded Dhileepan_Alagiri_Resume.txt");
}

/**
 * Opens the Recruiter Fast-Track Drawer with a 30-second executive summary.
 */
export function openFastTrackDrawer() {
  const drawer = document.getElementById("fast-track-drawer");
  const body = document.getElementById("fast-track-body");
  if (!drawer || !body) return;

  const internships = TIMELINE.filter((t) => t.type === "internship");

  body.innerHTML = `
    <div class="drawer-stat-box">
      <h4>CANDIDATE PROFILE</h4>
      <p><strong>${escapeHtml(PROFILE.name)}</strong></p>
      <p class="term-muted">${escapeHtml(PROFILE.education.degree)} (${escapeHtml(PROFILE.education.period)})</p>
      <p class="term-muted">${escapeHtml(PROFILE.education.institution)} · ${escapeHtml(PROFILE.location)}</p>
    </div>

    <div class="drawer-stat-box">
      <h4>CORE ENGINEERING FOCUS</h4>
      <div class="project-stack">
        <span class="stack-tag">Python</span>
        <span class="stack-tag">Machine Learning</span>
        <span class="stack-tag">OpenCV</span>
        <span class="stack-tag">Ollama Local LLMs</span>
        <span class="stack-tag">AWS Educate</span>
        <span class="stack-tag">OCI</span>
        <span class="stack-tag">Blynk IoT</span>
      </div>
    </div>

    <div class="drawer-stat-box">
      <h4>4 INDUSTRY INTERNSHIPS</h4>
      <ul class="inspector-list">
        ${internships
          .map((i) => `<li><strong>${escapeHtml(i.role)}</strong> — ${escapeHtml(i.org)}</li>`)
          .join("")}
      </ul>
    </div>

    <div class="drawer-stat-box">
      <h4>VERIFIED CREDENTIALS</h4>
      <ul class="inspector-list">
        ${CREDENTIALS.map((c) => `<li>${escapeHtml(c.title)}</li>`).join("")}
      </ul>
    </div>

    <div class="form-actions">
      <button id="drawer-resume-btn" class="btn btn-primary btn-sm" type="button">Preview Resume</button>
      <button id="drawer-download-btn" class="btn btn-outline btn-sm" type="button">Download .TXT</button>
      <a href="#contact" id="drawer-contact-link" class="btn btn-ghost btn-sm">Contact</a>
    </div>
  `;

  drawer.classList.remove("hidden");

  document.getElementById("drawer-resume-btn")?.addEventListener("click", () => {
    closeFastTrackDrawer();
    openResumeModal();
  });
  document.getElementById("drawer-download-btn")?.addEventListener("click", downloadResumeTxt);
  document.getElementById("drawer-contact-link")?.addEventListener("click", closeFastTrackDrawer);
}

/**
 * Closes the Recruiter Fast-Track Drawer.
 */
export function closeFastTrackDrawer() {
  document.getElementById("fast-track-drawer")?.classList.add("hidden");
}

/**
 * Initializes global modal bindings, Resume actions, Fast-Track, and Cmd/Ctrl+K Command Palette.
 * @param {{ toggleMatrix: () => boolean, toggleOverclock: () => boolean }} actions
 */
export function initModals(actions) {
  // Close modals via backdrop or close buttons
  document.addEventListener("click", (e) => {
    const closeTarget = e.target.closest("[data-close-modal]");
    if (closeTarget) {
      closeModal(closeTarget.dataset.closeModal);
    }
  });

  // Resume modal triggers
  document.getElementById("open-resume-btn")?.addEventListener("click", openResumeModal);
  document.getElementById("hero-resume-btn")?.addEventListener("click", openResumeModal);
  document.getElementById("download-resume-txt-btn")?.addEventListener("click", downloadResumeTxt);
  document.getElementById("print-resume-btn")?.addEventListener("click", () => {
    window.print();
  });

  // Fast-track drawer triggers
  document.getElementById("fast-track-trigger")?.addEventListener("click", openFastTrackDrawer);
  document.getElementById("close-fast-track-btn")?.addEventListener("click", closeFastTrackDrawer);

  // Command Palette setup
  const paletteModal = document.getElementById("command-palette");
  const paletteInput = document.getElementById("palette-input");
  const paletteResults = document.getElementById("palette-results");
  const paletteTrigger = document.getElementById("cmd-palette-trigger");
  const shortcutHint = document.getElementById("cmd-shortcut-hint");

  if (shortcutHint && /Mac|iPhone|iPad/i.test(navigator.platform)) {
    shortcutHint.textContent = "⌘K";
  }

  const commands = [
    { type: "NAV", label: "Go to Profile / About OS", hint: "#hero", run: () => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" }) },
    { type: "NAV", label: "Go to Technical Skills Matrix", hint: "#skills", run: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }) },
    { type: "NAV", label: "Go to Featured Projects", hint: "#projects", run: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }) },
    { type: "NAV", label: "Go to Experience & Timeline", hint: "#experience", run: () => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }) },
    { type: "NAV", label: "Go to Certifications & Credentials", hint: "#credentials", run: () => document.getElementById("credentials")?.scrollIntoView({ behavior: "smooth" }) },
    { type: "NAV", label: "Go to Cyber Terminal", hint: "#terminal", run: () => { document.getElementById("terminal")?.scrollIntoView({ behavior: "smooth" }); document.getElementById("terminal-input")?.focus(); } },
    { type: "NAV", label: "Go to Establish Uplink (Contact)", hint: "#contact", run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
    ...PROJECTS.map((p) => ({
      type: "APP",
      label: `Inspect Project: ${p.title}`,
      hint: p.category,
      run: () => openProjectInspector(p.id)
    })),
    { type: "ACT", label: "Preview Interactive Resume", hint: "Modal", run: openResumeModal },
    { type: "ACT", label: "Download Resume (.TXT)", hint: "Dhileepan_Alagiri_Resume.txt", run: downloadResumeTxt },
    { type: "ACT", label: "Open Recruiter Fast-Track Drawer", hint: "Triple-Click", run: openFastTrackDrawer },
    { type: "FX", label: "Toggle Matrix Rain Canvas", hint: "matrix", run: () => { const on = actions.toggleMatrix(); showToast(on ? "Matrix Rain: ENABLED" : "Matrix Rain: DISABLED"); } },
    { type: "FX", label: "Toggle Overclock Theme Mode", hint: "Konami", run: () => actions.toggleOverclock() },
    { type: "ACT", label: "Copy Developer Email", hint: PROFILE.email, run: async () => { await copyToClipboard(PROFILE.email); showToast(`Copied ${PROFILE.email}`); } }
  ];

  let selectedIndex = 0;
  let filteredCommands = [...commands];

  function renderPalette() {
    if (!paletteResults) return;
    if (filteredCommands.length === 0) {
      paletteResults.innerHTML = `<li class="palette-item"><span class="term-muted">No matching commands found.</span></li>`;
      return;
    }

    paletteResults.innerHTML = filteredCommands
      .map(
        (cmd, idx) => `
          <li class="palette-item ${idx === selectedIndex ? "is-selected" : ""}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === selectedIndex}">
            <div class="palette-item-main">
              <span class="palette-item-type">${escapeHtml(cmd.type)}</span>
              <span>${escapeHtml(cmd.label)}</span>
            </div>
            <span class="palette-item-hint">${escapeHtml(cmd.hint)}</span>
          </li>
        `
      )
      .join("");
  }

  function openCommandPalette() {
    if (!paletteModal || !paletteInput) return;
    paletteInput.value = "";
    filteredCommands = [...commands];
    selectedIndex = 0;
    renderPalette();
    openModal("command-palette");
    window.setTimeout(() => paletteInput.focus(), 20);
  }

  function executePaletteItem(idx) {
    const cmd = filteredCommands[idx];
    if (!cmd) return;
    closeModal("command-palette");
    cmd.run();
  }

  paletteTrigger?.addEventListener("click", openCommandPalette);

  paletteInput?.addEventListener("input", () => {
    const q = paletteInput.value.trim().toLowerCase();
    filteredCommands = q
      ? commands.filter(
          (c) =>
            c.label.toLowerCase().includes(q) ||
            c.hint.toLowerCase().includes(q) ||
            c.type.toLowerCase().includes(q)
        )
      : [...commands];
    selectedIndex = 0;
    renderPalette();
  });

  paletteInput?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredCommands.length > 0) {
        selectedIndex = (selectedIndex + 1) % filteredCommands.length;
        renderPalette();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredCommands.length > 0) {
        selectedIndex = (selectedIndex - 1 + filteredCommands.length) % filteredCommands.length;
        renderPalette();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      executePaletteItem(selectedIndex);
    }
  });

  paletteResults?.addEventListener("click", (e) => {
    const item = e.target.closest("[data-cmd-idx]");
    if (!item) return;
    executePaletteItem(Number(item.dataset.cmdIdx));
  });

  // Global keyboard shortcuts: Cmd/Ctrl + K and Escape
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (paletteModal && !paletteModal.classList.contains("hidden")) {
        closeModal("command-palette");
      } else {
        openCommandPalette();
      }
      return;
    }

    if (e.key === "Escape") {
      ["command-palette", "project-modal", "resume-modal"].forEach(closeModal);
      closeFastTrackDrawer();
    }
  });
}
