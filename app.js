// ===============================================
// FAANG Quest — app logic (v2)
// New model:
//   - log is keyed by ISO calendar date
//   - contentPosition advances only on "done", not on "skipped"
//   - skip → calendar moves forward but content stays put (timeline extends)
//   - streak counts only consecutive 'done' days; skip is neutral
// ===============================================

const STATE_KEY = "faang-quest-v2";
const TODAY_ISO = () => new Date().toISOString().slice(0,10);

// ===== State =====
function defaultState() {
  return {
    startDate: START_DATE,          // calendar Day 1
    contentPosition: 1,             // next plan content (1..130)
    log: {},                        // { "YYYY-MM-DD": { status, contentDay, dsa, aws, reason } }
    bonus: { resume: {}, companies: {}, reading: {}, materials: {} },
    settings: { notifyEnabled: false, notifyHour: 9 },
    quoteSeed: Math.floor(Math.random() * 99999),
  };
}

function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(STATE_KEY));
    if (!s) return defaultState();
    const d = defaultState();
    return {
      ...d, ...s,
      bonus: { ...d.bonus, ...(s.bonus||{}) },
      settings: { ...d.settings, ...(s.settings||{}) },
    };
  } catch (e) {
    return defaultState();
  }
}
function saveState() { localStorage.setItem(STATE_KEY, JSON.stringify(state)); }

let state = loadState();

// ===== Date helpers =====
function addDays(iso, n) {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0,10);
}
function daysBetween(a, b) {
  return Math.round((new Date(b+"T00:00:00") - new Date(a+"T00:00:00"))/86400000);
}
function prettyDate(iso) {
  return new Date(iso+"T00:00:00").toLocaleDateString("en-US", { weekday:"short", month:"short", day:"numeric" });
}
function prettyDateLong(iso) {
  return new Date(iso+"T00:00:00").toLocaleDateString("en-US", { weekday:"long", year:"numeric", month:"long", day:"numeric" });
}
function isoToday() { return TODAY_ISO(); }

// ===== Schedule logic =====
function todayLog() {
  return state.log[isoToday()] || null;
}
function calendarDayNum() {
  return daysBetween(state.startDate, isoToday()) + 1;
}
function projectedEndIso() {
  const remaining = Math.max(0, TOTAL_DAYS - state.contentPosition + 1);
  return addDays(isoToday(), remaining - 1);
}
function projectedExamIso() {
  // If exam already done (contentPosition > AWS_EXAM_DAY), find the actual date
  if (state.contentPosition > AWS_EXAM_DAY) {
    for (const date in state.log) {
      if (state.log[date].contentDay === AWS_EXAM_DAY) return date;
    }
  }
  if (state.contentPosition === AWS_EXAM_DAY) return isoToday();
  return addDays(isoToday(), AWS_EXAM_DAY - state.contentPosition);
}
function isBeforeStart() {
  return isoToday() < state.startDate;
}

// ===== Streak (only counts 'done' — skip is neutral, miss breaks) =====
function computeStreak() {
  let streak = 0;
  let date = addDays(isoToday(), -1); // start from yesterday
  const today = isoToday();
  const todayEntry = state.log[today];

  // If today is done, include it in streak
  if (todayEntry?.status === "done") {
    streak = 1;
  }

  while (date >= state.startDate) {
    const e = state.log[date];
    if (!e) break; // missed = break
    if (e.status === "done") { streak++; date = addDays(date, -1); continue; }
    if (e.status === "skipped") { date = addDays(date, -1); continue; }
    break;
  }

  // Longest ever — walk all dates from start to today (or yesterday if not done)
  let longest = 0, run = 0;
  let d = state.startDate;
  while (d <= today) {
    const e = state.log[d];
    if (e?.status === "done") { run++; longest = Math.max(longest, run); }
    else if (e?.status === "skipped") { /* neutral */ }
    else if (d !== today) { run = 0; }
    d = addDays(d, 1);
  }

  // Counts
  let completed = 0, skipped = 0, missed = 0;
  d = state.startDate;
  while (d <= today) {
    const e = state.log[d];
    if (e?.status === "done") completed++;
    else if (e?.status === "skipped") skipped++;
    else if (d !== today) missed++;
    d = addDays(d, 1);
  }

  return { streak, longest, completed, skipped, missed };
}

function streakLevel(streak) {
  if (streak >= 50) return { label: "FAANG energy", emoji: "💎" };
  if (streak >= 30) return { label: "Beast mode", emoji: "👹" };
  if (streak >= 15) return { label: "Unstoppable", emoji: "⚡" };
  if (streak >= 8)  return { label: "Locked in", emoji: "🔒" };
  if (streak >= 4)  return { label: "Momentum", emoji: "🚀" };
  if (streak >= 1)  return { label: "Started", emoji: "🌱" };
  return { label: "Day zero", emoji: "✨" };
}

