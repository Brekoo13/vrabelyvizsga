/* ==========================================================================
   Linguistics Oral Exam Master — Per-Question 5-Minute Study Controller
   ========================================================================== */

const STORAGE_KEYS = {
  MASTERED_Q: "ling_exam_mastered_questions_v2",
  THEME: "ling_exam_theme_v2",
  SHOW_HU: "ling_exam_show_hu_v2",
  LAST_QUESTION: "ling_exam_last_question_v2"
};

let ALL_QUESTIONS = [];

let state = {
  viewMode: "question", // "question" | "overview" | "search"
  activeQuestionId: "t1-q1",
  activeTab: "notes", // "notes" | "script" | "questions" | "vocab"
  expandedTopics: new Set(["topic-1"]),
  masteredIds: new Set(),
  showHu: true,
  theme: "light",
  timerSeconds: 300,
  timerInterval: null,
  timerRunning: false
};

function buildUnifiedQuestionList() {
  const official = (window.EXAM_QUESTIONS || []).map((q) => ({
    ...q,
    isOfficial: true
  }));

  // Also adapt optional bonus PDF lectures (Lectures 3, 8-10) from window.EXAM_TOPICS if present
  const extras = (window.EXAM_TOPICS || [])
    .filter((t) => t.group === "extra")
    .map((t, idx) => ({
      id: t.id,
      isOfficial: false,
      topicId: "extra-pdfs",
      topicBadge: "Bónusz PDF-ek",
      topicTitle: "Extra Uploaded PDFs (Lectures 3, 8–10)",
      topicHuTitle: "Kiegészítő előadás-PDF-ek a mappából",
      qNum: `B.${idx + 1}`,
      title: t.title,
      huTitle: t.huTitle,
      source: t.source,
      summary: t.summary,
      keyPoints: t.outline || [],
      notesHtml: (t.sections || [])
        .map(
          (s) =>
            `<h4>${s.num}. ${s.title} <span class="hu">(${s.huTitle})</span></h4>${s.html}`
        )
        .join("<hr style='border:none;border-top:1px solid var(--border-color);margin:20px 0;'/>"),
      oralScript: t.oralScript || [],
      followUpQuestions: t.questions || [],
      vocab: t.vocab || []
    }));

  ALL_QUESTIONS = [...official, ...extras];
}

function getOfficialQuestions() {
  return ALL_QUESTIONS.filter((q) => q.isOfficial);
}

function getQuestionById(id) {
  return ALL_QUESTIONS.find((q) => q.id === id);
}

function getTopicGroups(includeExtras = true) {
  const map = new Map();
  ALL_QUESTIONS.forEach((q) => {
    if (!includeExtras && !q.isOfficial) return;
    if (!map.has(q.topicId)) {
      map.set(q.topicId, {
        topicId: q.topicId,
        topicBadge: q.topicBadge,
        topicTitle: q.topicTitle,
        topicHuTitle: q.topicHuTitle,
        isOfficial: q.isOfficial,
        questions: []
      });
    }
    map.get(q.topicId).questions.push(q);
  });
  return [...map.values()];
}

function initApp() {
  buildUnifiedQuestionList();

  if (ALL_QUESTIONS.length > 0 && !getQuestionById(state.activeQuestionId)) {
    state.activeQuestionId = ALL_QUESTIONS[0].id;
  }

  try {
    const savedMastered = JSON.parse(localStorage.getItem(STORAGE_KEYS.MASTERED_Q) || "[]");
    if (Array.isArray(savedMastered)) {
      state.masteredIds = new Set(savedMastered);
    }
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
    if (savedTheme === "dark" || savedTheme === "light") {
      state.theme = savedTheme;
    }
    const savedHu = localStorage.getItem(STORAGE_KEYS.SHOW_HU);
    if (savedHu === "false") {
      state.showHu = false;
    }
    const savedQ = localStorage.getItem(STORAGE_KEYS.LAST_QUESTION);
    if (savedQ && getQuestionById(savedQ)) {
      state.activeQuestionId = savedQ;
    }
  } catch (e) {}

  const currentQ = getQuestionById(state.activeQuestionId);
  if (currentQ) {
    state.expandedTopics.add(currentQ.topicId);
  }

  applyThemeUI();
  applyHungarianUI();
  renderSidebar();
  renderActiveQuestion();
  updateTimerUI();

  // Keyboard shortcut: Alt + Left / Right flips between the 37 questions
  document.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) {
      return;
    }
    if (e.altKey && e.key === "ArrowRight") {
      e.preventDefault();
      navigateAdjacentQuestion(1);
    } else if (e.altKey && e.key === "ArrowLeft") {
      e.preventDefault();
      navigateAdjacentQuestion(-1);
    }
  });
}

