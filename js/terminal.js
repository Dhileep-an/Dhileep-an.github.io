/* ==========================================================================
   AETHER // OS — Working Cyber Terminal
   ========================================================================== */

import { PROFILE, SKILL_CATEGORIES, PROJECTS, TIMELINE } from "./data.js";

const COMMAND_NAMES = [
  "help",
  "whoami",
  "skills",
  "projects",
  "neofetch",
  "hire",
  "matrix",
  "resume",
  "overclock",
  "contact",
  "clear"
];

/**
 * Initializes the interactive Cyber Terminal with command history and tab completion.
 * @param {{
 *   toggleMatrix: () => boolean,
 *   toggleOverclock: () => boolean,
 *   openResumeModal: () => void,
 *   openFastTrackDrawer: () => void,
 *   openProjectInspector: (id: string) => void
 * }} actions
 */
export function initTerminal(actions) {
  const outputEl = document.getElementById("terminal-output");
  const formEl = document.getElementById("terminal-form");
  const inputEl = document.getElementById("terminal-input");
  const quickChips = document.querySelectorAll(".term-chip");

  if (!outputEl || !formEl || !inputEl) return;

  const history = [];
  let historyIdx = -1;

  function appendLine(text, className = "term-muted") {
    const line = document.createElement("div");
    line.className = `term-line ${className}`;
    line.textContent = text;
    outputEl.appendChild(line);
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  function printBanner() {
    appendLine("AETHER // OS Interactive Shell v2.6 — Node: CHENNAI-IN", "term-accent");
    appendLine("Type 'help' to list available commands. Press Tab to autocomplete.", "term-muted");
    appendLine("");
  }

  const handlers = {
    help() {
      appendLine("Available commands:", "term-accent");
      appendLine("  help       Show this command reference", "term-muted");
      appendLine("  whoami     Display profile, education & links", "term-muted");
      appendLine("  skills     Print categorized technical skills matrix", "term-muted");
      appendLine("  projects   List featured projects (or 'projects <num>' to inspect)", "term-muted");
      appendLine("  neofetch   Display AETHER // OS system telemetry", "term-muted");
      appendLine("  hire       Recruiter fast-track & internship availability", "term-muted");
      appendLine("  matrix     Toggle Matrix Rain background canvas", "term-muted");
      appendLine("  resume     Open Interactive Resume Preview modal", "term-muted");
      appendLine("  overclock  Toggle Konami Overclock theme mode", "term-muted");
      appendLine("  contact    Scroll to Establish Uplink form", "term-muted");
      appendLine("  clear      Clear terminal output", "term-muted");
    },

    whoami() {
      appendLine(`${PROFILE.name} (@${PROFILE.handle})`, "term-ok");
      appendLine(`Role      : ${PROFILE.headline}`, "term-muted");
      appendLine(`Education : ${PROFILE.education.degree} (${PROFILE.education.period})`, "term-muted");
      appendLine(`Institute : ${PROFILE.education.institution}`, "term-muted");
      appendLine(`Cohort    : ${PROFILE.education.section} · Reg. No: ${PROFILE.education.regNo}`, "term-muted");
      appendLine(`Location  : ${PROFILE.location}`, "term-muted");
      appendLine(`GitHub    : ${PROFILE.links.github}`, "term-accent");
      appendLine(`LinkedIn  : ${PROFILE.links.linkedin}`, "term-accent");
    },

    skills() {
      SKILL_CATEGORIES.forEach((cat) => {
        appendLine(`[${cat.code}] ${cat.title}:`, "term-accent");
        appendLine(`  ${cat.skills.join(" · ")}`, "term-muted");
      });
    },

    projects(args) {
      if (args.length > 0) {
        const index = Number(args[0]) - 1;
        const byIdx = PROJECTS[index];
        const bySlug = PROJECTS.find((p) => p.id.includes(args[0].toLowerCase()));
        const match = byIdx || bySlug;
        if (match) {
          appendLine(`Launching App Inspector for: ${match.title}`, "term-ok");
          actions.openProjectInspector(match.id);
          return;
        }
        appendLine(`Project '${args.join(" ")}' not found. Use 1-${PROJECTS.length}.`, "term-err");
        return;
      }

      appendLine("Featured Projects (run 'projects <1-5>' to inspect):", "term-accent");
      PROJECTS.forEach((p, idx) => {
        appendLine(`  [${idx + 1}] ${p.title} — ${p.category}`, "term-ok");
        appendLine(`      ${p.description}`, "term-muted");
      });
    },

    neofetch() {
      const theme = document.documentElement.getAttribute("data-theme") || "aether";
      const lines = [
        "       /\\        user@aether-os",
        "      /  \\       --------------",
        `     / /\\ \\      Name    : ${PROFILE.name}`,
        `    / ____ \\     OS      : AETHER // OS v2.6 (Vanilla ES Modules)`,
        `   /_/    \\_\\    Host    : Sathyabama Institute (Reg: ${PROFILE.education.regNo})`,
        `                 Kernel  : Linux Mint Xfce · Python · OpenCV`,
        `                 LLM     : Ollama (phi3:mini, qwen2.5-coder:3b)`,
        `                 Cloud   : AWS Educate · OCI · Blynk IoT`,
        `                 Theme   : ${theme.toUpperCase()}`,
        `                 Uptime  : ${TIMELINE.filter((t) => t.type === "internship").length} Internships Completed`
      ];
      lines.forEach((line) => appendLine(line, "term-accent"));
    },

    hire() {
      appendLine("STATUS: OPEN TO AI/ML, PYTHON, CLOUD & IOT INTERNSHIPS", "term-ok");
      appendLine("Highlights:", "term-muted");
      appendLine("  • 4 Internships: Cognifyz (ML), Parsebridge (Python), Axonmet (Python), YuvaIntern (Data QA)", "term-muted");
      appendLine("  • Credentials: NSDC ML & AI, AWS Educate Badges, Google GA4, SWAYAM-NPTEL", "term-muted");
      appendLine("  • Opening Recruiter Fast-Track drawer...", "term-accent");
      actions.openFastTrackDrawer();
    },

    matrix() {
      const enabled = actions.toggleMatrix();
      appendLine(
        enabled ? "Matrix Rain canvas: ACTIVATED." : "Matrix Rain canvas: DEACTIVATED.",
        enabled ? "term-ok" : "term-warn"
      );
    },

    resume() {
      appendLine("Opening Interactive Resume Preview Modal...", "term-ok");
      actions.openResumeModal();
    },

    overclock() {
      const isOverclock = actions.toggleOverclock();
      appendLine(
        isOverclock ? "OVERCLOCK MODE: ENGAGED." : "OVERCLOCK MODE: RESTORED TO AETHER DEFAULT.",
        "term-ok"
      );
    },

    contact() {
      appendLine("Scrolling to Establish Uplink module...", "term-accent");
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    },

    clear() {
      outputEl.innerHTML = "";
    }
  };

  function runCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    appendLine(`guest@aether:~$ ${trimmed}`, "term-cmd");
    history.unshift(trimmed);
    historyIdx = -1;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (Object.prototype.hasOwnProperty.call(handlers, cmd)) {
      handlers[cmd](args);
    } else {
      appendLine(`Command not found: '${cmd}'. Type 'help' for available commands.`, "term-err");
    }
  }

  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = inputEl.value;
    inputEl.value = "";
    runCommand(val);
  });

  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      historyIdx = Math.min(historyIdx + 1, history.length - 1);
      inputEl.value = history[historyIdx];
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        historyIdx = -1;
        inputEl.value = "";
      } else {
        historyIdx -= 1;
        inputEl.value = history[historyIdx];
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const partial = inputEl.value.trim().toLowerCase();
      if (!partial) return;
      const match = COMMAND_NAMES.find((c) => c.startsWith(partial));
      if (match) {
        inputEl.value = match;
      }
    }
  });

  quickChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.dataset.cmd;
      if (!cmd) return;
      runCommand(cmd);
      inputEl.focus();
    });
  });

  printBanner();
}
