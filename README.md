# trimpu.me

Personal portfolio of Saianuj Sambarapu. Static HTML, CSS and a little JavaScript; no dependencies.

## Contact email
Create `_src/email.txt` containing your address on one line, then rebuild. Without it, the pages leave email links out.
The file is served publicly once pushed, like the address on the pages themselves.

## Edit
Change the text in `_src/` (`pages.mjs`, `projects.mjs`, `parts.mjs`, `layout.mjs`), then:

    node _src/build.mjs

Do not edit the generated `.html` files by hand. Styles and script live in `assets/`.

## Preview
    python3 -m http.server 8000

## Deploy
GitHub Pages serves the repository root. Commit the source and the generated files, then push to `main`.

`GEN_AI_RESUME.pdf` is kept so old links still work. When you update the résumé, replace both it and `Saianuj-Sambarapu-Resume.pdf`.
