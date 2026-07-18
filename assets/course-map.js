/* ==========================================================================
   PI/SI Course — navigation map (single source of truth for the sidebar).
   Consumed by assets/course.js (buildNav / prev-next pager).
   Titles kept < 40 chars for the sidebar. Order defines nav + pager order.
   ========================================================================== */
window.COURSE_MAP = [
  { file: "index.html",              num: "",   title: "Start Here",                    part: "Welcome" },

  { file: "01-charge-current-voltage.html", num: "1",  title: "Charge, Current, Voltage & Ohm", part: "Part I — Foundations" },
  { file: "02-complex-numbers-phasors.html", num: "2", title: "Complex Numbers & Phasors",      part: "Part I — Foundations" },
  { file: "03-capacitors-inductors.html",    num: "3", title: "Capacitors & Inductors",         part: "Part I — Foundations" },
  { file: "04-rlc-resonance-q.html",         num: "4", title: "RLC Resonance, Damping & Q",     part: "Part I — Foundations" },
  { file: "05-fourier-bandwidth-db.html",    num: "5", title: "Fourier, Bandwidth & Decibels",  part: "Part I — Foundations" },

  { file: "06-lumped-vs-distributed.html",   num: "6",  title: "Lumped vs Distributed & T-Lines", part: "Part II — The Interconnect" },
  { file: "07-reflections-termination.html", num: "7",  title: "Reflections & Termination",       part: "Part II — The Interconnect" },
  { file: "08-lossy-lines.html",             num: "8",  title: "Lossy Lines: Skin & Dielectric",  part: "Part II — The Interconnect" },
  { file: "09-crosstalk-return-paths.html",  num: "9",  title: "Crosstalk & Return Paths",        part: "Part II — The Interconnect" },
  { file: "10-differential-sparameters.html", num: "10", title: "Differential & S-Parameters",    part: "Part II — The Interconnect" },

  { file: "11-eye-jitter-ber.html",          num: "11", title: "Eye Diagrams, Jitter & BER",     part: "Part III — High-Speed Links" },
  { file: "12-equalization-pam4.html",       num: "12", title: "Equalization & PAM4",            part: "Part III — High-Speed Links" },
  { file: "13-vias-stackup-packaging.html",  num: "13", title: "Vias, Stackup & Packaging",      part: "Part III — High-Speed Links" },
  { file: "14-modern-standards.html",        num: "14", title: "Modern Standards & Interfaces",  part: "Part III — High-Speed Links" },

  { file: "15-pdn-target-impedance.html",    num: "15", title: "PDN & Target Impedance",         part: "Part IV — Power Integrity Core" },
  { file: "16-decoupling-caps.html",         num: "16", title: "Decoupling Caps & Anti-Resonance", part: "Part IV — Power Integrity Core" },
  { file: "17-planes-cavities.html",         num: "17", title: "Planes, Cavities & Sculpting",   part: "Part IV — Power Integrity Core" },
  { file: "18-ir-drop-droop.html",           num: "18", title: "IR Drop & the Droop Hierarchy",  part: "Part IV — Power Integrity Core" },
  { file: "19-vrm-multiphase.html",          num: "19", title: "VRMs, Multiphase & Load-Line",   part: "Part IV — Power Integrity Core" },
  { file: "20-chip-package-board.html",      num: "20", title: "Chip–Package–Board PDN",         part: "Part IV — Power Integrity Core" },

  { file: "21-simulation-tools.html",        num: "21", title: "Simulation Tools & Workflow",    part: "Part V — The Working Engineer" },
  { file: "22-pdn-measurement.html",         num: "22", title: "PDN Measurement: VNA & Scopes",  part: "Part V — The Working Engineer" },

  { file: "23-frontier-2026.html",           num: "23", title: "2026 Frontier: Power Delivery",  part: "Part VI — Frontier & Career" },
  { file: "24-career-power-integrity.html",  num: "24", title: "Career: Power-Integrity Role",   part: "Part VI — Frontier & Career" },

  { file: "25-interview-quiz.html",          num: "25", title: "Interview Gauntlet",             part: "Final Boss" }
];
