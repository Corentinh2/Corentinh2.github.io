/* =========================================================
   Quiz : 12 questions, score animé et confettis
   ========================================================= */
(() => {
  const root = document.querySelector(".quiz");
  if (!root) return;
  const { q: base, t: T, hist = [], tpl = {} } = JSON.parse(document.getElementById("quiz-data").textContent);
  const $ = s => root.querySelector(s);
  const start = $(".quiz-start"), body = $(".quiz-body"), end = $(".quiz-end");
  const qEl = $(".quiz-q"), answers = $(".quiz-answers"), feedback = $(".quiz-feedback"), next = $(".quiz-next");
  let order = [], idx = 0, score = 0, questions = base, level = "easy";

  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
  // Mélange la bonne réponse avec des leurres, renvoie [options, index de la bonne]
  const opts = (good, pool) => {
    const others = shuffle([...new Set(pool)].filter(v => v !== good)).slice(0, 3);
    return [[good, ...others], 0];
  };

  /* ---------- Questions générées à partir de l'historique (1923-2026) ---------- */
  const makes = [...new Set(hist.map(h => h[1]))];
  const winsOf = m => hist.filter(h => h[1] === m);
  const gens = [
    rows => { const h = pick(rows); const [o, g] = opts(h[1], makes); return [fill(tpl.winner, { y: h[0] }), o, g, fill(tpl.wWinner, { y: h[0], m: h[1], car: h[2] })]; },
    rows => {
      // Un pilote qui n'a gagné qu'une fois avec ce constructeur, pour que la réponse soit unique
      const h = pick(rows), d = pick(h[3]);
      if (hist.filter(x => x[1] === h[1] && x[3].includes(d)).length > 1) return null;
      const near = hist.map(x => x[0]).filter(y => Math.abs(y - h[0]) <= 20);
      const [o, g] = opts(h[0], near);
      return [fill(tpl.year, { m: h[1], d }), o.map(String), g, fill(tpl.wYear, { y: h[0], car: h[2] })];
    },
    () => {
      const m = pick(makes.filter(x => winsOf(x).length >= 2)), n = winsOf(m).length;
      const pool = [n + 1, n + 2, n - 1, n + 3, n - 2, n + 4].filter(v => v > 0);
      const [o, g] = opts(n, pool);
      return [fill(tpl.count, { m }), o.map(String), g, fill(tpl.wCount, { m, n, years: winsOf(m).map(x => x[0]).join(", ") })];
    },
    rows => {
      const h = pick(rows), k = Math.floor(Math.random() * h[3].length);
      const [o, g] = opts(h[4][k], hist.flatMap(x => x[4]));
      return [fill(tpl.country, { d: h[3][k], y: h[0] }), o, g, fill(tpl.wCountry, { d: h[3][k], c: h[4][k] })];
    },
  ];
  function generate(n, rows) {
    const out = [], seen = new Set();
    let guard = 0;
    while (out.length < n && guard++ < 500) {
      const q = gens[out.length % gens.length](rows);
      if (q && q[1].length === 4 && !seen.has(q[0])) { seen.add(q[0]); out.push(q); }
    }
    return out;
  }
  root.querySelectorAll(".quiz-level").forEach(b => b.addEventListener("click", () => {
    level = b.dataset.level;
    root.querySelectorAll(".quiz-level").forEach(o => { o.classList.toggle("on", o === b); o.setAttribute("aria-pressed", o === b); });
  }));

  function begin() {
    if (level === "medium" && hist.length) questions = [...shuffle([...base]).slice(0, 6), ...generate(6, hist.filter(h => h[0] >= 1980))];
    else if (level === "expert" && hist.length) questions = generate(12, hist);
    else questions = base;
    order = shuffle(questions.map((_, i) => i));
    idx = 0; score = 0;
    start.hidden = true; end.hidden = true; body.hidden = false;
    show();
  }

  function show() {
    const [text, opts, good] = questions[order[idx]];
    $(".quiz-count").textContent = `${T.question} ${idx + 1}/${questions.length}`;
    $(".quiz-score").textContent = `${score} ★`;
    $(".quiz-progress i").style.width = `${idx / questions.length * 100}%`;
    qEl.textContent = text;
    qEl.classList.remove("enter"); void qEl.offsetWidth; qEl.classList.add("enter");
    feedback.replaceChildren();
    next.hidden = true;
    // Les réponses sont mélangées à chaque fois
    answers.replaceChildren();
    shuffle(opts.map((o, i) => [o, i])).forEach(([o, i]) => {
      const b = document.createElement("button");
      b.textContent = o;
      b.addEventListener("click", () => answer(b, i === good));
      b.dataset.good = i === good;
      answers.append(b);
    });
    answers.querySelector("button").focus({ preventScroll: true });
  }

  function answer(btn, ok) {
    const [, , , why] = questions[order[idx]];
    answers.querySelectorAll("button").forEach(b => {
      b.disabled = true;
      if (b.dataset.good === "true") b.classList.add("ok");
    });
    if (ok) score++; else btn.classList.add("ko");
    const b = document.createElement("b");
    b.className = ok ? "ok" : "ko";
    b.textContent = ok ? T.good : T.bad;
    feedback.replaceChildren(b, ` ${why}`);
    $(".quiz-score").textContent = `${score} ★`;
    next.textContent = idx < questions.length - 1 ? `${T.next} →` : `${T.results} →`;
    next.hidden = false;
    next.focus({ preventScroll: true });
  }

  next.addEventListener("click", () => {
    idx++;
    if (idx < questions.length) show(); else finish();
  });

  function finish() {
    body.hidden = true; end.hidden = false;
    const ratio = score / questions.length;
    const ring = $(".score-ring .ring"), val = $(".score-val");
    ring.style.strokeDashoffset = 327;
    requestAnimationFrame(() => requestAnimationFrame(() => ring.style.strokeDashoffset = 327 * (1 - ratio)));
    // Compteur du score
    const t0 = performance.now();
    const tick = now => {
      const k = Math.min(1, (now - t0) / 1400);
      val.textContent = `${Math.round(score * (1 - Math.pow(1 - k, 3)))}/${questions.length}`;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    $(".quiz-verdict").textContent = T.verdicts[ratio < .4 ? 0 : ratio < .7 ? 1 : ratio < 1 ? 2 : 3];
    if (ratio >= .7 && !matchMedia("(prefers-reduced-motion: reduce)").matches) confetti();
  }

  function confetti() {
    const colors = ["#ffd400", "#ff2b3d", "#3d8bff", "#2fd3a0", "#ffffff"];
    for (let i = 0; i < 80; i++) {
      const c = document.createElement("i");
      c.className = "confetti";
      c.style.left = `${Math.random() * 100}vw`;
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = `${Math.random() * .8}s`;
      c.style.animationDuration = `${2 + Math.random() * 1.5}s`;
      document.body.append(c);
      setTimeout(() => c.remove(), 4500);
    }
  }

  $(".quiz-go").addEventListener("click", begin);
  $(".quiz-restart").addEventListener("click", begin);
})();