function quoteForToday() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(),0,0))/86400000);
  return QUOTES[(dayOfYear + state.quoteSeed) % QUOTES.length];
}

// ===== Day actions =====
function ensureTodayLog() {
  const t = isoToday();
  if (!state.log[t]) state.log[t] = { contentDay: state.contentPosition };
}

function markTaskDone(key, val) {
  ensureTodayLog();
  state.log[isoToday()][key] = val;
  saveState();
  render();
}

function completeToday() {
  const t = isoToday();
  state.log[t] = {
    contentDay: state.contentPosition,
    status: "done",
    dsa: true, aws: true,
  };
  state.contentPosition = Math.min(TOTAL_DAYS, state.contentPosition + 1);
  saveState();
  fireConfetti();
  render();
}

function skipDay(iso, reason) {
  state.log[iso] = { status: "skipped", reason: reason };
  // contentPosition does NOT advance — content shifts to next calendar day
  saveState();
  render();
}

function unskipDay(iso) {
  delete state.log[iso];
  saveState();
  render();
}

function resetAll() {
  if (!confirm("Reset ALL progress? This cannot be undone.")) return;
  localStorage.removeItem(STATE_KEY);
  state = defaultState();
  render();
}

// ===== Behind detection =====
function behindByDays() {
  // Behind = number of missed calendar days
  const s = computeStreak();
  return s.missed;
}

// ===== Rendering helpers =====
const $ = (sel) => document.querySelector(sel);
const el = (tag, attrs={}, ...children) => {
  const e = document.createElement(tag);
  for (const k in attrs) {
    if (k === "class") e.className = attrs[k];
    else if (k === "html") e.innerHTML = attrs[k];
    else if (k === "style") e.setAttribute("style", attrs[k]);
    else if (k.startsWith("on")) e.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
    else e.setAttribute(k, attrs[k]);
  }
  for (const c of children) {
    if (c == null || c === false) continue;
    e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  }
  return e;
};

