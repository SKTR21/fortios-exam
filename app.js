/* ============ FortiOS 7.6 Exam Simulator — engine ============ */
"use strict";

const LESSONS = {
  1:  "01 · System and Network Settings",
  2:  "02 · Logging and Monitoring",
  3:  "03 · Firewall Policies and NAT",
  4:  "04 · Routing",
  5:  "05 · Firewall Authentication",
  6:  "06 · Fortinet Single Sign-On (FSSO)",
  7:  "07 · Certificate Operations",
  8:  "08 · Antivirus",
  9:  "09 · Web Filtering",
  10: "10 · Intrusion Prevention and Application Control",
  11: "11 · IPsec VPN",
  12: "12 · SD-WAN Configuration and Monitoring",
  13: "13 · High Availability",
  14: "14 · Diagnostics and Troubleshooting",
  15: "15 · FortiGate in the Cloud",
  16: "16 · FortiSASE",
};

const BANK = (window.QB || []).map((q, i) => ({ ...q, id: i }));
const PASS_PCT = 70;

// ---------- state ----------
let session = null; // { mode, questions:[{...q, picked:[], flagged, checked}], idx, startedAt, timeLimitMin, timerId, remainingSec }

// ---------- helpers ----------
const $ = (sel) => document.querySelector(sel);
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const sameSet = (a, b) => a.length === b.length && a.slice().sort().every((v, i) => v === b.slice().sort()[i]);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// allow `code` spans in question/option/explanation text
const fmt = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");

function show(viewId) {
  document.querySelectorAll(".view").forEach((v) => v.classList.add("hidden"));
  $("#" + viewId).classList.remove("hidden");
  window.scrollTo({ top: 0 });
}

// ---------- home ----------
function renderHome() {
  const perLesson = {};
  BANK.forEach((q) => (perLesson[q.lesson] = (perLesson[q.lesson] || 0) + 1));

  $("#bankStats").innerHTML = `
    <span class="stat-chip"><b>${BANK.length}</b> preguntas</span>
    <span class="stat-chip"><b>16</b> lecciones</span>
    <span class="stat-chip"><b>${BANK.filter((q) => q.type === "multi").length}</b> de selección múltiple</span>`;

  $("#lessonPicker").innerHTML = Object.keys(LESSONS)
    .map(
      (n) => `
    <label class="lesson-item">
      <input type="checkbox" value="${n}" checked>
      <span>${LESSONS[n]}</span>
      <span class="count">${perLesson[n] || 0}</span>
    </label>`
    )
    .join("");

  renderHistory();
}

function renderHistory() {
  const hist = JSON.parse(localStorage.getItem("fgt76_history") || "[]");
  if (!hist.length) {
    $("#historyList").innerHTML = `<p class="muted">Aún no hay intentos registrados.</p>`;
    return;
  }
  $("#historyList").innerHTML = hist
    .slice(-10)
    .reverse()
    .map((h) => {
      const cls = h.pct >= PASS_PCT ? "pass" : "fail";
      return `<div class="history-item">
        <span>${h.mode === "exam" ? "📝 Examen" : "📚 Práctica"} · ${h.total} preguntas</span>
        <span class="muted">${h.date}</span>
        <span class="score ${cls}">${h.pct}% (${h.correct}/${h.total})</span>
      </div>`;
    })
    .join("");
}

// ---------- session ----------
function startSession(mode, questions, timeLimitMin) {
  session = {
    mode,
    questions: questions.map((q) => ({ ...q, picked: [], flagged: false, checked: false })),
    idx: 0,
    startedAt: Date.now(),
    timeLimitMin,
    timerId: null,
    remainingSec: timeLimitMin * 60,
  };
  $("#btnCheck").classList.toggle("hidden", mode !== "practice");
  setupTimer();
  buildGrid();
  renderQuestion();
  show("view-quiz");
}

function startExam() {
  const countVal = $("#examCount").value;
  const n = countVal === "all" ? BANK.length : Math.min(parseInt(countVal, 10), BANK.length);
  const qs = shuffle(BANK).slice(0, n);
  startSession("exam", qs, parseInt($("#examTime").value, 10));
}

function startPractice() {
  const picked = [...document.querySelectorAll("#lessonPicker input:checked")].map((i) => parseInt(i.value, 10));
  if (!picked.length) return alert("Selecciona al menos una lección.");
  const qs = shuffle(BANK.filter((q) => picked.includes(q.lesson)));
  if (!qs.length) return alert("No hay preguntas para esas lecciones.");
  startSession("practice", qs, 0);
}

// ---------- timer ----------
function setupTimer() {
  clearInterval(session.timerId);
  const box = $("#timerBox");
  if (!session.timeLimitMin) {
    box.classList.add("hidden");
    return;
  }
  box.classList.remove("hidden");
  box.classList.remove("low");
  const tick = () => {
    const m = Math.floor(session.remainingSec / 60);
    const s = session.remainingSec % 60;
    $("#timerText").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    if (session.remainingSec <= 300) box.classList.add("low");
    if (session.remainingSec <= 0) {
      clearInterval(session.timerId);
      alert("⏱ ¡Se acabó el tiempo! El examen se enviará automáticamente.");
      finish();
      return;
    }
    session.remainingSec--;
  };
  tick();
  session.timerId = setInterval(tick, 1000);
}

