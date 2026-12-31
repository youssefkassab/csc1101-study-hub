const UNITS = [...window.LECTURE_UNITS];
const BANK = [...(window.QUESTION_BANK || [])];
const COMPLETIONS = [...(window.QB_COMPLETIONS || [])];
const PROJECT_CATALOG = [...(window.PROJECT_CATALOG || [])];
const WEIRD_WORDS = [...(window.WEIRD_WORDS || [])];
const STORE_KEY = "csc1101-hub-v3";

const EXAM_CHAPTERS = {
  final25: {
    tf: ["ch11","ch9","ch7","ch4","ch1","ch4","ch7","ch5","ch6","ch7","ch9","ch4","ch3"],
    mcq: ["ch11","ch11","ch7","ch9","ch6","ch4","ch3","ch4","ch3","ch5","ch11","ch9","ch2"]
  },
  final24: {
    tf: ["ch7","ch7","ch9","ch9","ch9","ch7","ch6","ch6","ch4","ch2","ch4","ch7","ch6","ch4","ch4","ch11","ch11","ch11","ch9","ch9","ch9","ch11","ch11","ch11","ch11","ch11","ch7","ch7","ch6","ch4"],
    mcq: ["ch9","ch9","ch4","ch9","ch9","ch9","ch7","ch7","ch7","ch4","ch5","ch2","ch11","ch6","ch6","ch6","ch7","ch6","ch11","ch11","ch11","ch9","ch7","ch7","ch6","ch6","ch7","ch7","ch7","ch6"]
  },
  midterm: {
    mcq: ["ch4","ch2","ch4","ch4","ch4","ch7","ch5","ch4","ch5","ch6"],
    tf: ["ch3","ch9","ch6","ch4","ch5"]
  },
  mock: {
    mcq: ["ch5","ch5","ch6","ch6","ch7","ch7","ch9","ch9","ch11","ch11"],
    tf: ["ch5","ch5","ch6","ch6","ch7","ch7","ch9","ch9","ch11","ch11"]
  }
};

const state = loadState();
let view = "home";
let currentUnit = UNITS[0].id;
let cardIndex = 0;
let cardFlipped = false;
let quizState = null;
let quizFilter = { source: "all", type: "all" };
let compareFilter = "all";
let essayFilter = "all";
let compFilter = "all";
let compShown = {};
let projFilter = "all";
let weirdFilter = { cat: "all", ch: "all", hideKnown: false };
let mistakeFilter = "all";
let examMode = null;
let cycleMode = "machine";

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY)) || JSON.parse(localStorage.getItem("csc1101-hub-v2")) || defaultState();
    if (saved.lang !== "ar") saved.lang = "en";
    if (!Array.isArray(saved.mistakes)) saved.mistakes = [];
    if (!saved.knownWeird || typeof saved.knownWeird !== "object") saved.knownWeird = {};
    return saved;
  } catch {
    return defaultState();
  }
}
function arOn() {
  return state.lang === "ar";
}
function arNote() {
  return arOn() ? `<p class="ar-note">الأسئلة والمصطلحات زي الامتحان بالإنجليزي. الشرح بالمصري تحت عشان تفهم وتثبت المعلومة.</p>` : "";
}
function arBlock(html) {
  return arOn() && html ? `<section class="ar-explain">${html}</section>` : "";
}
function arMini(text) {
  return arOn() && text ? `<div class="ar-mini">${text}</div>` : "";
}
function defaultState() {
  return { xp: 0, streak: 0, lastDay: "", done: {}, theme: "dark", badges: [], lang: "en", mistakes: [], knownWeird: {} };
}
function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {}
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
  if (doneCount >= 1) have.add("First chapter");
  if (doneCount >= 5) have.add("Halfway there");
  if (doneCount >= UNITS.length) have.add("Curriculum complete");
  if (state.xp >= 200) have.add("XP hunter");
  if (state.streak >= 3) have.add("3-day streak");
  state.badges = [...have];
}
function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (el.style.display = "none"), 2000);
}
function unitById(id) {
  return UNITS.find((u) => u.id === id) || UNITS[0];
}
function progressPct() {
  const doneCount = UNITS.filter((u) => state.done[u.id]).length;
  return Math.round((doneCount / UNITS.length) * 100);
}
function paintStats() {
  const xpEl = document.getElementById("xpPill");
  if (xpEl) xpEl.textContent = `XP ${state.xp} · Lv ${1 + Math.floor(state.xp / 80)}`;
  const stEl = document.getElementById("streakPill");
  if (stEl) stEl.textContent = `Streak ${state.streak}`;
  const langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.textContent = arOn() ? "EN" : "عربي";
    langBtn.classList.toggle("on", arOn());
    langBtn.title = arOn() ? "Hide Egyptian Arabic explanations" : "Show Egyptian Arabic explanations";
  }
  const badge = document.getElementById("mistakeBadge");
  if (badge) {
    const n = state.mistakes.length;
    badge.textContent = String(n);
    badge.style.display = n > 0 ? "inline-block" : "none";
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

function normKey(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 120);
}
function recordMistake(entry) {
  const key = entry.key || normKey(entry.q);
  const existing = state.mistakes.find((m) => m.key === key);
  if (existing) {
    existing.count = (existing.count || 1) + 1;
    existing.pickedText = entry.pickedText;
    existing.at = new Date().toISOString();
    if (entry.whyAr && !existing.whyAr) existing.whyAr = entry.whyAr;
  } else {
    state.mistakes.unshift({
      key,
      q: entry.q,
      pickedText: entry.pickedText,
      correctText: entry.correctText,
      why: entry.why || "",
      whyAr: entry.whyAr || "",
      source: entry.source || "Exam",
      ch: entry.ch || "ch1",
      type: entry.type || "mcq",
      choices: entry.choices || ["True", "False"],
      a: entry.a,
      count: 1,
      at: new Date().toISOString()
    });
  }
  save();
}
function removeMistake(key) {
  state.mistakes = state.mistakes.filter((m) => m.key !== key);
  save();
  toast("Marked fixed ✓");
  render();
}
function clearAllMistakes() {
  state.mistakes = [];
  save();
  toast("Mistake log cleared");
  render();
}