let activeTab = "today";
function setTab(name) {
  activeTab = name;
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function render() {
  $("#streakNum").textContent = computeStreak().streak;
  const root = $("#content"); root.innerHTML = "";
  if (activeTab === "today") root.appendChild(renderToday());
  else if (activeTab === "calendar") root.appendChild(renderCalendar());
  else if (activeTab === "stats") root.appendChild(renderStats());
  else if (activeTab === "skip") root.appendChild(renderSkip());
  else if (activeTab === "bonus") root.appendChild(renderBonus());
}

// ===== TODAY tab =====
function renderToday() {
  const wrap = el("div");
  const today = isoToday();

  // Edge case: plan hasn't started yet
  if (isBeforeStart()) {
    const daysUntil = daysBetween(today, state.startDate);
    wrap.appendChild(el("div", { class: "hero" }));
    const h = wrap.lastChild;
    h.appendChild(el("div", { class: "hero-row", html: `
      <div>
        <div class="hero-day" style="font-size:42px;">${daysUntil}</div>
        <div class="hero-of">days until Day 1</div>
      </div>
      <div class="hero-meta">
        <div class="hero-date">${prettyDate(state.startDate)}</div>
        <div class="hero-phase">Your journey starts here</div>
      </div>
    `}));
    wrap.appendChild(el("div", { class: "card", html: `
      <div class="card-title">Get ready</div>
      <div class="card-body">Your plan begins on <strong>${prettyDateLong(state.startDate)}</strong>.<br><br>Pre-flight checklist:<br>• Pick your language (Python recommended)<br>• Set up LeetCode + GitHub<br>• Create AWS Free Tier account<br>• Add this app to your home screen (Share → Add to Home Screen)</div>
    `}));
    wrap.appendChild(el("button", { class: "btn btn-secondary", onclick: () => setTab("skip") }, "⚙️ Change start date"));
    return wrap;
  }

  // Done with plan
  if (state.contentPosition > TOTAL_DAYS) {
    wrap.appendChild(el("div", { class: "hero", html: `
      <div class="hero-row">
        <div>
          <div class="hero-day">🏆</div>
          <div class="hero-of">130/130 complete</div>
        </div>
      </div>
      <div style="margin-top:14px;font-size:18px;font-weight:800;">FAANG-ready. Apply today.</div>
    `}));
    wrap.appendChild(el("div", { class: "card", html: `<div class="card-title">Next steps</div><div class="card-body">Open the <strong>Bonus</strong> tab for company-specific prep, study materials, and negotiation reading.</div>` }));
    return wrap;
  }

  const day = state.contentPosition;
  const plan = PLAN[day - 1];
  const phase = phaseOf(day);
  const entry = todayLog() || {};
  const stk = computeStreak();
  const lvl = streakLevel(stk.streak);
  const calDayNum = calendarDayNum();
  const behind = behindByDays();

  // === Hero ===
  const hero = el("div", { class: "hero" });
  hero.appendChild(el("div", { class: "hero-row", html: `
    <div>
      <div class="hero-day">Day ${day}</div>
      <div class="hero-of">of ${TOTAL_DAYS} content · Calendar day ${calDayNum}</div>
    </div>
    <div class="hero-meta">
      <div class="hero-date">${prettyDate(today)}</div>
      <div class="hero-phase">Phase ${phase.num} ${phase.emoji} ${phase.name}</div>
    </div>
  `}));
  hero.appendChild(el("div", { class: "topic-pill" }, plan.topic));
  wrap.appendChild(hero);

  // === Quote ===
  wrap.appendChild(el("div", { class: "quote-card" }, `${lvl.emoji} ${lvl.label} — `, el("em", {}, quoteForToday())));

  // === Behind alert ===
  if (behind > 0) {
    wrap.appendChild(el("div", { class: "alert alert-warn", html: `
      <div class="alert-icon">⏰</div>
      <div class="alert-body">
        <div class="alert-title">${behind} missed day${behind>1?"s":""} since you started</div>
        <div class="alert-text">No drama — the plan is yours. Mark missed days as <strong>Skip</strong> (in the Skip tab) to keep your streak alive, or just power through today to start a fresh streak.</div>
      </div>
    `}));
  }

  // === Special-day alerts (based on content position) ===
  if (day === AWS_EXAM_DAY) {
    wrap.appendChild(el("div", { class: "alert alert-info", html: `<div class="alert-icon">🏆</div><div class="alert-body"><div class="alert-title">AWS SAA Exam Day</div><div class="alert-text">Don't cram. Eat well, arrive 30 min early. You've done the work.</div></div>` }));
  }
  if (day === 95) {
    wrap.appendChild(el("div", { class: "alert alert-warn", html: `<div class="alert-icon">⚠️</div><div class="alert-body"><div class="alert-title">BOOK your AWS exam today</div><div class="alert-text">Target: 18 days from now. Booking forces accountability.</div></div>` }));
  }
  if (day === 48 || day === 76) {
    wrap.appendChild(el("div", { class: "alert alert-success", html: `<div class="alert-icon">🎯</div><div class="alert-body"><div class="alert-title">Phase checkpoint — schedule a free mock</div><div class="alert-text">Pramp.com or Interviewing.io. Schedule for tomorrow.</div></div>` }));
  }

  // === Tasks ===
  const dsaDone = !!entry.dsa;
  const awsDone = !!entry.aws;

  const dsaTask = el("div", { class: "task" + (dsaDone ? " done" : ""), onclick: () => markTaskDone("dsa", !dsaDone) });
  dsaTask.appendChild(el("div", { class: "check" }));
  const dsaBody = el("div", { class: "task-body" });
  dsaBody.appendChild(el("div", { class: "task-tag dsa" }, "🧠 DSA · 2 hrs"));
  dsaBody.appendChild(el("div", { class: "task-text" }, plan.dsa));
  dsaTask.appendChild(dsaBody);
  wrap.appendChild(dsaTask);

  const awsTask = el("div", { class: "task" + (awsDone ? " done" : ""), onclick: () => markTaskDone("aws", !awsDone) });
  awsTask.appendChild(el("div", { class: "check" }));
  const awsBody = el("div", { class: "task-body" });
  awsBody.appendChild(el("div", { class: "task-tag aws" }, "☁️ AWS · 1 hr"));
  awsBody.appendChild(el("div", { class: "task-text" }, plan.aws));
  awsTask.appendChild(awsBody);
  wrap.appendChild(awsTask);

  // === Buttons ===
  const allDone = dsaDone && awsDone;
  const isAlreadyDone = entry.status === "done";

  if (isAlreadyDone) {
    wrap.appendChild(el("div", { class: "alert alert-success", html: `<div class="alert-icon">✅</div><div class="alert-body"><div class="alert-title">Today is done!</div><div class="alert-text">Tomorrow's content (Day ${state.contentPosition}) is queued. Rest well.</div></div>` }));
  } else {
    wrap.appendChild(el("button", {
      class: "btn btn-primary",
      disabled: !allDone,
      onclick: completeToday,
    }, allDone ? `✓ Complete Day ${day}` : "Check both tasks first"));
    wrap.appendChild(el("div", { class: "btn-row" },
      el("button", { class: "btn btn-secondary", onclick: () => setTab("skip") }, "⛱️ Skip today"),
      el("button", { class: "btn btn-ghost", onclick: () => setTab("calendar") }, "📅 Calendar")
    ));
  }

  // === Streak card ===
  const sCard = el("div", { class: "card glow" });
  sCard.appendChild(el("div", { class: "card-title" }, "Your momentum"));
  sCard.appendChild(el("div", { html: `
    <div style="font-size:36px;font-weight:900;line-height:1;">${lvl.emoji} ${stk.streak}-day streak</div>
    <div style="font-size:13px;color:var(--text-dim);margin-top:8px;">
      ${stk.completed} done · ${stk.skipped} skipped · Longest: ${stk.longest}
    </div>
    <div style="font-size:13px;color:var(--text-dim);margin-top:4px;">
      🏁 Projected end: <strong style="color:var(--text)">${prettyDate(projectedEndIso())}</strong>
    </div>
  `}));
  wrap.appendChild(sCard);

  return wrap;
}

// ===== CALENDAR tab (real dates) =====
function renderCalendar() {
  const wrap = el("div");
  wrap.appendChild(el("div", { class: "card-title", style:"margin-bottom:12px;" }, "📅 Real calendar — your 130-day journey"));

  // Legend
  wrap.appendChild(el("div", { class: "cal-legend", html: `
    <span><i style="background:var(--mint)"></i>Done</span>
    <span><i style="background:var(--blue)"></i>Skipped</span>
    <span><i style="background:linear-gradient(135deg,#ff006e,#3a86ff)"></i>Today</span>
    <span><i style="background:rgba(251,86,7,0.4);border:1px solid var(--coral)"></i>Missed</span>
    <span><i style="background:var(--card-2)"></i>Future</span>
  `}));

  // Phase progress
  for (const p of PHASES) {
    let done = 0;
    const total = p.end - p.start + 1;
    for (const isoDate in state.log) {
      const e = state.log[isoDate];
      if (e.status === "done" && e.contentDay >= p.start && e.contentDay <= p.end) done++;
    }
    const pct = Math.round(done/total*100);
    const row = el("div");
    row.appendChild(el("div", { class: "progress-row", html: `<span>${p.emoji} Phase ${p.num} — ${p.name}</span><span>${done}/${total}</span>` }));
    const bar = el("div", { class: "progress-bar" });
    bar.appendChild(el("div", { class: "progress-fill", style: `width:${pct}%` }));
    row.appendChild(bar);
    wrap.appendChild(row);
  }

  // Build month-grouped weekly grid
  const startD = state.startDate;
  const today = isoToday();
  const endD = projectedEndIso();
  // Pad the end so we always show at least 1 week beyond projected end
  const cells = [];
  // Start from the Sunday of startD's week
  const startObj = new Date(startD + "T00:00:00");
  const cursorStart = new Date(startObj);
  cursorStart.setDate(cursorStart.getDate() - cursorStart.getDay()); // Sun=0
  const endObj = new Date(endD + "T00:00:00");
  endObj.setDate(endObj.getDate() + 7);
  for (let d = new Date(cursorStart); d <= endObj; d.setDate(d.getDate()+1)) {
    const iso = d.toISOString().slice(0,10);
    cells.push({
      iso,
      day: d.getDate(),
      month: d.getMonth(),
      year: d.getFullYear(),
      weekday: d.getDay(),
      inRange: iso >= startD,
    });
  }

  // Group by month
  const months = [];
  let cur = null;
  for (const c of cells) {
    if (!cur || cur.year !== c.year || cur.month !== c.month) {
      cur = { year: c.year, month: c.month, cells: [] };
      months.push(cur);
    }
    cur.cells.push(c);
  }

  // Render each month
  const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  for (const m of months) {
    const card = el("div", { class: "card" });
    card.appendChild(el("div", { class: "month-header" }, `${monthNames[m.month]} ${m.year}`));
    // Weekday labels
    const labels = el("div", { class: "weekday-labels" });
    ["S","M","T","W","T","F","S"].forEach(d => labels.appendChild(el("div", {}, d)));
    card.appendChild(labels);
    const grid = el("div", { class: "month-grid" });
    // Pad start of first week
    if (m.cells.length && m.cells[0].weekday !== 0) {
      for (let i = 0; i < m.cells[0].weekday; i++) grid.appendChild(el("div", { class: "month-cell empty" }));
    }
    for (const c of m.cells) {
      const e = state.log[c.iso];
      let cls = "month-cell";
      let subtitle = "";
      if (!c.inRange) cls += " out";
      else if (e?.status === "done") { cls += " done"; subtitle = "D" + e.contentDay; }
      else if (e?.status === "skipped") { cls += " skipped"; subtitle = "skip"; }
      else if (c.iso === today) { cls += " today"; subtitle = "D" + state.contentPosition; }
      else if (c.iso < today) { cls += " missed"; subtitle = "—"; }
      else { cls += " future"; }
      // Special-day rings: predicted exam, predicted apply
      const projExam = projectedExamIso();
      const projApply = projectedEndIso();
      if (c.iso === projExam && c.inRange && c.iso >= today) cls += " exam";
      if (c.iso === projApply && c.inRange && c.iso >= today) cls += " apply";
      const cell = el("div", { class: cls, onclick: () => c.inRange ? openDayModal(c.iso) : null });
      cell.appendChild(el("div", { class: "month-cell-date" }, String(c.day)));
      if (subtitle) cell.appendChild(el("div", { class: "month-cell-sub" }, subtitle));
      grid.appendChild(cell);
    }
    // Pad end of last week
    const lastWeekday = m.cells[m.cells.length - 1].weekday;
    for (let i = lastWeekday + 1; i < 7; i++) grid.appendChild(el("div", { class: "month-cell empty" }));
    card.appendChild(grid);
    wrap.appendChild(card);
  }

  // Reset
  wrap.appendChild(el("button", { class: "btn btn-ghost", style:"margin-top:16px;", onclick: resetAll }, "🗑️ Reset all progress"));

  return wrap;
}

// ===== STATS tab =====
function renderStats() {
  const wrap = el("div");
  const stk = computeStreak();
  const pos = state.contentPosition;
  const pct = Math.round((Math.max(0, pos - 1) / TOTAL_DAYS) * 100);
  const estProblems = Math.round(stk.completed * 2.5);

  const grid = el("div", { class: "stat-grid" });
  grid.appendChild(el("div", { class:"stat", html: `<div class="stat-num">${stk.streak}</div><div class="stat-label">🔥 Current streak</div>` }));
  grid.appendChild(el("div", { class:"stat", html: `<div class="stat-num mint">${stk.longest}</div><div class="stat-label">⚡ Longest streak</div>` }));
  grid.appendChild(el("div", { class:"stat", html: `<div class="stat-num">${stk.completed}</div><div class="stat-label">✅ Days done</div>` }));
  grid.appendChild(el("div", { class:"stat", html: `<div class="stat-num yellow">${stk.skipped}</div><div class="stat-label">⛱️ Days skipped</div>` }));
  grid.appendChild(el("div", { class:"stat", html: `<div class="stat-num">~${estProblems}</div><div class="stat-label">💻 DSA problems</div>` }));
  grid.appendChild(el("div", { class:"stat", html: `<div class="stat-num mint">${pct}%</div><div class="stat-label">📊 Plan progress</div>` }));
  wrap.appendChild(grid);

  // Plan progress
  wrap.appendChild(el("div", { class:"card", html: `
    <div class="card-title">Plan progress</div>
    <div class="progress-row"><span>${Math.max(0, pos - 1)} / ${TOTAL_DAYS} content days</span><span>${pct}%</span></div>
    <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
  `}));

  // Milestones with REAL dates
  wrap.appendChild(el("div", { class:"card", html: `
    <div class="card-title">Key milestones (real dates)</div>
    <div style="font-size:14px;line-height:1.9;">
      🏆 <strong>AWS SAA Exam</strong> — ${prettyDate(projectedExamIso())}<br>
      ✨ <strong>Resume polish (Day 129)</strong> — ${prettyDate(addDays(isoToday(), 129 - pos))}<br>
      🎉 <strong>Apply to FAANG (Day 130)</strong> — ${prettyDate(projectedEndIso())}<br>
      📅 <strong>Started</strong>: ${prettyDate(state.startDate)}
    </div>
  `}));

  // Per-phase breakdown
  for (const p of PHASES) {
    let done = 0, sk = 0;
    const total = p.end - p.start + 1;
    for (const iso in state.log) {
      const e = state.log[iso];
      if (e.status === "done" && e.contentDay >= p.start && e.contentDay <= p.end) done++;
      else if (e.status === "skipped" && pos > p.start) { /* not counted per phase */ }
    }
    const pctP = Math.round(done/total*100);
    const c = el("div", { class:"card" });
    c.appendChild(el("div", { class:"card-title" }, `${p.emoji} Phase ${p.num}: ${p.name}`));
    c.appendChild(el("div", { class:"progress-row", html: `<span>${done} done · ${total - done} remaining</span><span>${pctP}%</span>` }));
    const bar = el("div", { class:"progress-bar" });
    bar.appendChild(el("div", { class:"progress-fill", style: `width:${pctP}%` }));
    c.appendChild(bar);
    wrap.appendChild(c);
  }
  return wrap;
}

// ===== SKIP tab =====
function renderSkip() {
  const wrap = el("div");
  wrap.appendChild(el("div", { class:"card-title" }, "⛱️ Skip days — travel, weddings, sick"));
  wrap.appendChild(el("div", { class:"alert alert-info", html: `
    <div class="alert-icon">💡</div>
    <div class="alert-body">
      <div class="alert-title">How skip works (new behavior)</div>
      <div class="alert-text">Skipping today moves the content to tomorrow — total plan extends by 1 day. Your streak <strong>stays alive</strong> through skips (skip days are neutral, not counted toward streak). Use freely for travel, weddings, native visits, sick days.</div>
    </div>
  `}));

  // Skip current day
  const form = el("div", { class:"card glow" });
  form.appendChild(el("div", { class:"card-title" }, `Skip today (${prettyDate(isoToday())})`));
  const reasonSelect = el("select", { id:"skipReason", html: `
    <option value="">— Pick a reason —</option>
    <option>🛫 Travel / vacation</option>
    <option>💒 Wedding / event</option>
    <option>🏠 Visiting native / home</option>
    <option>🤒 Sick</option>
    <option>👨‍👩‍👧 Family emergency</option>
    <option>💼 Work crunch</option>
    <option>🧘 Rest day (no guilt)</option>
    <option>Other</option>
  `});
  form.appendChild(el("div", { class:"field" }, el("label", {}, "Reason"), reasonSelect));
  form.appendChild(el("button", { class:"btn btn-primary", onclick: () => {
    const v = $("#skipReason").value;
    if (!v) { alert("Pick a reason"); return; }
    skipDay(isoToday(), v);
  }}, "Skip today"));
  wrap.appendChild(form);

  // Future skip
  const future = el("div", { class:"card" });
  future.appendChild(el("div", { class:"card-title" }, "Schedule a future skip"));
  future.appendChild(el("div", { class:"field" }, el("label", {}, "Date"), el("input", { type:"date", id:"futureSkipDate", min: addDays(isoToday(), 1) })));
  future.appendChild(el("div", { class:"field" }, el("label", {}, "Reason"), el("input", { type:"text", id:"futureSkipReason", placeholder:"e.g. Cousin's wedding" })));
  future.appendChild(el("button", { class:"btn btn-secondary", onclick: () => {
    const d = $("#futureSkipDate").value;
    const r = $("#futureSkipReason").value || "Scheduled skip";
    if (!d) { alert("Pick a date"); return; }
    if (d <= isoToday()) { alert("Date must be in the future"); return; }
    skipDay(d, r);
  }}, "Schedule skip"));
  wrap.appendChild(future);

  // Existing skips
  const skips = Object.entries(state.log).filter(([k,v]) => v.status === "skipped");
  if (skips.length) {
    const list = el("div", { class:"card" });
    list.appendChild(el("div", { class:"card-title" }, `Your skip days (${skips.length})`));
    const ul = el("ul", { class:"skip-list" });
    skips.sort((a,b) => a[0].localeCompare(b[0])).forEach(([iso, entry]) => {
      const li = el("li");
      li.appendChild(el("div", {}, el("div", {}, prettyDate(iso)), el("div", { class:"meta" }, entry.reason || "Skipped")));
      li.appendChild(el("button", { class:"unskip", onclick: () => unskipDay(iso) }, "↩ Undo"));
      ul.appendChild(li);
    });
    list.appendChild(ul);
    wrap.appendChild(list);
  }

  // Settings
  const settings = el("div", { class:"card" });
  settings.appendChild(el("div", { class:"card-title" }, "⚙️ Settings"));
  settings.appendChild(el("div", { class:"field" }, el("label", {}, "Plan start date (Day 1)"), el("input", { type:"date", id:"startDateInput", value: state.startDate })));
  settings.appendChild(el("button", { class:"btn btn-secondary", onclick: () => {
    const v = $("#startDateInput").value;
    if (v) { state.startDate = v; saveState(); render(); }
  }}, "Update start date"));
  settings.appendChild(el("button", { class:"btn btn-ghost", style:"margin-top:10px;", onclick: requestNotificationPermission },
    state.settings.notifyEnabled ? "🔔 Notifications enabled" : "🔔 Enable daily reminder"));
  wrap.appendChild(settings);

  return wrap;
}

// ===== BONUS tab =====
function renderBonus() {
  const wrap = el("div");
  wrap.appendChild(el("div", { class:"card-title" }, "🎁 Bonus content"));

  // ===== Resume =====
  const r = el("section", { class:"bonus-section" });
  r.appendChild(el("h2", { class:"bonus-h" }, BONUS.resume.icon, " " + BONUS.resume.title));
  r.appendChild(el("div", { class:"bonus-when" }, BONUS.resume.when));
  BONUS.resume.items.forEach((item, i) => {
    const checked = !!state.bonus.resume[i];
    const card = el("div", { class:"bonus-check"+(checked?" done":""), onclick: () => {
      state.bonus.resume[i] = !checked; saveState(); render();
    }});
    card.appendChild(el("div", { class:"check" }));
    card.appendChild(el("div", { class:"bonus-text" }, item));
    r.appendChild(card);
  });
  wrap.appendChild(r);

  // ===== Companies =====
  const c = el("section", { class:"bonus-section" });
  c.appendChild(el("h2", { class:"bonus-h" }, BONUS.companies.icon, " " + BONUS.companies.title));
  c.appendChild(el("div", { class:"bonus-when" }, BONUS.companies.when));
  BONUS.companies.items.forEach((co, ci) => {
    const card = el("div", { class:"co-card" });
    card.appendChild(el("div", { class:"co-name" }, (co.emoji||"") + " " + co.co));
    if (co.links) {
      const linkRow = el("div", { class:"link-row" });
      co.links.forEach(L => linkRow.appendChild(el("a", { href: L.url, target:"_blank", rel:"noopener", class:"link-pill" }, "🔗 " + L.name)));
      card.appendChild(linkRow);
    }
    co.checks.forEach((chk, i) => {
      const key = co.co + "::" + i;
      const checked = !!state.bonus.companies[key];
      const box = el("div", { class:"bonus-check"+(checked?" done":""), onclick: () => {
        state.bonus.companies[key] = !checked; saveState(); render();
      }});
      box.appendChild(el("div", { class:"check" }));
      box.appendChild(el("div", { class:"bonus-text" }, chk));
      card.appendChild(box);
    });
    c.appendChild(card);
  });
  wrap.appendChild(c);

  // ===== Study Material library =====
  if (BONUS.studyMaterials) {
    const sm = el("section", { class:"bonus-section" });
    sm.appendChild(el("h2", { class:"bonus-h" }, BONUS.studyMaterials.icon, " " + BONUS.studyMaterials.title));
    sm.appendChild(el("div", { class:"bonus-when" }, BONUS.studyMaterials.description || ""));
    BONUS.studyMaterials.categories.forEach((cat) => {
      const cc = el("div", { class:"co-card" });
      cc.appendChild(el("div", { class:"co-name" }, cat.name));
      cat.links.forEach((L) => {
        const key = cat.name + "::" + L.name;
        const checked = !!state.bonus.materials[key];
        const item = el("a", { href: L.url, target:"_blank", rel:"noopener", class:"material-link"+(checked?" visited":"") });
        const lbl = el("div", { class:"material-body" });
        lbl.appendChild(el("div", { class:"material-name" }, L.name));
        if (L.desc) lbl.appendChild(el("div", { class:"material-desc" }, L.desc));
        item.appendChild(lbl);
        item.appendChild(el("div", { class:"material-arrow" }, "↗"));
        // Mark as visited on click
        item.addEventListener("click", () => {
          state.bonus.materials[key] = true;
          saveState();
          setTimeout(render, 100);
        });
        cc.appendChild(item);
      });
      sm.appendChild(cc);
    });
    wrap.appendChild(sm);
  }

  // ===== Reading =====
  const rd = el("section", { class:"bonus-section" });
  rd.appendChild(el("h2", { class:"bonus-h" }, BONUS.reading.icon, " " + BONUS.reading.title));
  rd.appendChild(el("div", { class:"bonus-when" }, BONUS.reading.when));
  BONUS.reading.items.forEach((item, i) => {
    const checked = !!state.bonus.reading[i];
    const card = el("div", { class:"bonus-check"+(checked?" done":""), onclick: () => {
      state.bonus.reading[i] = !checked; saveState(); render();
    }});
    card.appendChild(el("div", { class:"check" }));
    card.appendChild(el("div", { class:"bonus-text" }, item));
    rd.appendChild(card);
  });
  wrap.appendChild(rd);

  return wrap;
}

// ===== Modals =====
function openDayModal(iso) {
  const entry = state.log[iso];
  // Figure out content day for this iso
  let contentDay = entry?.contentDay;
  if (!contentDay) {
    if (iso === isoToday()) contentDay = state.contentPosition;
    else if (iso < isoToday()) contentDay = null;
    else contentDay = state.contentPosition + daysBetween(isoToday(), iso); // predicted (assumes no future skips)
  }
  const plan = contentDay && contentDay >= 1 && contentDay <= TOTAL_DAYS ? PLAN[contentDay - 1] : null;
  const phase = contentDay ? phaseOf(contentDay) : null;
  const mc = $("#modalContent"); mc.innerHTML = "";
  mc.appendChild(el("h2", {}, prettyDate(iso), el("span", { style:"color:var(--text-dim);font-weight:400;font-size:14px;margin-left:8px;" }, contentDay ? `Day ${contentDay}` : "")));
  if (phase) mc.appendChild(el("div", { class:"topic-pill", style:"margin-bottom:14px;" }, `${phase.emoji} Phase ${phase.num} · ${plan.topic}`));
  if (plan) {
    mc.appendChild(el("div", { class:"card", html: `<div class="task-tag dsa">🧠 DSA · 2 hrs</div><div class="task-text">${plan.dsa}</div>` }));
    mc.appendChild(el("div", { class:"card", html: `<div class="task-tag aws">☁️ AWS · 1 hr</div><div class="task-text">${plan.aws}</div>` }));
  }
  if (entry?.status === "done") {
    mc.appendChild(el("div", { class:"alert alert-success", html: `<div class="alert-icon">✅</div><div class="alert-body"><div class="alert-title">Completed</div></div>` }));
  } else if (entry?.status === "skipped") {
    mc.appendChild(el("div", { class:"alert alert-info", html: `<div class="alert-icon">⛱️</div><div class="alert-body"><div class="alert-title">Skipped</div><div class="alert-text">${entry.reason||""}</div></div>` }));
    mc.appendChild(el("button", { class:"btn btn-ghost", onclick: () => { unskipDay(iso); closeModal(); }}, "↩ Undo skip"));
  } else if (iso === isoToday()) {
    mc.appendChild(el("button", { class:"btn btn-primary", onclick: () => { closeModal(); setTab("today"); }}, "Go to today"));
  } else if (iso < isoToday()) {
    mc.appendChild(el("div", { class:"alert alert-warn", html: `<div class="alert-icon">⏰</div><div class="alert-body"><div class="alert-title">Missed</div><div class="alert-text">Mark as skip to keep your streak alive.</div></div>` }));
    mc.appendChild(el("button", { class:"btn btn-secondary", onclick: () => { skipDay(iso, "Missed → marked as skip"); closeModal(); }}, "⛱️ Mark this as skipped"));
  } else {
    mc.appendChild(el("button", { class:"btn btn-secondary", onclick: () => { closeModal(); setTab("skip"); }}, "Schedule a skip for this date"));
  }
  $("#modalBackdrop").classList.add("active");
}

function closeModal() { $("#modalBackdrop").classList.remove("active"); }

// ===== Confetti =====
function fireConfetti() {
  const colors = ["#ff006e","#8338ec","#3a86ff","#06ffa5","#ffbe0b","#fb5607"];
  const wrap = el("div", { class:"confetti" });
  for (let i = 0; i < 80; i++) {
    const s = el("span");
    s.style.background = colors[Math.floor(Math.random()*colors.length)];
    s.style.left = Math.random()*100 + "%";
    s.style.animationDelay = Math.random()*0.5 + "s";
    s.style.animationDuration = (1.5 + Math.random()*1.5) + "s";
    s.style.borderRadius = Math.random()<0.5 ? "50%" : "2px";
    wrap.appendChild(s);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 3500);
}

// ===== Notifications =====
async function requestNotificationPermission() {
  if (!("Notification" in window)) { alert("Your browser doesn't support notifications. Add to Home Screen for best UX."); return; }
  const perm = await Notification.requestPermission();
  if (perm === "granted") {
    state.settings.notifyEnabled = true; saveState();
    new Notification("FAANG Quest 🔥", { body: "You'll get a daily nudge. Don't break the streak." });
    scheduleDailyNotification(); render();
  } else alert("Notification permission denied.");
}
function scheduleDailyNotification() {
  if (!state.settings.notifyEnabled || Notification.permission !== "granted") return;
  const now = new Date(); const next = new Date();
  next.setHours(state.settings.notifyHour, 0, 0, 0);
  if (next <= now) next.setDate(next.getDate()+1);
  setTimeout(() => {
    const plan = PLAN[state.contentPosition - 1];
    if (plan) new Notification(`Day ${state.contentPosition} of 130 🔥`, { body: `DSA: ${plan.dsa.slice(0,80)}...\nAWS: ${plan.aws.slice(0,60)}...` });
    scheduleDailyNotification();
  }, next - now);
}

// ===== Init =====
function init() {
  document.querySelectorAll(".nav-btn").forEach(b => b.addEventListener("click", () => setTab(b.dataset.tab)));
  $("#modalClose").addEventListener("click", closeModal);
  $("#modalBackdrop").addEventListener("click", (e) => { if (e.target === $("#modalBackdrop")) closeModal(); });
  saveState();
  if (state.settings.notifyEnabled && "Notification" in window && Notification.permission === "granted") scheduleDailyNotification();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
  render();
}
init();
