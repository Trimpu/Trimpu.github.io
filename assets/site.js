// Theme toggle, mobile menu and the Riemann-sum plot. Everything works without this file.
(() => {
  const root = document.documentElement;
  const themeBtn = document.querySelector("[data-theme-toggle]");
  const media = matchMedia("(prefers-color-scheme: dark)");
  const current = () => root.dataset.theme || (media.matches ? "dark" : "light");
  const label = () => {
    const next = current() === "dark" ? "Light" : "Dark";
    themeBtn.querySelector("span").textContent = next;
    themeBtn.setAttribute("aria-label", `${next} theme`);
  };
  themeBtn.hidden = false;
  label();
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = current() === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
    label();
  });
  media.addEventListener("change", label);
  addEventListener("storage", (e) => {
    if (e.key === "theme" && e.newValue) { root.dataset.theme = e.newValue; label(); }
  });

  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
  });

  // Left-endpoint Riemann sum of f(x) = x^2 on [0, 2].
  const slider = document.getElementById("n");
  if (!slider) return;
  const bars = document.getElementById("bars");
  const out = (id) => document.getElementById(id);
  const X = (x) => 40 + x * 190, Y = (y) => 290 - y * 65;
  const draw = () => {
    const n = Number(slider.value), dx = 2 / n;
    let sum = 0, rects = "";
    for (let i = 0; i < n; i++) {
      const h = (i * dx) ** 2;
      sum += h * dx;
      rects += `<rect class="bar" x="${X(i * dx)}" y="${Y(h)}" width="${dx * 190}" height="${h * 65}"/>`;
    }
    bars.innerHTML = rects;
    out("n-out").textContent = n;
    out("sum").textContent = sum.toFixed(4);
    out("err").textContent = (8 / 3 - sum).toFixed(4);
    slider.setAttribute("aria-valuetext", `${n} rectangles, sum ${sum.toFixed(4)}`);
  };
  slider.addEventListener("input", draw);
  draw();
})();