/* ==========================================================================
   SIDEBAR TOPIC ACCORDIONS & PROGRESS
   ========================================================================== */
function renderSidebar() {
  const nav = document.getElementById("topic-nav");
  const groups = getTopicGroups(true);
  const currentQ = getQuestionById(state.activeQuestionId);

  let html = `<div class="nav-group-label">📋 Vizsgakérdések Topikonként (Docx)</div>`;
  let renderedExtraHeader = false;

  groups.forEach((g) => {
    if (!g.isOfficial && !renderedExtraHeader) {
      html += `<div class="nav-group-label">📚 Kiegészítő PDF-ek (Opcionális)</div>`;
      renderedExtraHeader = true;
    }

    const isExpanded = state.expandedTopics.has(g.topicId);
    const isActiveTopic = currentQ && currentQ.topicId === g.topicId && state.viewMode === "question";
    const doneInGroup = g.questions.filter((q) => state.masteredIds.has(q.id)).length;

    const qItemsHtml = g.questions
      .map((q) => {
        const isActive = state.viewMode === "question" && q.id === state.activeQuestionId;
        const isDone = state.masteredIds.has(q.id);
        return `
          <button class="nav-q-item ${isActive ? "active" : ""}" onclick="selectQuestion('${q.id}')">
            <span class="nav-q-num">${q.qNum}</span>
            <span class="nav-q-title">${cleanLeadingNum(q.title)}</span>
            ${isDone ? `<span class="nav-q-check" title="Megtanulva!">✓</span>` : ""}
          </button>
        `;
      })
      .join("");

    html += `
      <div class="topic-group ${isExpanded ? "expanded" : ""} ${isActiveTopic ? "active-topic" : ""}">
        <button class="topic-group-header" onclick="toggleTopicGroup('${g.topicId}')">
          <div class="tg-left">
            <span class="tg-badge">${g.topicBadge}</span>
            <span class="tg-title">${shortTopicName(g.topicTitle)}</span>
          </div>
          <div class="tg-right">
            <span class="tg-count">${doneInGroup}/${g.questions.length}</span>
            <span class="tg-chevron">▼</span>
          </div>
        </button>
        <div class="topic-group-questions">
          ${qItemsHtml}
        </div>
      </div>
    `;
  });

  nav.innerHTML = html;

  // Update overall mastery progress across all official questions
  const officialQs = getOfficialQuestions();
  const masteredOfficial = officialQs.filter((q) => state.masteredIds.has(q.id)).length;
  const totalOfficial = officialQs.length;
  const pct = totalOfficial > 0 ? Math.round((masteredOfficial / totalOfficial) * 100) : 0;

  document.getElementById("progress-count").textContent = `${masteredOfficial} / ${totalOfficial} kérdés`;
  document.getElementById("progress-fill").style.width = `${pct}%`;
}

function toggleTopicGroup(topicId) {
  if (state.expandedTopics.has(topicId)) {
    state.expandedTopics.delete(topicId);
  } else {
    state.expandedTopics.add(topicId);
  }
  renderSidebar();
}

function cleanLeadingNum(title) {
  return title.replace(/^[0-9]+(\.[0-9]+)*\.?\s*/, "");
}

function shortTopicName(topicTitle) {
  return topicTitle.replace(/^Topic\s*\d+\s*(\(Part\s*\d+\))?:\s*/i, "");
}

/* ==========================================================================
   FULL SYLLABUS OVERVIEW DASHBOARD ("TELJES TÉTELSOR")
   ========================================================================== */