function openUnit(id) {
  currentUnit = id;
  view = "learn";
  render();
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function priorityClass(p) {
  if (p === "High Priority") return "high";
  if (p === "Core Exam") return "core";
  return "base";
}

function renderHome() {
  const pct = progressPct();
  const next = UNITS.find((u) => !state.done[u.id]) || UNITS[0];
  const officialQbCount = BANK.filter((q) => q.source === "Official QB").length;
  const examCount = Object.keys(window.EXAMS).length;
  const examQCount = Object.values(window.EXAMS).reduce((n, ex) => n + (ex.tf?.length || 0) + (ex.mcq?.length || 0), 0);
  const mistakeCount = state.mistakes.length;

  const highUnits = UNITS.filter((u) => u.priority === "High Priority");
  const coreUnits = UNITS.filter((u) => u.priority === "Core Exam");
  const baseUnits = UNITS.filter((u) => u.priority === "Foundation");

  const unitCardHtml = (u) => {
    const qCount = BANK.filter((q) => q.unitId === u.id).length;
    const qbCount = BANK.filter((q) => q.unitId === u.id && q.source === "Official QB").length;
    const compCount = COMPLETIONS.filter((c) => c.unitId === u.id).length;
    const mCount = state.mistakes.filter((m) => m.ch === u.id).length;
    return `
      <article class="card unit-card" onclick="openUnit('${u.id}')">
        <span class="priority-pill ${priorityClass(u.priority)}">${u.priority}</span>${qbCount ? `<span class="etag qb">${qbCount + compCount} Assignment Qs</span>` : ""}${mCount ? `<span class="etag f25">${mCount} mistake${mCount > 1 ? "s" : ""}</span>` : ""}
        <h3>${u.title}</h3>
        <p class="muted">${u.subtitle}</p>
        <p class="muted" style="font-size:12px;margin:8px 0 0">${u.cards.length} cards · ${qCount} questions · ${(u.essays||[]).length} essays</p>
        <div class="bar"><i style="width:${state.done[u.id] ? 100 : 8}%"></i></div>
      </article>`;
  };

  return `
    <section class="hero">
      <div>
        <div class="kicker">Egyptian Chinese University · CSC1101 · Exact Curriculum (Ch 1–7, 9, 11)</div>
        <h2>Fast revision: weird words, instant-check exams &amp; mistake tracker.</h2>
        <p>Don't re-read the whole book — drill the <b>${WEIRD_WORDS.length} Weird &amp; Unusual Words</b>, solve exams with <b>instant auto-correction</b>, and automatically log every mistake into your <b>Revision Notebook</b>.</p>
        <div class="row">
          <button class="btn primary" onclick="go('weird')">Weird Words (${WEIRD_WORDS.length})</button>
          <button class="btn coral" onclick="startExam('final25')">Final 2025 (Instant Check)</button>
          <button class="btn gold" onclick="go('assign')">Assignments &amp; Project</button>
          <button class="btn ghost" onclick="go('mistakes')">My Mistakes (${mistakeCount})</button>
        </div>
        <div class="badge-row" style="margin-top:16px">${state.badges.map((b) => `<span class="badge">${b}</span>`).join("") || "<span class='muted'>Mark a chapter complete to earn your first badge.</span>"}</div>
      </div>
      <div class="progress-ring" style="--p:${pct}%"><span>${pct}%<br><small class="muted">complete</small></span></div>
    </section>

    <section class="grid stats">
      <div class="card" style="cursor:pointer" onclick="go('weird')"><h3>${WEIRD_WORDS.length}</h3><p class="muted">Weird &amp; unusual words</p></div>
      <div class="card" style="cursor:pointer" onclick="go('mistakes')"><h3>${mistakeCount}</h3><p class="muted">Logged mistakes to revise</p></div>
      <div class="card" style="cursor:pointer" onclick="go('assign')"><h3>${officialQbCount + COMPLETIONS.length}</h3><p class="muted">Official Assignment / QB Qs</p></div>
      <div class="card" style="cursor:pointer" onclick="go('exams')"><h3>${examCount} · ${examQCount} Qs</h3><p class="muted">Instant-check past exams</p></div>
    </section>

    <div class="card" style="margin-bottom:20px;border-color:rgba(255,200,87,0.38);background:linear-gradient(135deg, rgba(255,200,87,0.09), rgba(62,224,176,0.06))">
      <div class="row" style="justify-content:space-between">
        <div>
          <span class="etag qb" style="margin:0 0 6px">HIGH WEIGHT · ASSIGNMENTS &amp; PROJECT</span>
          <h3 style="margin:4px 0">Official Question Bank Sheets + 20-Mark Python Project</h3>
          <p class="muted" style="margin:0">Mixed quizzes weight Official Assignment questions <b>3× higher</b>. Every wrong answer in Exams or Question Bank is saved automatically to <b>My Mistakes</b>.</p>
        </div>
        <div class="row">
          <button class="btn gold" onclick="drillOfficialQB('mix25')">Official QB Drill (×3)</button>
          <button class="btn ghost" onclick="openUnit('${next.id}')">Next: ${next.title}</button>
        </div>
      </div>
    </div>

    <div class="section-head">
      <h3>1. Highest-Weight Final Chapters (Start Here Before Finals!)</h3>
      <span class="muted">Heaviest share of Final 2024 &amp; Final 2025</span>
    </div>
    <section class="grid units">${highUnits.map(unitCardHtml).join("")}</section>

    <div class="section-head">
      <h3>2. Core Hardware, Input/Output &amp; Storage</h3>
      <span class="muted">Machine cycle, memory, I/O, SSD, cloud storage</span>
    </div>
    <section class="grid units">${coreUnits.map(unitCardHtml).join("")}</section>

    <div class="section-head">
      <h3>3. Foundations (Midterm Core + Official Question Banks)</h3>
      <span class="muted">Computer basics, Internet/Web, Application software</span>
    </div>
    <section class="grid units">${baseUnits.map(unitCardHtml).join("")}</section>
  `;
}

// === WEIRD & UNUSUAL WORDS VIEW ===
function setWeirdCat(cat) {
  weirdFilter.cat = cat;
  render();
}
function setWeirdCh(ch) {
  weirdFilter.ch = ch;
  render();
}
function toggleHideKnownWeird() {
  weirdFilter.hideKnown = !weirdFilter.hideKnown;
  render();
}
function toggleWeirdKnown(id) {
  state.knownWeird[id] = !state.knownWeird[id];
  if (state.knownWeird[id]) addXp(2, "Weird word mastered");
  else save();
  render();
}
function resetWeirdKnown() {
  state.knownWeird = {};
  save();
  toast("Reset all weird words");
  render();
}

function renderWeird() {
  const knownCount = WEIRD_WORDS.filter((w) => state.knownWeird[w.id]).length;
  const list = WEIRD_WORDS.filter((w) => {
    if (weirdFilter.cat !== "all" && w.cat !== weirdFilter.cat) return false;
    if (weirdFilter.ch !== "all" && w.ch !== weirdFilter.ch) return false;
    if (weirdFilter.hideKnown && state.knownWeird[w.id]) return false;
    return true;
  });

  const cats = [
    ["all", `All (${WEIRD_WORDS.length})`],
    ["weird", `Weird / Odd Terms (${WEIRD_WORDS.filter((w) => w.cat === "weird").length})`],
    ["acronym", `Weird Acronyms (${WEIRD_WORDS.filter((w) => w.cat === "acronym").length})`],
    ["swap", `Easily-Swapped Pairs (${WEIRD_WORDS.filter((w) => w.cat === "swap").length})`],
    ["number", `Odd Numbers & Dates (${WEIRD_WORDS.filter((w) => w.cat === "number").length})`]
  ];

  return `
    <div class="lesson">
      ${arNote()}
      <div class="row" style="justify-content:space-between">
        <div>
          <div class="kicker">Skip Re-Reading Everything · Fast Exam Vocabulary</div>
          <h2>Weird &amp; Unusual Words (${list.length} shown · ${knownCount}/${WEIRD_WORDS.length} mastered)</h2>
        </div>
        <div class="row">
          <button class="btn sm ghost ${weirdFilter.hideKnown ? 'active' : ''}" onclick="toggleHideKnownWeird()">${weirdFilter.hideKnown ? "Showing Unknown Only" : "Hide Mastered"}</button>
          ${knownCount ? `<button class="btn sm ghost" onclick="resetWeirdKnown()">Reset</button>` : ""}
        </div>
      </div>
      <p class="muted">Every strange term, obscure acronym (like <b>SOHO, FTTP, PIM, CMOS, IrDA, MIDI, MICR, RFID, PictBridge, UMD, QBE, OQL, JAD, RFQ/RFP/RFI, VAR, CASE, Rexx, Tcl, WML</b>), and weird exam number collected in one place. Click <b>Got it ✓</b> to cross off words you already know.</p>

      <div class="filter-bar">
        ${cats.map(([k, label]) => `<button class="btn sm ghost ${weirdFilter.cat === k ? 'active' : ''}" onclick="setWeirdCat('${k}')">${label}</button>`).join("")}
      </div>
      <div class="filter-bar" style="margin-top:0">
        <button class="btn sm ghost ${weirdFilter.ch === 'all' ? 'active' : ''}" onclick="setWeirdCh('all')">All Chapters</button>
        ${UNITS.map((u) => {
          const n = WEIRD_WORDS.filter((w) => w.ch === u.id).length;
          return `<button class="btn sm ghost ${weirdFilter.ch === u.id ? 'active' : ''}" onclick="setWeirdCh('${u.id}')">${u.id.toUpperCase()} (${n})</button>`;
        }).join("")}
      </div>

      ${list.length ? `
        <div class="grid two">
          ${list.map((w) => {
            const isKnown = !!state.knownWeird[w.id];
            const tagCls = w.tag.includes("2025") ? "f25" : w.tag.includes("2024") ? "f24" : w.tag.includes("QB") ? "qb" : "mid";
            return `
              <div class="weird-card ${isKnown ? "known" : ""}">
                <div class="row" style="justify-content:space-between">
                  <div>
                    <span class="etag ${tagCls}" style="margin:0 4px 0 0">${w.tag}</span>
                    <button class="btn sm ghost" style="padding:2px 8px;font-size:11px" onclick="openUnit('${w.ch}')">${w.ch.toUpperCase()}</button>
                  </div>
                  <button class="btn sm ${isKnown ? "primary" : "ghost"}" onclick="toggleWeirdKnown('${w.id}')">${isKnown ? "Mastered ✓" : "Got it ✓"}</button>
                </div>
                <div class="weird-word">${w.word}</div>
                ${w.expand ? `<div class="weird-expand">${w.expand}</div>` : ""}
                <p style="margin:6px 0;font-size:14px">${w.meaning}</p>
                <div class="weird-hook"><b>Exam hook:</b> ${w.hook}</div>
                ${arMini(w.ar)}
              </div>`;
          }).join("")}
        </div>
      ` : `<div class="remember"><b>All filtered weird words mastered!</b> Click "Show all" or switch chapter to review more.</div>`}
    </div>
  `;
}

// === MY MISTAKES / REVISION NOTEBOOK VIEW ===
function setMistakeFilter(ch) {
  mistakeFilter = ch;
  render();
}
function buildMistakesReportText() {
  const lines = [
    "CSC1101 — MY MISTAKES & REVISION LIST",
    `Generated: ${new Date().toLocaleString()}`,
    `Total mistakes to revise: ${state.mistakes.length}`,
    ""
  ];
  const byCh = {};
  state.mistakes.forEach((m) => {
    byCh[m.ch] = byCh[m.ch] || [];
    byCh[m.ch].push(m);
  });
  lines.push("CHAPTERS TO REVISE (HIGHEST MISTAKES FIRST):");
  Object.entries(byCh).sort((a, b) => b[1].length - a[1].length).forEach(([ch, arr]) => {
    lines.push(`- ${unitById(ch).title}: ${arr.length} mistake(s)`);
  });
  lines.push("", "DETAILED MISTAKES:");
  state.mistakes.forEach((m, i) => {
    lines.push(
      `${i + 1}. [${m.ch.toUpperCase()} · ${m.source}] ${m.q}`,
      `   ✗ Your answer: ${m.pickedText}`,
      `   ✓ Correct answer: ${m.correctText}`,
      `   → Why: ${m.why}`,
      ""
    );
  });
  return lines.join("\n");
}
function copyMistakes() {
  const txt = buildMistakesReportText();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(() => toast("Revision list copied!")).catch(() => toast("Could not copy"));
  } else {
    toast("Use Download .txt to save your list");
  }
}
function downloadMistakes() {
  const txt = buildMistakesReportText();
  const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "CSC1101-my-mistakes.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("Downloaded CSC1101-my-mistakes.txt");
}
function retryMistakesQuiz() {
  if (!state.mistakes.length) return;
  const items = shuffle(state.mistakes).map((m) => ({
    unitId: m.ch,
    unit: unitById(m.ch).title,
    type: m.type || "mcq",
    source: `Mistake Retry · ${m.source}`,
    q: m.q,
    choices: m.choices,
    a: m.a,
    why: m.why,
    why_ar: m.whyAr,
    mistakeKey: m.key
  }));
  quizState = { items, i: 0, score: 0, locked: false, picked: null, unitId: "mistakes", isMistakeRetry: true };
  view = "quiz";
  render();
}

