// Generates the site's HTML into the repository root. Run: node _src/build.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { layout, SITE, EMAIL } from "./layout.mjs";
import pages from "./pages.mjs";
import projects from "./projects.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const write = (file, text) => {
  mkdirSync(dirname(join(root, file)), { recursive: true });
  writeFileSync(join(root, file), text);
};

const all = [...pages, ...projects];
for (const page of all) {
  const file = page.path === "/404.html" ? "404.html" : join(page.path.slice(1), "index.html");
  write(file, layout(page));
}
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.filter((p) => !p.noindex).map((p) => `  <url><loc>${SITE}${p.path}</loc></url>`).join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${all.length} pages.`);
if (!EMAIL) console.warn("No contact email set: email links were left out. Add it to _src/email.txt and rebuild.");
