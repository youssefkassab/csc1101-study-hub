const UNITS = [...window.LECTURE_UNITS];
const STORE_KEY = "csc1101-hub-v2";

const state = loadState();
let view = "home";
let currentUnit = UNITS[0].id;
let cardIndex = 0;
let cardFlipped = false;
let quizState = null;
let examMode = null;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY)) || defaultState();
    if (saved.lang !== "ar") saved.lang = "en";
    return saved;
  } catch {
    return defaultState();
  }
}
function arOn() {
  return state.lang === "ar";
}
function arNote() {
  return arOn() ? `<p class="ar-note">الأسئلة والمصطلحات زي الامتحان بالإنجليزي. الشرح بالمصري تحت عشان تفهم.</p>` : "";
}
function arBlock(html) {
  return arOn() && html ? `<section class="ar-explain">${html}</section>` : "";
}
function arMini(text) {
  return arOn() && text ? `<div class="ar-mini">${text}</div>` : "";
}
function defaultState() {
  return { xp: 0, streak: 0, lastDay: "", done: {}, theme: "dark", badges: [], lang: "en" };
}
function save() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
  paintStats();
}
function today() {
  return new Date().toISOString().slice(0, 10);
}
function touchStreak() {
  const d = today();
  if (state.lastDay === d) return;
  const y = new Date();
  y.setDate(y.getDate() - 1);
  const ymd = y.toISOString().slice(0, 10);
  state.streak = state.lastDay === ymd ? state.streak + 1 : 1;
  state.lastDay = d;
  save();
}
function addXp(n, reason) {
  state.xp += n;
  unlockBadges();
  save();
  toast(`+${n} XP · ${reason}`);
}
function unlockBadges() {
  const have = new Set(state.badges);
  const doneCount = UNITS.filter((u) => state.done[u.id]).length;
  if (doneCount >= 1) have.add("First lesson");
  if (doneCount >= 9) have.add("Lecture climber");
  if (doneCount >= UNITS.length) have.add("Course complete");
  if (state.xp >= 200) have.add("XP hunter");
  if (state.streak >= 3) have.add("3-day streak");
  state.badges = [...have];
}
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (el.style.display = "none"), 1800);
}
function unitById(id) {
  return UNITS.find((u) => u.id === id);
}
function progressPct() {
  const doneCount = UNITS.filter((u) => state.done[u.id]).length;
  return Math.round((doneCount / UNITS.length) * 100);
}
function paintStats() {
  document.getElementById("xpPill").textContent = `XP ${state.xp} · Lv ${1 + Math.floor(state.xp / 80)}`;
  document.getElementById("streakPill").textContent = `Streak ${state.streak}`;
  const langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.textContent = arOn() ? "EN" : "عربي";
    langBtn.classList.toggle("on", arOn());
    langBtn.title = arOn() ? "Hide Egyptian Arabic explanations" : "Show Egyptian Arabic explanations";
  }
}
function setTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
}
function navButtons() {
  const lectureNav = document.getElementById("lectureNav");
  lectureNav.innerHTML = "";
  UNITS.forEach((u) => {
    const btn = document.createElement("button");
    btn.className = "unit-btn" + (view === "learn" && currentUnit === u.id ? " active" : "");
    btn.innerHTML = `<span class="dot" style="background:${state.done[u.id] ? "var(--mint)" : "var(--muted)"}"></span><span>${u.title}<small>${u.subtitle}</small></span>`;
    btn.onclick = () => openUnit(u.id);
    lectureNav.appendChild(btn);
  });
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
}

function openUnit(id) {
  currentUnit = id;
  view = "learn";
  render();
  document.getElementById("sidebar").classList.remove("open");
}