function renderMistakes() {
  const all = state.mistakes;
  const byCh = {};
  all.forEach((m) => {
    byCh[m.ch] = (byCh[m.ch] || 0) + 1;
  });
  const sortedCh = Object.entries(byCh).sort((a, b) => b[1] - a[1]);
  const list = mistakeFilter === "all" ? all : all.filter((m) => m.ch === mistakeFilter);

  return `
    <div class="lesson">
      ${arNote()}
      <div class="kicker">Auto-Saved Revision Notebook</div>
      <h2>My Mistakes to Revise (${all.length})</h2>
      <p class="muted">Every wrong answer from <b>Past Exams</b> or <b>Question Bank</b> is written down here automatically so you know exactly what to revise.</p>

      ${all.length ? `
        <div class="card" style="margin:14px 0;border-color:rgba(255,107,129,0.35)">
          <h3 style="margin:0 0 10px">What to Revise First (Chapters Ranked by Your Mistakes)</h3>
          <div class="row">
            ${sortedCh.map(([ch, n]) => `
              <div class="revise-pill">
                <span>${unitById(ch).title} · <b>${n}</b></span>
                <button class="btn sm ghost" style="padding:3px 8px;font-size:11px" onclick="openUnit('${ch}')">Study</button>
              </div>
            `).join("")}
          </div>
          <div class="row" style="margin-top:14px">
            <button class="btn coral" onclick="retryMistakesQuiz()">Retry All My Mistakes (${all.length})</button>
            <button class="btn primary" onclick="downloadMistakes()">Download Revision Sheet (.txt)</button>
            <button class="btn ghost" onclick="copyMistakes()">Copy List</button>
            <button class="btn ghost" onclick="clearAllMistakes()">Clear All</button>
          </div>
        </div>

        <div class="filter-bar">
          <button class="btn sm ghost ${mistakeFilter === 'all' ? 'active' : ''}" onclick="setMistakeFilter('all')">All (${all.length})</button>
          ${sortedCh.map(([ch, n]) => `<button class="btn sm ghost ${mistakeFilter === ch ? 'active' : ''}" onclick="setMistakeFilter('${ch}')">${ch.toUpperCase()} (${n})</button>`).join("")}
        </div>

        ${list.map((m) => `
          <div class="mistake-card">
            <div class="row" style="justify-content:space-between;margin-bottom:6px">
              <div>
                <span class="etag f25" style="margin:0 4px 0 0">${m.source}</span>
                <button class="btn sm ghost" style="padding:2px 8px;font-size:11px" onclick="openUnit('${m.ch}')">${m.ch.toUpperCase()}</button>
                ${m.count > 1 ? `<span class="etag qb">Missed ×${m.count}</span>` : ""}
              </div>
              <button class="btn sm primary" onclick="removeMistake('${m.key.replace(/'/g, "\\'")}')">Mark Fixed ✓</button>
            </div>
            <p style="font-weight:700;margin:6px 0">${m.q}</p>
            <p class="trap-wrong" style="margin:4px 0">✗ You picked: <b>${m.pickedText}</b></p>
            <p class="trap-truth" style="margin:4px 0">✓ Correct answer: <b>${m.correctText}</b></p>
            <p class="why" style="margin:6px 0 0">${m.why}</p>
            ${arMini(m.whyAr)}
          </div>
        `).join("")}
      ` : `
        <div class="remember" style="margin-top:16px">
          <b>No mistakes logged yet!</b>
          <p style="margin:8px 0 12px">Start solving any Past Exam (instant auto-check is ON!) or Question Bank quiz — any question you miss will automatically appear right here with what chapter to revise.</p>
          <div class="row">
            <button class="btn coral" onclick="startExam('final25')">Solve Final 2025</button>
            <button class="btn gold" onclick="drillOfficialQB('mix25')">Official QB Drill</button>
          </div>
        </div>
      `}
    </div>
  `;
}

function renderLearn() {
  const u = unitById(currentUnit);
  const lesson = u.lessons[0];
  const qCount = BANK.filter((q) => q.unitId === u.id).length;
  const essays = u.essays || [];
  return `
    <article class="lesson">
      ${arNote()}
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <span class="priority-pill ${priorityClass(u.priority)}">${u.group}</span>
        <div class="row">
          <button class="btn sm ghost" onclick="setWeirdCh('${u.id}');go('weird')">Weird Words</button>
          <button class="btn sm ghost" onclick="startCards('${u.id}')">Cards (${u.cards.length})</button>
          <button class="btn sm ghost" onclick="startQuiz('${u.id}')">Chapter Quiz (${qCount})</button>
          <button class="btn sm ghost" onclick="openCompareFor('${u.id}')">Comparisons</button>
        </div>
      </div>
      ${lesson.html}

      ${essays.length ? `
        <h3>Chapter Essay Questions &amp; Model Answers</h3>
        ${essays.map((e) => `
          <details class="essay-card">
            <summary>
              <span>${e.q}</span>
              <span class="etag ${e.tag.includes('2025') ? 'f25' : e.tag.includes('Midterm') ? 'mid' : 'qb'}">${e.tag}</span>
            </summary>
            <div class="essay-ans">
              <p>${e.a}</p>
              ${e.keywords ? `<div class="chips">${e.keywords.map((k) => `<span class="chip">✓ ${k}</span>`).join("")}</div>` : ""}
            </div>
          </details>
        `).join("")}
      ` : ""}

      ${arBlock(window.LESSON_AR[u.id])}
      <div class="row" style="margin-top:22px">
        <button class="btn primary" onclick="markDone('${u.id}')">${state.done[u.id] ? "✓ Completed" : "Mark complete +20 XP"}</button>
        <button class="btn ghost" onclick="startCards('${u.id}')">Flashcards (${u.cards.length})</button>
        <button class="btn ghost" onclick="startQuiz('${u.id}')">Chapter Quiz (${qCount})</button>
      </div>
    </article>
  `;
}

function markDone(id) {
  if (!state.done[id]) {
    state.done[id] = true;
    addXp(20, "Chapter complete");
  }
  render();
}

function drillOfficialQB(unitId = "mix") {
  quizFilter = { source: "Official QB", type: "all" };
  startQuiz(unitId);
}
function setCompFilter(ch) {
  compFilter = ch;
  render();
}
function toggleComp(idx) {
  compShown[idx] = !compShown[idx];
  render();
}
function revealAllComp(show) {
  COMPLETIONS.forEach((_, i) => (compShown[i] = show));
  render();
}
function setProjFilter(sec) {
  projFilter = sec;
  render();
}

