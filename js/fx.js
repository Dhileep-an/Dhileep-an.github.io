/* ==========================================================================
   AETHER // OS — Interactive Canvas FX, Magnetic Cursor, Spotlight & 3D Tilt
   ========================================================================== */

import { prefersReducedMotion } from "./utils.js";

let matrixEnabled = false;
let matrixRafId = null;

/**
 * Initializes the ambient neural particle mesh canvas with mouse repulsion/attraction.
 */
export function initNeuralCanvas() {
  const canvas = document.getElementById("neural-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduced = prefersReducedMotion();
  const pointer = { x: -9999, y: -9999 };
  let width = 0;
  let height = 0;
  let nodes = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = reduced
      ? 24
      : Math.min(72, Math.max(28, Math.floor((width * height) / 22000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: 1.4 + Math.random() * 1.4
    }));
  }

  function getThemeColors() {
    const isOverclock = document.documentElement.getAttribute("data-theme") === "overclock";
    return isOverclock
      ? { node: "rgba(0, 255, 156, 0.72)", line: "0, 255, 156" }
      : { node: "rgba(79, 142, 255, 0.72)", line: "34, 211, 238" };
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    const { node, line } = getThemeColors();
    const linkDist = 140;

    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      if (!reduced) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        const dxP = pointer.x - a.x;
        const dyP = pointer.y - a.y;
        const distP = Math.hypot(dxP, dyP);
        if (distP < 160 && distP > 0.1) {
          a.x += (dxP / distP) * 0.35;
          a.y += (dyP / distP) * 0.35;
        }
      }

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
      ctx.fillStyle = node;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * 0.28;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${line}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    if (!reduced) {
      window.requestAnimationFrame(drawFrame);
    }
  }

  window.addEventListener("resize", () => {
    resize();
    if (reduced) drawFrame();
  });

  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });

  resize();
  drawFrame();
}

/**
 * Enables or disables the Matrix Rain background canvas.
 * @param {boolean} active
 */
export function setMatrixActive(active) {
  const canvas = document.getElementById("matrix-canvas");
  if (!canvas) return;
  matrixEnabled = Boolean(active);

  if (!matrixEnabled) {
    canvas.classList.remove("active");
    if (matrixRafId) {
      window.cancelAnimationFrame(matrixRafId);
      matrixRafId = null;
    }
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }

  canvas.classList.add("active");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const fontSize = 15;
  const glyphs = "01AETHERPYTHONOLLAMAIOT44110156";
  let columns = [];

  function setupColumns() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colCount = Math.ceil(canvas.width / fontSize);
    columns = Array.from({ length: colCount }, () => Math.floor(Math.random() * -30));
  }

  setupColumns();
  let lastTick = 0;

  function renderMatrix(now) {
    if (!matrixEnabled) return;
    if (now - lastTick > 55) {
      lastTick = now;
      ctx.fillStyle = "rgba(5, 6, 10, 0.14)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;
      ctx.fillStyle = document.documentElement.getAttribute("data-theme") === "overclock"
        ? "#00ff9c"
        : "#22d3ee";

      for (let i = 0; i < columns.length; i += 1) {
        const char = glyphs[Math.floor(Math.random() * glyphs.length)];
        const x = i * fontSize;
        const y = columns[i] * fontSize;
        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          columns[i] = 0;
        } else {
          columns[i] += 1;
        }
      }
    }
    matrixRafId = window.requestAnimationFrame(renderMatrix);
  }

  if (prefersReducedMotion()) {
    ctx.fillStyle = "rgba(34, 211, 238, 0.25)";
    ctx.font = `${fontSize}px monospace`;
    for (let i = 0; i < columns.length; i += 2) {
      ctx.fillText("1", i * fontSize, ((i * 37) % canvas.height));
    }
    return;
  }

  matrixRafId = window.requestAnimationFrame(renderMatrix);
}

/**
 * Toggles Matrix Rain state and returns the new boolean state.
 * @returns {boolean}
 */
export function toggleMatrix() {
  setMatrixActive(!matrixEnabled);
  return matrixEnabled;
}

/**
 * Returns whether Matrix Rain is currently running.
 * @returns {boolean}
 */
export function isMatrixActive() {
  return matrixEnabled;
}

/**
 * Initializes the dual-layer magnetic cursor for desktop fine-pointer devices.
 */
export function initMagneticCursor() {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  if (!dot || !ring) return;

  let targetX = -100;
  let targetY = -100;
  let ringX = -100;
  let ringY = -100;
  let active = false;

  const interactiveSelector = "a, button, input, textarea, [role='button'], .project-card, .filter-pill";

  window.addEventListener("pointermove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    if (!active) {
      active = true;
      document.body.classList.add("custom-cursor-active");
    }
    dot.style.left = `${targetX}px`;
    dot.style.top = `${targetY}px`;

    const hoveringInteractive = Boolean(e.target.closest(interactiveSelector));
    ring.classList.toggle("is-hovering", hoveringInteractive);
  });

  document.addEventListener("mouseleave", () => {
    active = false;
    document.body.classList.remove("custom-cursor-active");
  });

  function follow() {
    ringX += (targetX - ringX) * 0.18;
    ringY += (targetY - ringY) * 0.18;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    window.requestAnimationFrame(follow);
  }

  window.requestAnimationFrame(follow);
}

/**
 * Initializes delegated spotlight radial tracking and 3D tilt hover effects.
 */
export function initCardEffects() {
  const reduced = prefersReducedMotion();

  document.addEventListener("pointermove", (e) => {
    const spotlight = e.target.closest(".spotlight-card");
    if (spotlight) {
      const rect = spotlight.getBoundingClientRect();
      spotlight.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      spotlight.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    }

    if (reduced) return;
    const tiltCard = e.target.closest(".tilt-card");
    if (tiltCard) {
      const rect = tiltCard.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-py * 7).toFixed(2);
      const rotateY = (px * 7).toFixed(2);
      tiltCard.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    }
  });

  document.addEventListener(
    "pointerout",
    (e) => {
      const tiltCard = e.target.closest(".tilt-card");
      if (tiltCard && !tiltCard.contains(e.relatedTarget)) {
        tiltCard.style.transform = "";
      }
    }
  );
}
