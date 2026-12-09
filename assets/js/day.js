/* =========================================================
   24 heures en une page : le ciel, le soleil, la lune, l'horloge
   et la voiture suivent le défilement, de samedi 16 h à dimanche 16 h.
   ========================================================= */
(() => {
  const page = document.querySelector(".day-page");
  if (!page) return;
  const steps = [...document.querySelectorAll(".day-step")];
  const clock = page.querySelector(".clock-time"), dayLbl = page.querySelector(".clock-day");
  const fr = document.documentElement.lang === "fr";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Couleurs du ciel (haut, bas) selon l'heure de la journée
  const SKY = [
    [0, "#060a1f", "#141b3d"], [4.5, "#0b1030", "#1d2550"], [5.5, "#3b3f7a", "#f2a07b"], [6.5, "#5d8fd6", "#ffd7a8"],
    [9, "#3f94f0", "#bfe0ff"], [16, "#3a8ff0", "#c7e6ff"], [20, "#4a7fd0", "#ffd9a0"], [21.7, "#5b4a9a", "#ff8a5c"],
    [22.5, "#24245a", "#7a4a7e"], [23.5, "#0b1030", "#1d2550"], [24, "#060a1f", "#141b3d"],
  ];
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, f) => `rgb(${hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * f)).join(",")})`;
  function sky(h) {
    let i = 0;
    while (i + 1 < SKY.length && SKY[i + 1][0] <= h) i++;
    const [h0, t0, b0] = SKY[i], [h1, t1, b1] = SKY[Math.min(i + 1, SKY.length - 1)];
    const f = h1 > h0 ? (h - h0) / (h1 - h0) : 0;
    return [mix(t0, t1, f), mix(b0, b1, f)];
  }
  // Nuit : 0 en journée, 1 en pleine nuit (coucher vers 22 h, lever vers 5 h 45)
  const night = h => h >= 22.5 || h < 4.8 ? 1 : h >= 21.5 ? (h - 21.5) : h < 6 ? 1 - (h - 4.8) / 1.2 : 0;

  // Voiture dessinée en vectoriel (cars.js), avec ses phares
  const canvas = page.querySelector(".day-car");
  if (canvas && window.LM_CARS) {
    const ctx = canvas.getContext("2d");
    ctx.scale(2, 2);
    // La voiture est dessinée tournée vers la gauche : on la dessine en miroir pour qu'elle
    // roule vers la droite, puis on repose le numéro à l'endroit (sinon il serait inversé).
    (document.fonts?.ready || Promise.resolve()).then(() => {
      ctx.clearRect(0, 0, 420, 130);
      ctx.save(); ctx.translate(420, 0); ctx.scale(-1, 1);
      window.LM_CARS.draw(ctx, "toyota", "");
      ctx.restore();
      const [rx, ry] = window.LM_CARS.shapes("toyota").roundel;
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(420 - rx, ry, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#d0021b"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = 'italic 800 15px "Barlow Condensed", "Arial Narrow", sans-serif';
      ctx.fillText("7", 420 - rx, ry + 1);
    });
  }

  let ticking = false;
  function update() {
    ticking = false;
    // L'horloge suit les heures des cartes : on interpole entre la carte au-dessus
    // et la carte en dessous du milieu de l'écran.
    const toElapsed = t => { const [hh, mm] = t.split(":").map(Number); return ((hh + mm / 60) - 16 + 24) % 24; };
    const marks = steps.map((s, i) => [s.offsetTop + s.offsetHeight / 2, i === steps.length - 1 ? 24 : toElapsed(s.dataset.time)]);
    const mid = scrollY + innerHeight / 2;
    let elapsed = 0;
    if (mid >= marks[marks.length - 1][0]) elapsed = 24;
    else if (mid > marks[0][0]) {
      let k = 0;
      while (marks[k + 1][0] < mid) k++;
      const [y0, e0] = marks[k], [y1, e1] = marks[k + 1];
      elapsed = e0 + (e1 - e0) * (mid - y0) / (y1 - y0);
    }
    const p = elapsed / 24;
    const h = (16 + elapsed) % 24;                // heure de la journée
    const [top, bottom] = sky(h);
    const n = Math.max(0, Math.min(1, night(h)));
    page.style.setProperty("--sky1", top);
    page.style.setProperty("--sky2", bottom);
    page.style.setProperty("--night", n.toFixed(2));
    // Le soleil se couche à l'ouest (droite) puis se lève à l'est (gauche) ; la lune fait l'inverse
    const sunF = h >= 6 ? (h - 6) / 16 : null;
    if (sunF !== null && sunF <= 1) {
      page.style.setProperty("--x", `${10 + sunF * 80}%`);
      page.style.setProperty("--y", `${70 - Math.sin(sunF * Math.PI) * 55}%`);
    }
    const moonF = h >= 21 ? (h - 21) / 9 : h < 6 ? (h + 3) / 9 : null;
    if (moonF !== null) {
      page.style.setProperty("--mx", `${10 + moonF * 80}%`);
      page.style.setProperty("--my", `${65 - Math.sin(moonF * Math.PI) * 45}%`);
    }
    page.style.setProperty("--carx", `${4 + p * 52}%`);
    const hh = Math.floor(h), mm = Math.floor((h - hh) * 60 / 5) * 5;
    clock.textContent = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
    dayLbl.textContent = (elapsed < 8 ? (fr ? "samedi" : "Saturday") : (fr ? "dimanche" : "Sunday")) + ` · ${fr ? "course" : "race"} ${Math.floor(elapsed)}h${String(Math.floor((elapsed % 1) * 60)).padStart(2, "0")}`;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();
  if (reduce) page.classList.add("reduced");
})();
