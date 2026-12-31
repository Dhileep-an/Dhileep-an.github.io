/* ==========================================================================
   AETHER // OS — Portfolio Sections Renderer & Filter Logic
   ========================================================================== */

import { SKILL_CATEGORIES, PROJECTS, TIMELINE, CREDENTIALS } from "./data.js";
import { escapeHtml } from "./utils.js";

/**
 * Renders the Technical Skills Matrix with category tabs and keyword search.
 */
export function initSkillsSection() {
  const filterBar = document.getElementById("skills-filter-bar");
  const searchInput = document.getElementById("skills-search");
  const grid = document.getElementById("skills-grid");
  const countBadge = document.getElementById("skills-count-badge");

  if (!filterBar || !searchInput || !grid || !countBadge) return;

  let activeCat = "all";
  let query = "";

  const filterButtons = [
    { id: "all", label: "All Modules" },
    ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.title }))
  ];

  filterBar.innerHTML = filterButtons
    .map(
      (btn, idx) =>
        `<button class="filter-pill ${idx === 0 ? "active" : ""}" data-cat="${escapeHtml(btn.id)}" type="button">${escapeHtml(btn.label)}</button>`
    )
    .join("");

  function render() {
    const normalized = query.trim().toLowerCase();
    let totalShown = 0;

    const filteredCategories = SKILL_CATEGORIES.filter(
      (cat) => activeCat === "all" || cat.id === activeCat
    )
      .map((cat) => {
        const matchedSkills = cat.skills.filter((skill) =>
          normalized ? skill.toLowerCase().includes(normalized) : true
        );
        return { ...cat, matchedSkills };
      })
      .filter((cat) => cat.matchedSkills.length > 0);

    if (filteredCategories.length === 0) {
      grid.innerHTML = `
        <div class="glass-panel skill-category-card">
          <p class="term-muted">No matching skills found for "${escapeHtml(query)}". Try clearing the filter.</p>
        </div>
      `;
      countBadge.textContent = "0 modules loaded";
      return;
    }

    grid.innerHTML = filteredCategories
      .map((cat) => {
        totalShown += cat.matchedSkills.length;
        const chipsHtml = cat.matchedSkills
          .map(
            (skill) => `
              <span class="skill-chip">
                <span class="skill-chip-dot" aria-hidden="true"></span>
                <span>${escapeHtml(skill)}</span>
              </span>
            `
          )
          .join("");

        return `
          <article class="glass-panel spotlight-card tilt-card skill-category-card">
            <div class="skill-cat-head">
              <h3 class="skill-cat-title">${escapeHtml(cat.title)}</h3>
              <span class="skill-cat-code">${escapeHtml(cat.code)}</span>
            </div>
            <div class="skill-tags-wrap">${chipsHtml}</div>
          </article>
        `;
      })
      .join("");

    countBadge.textContent = `${totalShown} skill${totalShown === 1 ? "" : "s"} active`;
  }

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    activeCat = btn.dataset.cat || "all";
    filterBar.querySelectorAll(".filter-pill").forEach((el) => {
      el.classList.toggle("active", el === btn);
    });
    render();
  });

  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    render();
  });

  render();
}

/**
 * Renders the Featured Projects grid with filterable tags and App Inspector trigger.
 * @param {(projectId: string) => void} onInspectProject
 */
