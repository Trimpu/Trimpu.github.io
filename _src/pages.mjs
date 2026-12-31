import { SITE, EMAIL, PHONE, GITHUB, LINKEDIN, RESUME } from "./layout.mjs";
import { section, projectIndex, citation } from "./parts.mjs";

// The plot is pre-drawn at n = 8 so it is meaningful before (or without) JavaScript.
const X = (x) => 40 + x * 190, Y = (y) => 290 - y * 65;
const bars = Array.from({ length: 8 }, (_, i) => {
  const x = i / 4, h = x * x;
  return `<rect class="bar" x="${X(x)}" y="${Y(h)}" width="47.5" height="${h * 65}"/>`;
}).join("");
const curve = Array.from({ length: 41 }, (_, i) => `${i ? "L" : "M"}${X(i / 20).toFixed(1)} ${Y((i / 20) ** 2).toFixed(1)}`).join("");

const plate = `<figure class="plate">
<svg viewBox="0 0 440 320" role="img" aria-label="The curve y equals x squared from 0 to 2, with rectangles approximating the area under it">
${[1, 2, 3, 4].map((y) => `<path class="gridline" d="M40 ${Y(y)}H420"/><text x="22" y="${Y(y) + 4}">${y}</text>`).join("")}
<g id="bars">${bars}</g>
<path class="curve" d="${curve}"/>
<path class="axis" d="M40 14V290H428"/>
<text x="37" y="308">0</text><text x="227" y="308">1</text><text x="416" y="308">2</text>
</svg>
<div class="controls">
<label for="n">Rectangles</label>
<input id="n" type="range" min="2" max="96" value="8">
<output id="n-out" for="n">8</output>
</div>
<p class="readout mono"><span>sum = <span id="sum">2.1875</span></span><span>error = <span id="err">0.4792</span></span></p>
<figcaption>Add rectangles and the sum closes in on
<math><mrow><msubsup><mo>∫</mo><mn>0</mn><mn>2</mn></msubsup><msup><mi>x</mi><mn>2</mn></msup><mi>d</mi><mi>x</mi><mo>=</mo><mfrac><mn>8</mn><mn>3</mn></mfrac></mrow></math>.
Showing this kind of idea in motion is what <a href="/projects/mathvizai/">MathVizAI</a> is for.</figcaption>
</figure>`;

const person = {
  "@context": "https://schema.org", "@type": "Person", name: "Saianuj Sambarapu", alternateName: ["Anuj", "Trimpu"],
  url: SITE + "/", jobTitle: "AI/ML Engineer", sameAs: [GITHUB, LINKEDIN],
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Nalla Malla Reddy Engineering College" },
};
if (EMAIL) person.email = "mailto:" + EMAIL;

const emailRow = EMAIL ? `<dt>Email</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a></dd>` : "";

const skills = `<dl class="defs">
<dt>Programming</dt><dd>Python, SQL</dd>
<dt>Generative AI and LLMs</dt><dd>LLMs, prompt engineering, AI APIs, AI application development, AI agents</dd>
<dt>Machine learning and NLP</dt><dd>ML fundamentals, scikit-learn, natural language processing, feature engineering, model training and evaluation</dd>
<dt>Frameworks and concepts</dt><dd>LangChain, retrieval-augmented generation (RAG), vector databases</dd>
<dt>Data</dt><dd>NumPy, Pandas, data cleaning, data analysis, Matplotlib</dd>
<dt>Backend and tools</dt><dd>REST APIs, Flask, FastAPI, Git, GitHub, MLOps fundamentals</dd>
</dl>`;

