# ⚡ Power & Signal Integrity — From First Principles

An interactive, self-contained course — **25 pages** from high-school algebra to
working-engineer competence in **power integrity (PI)** and **signal integrity (SI)** for
modern AI-scale hardware. No build step, no server, no dependencies: **clone, open
`index.html`, learn.**

## What it is

- **Part I — Foundations (1–5):** charge/current/voltage, complex numbers & phasors,
  capacitors & inductors, RLC resonance & Q, Fourier/bandwidth/decibels — every piece of
  engineering math built from scratch.
- **Part II — The Interconnect (6–10):** lumped vs distributed, transmission lines,
  reflections & termination, lossy lines (skin & dielectric), crosstalk & return paths,
  differential signaling & S-parameters.
- **Part III — High-Speed Links (11–14):** eye diagrams, jitter & BER, equalization &
  PAM4, vias/stackup/packaging, modern standards (PCIe, NVLink-class links, HBM).
- **Part IV — Power Integrity Core (15–20):** PDN & target impedance, decoupling &
  anti-resonance, planes & cavities, IR drop & the droop hierarchy, VRMs & multiphase,
  the chip–package–board PDN as one system.
- **Part V–VI — The Working Engineer (21–24):** simulation tools & workflow, PDN
  measurement (VNA & scopes), the 2026 power-delivery frontier, and the PI engineer
  career page.
- **Final Boss (25):** an Interview Gauntlet testing job-level readiness.

Every page: interactive canvas demos computing real physics live (impedance plotters run
complex arithmetic on log-log axes; reflection demos propagate real bounce diagrams),
worked examples carried to actual numbers, misconception warnings, and a self-graded quiz.
The recurring worked examples are anchored to **real flagship-GPU specs** (700–1200 W
accelerators, 800+ A core rails, sub-0.1 mΩ PDN targets) — the level today's AI-hardware
programs actually demand.

## Using it

Clone, then open `index.html` in any modern browser — or serve the folder
(`python -m http.server`) if your browser is strict about `file://`. Pages are meant in
order; the sidebar tracks position; dark and light themes.

## Provenance

This course was **written end-to-end by Claude (Anthropic) running in Claude Code**, as a
multi-agent build (parallel research briefs → a page-by-page build specification → a
builder fleet → headless functional QA on every page), directed by a human learner. Its
sibling course — [Neural Networks: Zero to Fine-Tuning](https://github.com/Sahayog-Labs/neural-networks-zero-to-finetuning)
— documents the shared build methodology in detail and shares this course's design system.

Found an error? Open an issue — claims in these courses are meant to be checked.

## License

MIT — see [LICENSE](LICENSE). KaTeX (vendored under `assets/katex/`) is MIT-licensed by
its own authors.