export function initProjectsSection(onInspectProject) {
  const filterBar = document.getElementById("projects-filter-bar");
  const grid = document.getElementById("projects-grid");
  if (!filterBar || !grid) return;

  let activeFilter = "all";

  const uniqueCats = [];
  const seenKeys = new Set();
  for (const p of PROJECTS) {
    if (!seenKeys.has(p.filterKey)) {
      seenKeys.add(p.filterKey);
      uniqueCats.push({ key: p.filterKey, label: p.category });
    }
  }

  const categories = [{ key: "all", label: "All Apps" }, ...uniqueCats];

  filterBar.innerHTML = categories
    .map(
      (cat, idx) =>
        `<button class="filter-pill ${idx === 0 ? "active" : ""}" data-filter="${escapeHtml(cat.key)}" type="button">${escapeHtml(cat.label)}</button>`
    )
    .join("");

  function render() {
    const visible = PROJECTS.filter(
      (p) => activeFilter === "all" || p.filterKey === activeFilter
    );

    grid.innerHTML = visible
      .map(
        (p) => `
          <article
            class="glass-panel spotlight-card tilt-card project-card"
            data-project-id="${escapeHtml(p.id)}"
            tabindex="0"
            role="button"
            aria-label="Inspect ${escapeHtml(p.title)} project details"
          >
            <div class="project-card-top">
              <span class="project-category-badge">${escapeHtml(p.category)}</span>
              <span class="project-status">● ${escapeHtml(p.status)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-desc">${escapeHtml(p.description)}</p>
            <div class="project-stack">
              ${p.stack.map((tag) => `<span class="stack-tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
            <div class="project-card-footer">
              <div class="project-footer-actions">
                <span>Launch App Inspector</span>
                ${
                  p.hasArchitectureModal
                    ? `<button class="arch-trigger-btn" type="button" data-open-arch="${escapeHtml(p.id)}" aria-label="Open ${escapeHtml(p.title)} Architecture and RAG Pipeline diagram">ARCHITECTURE // RAG</button>`
                    : ""
                }
              </div>
              <span aria-hidden="true">↗</span>
            </div>
          </article>
        `
      )
      .join("");
  }

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    activeFilter = btn.dataset.filter || "all";
    filterBar.querySelectorAll(".filter-pill").forEach((el) => {
      el.classList.toggle("active", el === btn);
    });
    render();
  });

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (!card) return;
    onInspectProject(card.dataset.projectId);
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".project-card");
      if (!card) return;
      e.preventDefault();
      onInspectProject(card.dataset.projectId);
    }
  });

  render();
}

/**
 * Renders the Experience, Internships & Academic Timeline with type filters.
 */
export function initTimelineSection() {
  const filterBar = document.getElementById("timeline-filter-bar");
  const list = document.getElementById("timeline-list");
  if (!filterBar || !list) return;

  let activeFilter = "all";

  function render() {
    const items = TIMELINE.filter(
      (entry) => activeFilter === "all" || entry.type === activeFilter
    );

    list.innerHTML = items
      .map(
        (entry) => `
          <article class="glass-panel spotlight-card timeline-card">
            <div class="timeline-head">
              <h3 class="timeline-role">${escapeHtml(entry.role)}</h3>
              <span class="timeline-period">${escapeHtml(entry.period)}</span>
            </div>
            <div class="timeline-org">${escapeHtml(entry.org)}</div>
            <p class="timeline-summary">${escapeHtml(entry.summary)}</p>
          </article>
        `
      )
      .join("");
  }

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    activeFilter = btn.dataset.filter || "all";
    filterBar.querySelectorAll(".filter-pill").forEach((el) => {
      el.classList.toggle("active", el === btn);
    });
    render();
  });

  render();
}

/**
 * Renders the Certifications & Credentials Bento Grid.
 */
export function initCredentialsSection() {
  const container = document.getElementById("credentials-bento");
  if (!container) return;

  container.innerHTML = CREDENTIALS.map((cred) => {
    const spanClass = cred.layout === "wide" ? "bento-wide" : "bento-narrow";
    const linkHtml = cred.linkUrl
      ? `<a href="${escapeHtml(cred.linkUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Verify Credential ↗</a>`
      : "";

    return `
      <article class="glass-panel spotlight-card tilt-card bento-card ${spanClass}">
        <div>
          <span class="bento-issuer">${escapeHtml(cred.issuer)}</span>
          <h3 class="bento-title">${escapeHtml(cred.title)}</h3>
          <p class="bento-desc">${escapeHtml(cred.description)}</p>
        </div>
        <div class="bento-badges">
          ${cred.badges.map((b) => `<span class="stack-tag">${escapeHtml(b)}</span>`).join("")}
          ${linkHtml}
        </div>
      </article>
    `;
  }).join("");
}