function renderHome() {
  const pct = progressPct();
  const next = UNITS.find((u) => !state.done[u.id]) || UNITS[0];
  return `
    <section class="hero">
      <div>
        <div class="kicker">Egyptian Chinese University · CSC1101</div>
        <h2>One hub for the whole course.</h2>
        <p>Lecture chapters, flashcards, quizzes, the midterm, and the 2023/2024 final — written so you can study, play, and check yourself in one place.</p>
        <div class="row">
          <button class="btn primary" onclick="openUnit('${next.id}')">Continue: ${next.title}</button>
          <button class="btn ghost" onclick="go('quiz')">Daily quiz</button>
          <button class="btn coral" onclick="go('play')">Open playground</button>
        </div>
        <div class="badge-row" style="margin-top:16px">${state.badges.map((b) => `<span class="badge">${b}</span>`).join("") || "<span class='muted'>Finish a lesson to earn the first badge.</span>"}</div>
      </div>
      <div class="progress-ring" style="--p:${pct}%"><span>${pct}%<br><small class="muted">complete</small></span></div>
    </section>
    <section class="grid stats">
      <div class="card"><h3>${UNITS.length}</h3><p class="muted">Study units</p></div>
      <div class="card"><h3>${UNITS.reduce((n,u)=>n+u.cards.length,0)}</h3><p class="muted">Flashcards</p></div>
      <div class="card"><h3>${UNITS.reduce((n,u)=>n+u.quiz.length,0)+40}</h3><p class="muted">Practice questions</p></div>
      <div class="card"><h3>${state.xp}</h3><p class="muted">XP earned</p></div>
    </section>
    <h3>Course map</h3>
    <section class="grid units">
      ${UNITS.map((u) => `
        <article class="card unit-card" onclick="openUnit('${u.id}')">
          <div class="kicker">${u.group}</div>
          <h3>${u.title}</h3>
          <p class="muted">${u.subtitle}</p>
          <div class="bar"><i style="width:${state.done[u.id] ? 100 : 8}%"></i></div>
        </article>`).join("")}
    </section>
  `;
}

function renderLearn() {
  const u = unitById(currentUnit);
  const lesson = u.lessons[0];
  return `
    <article class="lesson">
      ${arNote()}
      ${lesson.html}
      ${arBlock(window.LESSON_AR[u.id])}
      <div class="row" style="margin-top:22px">
        <button class="btn primary" onclick="markDone('${u.id}')">${state.done[u.id] ? "Completed" : "Mark complete +20 XP"}</button>
        <button class="btn ghost" onclick="startCards('${u.id}')">Flashcards</button>
        <button class="btn ghost" onclick="startQuiz('${u.id}')">Unit quiz</button>
      </div>
    </article>
  `;
}

function markDone(id) {
  if (!state.done[id]) {
    state.done[id] = true;
    addXp(20, "Lesson complete");
  }
  render();
}

function renderCards() {
  const u = unitById(currentUnit);
  const card = u.cards[cardIndex % u.cards.length];
  return `
    <div class="card">
      <div class="kicker">${u.title}</div>
      <h2>Flashcards</h2>
      <p class="muted">Click the card to flip. ${cardIndex + 1} / ${u.cards.length}</p>
      <div class="row" style="margin:10px 0 16px">
        ${UNITS.map((x) => `<button class="btn ghost" onclick="startCards('${x.id}')">${x.id.toUpperCase()}</button>`).join("")}
      </div>
      <div class="flash-wrap">
        <div class="flash ${cardFlipped ? "flipped" : ""}" onclick="flipCard()">
          <div class="flash-inner">
            <div class="face front">${card[0]}</div>
            <div class="face back">${card[1]}${arMini((window.CARD_AR[u.id] || [])[cardIndex])}</div>
          </div>
        </div>
      </div>
      <div class="row" style="justify-content:center">
        <button class="btn ghost" onclick="moveCard(-1)">Previous</button>
        <button class="btn primary" onclick="moveCard(1)">Next card</button>
      </div>
    </div>
  `;
}
function startCards(id) {
  currentUnit = id;
  cardIndex = 0;
  cardFlipped = false;
  view = "cards";
  render();
}
function flipCard() {
  cardFlipped = !cardFlipped;
  if (cardFlipped) addXp(1, "Card flipped");
  render();
}
function moveCard(step) {
  const u = unitById(currentUnit);
  cardIndex = (cardIndex + step + u.cards.length) % u.cards.length;
  cardFlipped = false;
  render();
}

