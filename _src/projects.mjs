import { section, flow, arch, citation, PROJECTS } from "./parts.mjs";

const page = (slug, description, lede, repo, sections) => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const p = PROJECTS[i], next = PROJECTS[(i + 1) % PROJECTS.length];
  return {
    path: `/projects/${slug}/`,
    title: `${p.name}: ${p.kind} | Saianuj Sambarapu`,
    description,
    body: `<article>
<div class="page-head">
<p class="crumb"><a href="/projects/">All projects</a></p>
<h1>${p.name}</h1>
<p class="lede">${lede}</p>
<p class="tags mono">${p.stack}</p>
<div class="actions"><a class="btn primary" href="${repo}">View the code on GitHub</a></div>
</div>
${sections.join("\n")}
</article>
<p class="section">Next project: <a href="/projects/${next.slug}/">${next.name}</a>, ${next.kind.toLowerCase()}.</p>`,
  };
};

const shot = (file, alt, caption) => `<figure><a href="/assets/img/mathvizai-${file}.webp"><img src="/assets/img/mathvizai-${file}.webp" width="1366" height="646" loading="lazy" alt="${alt}"></a><figcaption>${caption}</figcaption></figure>`;

export default [
  page("mathvizai",
    "MathVizAI turns mathematical expressions from textbook PDFs into Manim animations using OCR and a large language model.",
    "MathVizAI converts mathematical expressions from textbook images into visual explanations and animations: integrals, curves, Riemann sums.",
    "https://github.com/Trimpu/MathVizAI",
    [
      section("Problem", "", `<p>A printed textbook can show one finished diagram, but many ideas are about change: rectangles getting thinner, a curve being traced, an area filling up. Animating that by hand in Manim means writing and debugging Python for each expression.</p>`),
      section("Why build it", "", `<p>The aim is to shorten the distance between reading a formula and seeing what it means, so the person studying doesn't need to write any animation code.</p>`),
      section("How it works", "From a selection on the page to a video in the same window.", flow([
        ["Open a PDF", "The React viewer renders the textbook."],
        ["Select a region", "Drag a box around the expression."],
        ["Read the maths", "MixTeX, an OCR model for formulas, turns the image into LaTeX."],
        ["Write the scene", "A large language model receives the content and an analysis of it, and returns Python code for a Manim scene."],
        ["Render and watch", "Manim renders an MP4, which plays over the page."],
      ])),
      section("Architecture", "", `${arch("MathVizAI architecture", [
        ["React frontend", "PDF viewer, region selection, video player", "REST over HTTP"],
        ["Flask API", "Routes for extraction, generation, status and video files", "service calls"],
        ["OCR service", "MixTeX encoder and decoder on ONNX Runtime"],
        ["AI service", "Prompting, response cleanup and a cache of generated code"],
        ["Manim service", "Quality settings, rendering and locating the output file"],
      ])}<p class="tags">The last three are separate modules behind the same API.</p>`),
      section("Implementation", "", `<ul>
<li>Selected regions are padded to 448 × 448 before recognition.</li>
<li>Content is classified (integral, derivative, sum and so on) so the prompt can ask for suitable visuals.</li>
<li>The prompt asks for visuals first and symbols second: draw the axes and curve, show the approximation, refine it, then introduce the notation.</li>
<li>The model is called through an OpenAI-compatible client. The public code is configured for GPT-5.</li>
</ul>`),
      section("Engineering decisions", "", `<h3>Generated code doesn't always run</h3>
<p>The prompt constrains the model tightly: a named scene class, specific animation calls and known problem APIs ruled out. Markdown fences are stripped, and if a LaTeX scene contains no animation at all, a short default one is added.</p>
<h3>Model calls are slow and repeatable</h3>
<p>Generated code is cached, so asking for the same thing again can skip the model.</p>
<h3>A limit worth knowing</h3>
<p>The public version executes the generated Python inside the server process. That is a risk even for local use, and it needs sandboxing before being offered to other people.</p>
<p class="note">The paper also describes building animations in segments and regenerating only a segment that fails. The public repository generates a single script, so treat the paper as the description of the evaluated design.</p>`),
      section("Results", "From the project's evaluation.", `<dl class="defs">
<dt>Expressions evaluated</dt><dd>42</dd>
<dt>Average rendering time</dt><dd>About 3.85 seconds</dd>
<dt>Script-to-render success</dt><dd>75.0% of generated scripts</dd>
<dt>Expression coverage</dt><dd>66.7% of detected expressions</dd>
</dl><p><a href="/research/">The paper's reported metrics</a></p>`),
      section("Screenshots", "From the running application. Select one to open it full size.", `<div class="shots">
${shot("pdf-viewer", "Textbook PDF page about areas between curves open in the MathVizAI viewer", "Reading a textbook in the viewer")}
${shot("ocr-mode", "A box drawn around a problem statement on the page", "Selecting a problem")}
${shot("video-gen", "OCR result panel showing extracted LaTeX with Visualize and Copy buttons", "Extracted LaTeX, ready to visualize. The OCR isn't perfect.")}
${shot("animation", "Video dialog playing an animation titled Visualizing the Integral", "The rendered animation")}
</div>`),
      section("Publication", "", citation("h3")),
    ]),

  page("pdf2latex",
    "PDF2LaTeX extracts mathematical expressions from PDF documents as LaTeX, running MixTeX ONNX models locally.",
    "A tool for getting formulas out of PDF documents and into LaTeX, without retyping them.",
    "https://github.com/Trimpu/PDF2LATEX",
    [
      section("Problem", "", `<p>A formula in a PDF usually can't be copied as LaTeX. Selecting it tends to give scrambled characters, so people retype it by hand, one brace at a time.</p>`),
      section("Why build it", "", `<p>To make reusing a formula a matter of drawing a box and copying the result, while keeping the documents on your own machine.</p>`),
      section("What it builds on", "Credit where it is due.", `<p>PDF2LaTeX is built on <a href="https://github.com/RQLuo/MixTeX-Latex-OCR">MixTeX</a>, an open-source formula OCR project by RQLuo. The recognition models, the desktop app and the Streamlit demo come from MixTeX.</p>
<p>What this repository adds is the PDF workflow: a React viewer with region selection and a Flask REST API that serves recognition to it.</p>`),
      section("How it works", "", flow([
        ["Open a PDF", "In the React viewer."],
        ["Select a formula", "The selected area is captured from the rendered page as an image."],
        ["Send it to the API", "The image goes to a local Flask service."],
        ["Recognise it", "MixTeX encodes the image and decodes LaTeX token by token."],
        ["Copy the result", "The LaTeX appears in a panel beside the document."],
      ])),
      section("Architecture", "", arch("PDF2LaTeX architecture", [
        ["React PDF viewer", "Rendering, region selection, result panel", "POST /api/ocr/extract"],
        ["Flask API", "Decodes and preprocesses the image; reports model health", "function calls"],
        ["MixTeX on ONNX Runtime", "Encoder and decoder models loaded from disk"],
      ])),
      section("Implementation", "", `<ul>
<li>The API accepts a base64 image and offers three preprocessing levels.</li>
<li>Images are padded to 448 × 448 to match the model's input.</li>
<li>Decoding stops at an end token, a length limit, or when the output starts repeating itself.</li>
<li>The repository also contains MixTeX's desktop (clipboard) and Streamlit interfaces.</li>
</ul>`),
      section("Engineering decisions", "", `<h3>Local inference instead of a cloud API</h3>
<p>Recognition works offline once everything is installed. The cost is a large download: the model files are roughly 500 MB, stored with Git LFS.</p>
<h3>A separate service for recognition</h3>
<p>The model runs in Python, so the viewer talks to a small local service that loads it once at startup.</p>`),
      section("Results", "", `<p>I haven't published accuracy or speed measurements for this project.</p>`),
    ]),

  page("lingowave",
    "LingoWave is a Flutter app that transcribes recorded or uploaded speech with Whisper and translates it with Azure Translator.",
    "A multilingual speech translation application: record or upload audio, get a transcript, translate it.",
    "https://github.com/Trimpu/speech_translation_frontend",
    [
      section("Problem", "", `<p>Understanding speech in another language takes two separate steps, writing down what was said and then translating it. Doing them in different tools means copying between them.</p>`),
      section("Why build it", "", `<p>To put recording, transcription and translation into one flow, with a mobile frontend talking to model-backed services.</p>`),
      section("How it works", "", flow([
        ["Give it audio", "Record in the app or choose a file."],
        ["Pick a language", "The list is fetched from the backend."],
        ["Transcribe", "The backend runs Whisper on the audio and identifies the spoken language."],
        ["Translate", "The transcript is translated with Azure Translator."],
        ["Read both", "The app shows the original text, the translation and the detected language."],
      ])),
      section("Architecture", "", arch("LingoWave architecture", [
        ["Flutter app", "Recording, file selection, language choice, results", "HTTP: /languages, /transcribe, /translate"],
        ["Flask backend", "Receives audio and text, coordinates the two services", "model and API calls"],
        ["Whisper", "Speech recognition"],
        ["Azure Translator", "Text translation"],
      ])),
      section("Implementation", "", `<ul>
<li>Audio is sent as a multipart upload with the target language.</li>
<li>A transcript can be translated again into another language without re-sending the audio.</li>
<li>A sign-in screen sits in front of the translator.</li>
<li>Responses are validated before being shown, so a missing or empty transcript becomes an error message.</li>
</ul>`),
      section("Engineering decisions", "", `<h3>One codebase, different networks</h3>
<p>In development, a web build can reach the backend on <code>localhost</code>, but a phone can't. The app chooses the server address by platform, and the backend has to listen on the local network.</p>
<h3>Files behave differently on web and mobile</h3>
<p>Mobile builds upload from a file path; the web build has no path, so it uploads the file's bytes.</p>`),
      section("Results", "", `<p>I haven't published accuracy or latency measurements. This is a software project, not a research publication, and the code points at a local development server.</p>
<p class="note">The linked repository is the Flutter frontend. The backend source isn't public.</p>`),
    ]),
];