function renderAssignments() {
  const qbMcq = BANK.filter((q) => q.source === "Official QB" && q.type === "mcq").length;
  const qbTf = BANK.filter((q) => q.source === "Official QB" && q.type === "tf").length;
  const compList = COMPLETIONS.map((c, idx) => ({ ...c, idx })).filter((c) => compFilter === "all" || c.unitId === compFilter);
  const sections = [...new Set(PROJECT_CATALOG.map((p) => p.section))];
  const projList = PROJECT_CATALOG.filter((p) => projFilter === "all" || p.section === projFilter);

  return `
    <div class="lesson">
      ${arNote()}
      <div class="kicker">High-Weight Coursework · Official Question Banks &amp; Python Project Plan</div>
      <h2>Assignments &amp; Project Hub</h2>
      <p class="muted">Your doctor-issued Question Bank sheets (Ch 1–4) and Dr. Hanaa Mortada's 20-mark Python Project Assignment carry heavy course &amp; exam weight. Mixed quizzes automatically weight Official QB / Assignment questions <b>3× higher</b>.</p>

      <div class="grid two" style="margin:18px 0">
        <div class="card" style="border-color:rgba(255,200,87,0.35)">
          <span class="etag qb" style="margin:0 0 6px">3× QUIZ WEIGHT · CH 1–4 SHEETS</span>
          <h3>Official Question Bank Assignments</h3>
          <p class="muted">${qbMcq} MCQ · ${qbTf} True/False &amp; Modified T/F · ${COMPLETIONS.length} Fill-in-the-Blank Completions · Official Essays (7 software categories + SRAM/DRAM/MRAM).</p>
          <div class="row" style="margin-top:12px">
            <button class="btn gold" onclick="drillOfficialQB('mix25')">Drill 25 Official QB Qs</button>
            <button class="btn sm ghost" onclick="drillOfficialQB('ch1')">Ch 1</button>
            <button class="btn sm ghost" onclick="drillOfficialQB('ch2')">Ch 2</button>
            <button class="btn sm ghost" onclick="drillOfficialQB('ch3')">Ch 3</button>
            <button class="btn sm ghost" onclick="drillOfficialQB('ch4')">Ch 4</button>
          </div>
        </div>
        <div class="card" style="border-color:rgba(62,224,176,0.35)">
          <span class="etag f25" style="margin:0 0 6px">20 MARKS + 5 BONUS</span>
          <h3>Python Project Assignment (Dr. Hanaa)</h3>
          <p class="muted">Teams up to 10 students from the same lecture group. Modular functions, <code>try/except</code> validation, clean documentation, PPTX + proposal + banner.</p>
          <div class="row" style="margin-top:12px">
            <a class="btn primary" style="text-decoration:none" href="#projectRubric">Rubric &amp; 40 Ideas ↓</a>
            <a class="btn ghost" style="text-decoration:none" href="#compSheet">Completion Sheet (${COMPLETIONS.length}) ↓</a>
          </div>
        </div>
      </div>

      <h3 id="compSheet">Official Question Bank — Fill-in-the-Blank Completion Sheet (${compList.length})</h3>
      <p class="muted">These exact statements appear verbatim in exams (for example, Ch 3 #5 became Final 2025 Q1 #13). Click any card to reveal the answer.</p>
      <div class="filter-bar">
        <button class="btn sm ghost ${compFilter === 'all' ? 'active' : ''}" onclick="setCompFilter('all')">All (${COMPLETIONS.length})</button>
        ${["ch1", "ch3", "ch4"].map((id) => {
          const n = COMPLETIONS.filter((c) => c.unitId === id).length;
          return `<button class="btn sm ghost ${compFilter === id ? 'active' : ''}" onclick="setCompFilter('${id}')">${id.toUpperCase()} (${n})</button>`;
        }).join("")}
        <button class="btn sm ghost" onclick="revealAllComp(true)">Reveal All</button>
        <button class="btn sm ghost" onclick="revealAllComp(false)">Hide All</button>
      </div>
      <div class="grid two">
        ${compList.map((c) => `
          <div class="card" style="cursor:pointer" onclick="toggleComp(${c.idx})">
            <div class="row" style="justify-content:space-between;margin-bottom:6px">
              <span class="etag qb">Official QB · ${c.unitId.toUpperCase()}</span>
              <span class="muted" style="font-size:12px">${compShown[c.idx] ? "Click to hide" : "Click to reveal"}</span>
            </div>
            <p style="margin:6px 0">${c.q}</p>
            ${compShown[c.idx] ? `<div class="remember" style="margin:8px 0 0;padding:8px 12px"><b>Answer:</b> ${c.ans}</div>` : ""}
          </div>
        `).join("")}
      </div>

      <hr style="border:0;border-top:1px solid var(--line);margin:28px 0" />
      <h2 id="projectRubric">Python Programming Project Assignment (20 Marks + 5 Bonus)</h2>
      <div class="remember">
        <b>Core Rules (Dr. Hanaa Mortada · Groups C, M, N, L, O)</b>
        <ul style="margin:8px 0 0">
          ${window.PROJECTS.rules.map((r) => `<li>${r}</li>`).join("")}
        </ul>
      </div>

      <h3>Grading Rubric &amp; Evaluation Standards</h3>
      <table>
        <tr><th>Criteria</th><th>Marks</th><th>What Graders Check</th></tr>
        ${window.PROJECTS.rubric.map((r) => `<tr><td><b>${r[0]}</b></td><td><span class="etag ${r[1].includes('+') ? 'f25' : 'qb'}">${r[1]} Marks</span></td><td>${r[2]}</td></tr>`).join("")}
      </table>

      <h3>40 Approved Project Ideas (${projList.length})</h3>
      <div class="filter-bar">
        <button class="btn sm ghost ${projFilter === 'all' ? 'active' : ''}" onclick="setProjFilter('all')">All (${PROJECT_CATALOG.length})</button>
        ${sections.map((s) => `<button class="btn sm ghost ${projFilter === s ? 'active' : ''}" onclick="setProjFilter('${s.replace(/'/g, "\\'")}')">${s.split(':')[0]}</button>`).join("")}
      </div>
      <div class="grid two">
        ${projList.map((p) => `
          <div class="card">
            <div class="kicker">#${p.num} · ${p.section.split(':')[0]}</div>
            <h4 style="margin:4px 0 6px">${p.title}</h4>
            <p class="muted" style="margin:0;font-size:14px">${p.desc}</p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderTraps() {
  return `
    <div class="lesson">
      ${arNote()}
      <div class="kicker">Last-Minute Exam Lifesaver</div>
      <h2>Most Common Exam Traps (${window.EXAM_TRAPS.length})</h2>
      <p class="muted">Every single reversed True/False and swapped term that actually showed up in Midterm 2026, Final 2024, and Final 2025. Review this page right before walking into the exam.</p>
      <div class="grid two" style="margin-top:16px">
        ${window.EXAM_TRAPS.map((t) => `
          <div class="trap-card">
            <div class="row" style="justify-content:space-between">
              <span class="etag f25">${t.tag}</span>
              <button class="btn sm ghost" onclick="openUnit('${t.ch}')">${t.ch.toUpperCase()}</button>
            </div>
            <h4>${t.pair}</h4>
            <p class="trap-truth">✓ ${t.truth}</p>
            <p class="trap-wrong">✗ ${t.trap}</p>
            ${arMini(t.ar)}
          </div>
        `).join("")}
      </div>

      <h2 style="margin-top:34px">The 5 Ordered Life Cycles</h2>
      <p class="muted">Memorize the exact order of all five processes — exams love swapping steps between cycles.</p>
      ${window.LIFE_CYCLES.map((c) => `
        <div class="card" style="margin:14px 0">
          <div class="row" style="justify-content:space-between">
            <div>
              <div class="kicker">${c.ch.toUpperCase()}</div>
              <h3>${c.title}</h3>
              <p class="muted" style="margin:0">${c.subtitle}</p>
            </div>
            <button class="btn sm ghost" onclick="openUnit('${c.ch}')">Open ${c.ch.toUpperCase()}</button>
          </div>
          <div class="cycle-steps">
            ${c.steps.map((s, idx) => `
              <div class="cycle-step">
                <div><span class="num">${idx + 1}</span><b>${s.name}</b></div>
                <p class="muted" style="font-size:13px;margin:6px 0 0">${s.desc}</p>
              </div>
            `).join("")}
          </div>
          <div class="trap" style="margin:8px 0 0"><b>Exam Tip:</b> ${c.tip}${arMini(c.ar)}</div>
        </div>
      `).join("")}
    </div>
  `;
}

function openCompareFor(chId) {
  compareFilter = chId;
  view = "compare";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function setCompareFilter(chId) {
  compareFilter = chId;
  render();
}
function renderCompare() {
  const list = compareFilter === "all"
    ? window.COMPARISONS
    : window.COMPARISONS.filter((c) => c.ch === compareFilter);
  return `
    <div class="lesson">
      <div class="kicker">Bilingual Revision Pack &amp; Question Banks</div>
      <h2>Side-by-Side Comparisons (${list.length})</h2>
      <p class="muted">When two terms sound similar, doctors love putting one in a True/False or essay question. Compare them side by side.</p>
      <div class="filter-bar">
        <button class="btn sm ghost ${compareFilter === 'all' ? 'active' : ''}" onclick="setCompareFilter('all')">All (${window.COMPARISONS.length})</button>
        ${UNITS.map((u) => {
          const n = window.COMPARISONS.filter((c) => c.ch === u.id).length;
          return `<button class="btn sm ghost ${compareFilter === u.id ? 'active' : ''}" onclick="setCompareFilter('${u.id}')">${u.id.toUpperCase()} (${n})</button>`;
        }).join("")}
      </div>
      ${list.map((c) => `
        <div class="card" style="margin:14px 0">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <h3 style="margin:0">${c.title}</h3>
            <span class="etag mid">${c.ch.toUpperCase()}</span>
          </div>
          <table>
            <tr>${c.headers.map((h) => `<th>${h}</th>`).join("")}</tr>
            ${c.rows.map((r) => `<tr>${r.map((cell, i) => `<td>${i === 0 ? `<b>${cell}</b>` : cell}</td>`).join("")}</tr>`).join("")}
          </table>
        </div>
      `).join("")}
    </div>
  `;
}

function setEssayFilter(chId) {
  essayFilter = chId;
  render();
}
function renderEssays() {
  const allEssays = UNITS.flatMap((u) => (u.essays || []).map((e) => ({ ...e, ch: u.id, unitTitle: u.title })));
  const list = essayFilter === "all" ? allEssays : allEssays.filter((e) => e.ch === essayFilter);
  return `
    <div class="lesson">
      <div class="kicker">Midterm + Final 2025 + Official QB + Mock Exam</div>
      <h2>Essay &amp; Discussion Bank (${list.length})</h2>
      <p class="muted">Click any question to reveal the model answer and the exam keywords graders look for.</p>
      <div class="filter-bar">
        <button class="btn sm ghost ${essayFilter === 'all' ? 'active' : ''}" onclick="setEssayFilter('all')">All (${allEssays.length})</button>
        ${UNITS.map((u) => {
          const n = (u.essays || []).length;
          return `<button class="btn sm ghost ${essayFilter === u.id ? 'active' : ''}" onclick="setEssayFilter('${u.id}')">${u.id.toUpperCase()} (${n})</button>`;
        }).join("")}
      </div>
      ${list.map((e) => `
        <details class="essay-card">
          <summary>
            <span><b style="color:var(--mint)">${e.ch.toUpperCase()}</b> · ${e.q}</span>
            <span class="etag ${e.tag.includes('2025') ? 'f25' : e.tag.includes('Midterm') ? 'mid' : 'qb'}">${e.tag}</span>
          </summary>
          <div class="essay-ans">
            <p>${e.a}</p>
            ${e.keywords ? `<div class="chips">${e.keywords.map((k) => `<span class="chip">✓ ${k}</span>`).join("")}</div>` : ""}
          </div>
        </details>
      `).join("")}
    </div>
  `;
}

function renderCards() {
  const u = unitById(currentUnit);
  const card = u.cards[cardIndex % u.cards.length];
  return `
    <div class="card">
      <div class="kicker">${u.title}</div>
      <h2>Flashcards</h2>
      <p class="muted">Click the card to flip. Card ${(cardIndex % u.cards.length) + 1} / ${u.cards.length}</p>
      <div class="filter-bar">
        ${UNITS.map((x) => `<button class="btn sm ghost ${x.id === u.id ? 'active' : ''}" onclick="startCards('${x.id}')">${x.id.toUpperCase()} (${x.cards.length})</button>`).join("")}
      </div>
      <div class="flash-wrap">
        <div class="flash ${cardFlipped ? "flipped" : ""}" onclick="flipCard()">
          <div class="flash-inner">
            <div class="face front">${card[0]}</div>
            <div class="face back"><div>${card[1]}${arMini((window.CARD_AR[u.id] || [])[cardIndex % u.cards.length])}</div></div>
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

function filteredBank(unitId) {
  return BANK.filter((q) => {
    if (unitId !== "mix" && unitId !== "mix25" && q.unitId !== unitId) return false;
    if (quizFilter.source !== "all" && q.source !== quizFilter.source) return false;
    if (quizFilter.type !== "all" && q.type !== quizFilter.type) return false;
    return true;
  }).map((q) => ({ ...q, unit: unitById(q.unitId).title }));
}
function setQuizFilter(key, val) {
  quizFilter[key] = val;
  quizState = null;
  render();
}
function weightedSample(pool, limit) {
  const remaining = [...pool];
  const picked = [];
  while (remaining.length && picked.length < limit) {
    const totalWeight = remaining.reduce((sum, q) => sum + (q.weight || 1), 0);
    let r = Math.random() * totalWeight;
    let idx = 0;
    for (let i = 0; i < remaining.length; i++) {
      r -= remaining[i].weight || 1;
      if (r <= 0) {
        idx = i;
        break;
      }
    }
    picked.push(remaining.splice(idx, 1)[0]);
  }
  return picked;
}
function startQuiz(unitId = "mix") {
  let pool = filteredBank(unitId);
  if (!pool.length) {
    quizFilter = { source: "all", type: "all" };
    pool = filteredBank(unitId);
  }
  const limit = unitId === "mix" ? 15 : unitId === "mix25" ? 25 : 20;
  const items = weightedSample(pool, limit);
  quizState = { items, i: 0, score: 0, locked: false, picked: null, unitId };
  view = "quiz";
  render();
}
function renderQuiz() {
  if (!quizState) {
    const avail = filteredBank("mix").length;
    return `
      <div class="lesson">
        <div class="kicker">Official Question Banks (3× Weight · Ch 1–4) + Complete Revision Pack (All 9 Chapters)</div>
        <h2>Practice Question Bank (${BANK.length} MCQ/T/F + ${COMPLETIONS.length} Completions)</h2>
        <p class="muted">Official Assignment / Question Bank items receive <b>3× higher weight</b> in mixed &amp; chapter drills. Wrong answers are automatically saved to <b>My Mistakes</b>.</p>
        <div class="filter-bar">
          <button class="btn sm ghost ${quizFilter.source === 'all' ? 'active' : ''}" onclick="setQuizFilter('source','all')">All Sources (QB 3× Weighted)</button>
          <button class="btn sm ghost ${quizFilter.source === 'Official QB' ? 'active' : ''}" onclick="setQuizFilter('source','Official QB')">Official Assignments / QB Only (Ch 1–4)</button>
          <button class="btn sm ghost ${quizFilter.source === 'Revision Pack' ? 'active' : ''}" onclick="setQuizFilter('source','Revision Pack')">Revision Pack (Ch 1–11)</button>
        </div>
        <div class="filter-bar">
          <button class="btn sm ghost ${quizFilter.type === 'all' ? 'active' : ''}" onclick="setQuizFilter('type','all')">MCQ + True/False</button>
          <button class="btn sm ghost ${quizFilter.type === 'mcq' ? 'active' : ''}" onclick="setQuizFilter('type','mcq')">MCQ Only</button>
          <button class="btn sm ghost ${quizFilter.type === 'tf' ? 'active' : ''}" onclick="setQuizFilter('type','tf')">True / False Traps Only</button>
        </div>
        <div class="row" style="margin:14px 0 18px">
          <button class="btn primary" onclick="startQuiz('mix')">Quick Mixed 15 (${avail} matching)</button>
          <button class="btn coral" onclick="startQuiz('mix25')">Exam Sprint 25</button>
          ${state.mistakes.length ? `<button class="btn gold" onclick="retryMistakesQuiz()">Retry My Mistakes (${state.mistakes.length})</button>` : ""}
        </div>
        <h3>Drill by Chapter</h3>
        <div class="row">
          ${UNITS.map((u) => {
            const c = filteredBank(u.id).length;
            return `<button class="btn sm ghost" ${c === 0 ? "disabled style='opacity:.4'" : ""} onclick="startQuiz('${u.id}')">${u.title} (${c})</button>`;
          }).join("")}
        </div>
      </div>`;
  }
  if (quizState.i >= quizState.items.length) {
    const pct = Math.round((quizState.score / quizState.items.length) * 100);
    return `
      <div class="quiz-card">
        <div class="kicker">Session complete</div>
        <h2>Score ${quizState.score} / ${quizState.items.length} (${pct}%)</h2>
        <p class="muted">${pct >= 80 ? "Strong exam readiness!" : "Check My Mistakes to revise the questions you missed."}</p>
        <div class="row">
          ${quizState.isMistakeRetry ? `<button class="btn coral" onclick="go('mistakes')">Back to My Mistakes (${state.mistakes.length})</button>` : `<button class="btn primary" onclick="startQuiz('${quizState.unitId}')">Another round</button>`}
          ${state.mistakes.length ? `<button class="btn gold" onclick="go('mistakes')">View My Mistakes (${state.mistakes.length})</button>` : ""}
          <button class="btn ghost" onclick="quizState=null;render()">Back to filters</button>
        </div>
      </div>`;
  }
  const q = quizState.items[quizState.i];
  return `
    <div class="quiz-card">
      <div class="row" style="justify-content:space-between;margin-bottom:8px">
        <div class="kicker">${q.unit} · ${quizState.i + 1}/${quizState.items.length}</div>
        <div>
          <span class="etag ${q.source.includes('Official QB') ? 'qb' : q.source.includes('Mistake') ? 'f25' : 'mid'}">${q.source}</span>
          <span class="etag f24">${q.type === 'tf' ? 'True / False' : 'MCQ'}</span>
        </div>
      </div>
      <h2>${q.q}</h2>
      ${arMini(q.q_ar)}
      <div style="margin-top:12px">
        ${q.choices.map((c, idx) => {
          let cls = "choice";
          if (quizState.locked) {
            if (idx === q.a) cls += " correct";
            else if (idx === quizState.picked) cls += " wrong";
          }
          return `<button class="${cls}" onclick="answerQuiz(${idx})">${c}</button>`;
        }).join("")}
      </div>
      ${quizState.locked ? `
        <p class="why">${q.why}</p>
        ${arMini(q.why_ar)}
        <div class="row" style="margin-top:14px">
          <button class="btn primary" onclick="nextQuiz()">Next question</button>
          <button class="btn ghost" onclick="quizState=null;render()">Exit</button>
        </div>` : ""}
    </div>`;
}
function answerQuiz(idx) {
  if (!quizState || quizState.locked) return;
  quizState.locked = true;
  quizState.picked = idx;
  const q = quizState.items[quizState.i];
  if (idx === q.a) {
    quizState.score += 1;
    if (quizState.isMistakeRetry && q.mistakeKey) {
      state.mistakes = state.mistakes.filter((m) => m.key !== q.mistakeKey);
      save();
      toast("Mistake fixed! ✓");
    } else {
      addXp(6, "Correct answer");
    }
  } else {
    recordMistake({
      key: q.mistakeKey || normKey(q.q),
      q: q.q,
      pickedText: q.choices[idx],
      correctText: q.choices[q.a],
      why: q.why,
      whyAr: q.why_ar || "",
      source: q.source.replace(/^Mistake Retry · /, ""),
      ch: q.unitId,
      type: q.type,
      choices: q.choices,
      a: q.a
    });
    toast("Saved to My Mistakes");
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
        <div class="kicker">Chapter 4 · Midterm Math</div>
        <h3>Bytes, Bits &amp; Storage Units</h3>
        <p class="muted">Remember Midterm Q1 #1: <b>4 bytes = 32 bits</b> (1 byte = 8 bits). Test any value below.</p>
        <label>Number of Bytes</label>
        <input id="byteVal" type="number" min="1" value="4" oninput="calcBytes()" />
        <div id="byteOut" class="remember"></div>
      </section>

      <section class="play-card">
        <div class="kicker">Chapter 4 · Digital &amp; ASCII</div>
        <h3>8-Bit Byte &amp; ASCII Lab</h3>
        <p class="muted">Click bits (0/1) to build 1 byte (8 bits) and watch its decimal value and ASCII character.</p>
        <div class="bits" id="bitRow"></div>
        <div id="bitOut" class="callout"></div>
      </section>

      <section class="play-card" style="grid-column: 1 / -1">
        <div class="kicker">Chapter 1 vs. Chapter 4 · #1 Exam Trap</div>
        <h3>Two Cycles Stepper (Never Mix Them Up!)</h3>
        <div class="filter-bar" style="margin:8px 0 12px">
          <button class="btn sm ghost ${cycleMode === 'machine' ? 'active' : ''}" onclick="setCycleMode('machine')">Machine Cycle (CPU · Ch 4)</button>
          <button class="btn sm ghost ${cycleMode === 'info' ? 'active' : ''}" onclick="setCycleMode('info')">Information Processing Cycle (Ch 1)</button>
        </div>
        <div class="cycle" id="cycleRow">
          ${cycleMode === "machine"
            ? "<div>1. Fetch</div><div>2. Decode</div><div>3. Execute</div><div>4. Store</div>"
            : "<div>1. Input</div><div>2. Process</div><div>3. Output</div><div>4. Storage</div>"}
        </div>
        <p id="cycleText" class="muted">Press "Next step" to walk through the example (1 + 2 = 3).</p>
        <button class="btn primary" onclick="stepCycle()">Next step</button>
      </section>
    </div>
  `;
}

const BITS = [0,1,0,0,0,0,0,1];
function renderBits() {
  const row = document.getElementById("bitRow");
  if (!row) return;
  row.innerHTML = BITS.map((b, i) => `<button class="bit ${b ? "on" : ""}" onclick="toggleBit(${i})">${b}</button>`).join("");
  const value = BITS.reduce((n, b) => n * 2 + b, 0);
  const ch = value >= 32 && value <= 126 ? String.fromCharCode(value) : "non-printable";
  document.getElementById("bitOut").innerHTML = `Binary <b>${BITS.join("")}</b> · Decimal <b>${value}</b> · ASCII <b>${ch}</b>`;
}
function toggleBit(i) {
  BITS[i] = BITS[i] ? 0 : 1;
  renderBits();
}
function calcBytes() {
  const raw = Number(document.getElementById("byteVal")?.value || 0);
  const out = document.getElementById("byteOut");
  if (!out) return;
  if (!Number.isFinite(raw) || raw < 0) {
    out.textContent = "Enter a valid non-negative number of bytes.";
    return;
  }
  out.innerHTML = `<b>${raw} bytes</b> = <b>${raw * 8} bits</b> (represents ${raw} ASCII character${raw === 1 ? "" : "s"})<br><small class="muted">1 KB = 1,024 bytes · 1 MB ≈ 1 million · 1 GB ≈ 1 billion · 1 TB ≈ 1 trillion</small>`;
}
let cycleStep = -1;
const CYCLE_LINES = {
  machine: [
    "1. Fetch (Ch 4): The Control Unit obtains the instruction/data from memory.",
    "2. Decode (Ch 4): The Control Unit TRANSLATES the instruction into signals the computer can execute (NOT fetching!).",
    "3. Execute (Ch 4): The ALU carries out the arithmetic/comparison (1 + 2 = 3).",
    "4. Store (Ch 4): The result (3) is written back to memory."
  ],
  info: [
    "1. Input (Ch 1): You enter raw data (1 + 2) using an input device like a keyboard.",
    "2. Process (Ch 1): The computer processes the data according to stored instructions.",
    "3. Output (Ch 1): The processed information (3) is conveyed on an output device like a monitor.",
    "4. Storage (Ch 1): The result is saved on a storage medium for future use."
  ]
};
function setCycleMode(m) {
  cycleMode = m;
  cycleStep = -1;
  render();
}
function stepCycle() {
  cycleStep = (cycleStep + 1) % 4;
  document.querySelectorAll("#cycleRow div").forEach((el, i) => el.classList.toggle("active", i === cycleStep));
  document.getElementById("cycleText").textContent = CYCLE_LINES[cycleMode][cycleStep];
}

// === EXAMS WITH INSTANT AUTO-CORRECT & LIVE MISTAKE TRACKING ===
function renderExams() {
  if (!examMode) {
    const order = ["final25", "final24", "midterm", "mock"];
    return `
      <div class="lesson">
        <div class="kicker">Instant Auto-Check + Auto-Saved Mistake Log</div>
        <h2>Exam Room (4 Complete Papers)</h2>
        <p class="muted">Every question checks itself <b>immediately after you click an answer</b> — no waiting until the end! Any mistake is written down automatically in <b>My Mistakes</b> with its chapter so you know exactly what to revise.</p>
        <div class="grid two" style="margin-top:16px">
          ${order.map((k) => {
            const ex = window.EXAMS[k];
            const tagCls = k === "final25" ? "f25" : k === "final24" ? "f24" : k === "midterm" ? "mid" : "qb";
            return `
              <div class="card">
                <span class="etag ${tagCls}" style="margin:0 0 8px">${ex.badge}</span>
                <h3>${ex.title}</h3>
                <p class="muted" style="font-size:13px">${ex.meta}</p>
                <button class="btn ${k === 'final25' ? 'coral' : 'primary'}" style="margin-top:10px" onclick="startExam('${k}')">Start (Instant Check)</button>
              </div>`;
          }).join("")}
        </div>
      </div>`;
  }
  return renderExamPaper();
}
function startExam(kind) {
  examMode = { kind, answers: {}, essaysShown: {}, sessionMistakes: [] };
  view = "exams";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function toggleExamEssay(i) {
  if (!examMode) return;
  examMode.essaysShown[i] = !examMode.essaysShown[i];
  render();
}
function examLiveStats() {
  const ex = window.EXAMS[examMode.kind];
  let total = 0, answered = 0, correct = 0, wrong = 0;
  (ex.mcq || []).forEach((q, i) => {
    total++;
    const a = examMode.answers["m" + i];
    if (a !== undefined) {
      answered++;
      if (a === q.a) correct++;
      else wrong++;
    }
  });
  (ex.tf || []).forEach((q, i) => {
    total++;
    const a = examMode.answers["t" + i];
    if (a !== undefined) {
      answered++;
      if (a === q[1]) correct++;
      else wrong++;
    }
  });
  return { total, answered, correct, wrong };
}
function renderExamPaper() {
  const ex = window.EXAMS[examMode.kind];
  const arEx = window.EXAM_WHY_AR[examMode.kind] || {};
  const stats = examLiveStats();
  const pct = stats.answered ? Math.round((stats.correct / stats.answered) * 100) : 0;

  const tfSection = ex.tf && ex.tf.length ? `
    <h3>True / False (${ex.tf.length} questions)</h3>
    ${ex.tf.map((q, i) => examTf("t" + i, q[0], i, ex, arEx)).join("")}
  ` : "";
  const mcqSection = ex.mcq && ex.mcq.length ? `
    <h3>Choose the Correct Answer (${ex.mcq.length} questions)</h3>
    ${ex.mcq.map((q, i) => examMcq("m" + i, q, i, arEx)).join("")}
  ` : "";
  const essaySection = ex.essays && ex.essays.length ? `
    <h3>Essay / Discussion Questions (${ex.essays.length} questions)</h3>
    ${ex.essays.map((e, i) => `
      <div class="callout">
        <div class="row" style="justify-content:space-between;margin-bottom:6px">
          <b>${e.q}</b>
          <button class="btn sm ghost" onclick="toggleExamEssay(${i})">${examMode.essaysShown[i] ? "Hide Answer" : "Show Model Answer"}</button>
        </div>
        ${examMode.essaysShown[i] ? `<p style="white-space:pre-line">${e.a}</p>${arMini((arEx.essays || [])[i])}` : `<p class="muted" style="margin:4px 0 0">Try answering on paper, then click "Show Model Answer" right away.</p>`}
      </div>`).join("")}
  ` : "";

  const sections = (examMode.kind === "midterm" || examMode.kind === "mock")
    ? [mcqSection, tfSection, essaySection]
    : [tfSection, mcqSection, essaySection];

  const sm = examMode.sessionMistakes || [];
  const chCounts = {};
  sm.forEach((m) => (chCounts[m.ch] = (chCounts[m.ch] || 0) + 1));

  return `
    <div class="lesson">
      ${arNote()}
      <div class="row" style="justify-content:space-between">
        <div>
          <div class="kicker">${ex.badge} · Instant Auto-Correct ON</div>
          <h2>${ex.title}</h2>
        </div>
        <div class="row">
          <button class="btn sm ghost" onclick="startExam('${examMode.kind}')">Reset</button>
          <button class="btn sm ghost" onclick="examMode=null;render()">All Exams</button>
        </div>
      </div>
      <p class="muted">${ex.note}</p>

      <div class="exam-live-bar">
        <div class="row">
          <span>Answered: <b>${stats.answered} / ${stats.total}</b></span>
          <span style="color:var(--mint)">Correct: <b>${stats.correct}</b>${stats.answered ? ` (${pct}%)` : ""}</span>
          <span style="color:var(--coral)">Mistakes: <b>${stats.wrong}</b></span>
        </div>
        <div class="row">
          ${sm.length ? `<a class="btn sm coral" style="text-decoration:none" href="#examMistakesBox">Jump to Mistakes (${sm.length}) ↓</a>` : ""}
          <button class="btn sm ghost" onclick="go('mistakes')">All Saved Mistakes (${state.mistakes.length})</button>
        </div>
      </div>

      ${sections.join("")}

      <div id="examMistakesBox" class="card" style="margin-top:24px;border-color:${sm.length ? "rgba(255,107,129,0.4)" : "rgba(62,224,176,0.35)"}">
        <h3>${sm.length ? `Your Mistakes in This Exam (${sm.length}) — Auto-Saved to My Mistakes` : stats.answered === stats.total ? "Perfect Score — Zero Mistakes! 🎉" : "Live Exam Mistake Tracker"}</h3>
        ${sm.length ? `
          <p class="muted">Chapters to revise based on your mistakes here:</p>
          <div class="row" style="margin-bottom:12px">
            ${Object.entries(chCounts).sort((a, b) => b[1] - a[1]).map(([ch, n]) => `
              <div class="revise-pill">
                <span>${unitById(ch).title} · <b>${n}</b></span>
                <button class="btn sm ghost" style="padding:3px 8px;font-size:11px" onclick="openUnit('${ch}')">Study</button>
              </div>
            `).join("")}
          </div>
          ${sm.map((m, idx) => `
            <div class="mistake-card">
              <span class="etag f25" style="margin:0 6px 4px 0">${m.ch.toUpperCase()}</span>
              <b>${idx + 1}. ${m.q}</b>
              <p class="trap-wrong" style="margin:4px 0">✗ You picked: <b>${m.pickedText}</b></p>
              <p class="trap-truth" style="margin:4px 0">✓ Correct: <b>${m.correctText}</b></p>
              <p class="why" style="margin:4px 0 0">${m.why}</p>
            </div>
          `).join("")}
          <div class="row" style="margin-top:12px">
            <button class="btn coral" onclick="retryMistakesQuiz()">Retry My Mistakes Now</button>
            <button class="btn primary" onclick="downloadMistakes()">Download Revision Sheet (.txt)</button>
            <button class="btn ghost" onclick="go('mistakes')">Open Full Mistake Log</button>
          </div>
        ` : `<p class="muted">Answer questions above — each one auto-corrects immediately, and any mistake is written down right here and in <b>My Mistakes</b>.</p>`}
      </div>
    </div>`;
}
function examMcq(id, q, i, arEx) {
  const picked = examMode.answers[id];
  const answered = picked !== undefined;
  const ch = ((EXAM_CHAPTERS[examMode.kind] || {}).mcq || [])[i] || "ch1";
  return `<div class="quiz-card" style="margin:12px 0">
    <div class="row" style="justify-content:space-between;margin-bottom:6px">
      <b>${i + 1}. ${q.q}</b>
      ${answered ? `<span class="etag ${picked === q.a ? 'mid' : 'f25'}">${picked === q.a ? "✓ Correct" : `✗ Logged (${ch.toUpperCase()})`}</span>` : ""}
    </div>
    ${q.choices.map((c, idx) => {
      let cls = "choice";
      if (answered) {
        if (idx === q.a) cls += " correct";
        else if (picked === idx) cls += " wrong";
      }
      return `<button class="${cls}" onclick="pickExam('${id}', ${idx})">${c}</button>`;
    }).join("")}
    ${answered ? `<p class="why">${q.why}</p>${arMini((arEx.mcq || [])[i])}` : ""}
  </div>`;
}
function examTf(id, text, i, ex, arEx) {
  const picked = examMode.answers[id];
  const answered = picked !== undefined;
  const item = ex.tf[i];
  const correct = item[1];
  const ch = ((EXAM_CHAPTERS[examMode.kind] || {}).tf || [])[i] || "ch1";
  const cls = (val) => {
    let c = "choice";
    if (answered) {
      if (val === correct) c += " correct";
      else if (picked === val) c += " wrong";
    }
    return c;
  };
  return `<div class="quiz-card" style="margin:12px 0">
    <div class="row" style="justify-content:space-between;margin-bottom:6px">
      <b>${i + 1}. ${text}</b>
      ${answered ? `<span class="etag ${picked === correct ? 'mid' : 'f25'}">${picked === correct ? "✓ Correct" : `✗ Logged (${ch.toUpperCase()})`}</span>` : ""}
    </div>
    <button class="${cls(true)}" onclick="pickExam('${id}', true)">True</button>
    <button class="${cls(false)}" onclick="pickExam('${id}', false)">False</button>
    ${answered ? `<p class="why">${item[2]}</p>${arMini((arEx.tf || [])[i])}` : ""}
  </div>`;
}
function pickExam(id, val) {
  if (!examMode || examMode.answers[id] !== undefined) return;
  examMode.answers[id] = val;
  const ex = window.EXAMS[examMode.kind];
  const arEx = window.EXAM_WHY_AR[examMode.kind] || {};
  const kind = id[0];
  const idx = Number(id.slice(1));

  if (kind === "m") {
    const q = ex.mcq[idx];
    const ch = ((EXAM_CHAPTERS[examMode.kind] || {}).mcq || [])[idx] || "ch1";
    if (val === q.a) {
      addXp(5, "Correct");
    } else {
      const mObj = {
        key: normKey(q.q),
        q: q.q,
        pickedText: q.choices[val],
        correctText: q.choices[q.a],
        why: q.why,
        whyAr: (arEx.mcq || [])[idx] || "",
        source: ex.title,
        ch,
        type: "mcq",
        choices: q.choices,
        a: q.a
      };
      examMode.sessionMistakes.push(mObj);
      recordMistake(mObj);
      toast(`Wrong — logged to My Mistakes (${ch.toUpperCase()})`);
    }
  } else {
    const item = ex.tf[idx];
    const ch = ((EXAM_CHAPTERS[examMode.kind] || {}).tf || [])[idx] || "ch1";
    if (val === item[1]) {
      addXp(5, "Correct");
    } else {
      const mObj = {
        key: normKey(item[0]),
        q: item[0],
        pickedText: val ? "True" : "False",
        correctText: item[1] ? "True" : "False",
        why: item[2],
        whyAr: (arEx.tf || [])[idx] || "",
        source: ex.title,
        ch,
        type: "tf",
        choices: ["True", "False"],
        a: item[1] ? 0 : 1
      };
      examMode.sessionMistakes.push(mObj);
      recordMistake(mObj);
      toast(`Wrong — logged to My Mistakes (${ch.toUpperCase()})`);
    }
  }
  render();
}

function renderGlossary() {
  return `
    <div class="lesson">
      <div class="kicker">Quick Recall · ${window.GLOSSARY.length} Curriculum Terms</div>
      <h2>Glossary</h2>
      ${arNote()}
      <table>${window.GLOSSARY.map((g) => `<tr><th style="width:28%">${g[0]}</th><td>${g[1]}${arMini(window.GLOSSARY_AR[g[0]])}</td></tr>`).join("")}</table>
    </div>`;
}

function renderSearch(q) {
  const query = q.trim().toLowerCase();
  if (!query) return renderHome();
  const hits = [];
  WEIRD_WORDS.forEach((w) => {
    if ((w.word + " " + w.expand + " " + w.meaning + " " + w.hook).toLowerCase().includes(query)) {
      hits.push({ kind: "Weird Word", action: `setWeirdCh('${w.ch}');setWeirdCat('all');go('weird')`, title: w.word, blurb: w.meaning });
    }
  });
  UNITS.forEach((u) => {
    const blob = (u.title + " " + u.subtitle + " " + u.lessons[0].html).toLowerCase();
    if (blob.includes(query)) hits.push({ kind: "Chapter", action: `openUnit('${u.id}')`, title: u.title, blurb: u.subtitle });
    u.cards.forEach((c) => {
      if ((c[0] + " " + c[1]).toLowerCase().includes(query)) hits.push({ kind: "Flashcard", action: `openUnit('${u.id}')`, title: c[0], blurb: c[1] });
    });
    (u.essays || []).forEach((e) => {
      if ((e.q + " " + e.a).toLowerCase().includes(query)) hits.push({ kind: "Essay", action: `setEssayFilter('${u.id}');go('essays')`, title: e.q, blurb: e.a.slice(0, 140) + "…" });
    });
  });
  window.EXAM_TRAPS.forEach((t) => {
    if ((t.pair + " " + t.truth + " " + t.trap).toLowerCase().includes(query)) {
      hits.push({ kind: "Exam Trap", action: "go('traps')", title: t.pair, blurb: t.truth });
    }
  });
  window.COMPARISONS.forEach((c) => {
    const txt = c.title + " " + c.rows.flat().join(" ");
    if (txt.toLowerCase().includes(query)) {
      hits.push({ kind: "Comparison", action: `openCompareFor('${c.ch}')`, title: c.title, blurb: `${c.ch.toUpperCase()} comparison table` });
    }
  });
  window.GLOSSARY.forEach((g) => {
    if ((g[0] + " " + g[1]).toLowerCase().includes(query)) hits.push({ kind: "Glossary", action: "go('glossary')", title: g[0], blurb: g[1] });
  });
  COMPLETIONS.forEach((c) => {
    if ((c.q + " " + c.ans).toLowerCase().includes(query)) hits.push({ kind: "QB Completion", action: `setCompFilter('${c.unitId}');go('assign')`, title: c.q, blurb: `Answer: ${c.ans}` });
  });
  PROJECT_CATALOG.forEach((p) => {
    if ((p.title + " " + p.desc).toLowerCase().includes(query)) hits.push({ kind: "Project Idea", action: "go('assign')", title: `#${p.num} ${p.title}`, blurb: p.desc });
  });
  return `
    <div class="card">
      <h2>Search results</h2>
      <p class="muted">${hits.length} hits for “${q}”</p>
      ${hits.slice(0, 50).map((h) => `<button class="search-hit" onclick="clearSearch();${h.action}"><span class="etag mid" style="margin:0 6px 0 0">${h.kind}</span><b>${h.title}</b><div class="muted" style="margin-top:4px">${h.blurb}</div></button>`).join("") || "<p>No matches. Try PictBridge, UMD, Rexx, GIGO, SOHO, graphics tablet, or SDLC.</p>"}
    </div>`;
}
function clearSearch() {
  document.getElementById("searchInput").value = "";
}

function go(next) {
  view = next;
  render();
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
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
  const map = {
    home: renderHome,
    weird: renderWeird,
    mistakes: renderMistakes,
    assign: renderAssignments,
    learn: renderLearn,
    traps: renderTraps,
    compare: renderCompare,
    essays: renderEssays,
    cards: renderCards,
    quiz: renderQuiz,
    play: renderPlay,
    exams: renderExams,
    glossary: renderGlossary
  };
  app.innerHTML = (map[view] || renderHome)();
  if (view === "play") {
    calcBytes();
    renderBits();
  }
}

function shuffle(arr) {
  return arr.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
}

document.querySelectorAll(".nav-btn").forEach((b) => (b.onclick = () => go(b.dataset.view)));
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
  render();
});

