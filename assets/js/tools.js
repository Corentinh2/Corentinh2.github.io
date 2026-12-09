/* =========================================================
   Petits outils : onglets (Résultats), liste à cocher (Venir),
   recherche du lexique
   ========================================================= */
(() => {
  /* ---------- Onglets ---------- */
  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
  const select = tab => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls"));
      panel.hidden = !on;
      if (on) { panel.classList.remove("enter"); void panel.offsetWidth; panel.classList.add("enter"); }
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", e => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n); }
    });
  });
  if (tabs.length) select(tabs.find(t => t.getAttribute("aria-selected") === "true") || tabs[0]);

  /* ---------- Liste à cocher, gardée sur l'appareil ---------- */
  const boxes = [...document.querySelectorAll("[data-check]")];
  if (boxes.length) {
    const KEY = "lemans-checklist";
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
    const bar = document.querySelector(".check-progress i");
    const refresh = () => {
      const done = boxes.filter(b => b.checked).length;
      if (bar) bar.style.width = `${done / boxes.length * 100}%`;
      try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(boxes.map(b => [b.dataset.check, b.checked])))); } catch (e) {}
    };
    boxes.forEach(b => { b.checked = !!saved[b.dataset.check]; b.addEventListener("change", refresh); });
    document.querySelector(".check-reset")?.addEventListener("click", () => { boxes.forEach(b => b.checked = false); refresh(); });
    refresh();
  }

  /* ---------- Recherche instantanée dans le lexique ---------- */
  const search = document.querySelector(".gl-search");
  if (search) {
    const items = [...document.querySelectorAll(".gl-item")];
    const letters = [...document.querySelectorAll(".gl-letter")];
    const none = document.querySelector(".gl-none");
    const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    search.addEventListener("input", () => {
      const q = norm(search.value.trim());
      let shown = 0;
      items.forEach(it => {
        const ok = !q || norm(it.textContent).includes(q);
        it.hidden = !ok;
        if (ok) { shown++; it.classList.add("in"); }
      });
      letters.forEach(l => {
        let n = l.nextElementSibling, any = false;
        while (n && !n.classList.contains("gl-letter")) { if (!n.hidden) any = true; n = n.nextElementSibling; }
        l.hidden = !any;
      });
      none.hidden = shown > 0;
    });
  }

  /* ---------- Tous les vainqueurs : recherche et filtres ---------- */
  const wTable = document.querySelector(".w-table");
  if (wTable) {
    const rows = [...wTable.querySelectorAll("tbody tr")];
    const q = document.querySelector(".w-search"), mk = document.querySelector(".w-make");
    const co = document.querySelector(".w-country"), de = document.querySelector(".w-decade");
    const count = document.querySelector(".w-count"), none = document.querySelector(".w-none");
    const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const apply = () => {
      const text = norm(q.value.trim());
      let n = 0;
      rows.forEach(r => {
        const ok = (!text || norm(r.textContent).includes(text)) && (!mk.value || r.dataset.make === mk.value)
          && (!co.value || r.dataset.cc.split(" ").includes(co.value)) && (!de.value || r.dataset.decade === de.value);
        r.hidden = !ok;
        if (ok) n++;
      });
      count.textContent = (n === 1 ? count.dataset.tpl1 : count.dataset.tpl).replace(/\d+/, n);
      none.hidden = n > 0;
    };
    [q, mk, co, de].forEach(el => el.addEventListener("input", apply));
    document.querySelector(".w-reset").addEventListener("click", () => { q.value = mk.value = co.value = de.value = ""; apply(); });
    // Un clic sur un pilote filtre le tableau sur son nom
    document.querySelectorAll(".drv").forEach(b => b.addEventListener("click", () => {
      q.value = b.dataset.name; mk.value = co.value = de.value = ""; apply();
      wTable.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
  }

  /* ---------- Histoire : un an, un vainqueur ---------- */
  const pk = document.querySelector(".picker");
  if (pk) {
    const { rows, laps } = JSON.parse(document.getElementById("picker-data").textContent);
    const range = pk.querySelector(".pk-range"), card = pk.querySelector(".pk-card");
    const set = (sel, v) => { pk.querySelector(sel).textContent = v; };
    const show = i => {
      i = Math.max(0, Math.min(rows.length - 1, i));
      range.value = i;
      const [y, make, car, lp, km, kmh, drivers] = rows[i];
      set(".pk-year", y); set(".pk-make", make); set(".pk-car", car);
      set(".pk-drivers", drivers.map(([n, cc]) => `${n} (${cc})`).join(" · "));
      set(".pk-dist", `${lp} ${laps} · ${km} km · ${kmh} km/h`);
      card.classList.remove("flip"); void card.offsetWidth; card.classList.add("flip");
    };
    range.addEventListener("input", () => show(+range.value));
    pk.querySelector(".pk-prev").addEventListener("click", () => show(+range.value - 1));
    pk.querySelector(".pk-next").addEventListener("click", () => show(+range.value + 1));
    show(+range.value);
  }
})();