function allQuizItems(unitId) {
  if (unitId === "mix") return UNITS.flatMap((u) => u.quiz.map((q, qi) => ({ ...q, unit: u.title, unitId: u.id, qi })));
  return unitById(unitId).quiz.map((q, qi) => ({ ...q, unit: unitById(unitId).title, unitId, qi }));
}
function startQuiz(unitId = "mix") {
  const items = shuffle(allQuizItems(unitId)).slice(0, unitId === "mix" ? 10 : 99);
  quizState = { items, i: 0, score: 0, locked: false, picked: null };
  view = "quiz";
  render();
}
function renderQuiz() {
  if (!quizState) {
    return `
      <div class="card">
        <div class="kicker">Quiz arena</div>
        <h2>Pick a battlefield</h2>
        <p class="muted">Mixed mode pulls 10 random questions from the whole course.</p>
        <div class="row">
          <button class="btn primary" onclick="startQuiz('mix')">Mixed 10</button>
          ${UNITS.map((u) => `<button class="btn ghost" onclick="startQuiz('${u.id}')">${u.title}</button>`).join("")}
        </div>
      </div>`;
  }
  if (quizState.i >= quizState.items.length) {
    const pct = Math.round((quizState.score / quizState.items.length) * 100);
    return `<div class="quiz-card"><h2>Score ${quizState.score} / ${quizState.items.length}</h2><p>${pct}% · nice work.</p><button class="btn primary" onclick="quizState=null;render()">Play again</button></div>`;
  }
  const q = quizState.items[quizState.i];
  return `
    <div class="quiz-card">
      <div class="kicker">${q.unit} · ${quizState.i + 1}/${quizState.items.length}</div>
      <h2>${q.q}</h2>
      ${q.choices.map((c, idx) => {
        let cls = "choice";
        if (quizState.locked) {
          if (idx === q.a) cls += " correct";
          else if (idx === quizState.picked) cls += " wrong";
        }
        return `<button class="${cls}" onclick="answerQuiz(${idx})">${c}</button>`;
      }).join("")}
      ${quizState.locked ? `<p class="why">${q.why}</p>${arMini((window.QUIZ_AR[q.unitId] || [])[q.qi])}<button class="btn primary" onclick="nextQuiz()">Next</button>` : ""}
    </div>`;
}
function answerQuiz(idx) {
  if (!quizState || quizState.locked) return;
  quizState.locked = true;
  quizState.picked = idx;
  if (idx === quizState.items[quizState.i].a) {
    quizState.score += 1;
    addXp(8, "Correct answer");
  }
  render();
}
function nextQuiz() {
  quizState.i += 1;
  quizState.locked = false;
  quizState.picked = null;
  if (quizState.i >= quizState.items.length) addXp(15, "Quiz finished");
  render();
}

function renderPlay() {
  return `
    <div class="play-grid">
      <section class="play-card">
        <h3>Number converter</h3>
        <p class="muted">Type a value, pick its base, and watch the other bases update.</p>
        <label>Value</label>
        <input id="numVal" value="42" oninput="convertNow()" />
        <label>Base</label>
        <select id="numBase" onchange="convertNow()">
          <option value="10">Decimal</option>
          <option value="2">Binary</option>
          <option value="8">Octal</option>
          <option value="16">Hex</option>
        </select>
        <div id="numOut" class="remember"></div>
      </section>
      <section class="play-card">
        <h3>Bit lab</h3>
        <p class="muted">Click bits to build a byte. Watch decimal, hex, and the ASCII character.</p>
        <div class="bits" id="bitRow"></div>
        <div id="bitOut" class="callout"></div>
      </section>
      <section class="play-card">
        <h3>Machine cycle stepper</h3>
        <p class="muted">Walk one instruction: add 1 + 2.</p>
        <div class="cycle" id="cycleRow">
          <div>Fetch</div><div>Decode</div><div>Execute</div><div>Store</div>
        </div>
        <p id="cycleText" class="muted">Press next to start.</p>
        <button class="btn primary" onclick="stepCycle()">Next step</button>
      </section>
    </div>
  `;
}

