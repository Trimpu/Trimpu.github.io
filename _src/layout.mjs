import { existsSync, readFileSync } from "node:fs";

// The contact email is supplied by the site owner: CONTACT_EMAIL, or one line in _src/email.txt.
const emailFile = new URL("./email.txt", import.meta.url);
export const EMAIL = (process.env.CONTACT_EMAIL || (existsSync(emailFile) ? readFileSync(emailFile, "utf8") : "")).trim();

export const SITE = "https://trimpu.me";
export const PHONE = "+91 74162 22181";
export const GITHUB = "https://github.com/Trimpu";
export const LINKEDIN = "https://linkedin.com/in/saianuj-sambarapu-898234276";
export const RESUME = "/Saianuj-Sambarapu-Resume.pdf";
export const DOI = "https://doi.org/10.36948/ijfmr.2026.v08i02.73655";
export const PAPER_PDF = "https://www.ijfmr.com/papers/2026/2/73655.pdf";
export const PAPER_TITLE = "MathVizAI: An AI-Powered System for Context-Aware Mathematical Visualization from Textbooks";

const NAV = [["/", "Home"], ["/about/", "About"], ["/projects/", "Projects"], ["/research/", "Research"], ["/contact/", "Contact"]];

const MARK = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 27h22M5 27V5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M9 27v-5h5v5m0 0V16h5v11m0 0V7h5v20" fill="var(--fill)" stroke="var(--accent)"/><path d="M5 26C16 25 22 18 26 4" fill="none" stroke="var(--accent)" stroke-width="2"/></svg>`;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function layout({ path, title, description, body, jsonLd, noindex }) {
  const url = SITE + path;
  const current = (href) => {
    if (href === path) return ` aria-current="page"`;
    return href !== "/" && path.startsWith(href) ? ` aria-current="true"` : "";
  };
  const footLead = EMAIL
    ? `<a class="email" href="mailto:${EMAIL}">${EMAIL}</a>`
    : `<a class="email" href="${LINKEDIN}">Message me on LinkedIn</a>`;
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? `<meta name="robots" content="noindex">` : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Saianuj Sambarapu">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/stix-two-text-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/ibm-plex-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css">
<script>document.documentElement.className="js";try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}</script>
<script src="/assets/site.js" defer></script>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ""}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head">
<div class="wrap">
<a class="brand" href="/">${MARK}Anuj</a>
<nav aria-label="Main">
<ul class="nav" id="nav">
${NAV.map(([href, name]) => `<li><a href="${href}"${current(href)}>${name}</a></li>`).join("\n")}
<li><a href="${RESUME}" download>Résumé</a></li>
</ul>
</nav>
<button type="button" class="icon-btn" data-theme-toggle hidden><span>Theme</span></button>
<button type="button" class="icon-btn menu-btn" aria-controls="nav" aria-expanded="false">Menu</button>
</div>
</header>
<main id="main" class="wrap">
${body}
</main>
<footer class="site-foot">
<div class="wrap">
<h2>Get in touch</h2>
<p>${footLead}</p>
<ul>
<li><a href="${GITHUB}">GitHub</a></li>
<li><a href="${LINKEDIN}">LinkedIn</a></li>
<li><a href="${RESUME}" download>Download résumé (PDF)</a></li>
<li><a href="/contact/">All contact details</a></li>
</ul>
<small>Saianuj Sambarapu, Hyderabad, India</small>
</div>
</footer>
</body>
</html>
`;
}