// Register PWA Service Worker + Install prompt for offline phone access
if (typeof navigator !== "undefined" && "serviceWorker" in navigator && typeof location !== "undefined" && location.protocol && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").then(() => {
      const el = document.getElementById("offlineStatus");
      if (el) el.textContent = "Offline Ready ✓";
    }).catch(() => {});
  });
}
let deferredInstallPrompt = null;
if (typeof window !== "undefined" && window.addEventListener) {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById("installBtn");
    if (btn) {
      btn.style.display = "inline-block";
      btn.onclick = async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        btn.style.display = "none";
      };
    }
  });
}

setTheme();
touchStreak();
render();

window.openUnit = openUnit;
window.go = go;
window.markDone = markDone;
window.setWeirdCat = setWeirdCat;
window.setWeirdCh = setWeirdCh;
window.toggleHideKnownWeird = toggleHideKnownWeird;
window.toggleWeirdKnown = toggleWeirdKnown;
window.resetWeirdKnown = resetWeirdKnown;
window.setMistakeFilter = setMistakeFilter;
window.removeMistake = removeMistake;
window.clearAllMistakes = clearAllMistakes;
window.copyMistakes = copyMistakes;
window.downloadMistakes = downloadMistakes;
window.retryMistakesQuiz = retryMistakesQuiz;
window.drillOfficialQB = drillOfficialQB;
window.setCompFilter = setCompFilter;
window.toggleComp = toggleComp;
window.revealAllComp = revealAllComp;
window.setProjFilter = setProjFilter;
window.startCards = startCards;
window.flipCard = flipCard;
window.moveCard = moveCard;
window.setQuizFilter = setQuizFilter;
window.startQuiz = startQuiz;
window.answerQuiz = answerQuiz;
window.nextQuiz = nextQuiz;
window.openCompareFor = openCompareFor;
window.setCompareFilter = setCompareFilter;
window.setEssayFilter = setEssayFilter;
window.calcBytes = calcBytes;
window.toggleBit = toggleBit;
window.setCycleMode = setCycleMode;
window.stepCycle = stepCycle;
window.startExam = startExam;
window.pickExam = pickExam;
window.toggleExamEssay = toggleExamEssay;
window.clearSearch = clearSearch;