const BITS = [0,0,1,0,1,0,1,0];
function renderBits() {
  const row = document.getElementById("bitRow");
  if (!row) return;
  row.innerHTML = BITS.map((b,i) => `<button class="bit ${b?"on":""}" onclick="toggleBit(${i})">${b}</button>`).join("");
  const value = BITS.reduce((n,b) => n*2 + b, 0);
  const ch = value >= 32 && value <= 126 ? String.fromCharCode(value) : "non-printable";
  document.getElementById("bitOut").innerHTML = `Decimal <b>${value}</b> · Hex <b>${value.toString(16).toUpperCase()}</b> · ASCII <b>${ch}</b>`;
}
function toggleBit(i) {
  BITS[i] = BITS[i] ? 0 : 1;
  renderBits();
}
function convertNow() {
  const raw = (document.getElementById("numVal")?.value || "").trim();
  const base = Number(document.getElementById("numBase")?.value || 10);
  const out = document.getElementById("numOut");
  if (!out) return;
  const n = parseInt(raw, base);
  if (!raw || Number.isNaN(n)) {
    out.textContent = "Enter a valid number for that base.";
    return;
  }
  out.innerHTML = `Decimal <b>${n}</b><br>Binary <b>${n.toString(2)}</b><br>Octal <b>${n.toString(8)}</b><br>Hex <b>${n.toString(16).toUpperCase()}</b>`;
}
let cycleStep = -1;
const cycleLines = [
  "Fetch: the control unit gets the add instruction from memory.",
  "Decode: the instruction is translated into signals the computer can execute.",
  "Execute: the ALU adds 1 + 2 and gets 3.",
  "Store: the result 3 is written back so it can be shown or saved."
];
function stepCycle() {
  cycleStep = (cycleStep + 1) % 4;
  document.querySelectorAll("#cycleRow div").forEach((el, i) => el.classList.toggle("active", i === cycleStep));
  document.getElementById("cycleText").textContent = cycleLines[cycleStep];
}
function renderExams() {
  if (!examMode) {
    return `
      <div class="card">
        <div class="kicker">Exam room</div>
        <h2>Practice like it counts</h2>
        <p class="muted">Midterm uses the Fall 2026 model. Final uses the 2023/2024 paper with reasoned answers from the slides.</p>
        <div class="row">
          <button class="btn primary" onclick="startExam('mid')">Start midterm</button>
          <button class="btn coral" onclick="startExam('final')">Start final</button>
        </div>
      </div>`;
  }
  return renderExamPaper();
}
function startExam(kind) {
  examMode = { kind, answers: {}, submitted: false };
  view = "exams";
  render();
}
function renderExamPaper() {
  if (examMode.kind === "mid") {
    const m = window.MIDTERM;
    return `
      <div class="lesson">
        ${arNote()}
        <div class="kicker">${m.title}</div>
        <h2>Midterm practice</h2>
        <p class="muted">${m.note}</p>
        <h3>Q1 Choose the correct answer</h3>
        ${m.mcq.map((q,i) => examMcq("m"+i, q, i)).join("")}
        <h3>Q2 True / False</h3>
        ${m.tf.map((q,i) => examTf("t"+i, q.q)).join("")}
        <h3>Q3 Essays</h3>
        ${m.essays.map((e,i) => `<div class="callout"><b>${e.q}</b><p>${examMode.submitted ? e.a : "Write your answer on paper, then submit to compare with the model."}</p>${examMode.submitted ? arMini(window.EXAM_WHY_AR.midEssay[i]) : ""}</div>`).join("")}
        ${examFooter()}
      </div>`;
  }
  const f = window.FINAL;
  return `
      <div class="lesson">
      ${arNote()}
      <div class="kicker">${f.title}</div>
      <h2>Final practice</h2>
      <p class="muted">${f.note}</p>
      <h3>True / False · 30 marks</h3>
      ${f.tf.map((q,i) => examTf("f"+i, q[0])).join("")}
      <h3>Choose the correct answer · 30 marks</h3>
      ${f.mcq.map((q,i) => examMcq("c"+i, q, i)).join("")}
      ${examFooter()}
    </div>`;
}
function examMcq(id, q, i) {
  const ar = examMode.kind === "mid" ? window.EXAM_WHY_AR.midMcq[i] : window.EXAM_WHY_AR.finalMcq[i];
  return `<div class="quiz-card" style="margin:12px 0"><b>${q.q}</b>${q.choices.map((c, idx) => {
    let cls = "choice";
    if (examMode.submitted) {
      if (idx === q.a) cls += " correct";
      else if (examMode.answers[id] === idx) cls += " wrong";
    } else if (examMode.answers[id] === idx) cls += " correct";
    return `<button class="${cls}" onclick="pickExam('${id}', ${idx})">${c}</button>`;
  }).join("")}${examMode.submitted ? `<p class="why">${q.why}</p>${arMini(ar)}` : ""}</div>`;
}
function examTf(id, q) {
  const picked = examMode.answers[id];
  const correct = examMode.kind === "mid"
    ? window.MIDTERM.tf[Number(id.slice(1))].a
    : window.FINAL.tf[Number(id.slice(1))][1];
  const cls = (val) => {
    let c = "choice";
    if (examMode.submitted) {
      if (val === correct) c += " correct";
      else if (picked === val) c += " wrong";
    } else if (picked === val) c += " correct";
    return c;
  };
  return `<div class="quiz-card" style="margin:12px 0"><b>${q}</b>
    <button class="${cls(true)}" onclick="pickExam('${id}', true)">True</button>
    <button class="${cls(false)}" onclick="pickExam('${id}', false)">False</button>
    ${examMode.submitted ? `<p class="why">${tfWhy(id)}</p>${arMini(examMode.kind === "mid" ? window.EXAM_WHY_AR.midTf[Number(id.slice(1))] : window.EXAM_WHY_AR.finalTf[Number(id.slice(1))])}` : ""}
  </div>`;
}
function tfWhy(id) {
  if (examMode.kind === "mid") {
    const i = Number(id.slice(1));
    const item = window.MIDTERM.tf[i];
    return `${item.a ? "True" : "False"} · ${item.why}`;
  }
  const i = Number(id.slice(1));
  const item = window.FINAL.tf[i];
  return `${item[1] ? "True" : "False"} · ${item[2]}`;
}
function pickExam(id, val) {
  if (examMode.submitted) return;
  examMode.answers[id] = val;
  render();
}
function examFooter() {
  if (!examMode.submitted) return `<button class="btn primary" onclick="submitExam()">Submit and grade</button>`;
  return `<div class="remember"><b>Score: ${gradeExam()}</b></div><button class="btn ghost" onclick="examMode=null;render()">Back to exam room</button>`;
}
function submitExam() {
  examMode.submitted = true;
  addXp(25, "Exam submitted");
  render();
}
function gradeExam() {
  let score = 0, total = 0;
  if (examMode.kind === "mid") {
    window.MIDTERM.mcq.forEach((q,i) => { total++; if (examMode.answers["m"+i] === q.a) score++; });
    window.MIDTERM.tf.forEach((q,i) => { total++; if (examMode.answers["t"+i] === q.a) score++; });
  } else {
    window.FINAL.tf.forEach((q,i) => { total++; if (examMode.answers["f"+i] === q[1]) score++; });
    window.FINAL.mcq.forEach((q,i) => { total++; if (examMode.answers["c"+i] === q.a) score++; });
  }
  return `${score} / ${total}`;
}