export default [
  {
    path: "/",
    title: "Saianuj Sambarapu (Anuj) | AI/ML Engineer, GenAI & LLMs",
    description: "Portfolio of Saianuj Sambarapu, an AI/ML engineering graduate in Hyderabad building practical AI applications: MathVizAI, PDF2LaTeX and LingoWave.",
    jsonLd: person,
    body: `<div class="hero">
<div>
<h1>Saianuj Sambarapu</h1>
<p class="headline">AI/ML Engineer | GenAI &amp; LLMs</p>
<p class="lede">I go by Anuj. I'm an AI/ML engineering graduate in Hyderabad who builds practical AI applications, where models, APIs, mathematics and backend code have to work together.</p>
<div class="actions">
<a class="btn primary" href="/projects/">See my projects</a>
<a class="btn" href="${RESUME}" download>Download résumé</a>
<a class="btn" href="${GITHUB}">GitHub</a>
</div>
</div>
${plate}
</div>
${section("Selected projects", "Three software projects. Each page covers how it works and where its limits are.", projectIndex("h3"))}
${section("Research", `One published paper, on the system behind MathVizAI. <a href="/research/">About the research</a>`, citation("h3"))}
${section("What I work with", `More on my background and direction on the <a href="/about/">About page</a>.`, skills)}`,
  },
  {
    path: "/about/",
    title: "About | Saianuj Sambarapu",
    description: "Education, interests and technical direction of Saianuj Sambarapu (Anuj), an AI/ML engineering graduate from Hyderabad.",
    body: `<div class="page-head">
<h1>About me</h1>
<p class="lede">I'm Saianuj Sambarapu, and I prefer Anuj. I studied artificial intelligence and machine learning, and I'm interested in building practical applications with it.</p>
</div>
${section("What I like building", "", `<p>I enjoy exploring how AI models, APIs, mathematical concepts and software engineering can come together to create useful products.</p>
<p>That interest shows in a system that <a href="/projects/mathvizai/">animates textbook mathematics</a>, a tool that <a href="/projects/pdf2latex/">reads formulas out of PDFs</a>, and an app that <a href="/projects/lingowave/">transcribes and translates speech</a>.</p>`)}
${section("Direction", "", `<p>I'm working towards building AI-powered products as an AI/ML engineer. The areas I'm most interested in are machine learning, LLM applications, retrieval-augmented generation, AI agents, mathematical visualization and backend engineering.</p>
<p>I'm currently building a personal knowledge assistant to learn RAG in practice. It is still in development.</p>`)}
${section("How I approach it", "", `<p>I learn by building: connecting the interface, the API, the model call and the output at the end of it. When I report a measurement, I try to say what it doesn't show.</p>`)}
${section("Education", "", `<h3>Nalla Malla Reddy Engineering College</h3>
<p>Bachelor of Technology in Artificial Intelligence and Machine Learning<br>2023–2026, completed. CGPA 7.68 / 10.</p>`)}
${section("Skills", "", skills)}`,
  },
  {
    path: "/projects/",
    title: "Projects | Saianuj Sambarapu",
    description: "Case studies of MathVizAI, PDF2LaTeX and LingoWave: how each works, the engineering decisions and the limits.",
    body: `<div class="page-head">
<h1>Projects</h1>
<p class="lede">How each one works, the engineering decisions in it, and what it doesn't do yet.</p>
</div>
<section class="section">${projectIndex("h2")}</section>`,
  },
  {
    path: "/research/",
    title: "Research | Saianuj Sambarapu",
    description: "MathVizAI, a paper on context-aware mathematical visualization from textbooks, published in IJFMR, 2026.",
    body: `<div class="page-head">
<h1>Research</h1>
<p class="lede">One co-authored journal article, published in 2026.</p>
</div>
${citation("h2")}
${section("What the paper covers", "A summary written for this site, not the journal's abstract.", `<p>Textbook mathematics is static, and animating it by hand takes scripting skill and time. The paper presents a pipeline that extracts an expression from a scanned page or PDF, uses a large language model with the surrounding text to plan an explanation, translates that plan into Manim code, and checks it before rendering.</p>
<p>It was tested on 42 expressions, focused on algebra, coordinate geometry and introductory calculus.</p>`)}
${section("Reported results", "The metrics measure the pipeline, not how much anyone learns.", `<div class="scroll"><table>
<thead><tr><th scope="col">Metric</th><th scope="col">Value</th><th scope="col">What it measures</th></tr></thead>
<tbody>
<tr><th scope="row">Expression coverage</th><td class="num">66.7%</td><td>Detected expressions that became valid visualizations</td></tr>
<tr><th scope="row">Script-to-render success</th><td class="num">75.0%</td><td>Generated scripts that rendered</td></tr>
<tr><th scope="row">First-pass success</th><td class="num">68.8%</td><td>Scripts that rendered without regeneration</td></tr>
<tr><th scope="row">Regeneration recovery</th><td class="num">20.0%</td><td>Failed renders fixed by regenerating</td></tr>
<tr><th scope="row">Semantic preservation proxy</th><td class="num">8.3%</td><td>A strict rule-based lower bound on symbol-to-visual consistency, not a correctness score</td></tr>
</tbody></table></div>
<p>The paper also lists its limits, including a narrow range of topics, dependence on OCR quality and no study with learners.</p>
<p>The paper is published under CC BY-SA 4.0. <a href="/projects/mathvizai/">See the MathVizAI project page</a>.</p>`)}`,
  },
  {
    path: "/contact/",
    title: "Contact | Saianuj Sambarapu",
    description: "Contact details for Saianuj Sambarapu (Anuj), AI/ML engineer in Hyderabad.",
    body: `<div class="page-head">
<h1>Contact</h1>
<p class="lede">Get in touch about AI/ML roles, projects or collaboration.</p>
<div class="actions">${EMAIL ? `<a class="btn primary" href="mailto:${EMAIL}">Send me an email</a>` : `<a class="btn primary" href="${LINKEDIN}">Message me on LinkedIn</a>`}</div>
</div>
<section class="section"><dl class="defs">
${emailRow}
<dt>Phone</dt><dd><a href="tel:${PHONE.replace(/ /g, "")}">${PHONE}</a></dd>
<dt>GitHub</dt><dd><a href="${GITHUB}">github.com/Trimpu</a></dd>
<dt>LinkedIn</dt><dd><a href="${LINKEDIN}">saianuj-sambarapu</a></dd>
<dt>Website</dt><dd><a href="${SITE}/">trimpu.me</a></dd>
<dt>Résumé</dt><dd><a href="${RESUME}" download>Download PDF</a></dd>
<dt>Location</dt><dd>Hyderabad, India</dd>
</dl></section>`,
  },
  {
    path: "/404.html",
    title: "Page not found | Saianuj Sambarapu",
    description: "This page does not exist.",
    noindex: true,
    body: `<div class="page-head">
<h1>This page is undefined</h1>
<p class="lede">There's nothing at this address. Check the link, or start from one of these pages.</p>
<div class="actions"><a class="btn primary" href="/">Go to the home page</a><a class="btn" href="/projects/">See my projects</a></div>
</div>`,
  },
];