function stopTimer() {
  if (session) clearInterval(session.timerId);
  $("#timerBox").classList.add("hidden");
}

// ---------- quiz rendering ----------
function currentQ() {
  return session.questions[session.idx];
}

function renderQuestion() {
  const q = currentQ();
  const total = session.questions.length;
  $("#qProgress").textContent = `Pregunta ${session.idx + 1} / ${total}`;
  $("#qLesson").textContent = LESSONS[q.lesson];
  $("#progressBar").style.width = `${((session.idx + 1) / total) * 100}%`;
  $("#qType").textContent =
    q.type === "multi" ? `Selección múltiple — elige ${q.answer.length} respuestas` : "Selección única";
  $("#qText").innerHTML = fmt(q.q);
  $("#btnFlag").classList.toggle("active", q.flagged);

  const letters = "ABCDEFGH";
  $("#qOptions").innerHTML = q.options
    .map(
      (opt, i) => `
    <div class="option ${q.type === "multi" ? "multi" : ""} ${q.picked.includes(i) ? "selected" : ""}" data-i="${i}">
      <span class="marker">${letters[i]}</span>
      <span>${fmt(opt)}</span>
    </div>`
    )
    .join("");

  $("#qOptions").querySelectorAll(".option").forEach((el) => el.addEventListener("click", () => pick(parseInt(el.dataset.i, 10))));

  const fb = $("#qFeedback");
  fb.classList.add("hidden");
  if (q.checked) showFeedback(q);

  $("#btnPrev").disabled = session.idx === 0;
  $("#btnNext").textContent = session.idx === total - 1 ? "Última pregunta" : "Siguiente →";
  $("#btnNext").disabled = session.idx === total - 1;
  $("#btnCheck").disabled = q.checked;
  updateGrid();
}

function pick(i) {
  const q = currentQ();
  if (q.checked) return;
  if (q.type === "multi") {
    q.picked = q.picked.includes(i) ? q.picked.filter((x) => x !== i) : [...q.picked, i];
  } else {
    q.picked = [i];
  }
  renderQuestion();
}

function showFeedback(q) {
  // lock and paint options
  $("#qOptions").querySelectorAll(".option").forEach((el) => {
    const i = parseInt(el.dataset.i, 10);
    el.classList.add("locked");
    el.classList.remove("selected");
    if (q.answer.includes(i)) el.classList.add("correct");
    else if (q.picked.includes(i)) el.classList.add("wrong");
  });
  const good = sameSet(q.picked, q.answer);
  const fb = $("#qFeedback");
  fb.classList.remove("hidden", "good", "bad");
  fb.classList.add(good ? "good" : "bad");
  fb.innerHTML = `<div class="fb-title">${good ? "✅ ¡Correcto!" : "❌ Incorrecto"}</div><div>${fmt(q.explain)}</div>`;
  $("#btnCheck").disabled = true;
}

function checkCurrent() {
  const q = currentQ();
  if (!q.picked.length) return alert("Selecciona una respuesta primero.");
  if (q.type === "multi" && q.picked.length !== q.answer.length)
    return alert(`Esta pregunta requiere ${q.answer.length} respuestas.`);
  q.checked = true;
  renderQuestion();
}

function toggleFlag() {
  const q = currentQ();
  q.flagged = !q.flagged;
  $("#btnFlag").classList.toggle("active", q.flagged);
  updateGrid();
}

function nav(delta) {
  const next = session.idx + delta;
  if (next < 0 || next >= session.questions.length) return;
  session.idx = next;
  renderQuestion();
}

// ---------- grid ----------
function buildGrid() {
  $("#qGrid").innerHTML = session.questions
    .map((_, i) => `<div class="qcell" data-i="${i}">${i + 1}</div>`)
    .join("");
  $("#qGrid").querySelectorAll(".qcell").forEach((el) =>
    el.addEventListener("click", () => {
      session.idx = parseInt(el.dataset.i, 10);
      renderQuestion();
    })
  );
}

function updateGrid() {
  $("#qGrid").querySelectorAll(".qcell").forEach((el, i) => {
    const q = session.questions[i];
    el.classList.toggle("answered", q.picked.length > 0);
    el.classList.toggle("flagged", q.flagged);
    el.classList.toggle("current", i === session.idx);
  });
}