function renderGlossary() {
  return `
    <div class="lesson">
      <div class="kicker">Quick recall</div>
      <h2>Glossary</h2>
      ${arNote()}
      <table>${window.GLOSSARY.map((g) => `<tr><th>${g[0]}</th><td>${g[1]}${arMini(window.GLOSSARY_AR[g[0]])}</td></tr>`).join("")}</table>
    </div>`;
}

function renderSearch(q) {
  const query = q.trim().toLowerCase();
  if (!query) return renderHome();
  const hits = [];
  UNITS.forEach((u) => {
    const blob = (u.title + " " + u.subtitle + " " + u.lessons[0].html).toLowerCase();
    if (blob.includes(query)) hits.push({ id: u.id, title: u.title, blurb: u.subtitle });
    u.cards.forEach((c) => {
      if ((c[0] + c[1]).toLowerCase().includes(query)) hits.push({ id: u.id, title: c[0], blurb: c[1] });
    });
  });
  window.GLOSSARY.forEach((g) => {
    if ((g[0] + g[1]).toLowerCase().includes(query)) hits.push({ id: "glossary", title: g[0], blurb: g[1] });
  });
  return `
    <div class="card">
      <h2>Search results</h2>
      <p class="muted">${hits.length} hits for “${q}”</p>
      ${hits.slice(0, 40).map((h) => `<button class="search-hit" onclick="${h.id === "glossary" ? "go('glossary')" : `openUnit('${h.id}')`}"><b>${h.title}</b><div class="muted">${h.blurb}</div></button>`).join("") || "<p>No matches. Try CPU, RAID, cache, or binary.</p>"}
    </div>`;
}

