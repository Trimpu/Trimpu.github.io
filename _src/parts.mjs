// Small reusable pieces shared by several pages.
import { DOI, PAPER_PDF, PAPER_TITLE } from "./layout.mjs";

export const section = (heading, aside, content) => `<section class="section margin">
<div class="side"><h2>${heading}</h2>${aside ? `<p>${aside}</p>` : ""}</div>
<div>${content}</div>
</section>`;

export const flow = (steps) => `<ol class="flow">${steps.map(([t, d]) => `<li><div><b>${t}</b><span>${d}</span></div></li>`).join("")}</ol>`;

export const arch = (label, layers) => `<div class="arch" role="group" aria-label="${label}">${layers
  .map(([name, detail, link]) => `<div><b>${name}</b><span>${detail}</span></div>${link ? `<p>↓ ${link}</p>` : ""}`)
  .join("")}</div>`;

const glyphs = {
  mathvizai: `<path class="f" d="M20 100V86h30v14zM50 100V70h30v30zM80 100V50h30v50zM110 100V22h30v78z"/><path class="l" d="M14 100h160M20 106V10"/><path class="a" pathLength="1" d="M20 98C80 92 120 60 150 12"/>`,
  pdf2latex: `<path class="l" d="M16 8h70l18 18v86H16zM28 34h56M28 46h40M28 88h62M28 100h44"/><rect class="f" x="26" y="56" width="66" height="22"/><path class="a" pathLength="1" d="M26 56h66v22H26z"/><text x="34" y="72">∫x² dx</text><text x="112" y="72">\\int x^2</text>`,
  lingowave: `<path class="a" pathLength="1" d="M10 60h8l5-20 7 42 8-60 8 70 7-50 7 32 6-14h10"/><path class="l" d="M92 60h14m-5-5 5 5-5 5"/><text x="118" y="52">hello</text><text x="118" y="80">नमस्ते</text>`,
};

export const PROJECTS = [
  { slug: "mathvizai", name: "MathVizAI", kind: "AI-powered mathematical visualization",
    blurb: "Select a formula in a textbook PDF and get an animated explanation of it, rendered with Manim.",
    stack: "MixTeX OCR, LLM code generation, Manim, Flask, React" },
  { slug: "pdf2latex", name: "PDF2LaTeX", kind: "Mathematical OCR automation",
    blurb: "Draw a box around a formula in a PDF and copy it out as LaTeX. Recognition runs locally.",
    stack: "MixTeX ONNX, React, Flask, Streamlit" },
  { slug: "lingowave", name: "LingoWave", kind: "Multilingual speech translation",
    blurb: "Record or upload speech, see the transcript, and translate it into another language.",
    stack: "Flutter, Whisper, Azure Translator, Flask" },
];

export const projectIndex = (level = "h3") => `<ul class="index">${PROJECTS.map((p) => `<li>
<div>
<${level}><a href="/projects/${p.slug}/">${p.name}</a></${level}>
<p><em>${p.kind}.</em> ${p.blurb}</p>
<p class="stack mono">${p.stack}</p>
</div>
<svg class="glyph" viewBox="0 0 190 120" aria-hidden="true">${glyphs[p.slug]}</svg>
</li>`).join("")}</ul>`;

export const citation = (level = "h3") => `<article class="cite">
<${level}>${PAPER_TITLE}</${level}>
<p>Saianuj Sambarapu, Naroju Siddhartha, Dharavath Praveen, S. Shyam Sunder Rao, Battula Balnarsaiah</p>
<p><em>International Journal for Multidisciplinary Research (IJFMR)</em>, Volume 8, Issue 2, March–April 2026</p>
<p class="mono">DOI: <a href="${DOI}">10.36948/ijfmr.2026.v08i02.73655</a></p>
<div class="actions">
<a class="btn primary" href="${DOI}">Read the paper</a>
<a class="btn" href="${PAPER_PDF}">Open the PDF on IJFMR</a>
</div>
</article>`;