// ---------- results ----------
function finish() {
  const unanswered = session.questions.filter((q) => !q.picked.length).length;
  if (session.remainingSec > 0 || !session.timeLimitMin) {
    const msg = unanswered
      ? `Tienes ${unanswered} pregunta(s) sin responder. ¿Finalizar de todas formas?`
      : "¿Finalizar y ver resultados?";
    if (!confirm(msg)) return;
  }
  stopTimer();

  const total = session.questions.length;
  const correct = session.questions.filter((q) => sameSet(q.picked, q.answer)).length;
  const pct = Math.round((correct / total) * 100);

  // save history
  const hist = JSON.parse(localStorage.getItem("fgt76_history") || "[]");
  hist.push({
    mode: session.mode,
    total,
    correct,
    pct,
    date: new Date().toLocaleString("es", { dateStyle: "short", timeStyle: "short" }),
  });
  localStorage.setItem("fgt76_history", JSON.stringify(hist.slice(-30)));

  // paint results
  $("#scorePct").textContent = pct + "%";
  const arc = $("#scoreArc");
  arc.style.strokeDashoffset = 326.7 * (1 - pct / 100);
  arc.style.stroke = pct >= PASS_PCT ? "var(--ok)" : "var(--bad)";
  $("#scoreDetail").textContent = `${correct} correctas de ${total} · ${unanswered} sin responder`;
  const verdict = $("#scoreVerdict");
  verdict.textContent =
    pct >= PASS_PCT ? "✅ ¡Aprobado! (referencia: ≥70%)" : "❌ No aprobado (referencia: ≥70%) — sigue practicando";
  verdict.className = "score-verdict " + (pct >= PASS_PCT ? "pass" : "fail");

  // per-lesson breakdown
  const by = {};
  session.questions.forEach((q) => {
    by[q.lesson] = by[q.lesson] || { ok: 0, n: 0 };
    by[q.lesson].n++;
    if (sameSet(q.picked, q.answer)) by[q.lesson].ok++;
  });
  $("#lessonBreakdown").innerHTML = Object.keys(by)
    .sort((a, b) => a - b)
    .map((l) => {
      const { ok, n } = by[l];
      const p = Math.round((ok / n) * 100);
      const cls = p >= 80 ? "" : p >= 50 ? "mid" : "low";
      return `<div class="bd-row">
        <span>${LESSONS[l]}</span>
        <div class="bd-bar-track"><div class="bd-bar ${cls}" style="width:${p}%"></div></div>
        <span class="bd-score">${ok}/${n}</span>
      </div>`;
    })
    .join("");

  show("view-results");
}

// ---------- review ----------
function renderReview(onlyWrong) {
  const letters = "ABCDEFGH";
  const items = session.questions.filter((q) => !onlyWrong || !sameSet(q.picked, q.answer));
  $("#reviewList").innerHTML = items
    .map((q, idx) => {
      const good = sameSet(q.picked, q.answer);
      const skipped = !q.picked.length;
      const badge = skipped
        ? `<span class="rv-badge skip">Sin responder</span>`
        : good
        ? `<span class="rv-badge ok">Correcta</span>`
        : `<span class="rv-badge bad">Incorrecta</span>`;
      return `<div class="card review-item">
        <div class="rv-meta">${badge}<span class="rv-badge lesson">${LESSONS[q.lesson]}</span></div>
        <p class="qtext">${idx + 1}. ${fmt(q.q)}</p>
        <div class="options">
          ${q.options
            .map((opt, i) => {
              let cls = "";
              if (q.answer.includes(i)) cls = "correct";
              else if (q.picked.includes(i)) cls = "wrong";
              return `<div class="option ${cls}"><span class="marker">${letters[i]}</span><span>${fmt(opt)}</span></div>`;
            })
            .join("")}
        </div>
        <div class="feedback ${good ? "good" : "bad"}"><div class="fb-title">Explicación</div><div>${fmt(q.explain)}</div></div>
      </div>`;
    })
    .join("");
  if (!items.length) $("#reviewList").innerHTML = `<div class="card"><p>🎉 ¡No hay preguntas incorrectas!</p></div>`;
  show("view-review");
}

// ---------- theme ----------
function initTheme() {
  const saved = localStorage.getItem("fgt76_theme");
  const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

// ---------- wire up ----------
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderHome();

  $("#btnStartExam").addEventListener("click", startExam);
  $("#btnStartPractice").addEventListener("click", startPractice);
  $("#btnAllLessons").addEventListener("click", () =>
    document.querySelectorAll("#lessonPicker input").forEach((i) => (i.checked = true))
  );
  $("#btnNoLessons").addEventListener("click", () =>
    document.querySelectorAll("#lessonPicker input").forEach((i) => (i.checked = false))
  );

  $("#btnPrev").addEventListener("click", () => nav(-1));
  $("#btnNext").addEventListener("click", () => nav(1));
  $("#btnCheck").addEventListener("click", checkCurrent);
  $("#btnFlag").addEventListener("click", toggleFlag);
  $("#btnFinish").addEventListener("click", finish);

  $("#btnReview").addEventListener("click", () => renderReview(false));
  $("#btnReviewWrong").addEventListener("click", () => renderReview(true));
  $("#btnBackResults").addEventListener("click", () => show("view-results"));
  $("#btnHome").addEventListener("click", () => {
    renderHome();
    show("view-home");
  });
  $("#brandHome").addEventListener("click", () => {
    if (session && !confirm("¿Salir de la sesión actual? Se perderá el progreso.")) return;
    stopTimer();
    session = null;
    renderHome();
    show("view-home");
  });

  $("#themeToggle").addEventListener("click", () => {
    const cur = document.documentElement.dataset.theme;
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("fgt76_theme", next);
  });
});