function openOverview() {
  state.viewMode = "overview";
  clearSearchInputOnly();
  toggleMobileSidebar(false);
  renderOverview();
  updateMainViewVisibility();
  renderSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderOverview() {
  const groups = getTopicGroups(false); // Show the official Examination topics.docx syllabus
  const container = document.getElementById("overview-grid");

  container.innerHTML = groups
    .map((g) => {
      const doneCount = g.questions.filter((q) => state.masteredIds.has(q.id)).length;
      const cardsHtml = g.questions
        .map((q) => {
          const isDone = state.masteredIds.has(q.id);
          const wc = countPlainWords((q.oralScript || []).map((s) => s.speech).join(" "));
          return `
            <button class="overview-q-card" onclick="selectQuestion('${q.id}')">
              <div class="overview-q-top">
                <span class="overview-q-badge">${isDone ? "✅ " : ""}Q ${q.qNum}</span>
                <span class="overview-q-wc">🎙️ ~${wc} szó (~5 perc)</span>
              </div>
              <div class="overview-q-title">${q.title}</div>
              <div class="overview-q-hu">${q.huTitle}</div>
            </button>
          `;
        })
        .join("");

      return `
        <section class="overview-topic-block">
          <div class="overview-topic-head">
            <div>
              <div class="overview-topic-title">${g.topicTitle}</div>
              <div class="muted-text">${g.topicHuTitle}</div>
            </div>
            <span class="badge-source">${doneCount} / ${g.questions.length} kérdés megtanulva</span>
          </div>
          <div class="overview-questions-grid">
            ${cardsHtml}
          </div>
        </section>
      `;
    })
    .join("");

  document.getElementById("topbar-breadcrumb").textContent = "Teljes Tételsor Áttekintése (37 Vizsgakérdés)";
}

/* ==========================================================================
   SELECT & RENDER INDIVIDUAL EXAM QUESTION
   ========================================================================== */
function selectQuestion(questionId, targetTab = null) {
  const q = getQuestionById(questionId);
  if (!q) return;

  state.activeQuestionId = questionId;
  state.viewMode = "question";
  state.expandedTopics.add(q.topicId);
  if (targetTab) {
    state.activeTab = targetTab;
  }

  try {
    localStorage.setItem(STORAGE_KEYS.LAST_QUESTION, questionId);
  } catch (e) {}

  clearSearchInputOnly();
  toggleMobileSidebar(false);
  updateMainViewVisibility();
  renderSidebar();
  renderActiveQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigateAdjacentQuestion(direction) {
  const idx = ALL_QUESTIONS.findIndex((q) => q.id === state.activeQuestionId);
  if (idx === -1) return;
  const nextIdx = idx + direction;
  if (nextIdx >= 0 && nextIdx < ALL_QUESTIONS.length) {
    selectQuestion(ALL_QUESTIONS[nextIdx].id);
  }
}

function renderActiveQuestion() {
  const q = getQuestionById(state.activeQuestionId);
  if (!q) return;

  const officialQs = getOfficialQuestions();
  const offIdx = officialQs.findIndex((item) => item.id === q.id);
  const counterEl = document.getElementById("topbar-counter");
  if (counterEl) {
    counterEl.textContent =
      offIdx !== -1 ? `${offIdx + 1} / ${officialQs.length}` : q.qNum;
  }

  document.getElementById("topbar-breadcrumb").textContent = `${q.topicBadge} › ${q.title}`;

  // 1. Sibling Questions Bar within Current Topic
  const siblings = ALL_QUESTIONS.filter((item) => item.topicId === q.topicId);
  const siblingPillsHtml = siblings
    .map((s) => {
      const isCurrent = s.id === q.id;
      const isDone = state.masteredIds.has(s.id);
      return `
        <button
          class="sibling-pill ${isCurrent ? "active" : ""} ${isDone ? "done" : ""}"
          onclick="selectQuestion('${s.id}')"
          title="${escapeAttr(s.title)}"
        >
          ${isDone && !isCurrent ? "✓ " : ""}${s.qNum} ${truncateText(cleanLeadingNum(s.title), 24)}
        </button>
      `;
    })
    .join("");

  document.getElementById("topic-sibling-bar").innerHTML = `
    <span class="sibling-bar-label">${q.topicBadge} kérdései:</span>
    ${siblingPillsHtml}
  `;

  // 2. Question Hero Card
  const isMastered = state.masteredIds.has(q.id);
  const scriptWordCount = countPlainWords((q.oralScript || []).map((s) => s.speech).join(" "));
  const badgeClass = q.isOfficial ? "badge-official" : "badge-extra";
  const badgeText = q.isOfficial
    ? `${q.topicBadge} • Kérdés ${q.qNum} (${offIdx + 1}/${officialQs.length})`
    : `Kiegészítő PDF • ${q.qNum}`;

  const keyPointsHtml = (q.keyPoints || [])
    .map((kp) => `<li><span>▸</span> <span>${kp}</span></li>`)
    .join("");

  document.getElementById("question-hero").innerHTML = `
    <div class="hero-top-row">
      <div class="hero-badges">
        <span class="${badgeClass}">${badgeText}</span>
        <span class="badge-source">📄 ${q.source}</span>
        <span class="badge-source">🎙️ ~${scriptWordCount} angol szó (~5 perc beszéd)</span>
      </div>
      <button class="mastery-btn ${isMastered ? "mastered" : ""}" onclick="toggleMastered('${q.id}')">
        <span>${isMastered ? "✅ Megtanultam ezt a kérdést!" : "⬜ Megjelölés megtanultként"}</span>
      </button>
    </div>
    <div class="muted-text" style="font-weight:700; font-size:0.84rem; margin-bottom:4px;">${q.topicTitle}</div>
    <h2 class="hero-title">${q.title}</h2>
    <div class="hero-hu-title">${q.huTitle}</div>
    <p class="hero-summary">${q.summary}</p>
    ${
      keyPointsHtml
        ? `
      <div class="exam-outline-box">
        <div class="exam-outline-title">🎯 Az 5 perces feleleted felépítése (Key Points to Cover)</div>
        <ul class="exam-outline-list">${keyPointsHtml}</ul>
      </div>`
        : ""
    }
  `;

  // 3. Tab 1: Detailed Study Notes for This Question
  document.getElementById("tab-panel-notes").innerHTML = `
    <article class="subtopic-card">
      <div class="subtopic-header">
        <span class="subtopic-num">Question ${q.qNum}</span>
        <h3 class="subtopic-title">${q.title}</h3>
      </div>
      <div class="subtopic-body">
        ${q.notesHtml}
      </div>
    </article>
  `;

  // 4. Tab 2: Full 5-Minute Oral Exam Monologue Script for This Question
  const segmentsHtml = (q.oralScript || [])
    .map(
      (seg) => `
      <article class="script-segment">
        <div class="segment-top">
          <span class="time-pill">⏱️ ${seg.time}</span>
          <h4 class="segment-title">${seg.title}</h4>
        </div>
        <div class="script-speech">
          ${seg.speech}
        </div>
      </article>
    `
    )
    .join("");

  document.getElementById("tab-panel-script").innerHTML = `
    <div class="script-intro-banner">
      <div class="script-intro-text">
        <h3>🎙️ Kész 5-Perces Szóbeli Felelet erre a kérdésre (~${scriptWordCount} angol szó)</h3>
        <p>Kifejezetten erre az egy kérdésre kidolgozott, 5 percen át folyamatosan mondható, egyszerű és világos angol szöveg az összes definícióval és tanári példával!</p>
      </div>
      <button class="script-start-btn" onclick="startFiveMinutePractice()">
        ▶️ 5 Perces Stopper Indítása
      </button>
    </div>
    ${segmentsHtml}
  `;

  // 5. Tab 3: Examiner Follow-up Questions & Model Answers
  const followUps = q.followUpQuestions || [];
  const qaCardsHtml = followUps
    .map(
      (item, idx) => `
      <div class="qa-card" id="qa-card-${idx}">
        <button class="qa-question" onclick="toggleQACard(${idx})">
          <div class="qa-q-left">
            <span class="qa-q-num">Q${idx + 1}</span>
            <span class="qa-q-text">${item.q}</span>
          </div>
          <span class="qa-chevron">▼</span>
        </button>
        <div class="qa-answer">
          <strong>Mintaválasz (Model Answer):</strong> ${item.a}
        </div>
      </div>
    `
    )
    .join("");

  document.getElementById("tab-panel-questions").innerHTML = `
    <div class="qa-controls">
      <p class="muted-text">💡 Ezeket a tisztázó kérdéseket teheti fel a tanár, ha ezt az alpontot húzod:</p>
      <div style="display:flex; gap:8px;">
        <button class="secondary-btn" onclick="setAllQACards(true)">Összes válasz nyitása</button>
        <button class="secondary-btn" onclick="setAllQACards(false)">Összes bezárása</button>
      </div>
    </div>
    ${qaCardsHtml}
  `;

  // 6. Tab 4: Vocabulary & Glossary for This Question
  const vocabHtml = (q.vocab || [])
    .map(
      (v) => `
      <div class="vocab-card">
        <div class="vocab-en">${v.en}</div>
        <div class="vocab-hu">🇭🇺 ${v.hu}</div>
        <div class="vocab-note">${v.note}</div>
      </div>
    `
    )
    .join("");

  document.getElementById("tab-panel-vocab").innerHTML = `
    <p class="muted-text" style="margin-bottom: 16px;">Ehhez a kérdéshez tartozó kulcsfogalmak és nehezebb angol szavak magyar jelentéssel:</p>
    <div class="vocab-grid">${vocabHtml}</div>
  `;

  // 7. Bottom Prev / Next Question Pagination
  renderQuestionPagination();
  applyActiveTabUI();
}

function renderQuestionPagination() {
  const idx = ALL_QUESTIONS.findIndex((q) => q.id === state.activeQuestionId);
  const prevQ = idx > 0 ? ALL_QUESTIONS[idx - 1] : null;
  const nextQ = idx < ALL_QUESTIONS.length - 1 ? ALL_QUESTIONS[idx + 1] : null;

  let html = "";
  if (prevQ) {
    html += `
      <button class="page-nav-btn prev" onclick="selectQuestion('${prevQ.id}')">
        <span class="page-nav-dir">← Előző kérdés (${prevQ.topicBadge})</span>
        <span class="page-nav-title">${prevQ.qNum}: ${cleanLeadingNum(prevQ.title)}</span>
      </button>
    `;
  } else {
    html += `<div></div>`;
  }

  if (nextQ) {
    html += `
      <button class="page-nav-btn next" onclick="selectQuestion('${nextQ.id}')">
        <span class="page-nav-dir">Következő kérdés (${nextQ.topicBadge}) →</span>
        <span class="page-nav-title">${nextQ.qNum}: ${cleanLeadingNum(nextQ.title)}</span>
      </button>
    `;
  } else {
    html += `<div></div>`;
  }

  document.getElementById("question-pagination").innerHTML = html;
}

function updateMainViewVisibility() {
  document.getElementById("overview-view").classList.toggle("hidden", state.viewMode !== "overview");
  document.getElementById("search-results-view").classList.toggle("hidden", state.viewMode !== "search");
  document.getElementById("question-view").classList.toggle("hidden", state.viewMode !== "question");
}

/* ==========================================================================
   TABS, MASTERY & RANDOM QUESTION SIMULATOR
   ========================================================================== */
function switchTab(tabName) {
  state.activeTab = tabName;
  applyActiveTabUI();
}

function applyActiveTabUI() {
  document.querySelectorAll(".mode-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
  });

  ["notes", "script", "questions", "vocab"].forEach((t) => {
    const panel = document.getElementById(`tab-panel-${t}`);
    if (panel) panel.classList.toggle("hidden", t !== state.activeTab);
  });
}

function toggleQACard(idx) {
  const card = document.getElementById(`qa-card-${idx}`);
  if (card) card.classList.toggle("open");
}

function setAllQACards(open) {
  document.querySelectorAll(".qa-card").forEach((card) => {
    card.classList.toggle("open", open);
  });
}

function toggleMastered(questionId) {
  if (state.masteredIds.has(questionId)) {
    state.masteredIds.delete(questionId);
  } else {
    state.masteredIds.add(questionId);
  }
  try {
    localStorage.setItem(STORAGE_KEYS.MASTERED_Q, JSON.stringify([...state.masteredIds]));
  } catch (e) {}
  renderSidebar();
  renderActiveQuestion();
}

function drawRandomQuestion() {
  const official = getOfficialQuestions();
  if (official.length === 0) return;

  // Prefer unmastered official questions different from the current one
  const unmastered = official.filter(
    (q) => !state.masteredIds.has(q.id) && q.id !== state.activeQuestionId
  );
  const pool =
    unmastered.length > 0
      ? unmastered
      : official.filter((q) => q.id !== state.activeQuestionId);

  const picked = pool[Math.floor(Math.random() * pool.length)] || official[0];
  resetTimer();
  selectQuestion(picked.id, "script");
  startTimer();
}

/* ==========================================================================
   5-MINUTE SPEAKING TIMER
   ========================================================================== */
function toggleTimer() {
  if (state.timerRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function startFiveMinutePractice() {
  resetTimer();
  startTimer();
}

function startTimer() {
  if (state.timerRunning) return;
  if (state.timerSeconds <= 0) {
    state.timerSeconds = 300;
  }
  state.timerRunning = true;
  updateTimerUI();

  state.timerInterval = setInterval(() => {
    state.timerSeconds -= 1;
    if (state.timerSeconds <= 0) {
      state.timerSeconds = 0;
      pauseTimer();
    }
    updateTimerUI();
  }, 1000);
}

function pauseTimer() {
  state.timerRunning = false;
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  updateTimerUI();
}

function resetTimer() {
  pauseTimer();
  state.timerSeconds = 300;
  updateTimerUI();
}

function updateTimerUI() {
  const mins = String(Math.floor(state.timerSeconds / 60)).padStart(2, "0");
  const secs = String(state.timerSeconds % 60).padStart(2, "0");
  const display = document.getElementById("timer-display");
  const btn = document.getElementById("timer-toggle-btn");
  const widget = document.getElementById("timer-widget");

  if (display) display.textContent = `${mins}:${secs}`;
  if (btn) btn.textContent = state.timerRunning ? "Szünet" : state.timerSeconds === 0 ? "Idő! 🎉" : "Start";
  if (widget) {
    widget.classList.toggle("running", state.timerRunning && state.timerSeconds > 60);
    widget.classList.toggle("warning", state.timerRunning && state.timerSeconds <= 60);
  }
}

/* ==========================================================================
   HUNGARIAN INLINE TRANSLATIONS & THEME TOGGLE
   ========================================================================== */
function toggleHungarianHints() {
  state.showHu = !state.showHu;
  try {
    localStorage.setItem(STORAGE_KEYS.SHOW_HU, String(state.showHu));
  } catch (e) {}
  applyHungarianUI();
}

function applyHungarianUI() {
  document.documentElement.setAttribute("data-show-hu", String(state.showHu));
  const btn = document.getElementById("hu-toggle-btn");
  const label = document.getElementById("hu-toggle-label");
  if (btn) btn.classList.toggle("active", state.showHu);
  if (label) label.textContent = state.showHu ? "Magyar: BE" : "Magyar: KI";
}

function toggleTheme() {
  state.theme = state.theme === "light" ? "dark" : "light";
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
  } catch (e) {}
  applyThemeUI();
}

function applyThemeUI() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const btn = document.getElementById("theme-toggle-btn");
  if (btn) btn.textContent = state.theme === "light" ? "🌙" : "☀️";
}

function toggleMobileSidebar(open) {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  if (sidebar) sidebar.classList.toggle("open", open);
  if (backdrop) backdrop.classList.toggle("open", open);
}

/* ==========================================================================
   GLOBAL SEARCH ACROSS ALL 37 QUESTIONS, SCRIPTS & GLOSSARIES
   ========================================================================== */
function handleGlobalSearch(query) {
  const trimmed = (query || "").trim().toLowerCase();
  const clearBtn = document.getElementById("clear-search-btn");
  if (clearBtn) clearBtn.classList.toggle("hidden", trimmed.length === 0);

  if (trimmed.length < 2) {
    if (state.viewMode === "search") {
      state.viewMode = "question";
      updateMainViewVisibility();
    }
    return;
  }

  const hits = [];
  ALL_QUESTIONS.forEach((q) => {
    const notesPlain = stripHTML(`${q.title} ${q.huTitle} ${q.notesHtml}`);
    const scriptPlain = stripHTML((q.oralScript || []).map((s) => s.speech).join(" "));

    let pos = notesPlain.toLowerCase().indexOf(trimmed);
    let targetTab = "notes";
    let sourceText = notesPlain;

    if (pos === -1) {
      pos = scriptPlain.toLowerCase().indexOf(trimmed);
      targetTab = "script";
      sourceText = scriptPlain;
    }

    if (pos !== -1) {
      const start = Math.max(0, pos - 65);
      const end = Math.min(sourceText.length, pos + trimmed.length + 115);
      const snippet =
        (start > 0 ? "…" : "") + sourceText.slice(start, end) + (end < sourceText.length ? "…" : "");
      hits.push({
        qId: q.id,
        tab: targetTab,
        badge: `${q.topicBadge} • Q ${q.qNum}`,
        title: `${q.title} — ${q.huTitle}`,
        snippet
      });
    }

    (q.vocab || []).forEach((v) => {
      if (`${v.en} ${v.hu} ${v.note}`.toLowerCase().includes(trimmed)) {
        hits.push({
          qId: q.id,
          tab: "vocab",
          badge: `${q.topicBadge} • Q ${q.qNum} (Szószedet)`,
          title: `🇭🇺 ${v.en} — ${v.hu}`,
          snippet: v.note
        });
      }
    });
  });

  document.getElementById("search-results-title").textContent = `Keresés: "${query.trim()}"`;
  document.getElementById("search-results-subtitle").textContent = `${hits.length} találat a kidolgozott kérdésekben és szószedetekben`;

  const listEl = document.getElementById("search-results-list");
  if (hits.length === 0) {
    listEl.innerHTML = `<div class="subtopic-card"><p class="muted-text">Nincs találat erre a kifejezésre. Próbálj angol fogalmat (pl. <em>allomorph, presupposition, rheme, Chomsky, hedges</em>) vagy magyar szót!</p></div>`;
  } else {
    listEl.innerHTML = hits
      .map(
        (h) => `
        <div class="search-hit-card" onclick="selectQuestion('${h.qId}', '${h.tab}')">
          <div class="search-hit-topic">${h.badge}</div>
          <div class="search-hit-title">${h.title}</div>
          <div class="search-hit-snippet">${escapeHTML(h.snippet)}</div>
        </div>
      `
      )
      .join("");
  }

  state.viewMode = "search";
  updateMainViewVisibility();
}

function clearSearchInputOnly() {
  const input = document.getElementById("global-search");
  const clearBtn = document.getElementById("clear-search-btn");
  if (input) input.value = "";
  if (clearBtn) clearBtn.classList.add("hidden");
}

function clearSearch() {
  clearSearchInputOnly();
  state.viewMode = "question";
  updateMainViewVisibility();
}

/* ==========================================================================
   HELPERS
   ========================================================================== */
function stripHTML(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return (tmp.textContent || tmp.innerText || "").replace(/\s+/g, " ").trim();
}

function countPlainWords(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  tmp.querySelectorAll(".hu").forEach((el) => el.remove());
  const text = (tmp.textContent || "").trim();
  if (!text) return 0;
  return text.split(/\s+/).length;
}

function truncateText(str, maxLen) {
  return str.length > maxLen ? str.slice(0, maxLen - 1) + "…" : str;
}

function escapeHTML(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttr(str) {
  return escapeHTML(str).replace(/"/g, "&quot;");
}

document.addEventListener("DOMContentLoaded", initApp);
