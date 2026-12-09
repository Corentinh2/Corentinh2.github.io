/* =========================================================
   Page Statistiques : légende cliquable, ligne de repère,
   infobulles et bascule distance / vitesse.
   Les graphiques eux-mêmes sont dessinés en SVG à la génération.
   ========================================================= */
(() => {
  const lang = document.documentElement.lang;
  const fmt = (v, d = 0) => Number(v).toLocaleString(lang, { minimumFractionDigits: d, maximumFractionDigits: d });
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Place l'infobulle près du pointeur, sans sortir du graphique
  function placeTip(tip, plot, e) {
    const r = plot.getBoundingClientRect();
    let x = e.clientX - r.left + 14, y = e.clientY - r.top + 14;
    tip.hidden = false;
    if (x + tip.offsetWidth > r.width) x = e.clientX - r.left - tip.offsetWidth - 14;
    if (y + tip.offsetHeight > r.height) y = r.height - tip.offsetHeight;
    tip.style.left = `${Math.max(0, x)}px`;
    tip.style.top = `${Math.max(0, y)}px`;
  }
  // Convertit la position du pointeur en coordonnée x du SVG
  const svgX = (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()).x; };

  /* ---------- 1. Victoires cumulées ---------- */
  const race = document.getElementById("race");
  if (race) {
    const { years, cum } = JSON.parse(document.getElementById("race-data").textContent);
    const svg = race.querySelector("svg"), plot = race.querySelector(".plot"), tip = race.querySelector(".tip");
    const hit = race.querySelector(".hit"), xh = race.querySelector(".xh");
    const x0 = +hit.dataset.x0, x1 = +hit.dataset.x1;
    const first = 1923, last = 2026;
    const colorOf = m => getComputedStyle(race.querySelector(`.series[data-make="${m}"]`)).getPropertyValue("--c");

    race.querySelectorAll(".lg").forEach(b => b.addEventListener("click", () => {
      const on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", on);
      race.querySelector(`.series[data-make="${b.dataset.make}"]`).classList.toggle("off", !on);
    }));

    const show = e => {
      const x = Math.min(x1, Math.max(x0, svgX(svg, e)));
      const year = first + (x - x0) / (x1 - x0) * (last - first);
      // Dernière édition disputée avant ou pendant cette année
      let k = 0;
      while (k + 1 < years.length && years[k + 1] <= year) k++;
      const xs = x0 + (years[k] - first) / (last - first) * (x1 - x0);
      xh.setAttribute("x1", xs); xh.setAttribute("x2", xs); xh.style.opacity = 1;
      const visible = [...race.querySelectorAll(".lg[aria-pressed='true']")].map(b => b.dataset.make);
      const rows = visible.map(m => [m, cum[m][k]]).sort((a, b) => b[1] - a[1]);
      tip.innerHTML = `<b>${years[k]}</b>` + rows.map(([m, n]) => `<div class="r" style="--c:${colorOf(m)}"><span><i></i>${esc(m)}</span><span>${n}</span></div>`).join("");
      placeTip(tip, plot, e);
    };
    hit.addEventListener("pointermove", show);
    hit.addEventListener("pointerdown", show);
    hit.addEventListener("pointerleave", () => { tip.hidden = true; xh.style.opacity = 0; });
  }

  /* ---------- 2. Distance / vitesse ---------- */
  const dist = document.getElementById("dist");
  if (dist) {
    const { rows, t } = JSON.parse(document.getElementById("dist-data").textContent);
    const plot = dist.querySelector(".plot"), tip = dist.querySelector(".tip");
    dist.querySelectorAll(".switch .lg").forEach(b => b.addEventListener("click", () => {
      dist.querySelectorAll(".switch .lg").forEach(o => { const on = o === b; o.classList.toggle("on", on); o.setAttribute("aria-pressed", on); });
      dist.querySelectorAll(".mode").forEach(g => {
        g.hidden = g.dataset.mode !== b.dataset.mode;
        // Rejoue l'animation de pousse des barres
        if (!g.hidden) { dist.classList.remove("in"); void g.getBoundingClientRect(); requestAnimationFrame(() => dist.classList.add("in")); }
      });
    }));
    dist.querySelectorAll(".vbar").forEach(bar => {
      const show = e => {
        const [y, make, car, laps, km, kmh] = rows[+bar.dataset.i];
        tip.innerHTML = `<b>${y}</b>${esc(make)} · ${esc(car)}<div class="r"><span>${fmt(km, 1)} ${t.km}</span><span>${fmt(kmh, 1)} ${t.kmh}</span></div><div class="r"><span>${laps} ${t.laps}</span></div>`;
        placeTip(tip, plot, e);
      };
      bar.addEventListener("pointermove", show);
      bar.addEventListener("pointerdown", show);
      bar.addEventListener("pointerleave", () => { tip.hidden = true; });
    });
  }
})();