function go(next) {
  view = next;
  if (next !== "quiz") quizState = quizState && next === "quiz" ? quizState : quizState;
  if (next !== "exams") examMode = next === "exams" ? examMode : examMode;
  render();
  document.getElementById("sidebar").classList.remove("open");
}

function render() {
  navButtons();
  paintStats();
  const app = document.getElementById("app");
  const q = document.getElementById("searchInput").value;
  if (q.trim()) {
    app.innerHTML = renderSearch(q);
    return;
  }
  const map = { home: renderHome, learn: renderLearn, cards: renderCards, quiz: renderQuiz, play: renderPlay, exams: renderExams, glossary: renderGlossary };
  app.innerHTML = (map[view] || renderHome)();
  if (view === "play") {
    convertNow();
    renderBits();
  }
}

function shuffle(arr) {
  return arr.map((x) => [Math.random(), x]).sort((a,b) => a[0]-b[0]).map((x) => x[1]);
}

document.querySelectorAll(".nav-btn").forEach((b) => b.onclick = () => go(b.dataset.view));
document.getElementById("themeBtn").onclick = () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  setTheme();
  save();
};
document.getElementById("langBtn").onclick = () => {
  state.lang = arOn() ? "en" : "ar";
  save();
  render();
};
document.getElementById("menuToggle").onclick = () => document.getElementById("sidebar").classList.toggle("open");
document.getElementById("searchInput").addEventListener("input", () => {
  view = "home";
  render();
});

setTheme();
touchStreak();
render();
window.openUnit = openUnit;
window.go = go;
window.markDone = markDone;
window.startCards = startCards;
window.flipCard = flipCard;
window.moveCard = moveCard;
window.startQuiz = startQuiz;
window.answerQuiz = answerQuiz;
window.nextQuiz = nextQuiz;
window.convertNow = convertNow;
window.toggleBit = toggleBit;
window.stepCycle = stepCycle;
window.startExam = startExam;
window.pickExam = pickExam;
window.submitExam = submitExam;
