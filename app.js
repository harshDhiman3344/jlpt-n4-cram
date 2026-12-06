// JLPT N4 One-Night Cram App Logic

const STORAGE_KEYS = {
  theme: "jlpt_n4_theme",
  checklist: "jlpt_n4_checklist",
  mastered: "jlpt_n4_mastered_cards"
};

// ===== Japanese Audio Playback (Native TTS + Web Speech Fallback) =====
let cachedJaVoice = null;
let currentAudio = null;
let activeSpeakBtn = null;

function loadJaVoice() {
  if (!("speechSynthesis" in window)) return;
  const voices = window.speechSynthesis.getVoices();
  cachedJaVoice =
    voices.find((v) => v.lang === "ja-JP") ||
    voices.find((v) => v.lang.startsWith("ja")) ||
    null;
}
if ("speechSynthesis" in window) {
  loadJaVoice();
  window.speechSynthesis.onvoiceschanged = loadJaVoice;
}

function setSpeakingBtn(btn, isSpeaking) {
  if (activeSpeakBtn && activeSpeakBtn !== btn) {
    activeSpeakBtn.classList.remove("is-speaking");
  }
  if (!btn) {
    activeSpeakBtn = null;
    return;
  }
  btn.classList.toggle("is-speaking", isSpeaking);
  activeSpeakBtn = isSpeaking ? btn : null;
}

function speakViaWebSpeech(cleanText, triggerBtn) {
  if (!("speechSynthesis" in window)) {
    setSpeakingBtn(triggerBtn, false);
    return;
  }
  loadJaVoice();
  const synth = window.speechSynthesis;
  if (synth.paused) synth.resume();

  const doSpeak = () => {
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = "ja-JP";
    utter.rate = 0.92;
    if (cachedJaVoice) utter.voice = cachedJaVoice;
    utter.onend = () => setSpeakingBtn(triggerBtn, false);
    utter.onerror = () => setSpeakingBtn(triggerBtn, false);
    synth.speak(utter);
  };

  if (synth.speaking || synth.pending) {
    synth.cancel();
    setTimeout(doSpeak, 40);
  } else {
    doSpeak();
  }
}

function speakJapanese(text, triggerBtn = null) {
  const cleanText = String(text || "")
    .replace(/[・/]/g, "、")
    .trim();
  if (!cleanText) return;

  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if ("speechSynthesis" in window && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
    window.speechSynthesis.cancel();
  }

  setSpeakingBtn(triggerBtn, true);

  // Use Google Translate TTS MP3 (works across Windows, Android, iOS without local Japanese voice pack)
  if (navigator.onLine !== false && cleanText.length <= 180) {
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ja&q=${encodeURIComponent(cleanText)}`;
    const audio = new Audio();
    audio.referrerPolicy = "no-referrer";
    audio.preload = "auto";
    audio.src = ttsUrl;
    currentAudio = audio;

    let fellBack = false;
    const fallback = () => {
      if (fellBack) return;
      fellBack = true;
      if (currentAudio === audio) currentAudio = null;
      speakViaWebSpeech(cleanText, triggerBtn);
    };

    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
      setSpeakingBtn(triggerBtn, false);
    };
    audio.onerror = fallback;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(fallback);
    }
    return;
  }

  speakViaWebSpeech(cleanText, triggerBtn);
}

function speakBtnHTML(text, label = "🔊") {
  const safe = String(text).replace(/"/g, "&quot;");
  return `<button class="speak-btn" type="button" data-speak="${safe}" title="Hear pronunciation">${label}</button>`;
}

// Global delegated speak handler
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-speak]");
  if (btn) {
    e.stopPropagation();
    speakJapanese(btn.dataset.speak, btn);
  }
});

// ===== Theme & Global Toggles =====
function initToggles() {
  const furiganaToggle = document.getElementById("furiganaToggle");
  const romajiToggle = document.getElementById("romajiToggle");
  const themeToggle = document.getElementById("themeToggle");

  furiganaToggle.addEventListener("change", () => {
    document.body.classList.toggle("hide-furigana", !furiganaToggle.checked);
  });

  romajiToggle.addEventListener("change", () => {
    document.body.classList.toggle("hide-romaji", !romajiToggle.checked);
  });

  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "dark";
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";
  if (themeMeta) themeMeta.content = savedTheme === "dark" ? "#0f1117" : "#f6f7fb";

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEYS.theme, next);
    themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
    if (themeMeta) themeMeta.content = next === "dark" ? "#0f1117" : "#f6f7fb";
  });
}

// ===== Navigation Tabs =====
function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      panels.forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

// ===== Overview: Checklist & Exam Format =====
function initOverview() {
  const container = document.getElementById("checklistContainer");
  const progressText = document.getElementById("checklistProgressText");
  const progressBar = document.getElementById("checklistProgressBar");
  const resetBtn = document.getElementById("resetChecklistBtn");

  let checkedState = JSON.parse(localStorage.getItem(STORAGE_KEYS.checklist) || "{}");

  function renderChecklist() {
    let doneCount = 0;
    container.innerHTML = CHECKLIST_ITEMS.map((item, idx) => {
      const isDone = Boolean(checkedState[idx]);
      if (isDone) doneCount++;
      return `
        <label class="checklist-item ${isDone ? "checked" : ""}">
          <input type="checkbox" data-check-idx="${idx}" ${isDone ? "checked" : ""} />
          <span>${item}</span>
        </label>
      `;
    }).join("");

    const pct = Math.round((doneCount / CHECKLIST_ITEMS.length) * 100);
    progressText.textContent = `${doneCount} / ${CHECKLIST_ITEMS.length}`;
    progressBar.style.width = `${pct}%`;
  }

  container.addEventListener("change", (e) => {
    if (e.target.matches("[data-check-idx]")) {
      const idx = e.target.dataset.checkIdx;
      checkedState[idx] = e.target.checked;
      localStorage.setItem(STORAGE_KEYS.checklist, JSON.stringify(checkedState));
      renderChecklist();
    }
  });

  resetBtn.addEventListener("click", () => {
    checkedState = {};
    localStorage.setItem(STORAGE_KEYS.checklist, "{}");
    renderChecklist();
  });

  renderChecklist();

  // Exam Format Grid
  const formatGrid = document.getElementById("examFormatGrid");
  formatGrid.innerHTML = EXAM_FORMAT.map((sec) => `
    <div class="stat-box" style="text-align:left">
      <div style="font-weight:700; margin-bottom:6px">${sec.title}</div>
      <ul style="margin:0; padding-left:18px; font-size:0.86rem; color:var(--text-muted)">
        ${sec.items.map((i) => `<li>${i}</li>`).join("")}
      </ul>
    </div>
  `).join("");
}

// ===== Flashcards Engine =====
function priorityBadgeHTML(priority) {
  const meta = PRIORITY_META[priority] || PRIORITY_META[1];
  return `<span class="badge ${meta.cls}">${meta.label}</span>`;
}

const CRITICAL_CONNECTORS = new Set(["しかし", "だから", "それで", "つまり", "ところが", "一方"]);

function buildAllFlashcards() {
  const cards = [];

  VOCAB_CATEGORIES.forEach((cat) => {
    cat.items.forEach((item, idx) => {
      cards.push({
        id: `${cat.id}_${idx}`,
        order: cards.length,
        deck: cat.id,
        deckTitle: cat.title,
        priority: getVocabPriority(item, cat.id),
        frontHtml: item.html,
        speak: item.kana.split("・")[0],
        kana: item.kana,
        romaji: item.romaji,
        en: item.en,
        note: item.note || ""
      });
    });
  });

  GRAMMAR_FLASHCARDS.forEach((g, idx) => {
    cards.push({
      id: `grammar_${idx}`,
      order: cards.length,
      deck: "grammar",
      deckTitle: "Grammar Patterns & Traps",
      priority: CRITICAL_GRAMMAR_FLASHCARDS.has(g.jp) ? 3 : 2,
      frontHtml: g.html,
      speak: g.kana.split("/")[0].trim(),
      kana: g.kana,
      romaji: g.romaji,
      en: g.en,
      note: g.note || ""
    });
  });

  KEIGO_DATA.pairs.forEach((p, idx) => {
    cards.push({
      id: `keigo_${idx}`,
      order: cards.length,
      deck: "keigo",
      deckTitle: "Keigo Pairs (Respectful / Humble)",
      priority: 3,
      frontHtml: `${p.respectful} <span style="font-size:0.55em;color:var(--text-muted)">/</span> ${p.humble}`,
      speak: `${p.respSpeak}、${p.humbSpeak}`,
      kana: `Respectful: ${p.respSpeak} | Humble: ${p.humbSpeak}`,
      romaji: "",
      en: p.meaning,
      note: "尊敬語 (for others) vs 謙譲語 (for yourself)"
    });
  });

  LISTENING_DATA.mondai3Expressions.forEach((ex, idx) => {
    cards.push({
      id: `listening_${idx}`,
      order: cards.length,
      deck: "listening",
      deckTitle: "Listening Expressions",
      priority: 3,
      frontHtml: ex.html,
      speak: ex.speak,
      kana: ex.kana,
      romaji: ex.romaji,
      en: ex.en,
      note: "Listening Mondai 3"
    });
  });

  CONNECTORS.forEach((c, idx) => {
    cards.push({
      id: `conn_${idx}`,
      order: cards.length,
      deck: "connectors",
      deckTitle: "Reading Connectors",
      priority: CRITICAL_CONNECTORS.has(c.kana) ? 3 : 2,
      frontHtml: c.html,
      speak: c.kana,
      kana: c.kana,
      romaji: c.romaji,
      en: c.en,
      note: "Reading flow clue"
    });
  });

  return cards;
}

function initFlashcards() {
  const allCards = buildAllFlashcards();
  const deckSelect = document.getElementById("fcDeckSelect");
  const sortSelect = document.getElementById("fcSortSelect");
  const criticalOnlyToggle = document.getElementById("fcCriticalOnly");
  const reviewOnlyToggle = document.getElementById("fcNeedReviewOnly");
  const shuffleBtn = document.getElementById("fcShuffleBtn");
  const resetMasteryBtn = document.getElementById("fcResetMasteryBtn");
  const flashcardEl = document.getElementById("flashcardEl");

  const fcCategory = document.getElementById("fcCategory");
  const fcBackCategory = document.getElementById("fcBackCategory");
  const fcPriorityFront = document.getElementById("fcPriorityFront");
  const fcPriorityBack = document.getElementById("fcPriorityBack");
  const fcFrontJapanese = document.getElementById("fcFrontJapanese");
  const fcBackReading = document.getElementById("fcBackReading");
  const fcBackRomaji = document.getElementById("fcBackRomaji");
  const fcBackMeaning = document.getElementById("fcBackMeaning");
  const fcBackNote = document.getElementById("fcBackNote");
  const fcSpeakFront = document.getElementById("fcSpeakFront");
  const fcSpeakBack = document.getElementById("fcSpeakBack");
  const fcCounter = document.getElementById("fcCounter");
  const fcMasteredCount = document.getElementById("fcMasteredCount");

  const prevBtn = document.getElementById("fcPrevBtn");
  const nextBtn = document.getElementById("fcNextBtn");
  const againBtn = document.getElementById("fcAgainBtn");
  const knownBtn = document.getElementById("fcKnownBtn");

  let mastered = JSON.parse(localStorage.getItem(STORAGE_KEYS.mastered) || "{}");
  let activeCards = [];
  let currentIndex = 0;

  // Populate deck options
  const decksMap = new Map();
  allCards.forEach((c) => {
    if (!decksMap.has(c.deck)) decksMap.set(c.deck, c.deckTitle);
  });

  deckSelect.innerHTML = `<option value="all">All Cards (${allCards.length})</option>`;
  decksMap.forEach((title, id) => {
    const count = allCards.filter((c) => c.deck === id).length;
    deckSelect.innerHTML += `<option value="${id}">${title} (${count})</option>`;
  });

  function rebuildQueue(keepIndex = false) {
    const chosenDeck = deckSelect.value;
    let pool = chosenDeck === "all" ? [...allCards] : allCards.filter((c) => c.deck === chosenDeck);
    if (criticalOnlyToggle.checked) {
      pool = pool.filter((c) => c.priority === 3);
    }
    if (reviewOnlyToggle.checked) {
      pool = pool.filter((c) => !mastered[c.id]);
    }
    if (sortSelect.value === "high_value") {
      pool.sort((a, b) => b.priority - a.priority || a.order - b.order);
    } else {
      pool.sort((a, b) => a.order - b.order);
    }
    activeCards = pool;
    if (!keepIndex || currentIndex >= activeCards.length) {
      currentIndex = 0;
    }
    renderCard();
  }

  function renderCard() {
    flashcardEl.classList.remove("flipped");
    const totalInDeck = deckSelect.value === "all"
      ? allCards
      : allCards.filter((c) => c.deck === deckSelect.value);
    const masteredInDeck = totalInDeck.filter((c) => mastered[c.id]).length;
    fcMasteredCount.textContent = `Mastered: ${masteredInDeck} / ${totalInDeck.length}`;

    if (activeCards.length === 0) {
      fcCounter.textContent = "0 / 0";
      fcCategory.textContent = "Complete!";
      fcBackCategory.textContent = "Complete!";
      fcPriorityFront.className = "badge hidden";
      fcPriorityBack.className = "badge hidden";
      fcFrontJapanese.innerHTML = "🎉 No cards left in this filter!";
      fcBackReading.textContent = "";
      fcBackRomaji.textContent = "";
      fcBackMeaning.textContent = "Uncheck filters or Reset Deck to keep studying.";
      fcBackNote.textContent = "";
      fcSpeakFront.dataset.speak = "おめでとうございます";
      fcSpeakBack.dataset.speak = "おめでとうございます";
      return;
    }

    const card = activeCards[currentIndex];
    const isMastered = Boolean(mastered[card.id]);
    const pMeta = PRIORITY_META[card.priority] || PRIORITY_META[1];
    fcCounter.textContent = `Card ${currentIndex + 1} / ${activeCards.length}${isMastered ? " ✓ Mastered" : ""}`;
    fcCategory.textContent = card.deckTitle;
    fcBackCategory.textContent = card.deckTitle;
    fcPriorityFront.textContent = pMeta.label;
    fcPriorityFront.className = `badge ${pMeta.cls}`;
    fcPriorityBack.textContent = pMeta.label;
    fcPriorityBack.className = `badge ${pMeta.cls}`;
    fcFrontJapanese.innerHTML = card.frontHtml;
    fcBackReading.textContent = card.kana;
    fcBackRomaji.textContent = card.romaji ? `[${card.romaji}]` : "";
    fcBackRomaji.className = "fc-romaji romaji-text";
    fcBackMeaning.textContent = card.en;
    fcBackNote.textContent = card.note ? `💡 ${card.note}` : "";
    fcSpeakFront.dataset.speak = card.speak;
    fcSpeakBack.dataset.speak = card.speak;
  }

  function flipCard() {
    flashcardEl.classList.toggle("flipped");
  }

  function stepCard(delta) {
    if (activeCards.length === 0) return;
    currentIndex = (currentIndex + delta + activeCards.length) % activeCards.length;
    renderCard();
  }

  function markCard(isKnown) {
    if (activeCards.length === 0) return;
    const card = activeCards[currentIndex];
    if (isKnown) {
      mastered[card.id] = true;
    } else {
      delete mastered[card.id];
    }
    localStorage.setItem(STORAGE_KEYS.mastered, JSON.stringify(mastered));

    if (reviewOnlyToggle.checked && isKnown) {
      rebuildQueue(true);
    } else {
      stepCard(1);
    }
  }

  flashcardEl.addEventListener("click", (e) => {
    if (e.target.closest("[data-speak], button")) return;
    flipCard();
  });
  prevBtn.addEventListener("click", () => stepCard(-1));
  nextBtn.addEventListener("click", () => stepCard(1));
  againBtn.addEventListener("click", () => markCard(false));
  knownBtn.addEventListener("click", () => markCard(true));

  deckSelect.addEventListener("change", () => rebuildQueue(false));
  sortSelect.addEventListener("change", () => rebuildQueue(false));
  criticalOnlyToggle.addEventListener("change", () => rebuildQueue(false));
  reviewOnlyToggle.addEventListener("change", () => rebuildQueue(false));

  shuffleBtn.addEventListener("click", () => {
    for (let i = activeCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [activeCards[i], activeCards[j]] = [activeCards[j], activeCards[i]];
    }
    currentIndex = 0;
    renderCard();
  });

  resetMasteryBtn.addEventListener("click", () => {
    const chosenDeck = deckSelect.value;
    if (chosenDeck === "all") {
      mastered = {};
    } else {
      allCards.filter((c) => c.deck === chosenDeck).forEach((c) => delete mastered[c.id]);
    }
    localStorage.setItem(STORAGE_KEYS.mastered, JSON.stringify(mastered));
    rebuildQueue(false);
  });

  // Keyboard shortcuts when Flashcards tab is active
  document.addEventListener("keydown", (e) => {
    const fcTab = document.getElementById("tab-flashcards");
    if (!fcTab.classList.contains("active")) return;
    if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;

    if (e.code === "Space") {
      e.preventDefault();
      flipCard();
    } else if (e.key === "ArrowRight") {
      stepCard(1);
    } else if (e.key === "ArrowLeft") {
      stepCard(-1);
    } else if (e.key === "1") {
      markCard(false);
    } else if (e.key === "2") {
      markCard(true);
    } else if (e.key.toLowerCase() === "s") {
      if (activeCards[currentIndex]) speakJapanese(activeCards[currentIndex].speak);
    }
  });

  rebuildQueue(false);
}

// ===== Grammar Section Renderer =====
function initGrammar() {
  const nav = document.getElementById("grammarQuickNav");
  const container = document.getElementById("grammarContent");
  const sortSelect = document.getElementById("grammarSortSelect");
  const criticalToggle = document.getElementById("grammarCriticalOnly");

  function renderGrammar() {
    let sections = GRAMMAR_SECTIONS.map((sec, idx) => ({
      ...sec,
      origIdx: idx,
      priority: GRAMMAR_SECTION_PRIORITY[sec.id] || 2
    }));

    if (criticalToggle.checked) {
      sections = sections.filter((s) => s.priority === 3);
    }
    if (sortSelect.value === "high_value") {
      sections.sort((a, b) => b.priority - a.priority || a.origIdx - b.origIdx);
    }

    nav.innerHTML = sections.map((s) => `<a class="pill-link" href="#${s.id}">${s.title.split(":")[0]}</a>`).join("");

    container.innerHTML = sections.map((sec) => {
      const tablesHtml = (sec.tables || []).map((t) => `
        <div style="overflow-x:auto; margin-top:10px">
          <table class="data-table">
            <thead><tr>${t.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
            <tbody>
              ${t.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      `).join("");

      const examplesHtml = (sec.examples || []).length ? `
        <ul class="example-list">
          ${sec.examples.map((ex) => `
            <li class="example-item">
              <div class="example-jp-row">
                <span class="example-jp">${ex.html}</span>
                ${speakBtnHTML(ex.speak, "🔊 Listen")}
              </div>
              <div class="example-en">${ex.en}</div>
            </li>
          `).join("")}
        </ul>
      ` : "";

      const trapHtml = sec.trap ? `<div class="trap-box">⚠️ <strong>${sec.trap}</strong></div>` : "";

      return `
        <article class="card" id="${sec.id}">
          <div class="card-header-row" style="gap:10px; flex-wrap:wrap">
            <h3 style="margin:0">${sec.title}</h3>
            ${priorityBadgeHTML(sec.priority)}
          </div>
          <p style="color:var(--text-muted); margin-top:6px">${sec.summary}</p>
          ${tablesHtml}
          ${examplesHtml}
          ${trapHtml}
        </article>
      `;
    }).join("");
  }

  sortSelect.addEventListener("change", renderGrammar);
  criticalToggle.addEventListener("change", renderGrammar);
  renderGrammar();
}

// ===== Keigo & Listening Renderer =====
function initKeigoAndListening() {
  const container = document.getElementById("keigoListeningContent");

  const keigoHtml = `
    <div class="card">
      <h2 style="margin-top:0">🙇 Part 2: Keigo (${rb("敬語", "けいご")}) — Polite & Respectful Japanese</h2>
      <div class="grid-2">
        <div>
          <h4>4 Levels of Speech</h4>
          <table class="data-table">
            <thead><tr><th>Type</th><th>Reading</th><th>Meaning</th></tr></thead>
            <tbody>
              ${KEIGO_DATA.levels.map((l) => `
                <tr>
                  <td class="jp">${l.jp} ${speakBtnHTML(l.kana)}</td>
                  <td>${l.kana} <span class="romaji-text">(${l.romaji})</span></td>
                  <td>${l.en}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <div>
          <h4>Special Patterns</h4>
          <div class="tip-box" style="margin-top:0">
            <strong>Respectful:</strong> お + verb stem + になる<br>
            <strong>Humble:</strong> お + verb stem + する
          </div>
          <ul class="example-list">
            ${KEIGO_DATA.examples.map((ex) => `
              <li class="example-item">
                <div class="example-jp-row">
                  <span class="example-jp">${ex.html}</span>
                  ${speakBtnHTML(ex.speak, "🔊")}
                </div>
                <div class="romaji-text">${ex.romaji}</div>
                <div class="example-en">${ex.en}</div>
              </li>
            `).join("")}
          </ul>
        </div>
      </div>

      <h4 style="margin-top:18px">Important Irregular Verb Pairs (Memorise These!)</h4>
      <div style="overflow-x:auto">
        <table class="data-table">
          <thead><tr><th>Meaning</th><th>Respectful (${rb("尊敬語", "そんけいご")}) — Other Person</th><th>Humble (${rb("謙譲語", "けんじょうご")}) — Yourself</th></tr></thead>
          <tbody>
            ${KEIGO_DATA.pairs.map((p) => `
              <tr>
                <td><strong>${p.meaning}</strong></td>
                <td class="jp">${p.respectful} ${speakBtnHTML(p.respSpeak)}</td>
                <td class="jp">${p.humble} ${speakBtnHTML(p.humbSpeak)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  const listeningHtml = `
    <div class="card">
      <h2 style="margin-top:0">🎧 Part 5: Listening (${rb("聴解", "ちょうかい")})</h2>
      <div class="grid-2">
        <div>
          <h4>Mondai 1: What will they do? (Trap: Wait for final decision!)</h4>
          <ul class="example-list">
            ${LISTENING_DATA.mondai1Dialogue.map((d) => `
              <li class="example-item">
                <div class="example-jp-row">
                  <span class="example-jp"><strong>${d.speaker}:</strong> ${d.html}</span>
                  ${speakBtnHTML(d.speak, "🔊")}
                </div>
                <div class="example-en">${d.en}</div>
              </li>
            `).join("")}
          </ul>
          <div class="trap-box">Answer: <strong>Sunday</strong> (Not tomorrow — always listen until the final agreement!).</div>
        </div>

        <div>
          <h4>Mondai 2: Why? / What is the problem?</h4>
          <table class="data-table">
            <thead><tr><th>Japanese</th><th>Pronunciation</th><th>Meaning</th></tr></thead>
            <tbody>
              ${LISTENING_DATA.mondai2Words.map((w) => `
                <tr>
                  <td class="jp">${w.html} ${speakBtnHTML(w.speak)}</td>
                  <td>${w.kana} <span class="romaji-text">(${w.romaji})</span></td>
                  <td>${w.en}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2" style="margin-top:18px">
        <div>
          <h4>Mondai 3: Verbal Expressions (Greeting & Courtesy)</h4>
          <table class="data-table">
            <thead><tr><th>Expression</th><th>Reading</th><th>Meaning</th></tr></thead>
            <tbody>
              ${LISTENING_DATA.mondai3Expressions.map((ex) => `
                <tr>
                  <td class="jp">${ex.html} ${speakBtnHTML(ex.speak)}</td>
                  <td>${ex.kana} <span class="romaji-text">(${ex.romaji})</span></td>
                  <td>${ex.en}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <div>
          <h4>Mondai 4: Quick Response (Everyday Replies)</h4>
          <ul class="example-list">
            ${LISTENING_DATA.mondai4Responses.map((r) => `
              <li class="example-item">
                <div class="example-jp-row">
                  <span class="example-jp">${r.qHtml} ${speakBtnHTML(r.qSpeak, "🔊 Q")}</span>
                  <span class="example-jp" style="color:var(--green)">→ ${r.aHtml} ${speakBtnHTML(r.aSpeak, "🔊 A")}</span>
                </div>
                <div class="example-en">${r.en}</div>
              </li>
            `).join("")}
          </ul>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = keigoHtml + listeningHtml;
}

// ===== Vocab & Kanji Tables =====
function initVocab() {
  const searchInput = document.getElementById("vocabSearch");
  const catFilter = document.getElementById("vocabCategoryFilter");
  const sortSelect = document.getElementById("vocabSortSelect");
  const criticalToggle = document.getElementById("vocabCriticalOnly");
  const hideMeaningToggle = document.getElementById("hideMeaningToggle");
  const hideReadingToggle = document.getElementById("hideReadingToggle");
  const container = document.getElementById("vocabTablesContainer");

  VOCAB_CATEGORIES.forEach((c) => {
    catFilter.innerHTML += `<option value="${c.id}">${c.title} (${c.items.length})</option>`;
  });

  function matchesFilters(item, priority, q) {
    if (criticalToggle.checked && priority !== 3) return false;
    if (!q) return true;
    return (
      item.jp.toLowerCase().includes(q) ||
      item.kana.toLowerCase().includes(q) ||
      item.romaji.toLowerCase().includes(q) ||
      item.en.toLowerCase().includes(q)
    );
  }

  function renderVocab() {
    const q = searchInput.value.trim().toLowerCase();
    const chosenCat = catFilter.value;
    const sortMode = sortSelect.value;

    const filteredCats = VOCAB_CATEGORIES.filter((c) => chosenCat === "all" || c.id === chosenCat);

    if (sortMode !== "default") {
      // Unified sorted view across selected categories
      const flat = [];
      filteredCats.forEach((cat) => {
        cat.items.forEach((item, idx) => {
          const priority = getVocabPriority(item, cat.id);
          if (matchesFilters(item, priority, q)) {
            flat.push({ ...item, priority, catTitle: cat.title, origOrder: flat.length + idx * 0.001 });
          }
        });
      });

      if (sortMode === "high_value") {
        flat.sort((a, b) => b.priority - a.priority || a.origOrder - b.origOrder);
      } else if (sortMode === "kana") {
        flat.sort((a, b) => a.kana.localeCompare(b.kana, "ja"));
      } else if (sortMode === "en") {
        flat.sort((a, b) => a.en.localeCompare(b.en, "en"));
      }

      if (flat.length === 0) {
        container.innerHTML = `<div class="card"><p>No matching words found.</p></div>`;
        return;
      }

      const sortLabel = sortSelect.options[sortSelect.selectedIndex].text;
      container.innerHTML = `
        <div class="card">
          <div class="card-header-row">
            <h3>${sortLabel}</h3>
            <span class="badge">${flat.length} items</span>
          </div>
          <div style="overflow-x:auto">
            <table class="data-table vocab-table">
              <thead><tr><th>Word / Kanji</th><th>Exam Value</th><th>Pronunciation</th><th>Meaning</th><th>Category</th><th>Audio</th></tr></thead>
              <tbody>
                ${flat.map((item) => `
                  <tr>
                    <td class="jp col-word" style="font-size:1.15rem; font-weight:600">${item.html}</td>
                    <td class="col-priority">${priorityBadgeHTML(item.priority)}</td>
                    <td class="col-reading">${item.kana} <span class="romaji-text">(${item.romaji})</span></td>
                    <td class="col-meaning">${item.en}${item.note ? `<div style="font-size:0.76rem; color:var(--amber)">${item.note}</div>` : ""}</td>
                    <td class="col-cat"><span class="badge badge-standard">${item.catTitle.replace(/^\d+\.\s*/, "")}</span></td>
                    <td class="col-audio">${speakBtnHTML(item.kana.split("・")[0], "🔊")}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return;
    }

    // Default grouped-by-category view
    let html = "";
    filteredCats.forEach((cat) => {
      const items = cat.items
        .map((item) => ({ ...item, priority: getVocabPriority(item, cat.id) }))
        .filter((item) => matchesFilters(item, item.priority, q));
      if (items.length === 0) return;

      html += `
        <div class="card">
          <div class="card-header-row">
            <h3>${cat.title}</h3>
            <span class="badge">${items.length} items</span>
          </div>
          ${cat.note ? `<div class="trap-box" style="margin-top:0; margin-bottom:10px">⚠️ ${cat.note}</div>` : ""}
          <div style="overflow-x:auto">
            <table class="data-table vocab-table">
              <thead><tr><th>Word / Kanji</th><th>Exam Value</th><th>Pronunciation</th><th>Meaning</th><th>Audio</th></tr></thead>
              <tbody>
                ${items.map((item) => `
                  <tr>
                    <td class="jp col-word" style="font-size:1.15rem; font-weight:600">${item.html}</td>
                    <td class="col-priority">${priorityBadgeHTML(item.priority)}</td>
                    <td class="col-reading">${item.kana} <span class="romaji-text">(${item.romaji})</span></td>
                    <td class="col-meaning">${item.en}${item.note ? `<div style="font-size:0.76rem; color:var(--amber)">${item.note}</div>` : ""}</td>
                    <td class="col-audio">${speakBtnHTML(item.kana.split("・")[0], "🔊")}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    });

    container.innerHTML = html || `<div class="card"><p>No matching words found.</p></div>`;
  }

  hideMeaningToggle.addEventListener("change", () => {
    container.classList.toggle("hide-meaning", hideMeaningToggle.checked);
  });
  hideReadingToggle.addEventListener("change", () => {
    container.classList.toggle("hide-reading", hideReadingToggle.checked);
  });

  searchInput.addEventListener("input", renderVocab);
  catFilter.addEventListener("change", renderVocab);
  sortSelect.addEventListener("change", renderVocab);
  criticalToggle.addEventListener("change", renderVocab);
  renderVocab();
}

// ===== Reading & Star Ordering =====
function initReading() {
  const container = document.getElementById("readingContent");
  const sp = READING_DATA.shortPassage;
  const poster = READING_DATA.poster;
  const star = READING_DATA.starPuzzle;

  container.innerHTML = `
    <div class="grid-2">
      <div class="card">
        <h3 style="margin-top:0">1. Short Passage Practice (${rb("読解", "どっかい")})</h3>
        <div class="passage-box">
          ${sp.lines.map((l) => `<div>${l.html} ${speakBtnHTML(l.speak)}</div>`).join("")}
        </div>
        <p style="font-weight:700; margin-top:14px">${sp.question}</p>
        <div id="readingMiniQuiz" class="quiz-options">
          ${sp.options.map((opt, idx) => `
            <button type="button" class="quiz-opt" data-rq="${idx}">${opt}</button>
          `).join("")}
        </div>
        <div id="readingMiniFeedback" class="quiz-explanation hidden"></div>
      </div>

      <div class="card">
        <h3 style="margin-top:0">Useful Passage Words & Poster Breakdown</h3>
        <table class="data-table">
          <thead><tr><th>Word</th><th>Reading</th><th>Meaning</th></tr></thead>
          <tbody>
            ${READING_DATA.shortPassageWords.map((w) => `
              <tr>
                <td class="jp">${w.html} ${speakBtnHTML(w.speak)}</td>
                <td>${w.kana} <span class="romaji-text">(${w.romaji})</span></td>
                <td>${w.en}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 style="margin-top:0">2. Reading Connectors (${rb("接続詞", "せつぞくし")})</h3>
        <table class="data-table">
          <thead><tr><th>Connector</th><th>Romaji</th><th>Meaning</th></tr></thead>
          <tbody>
            ${CONNECTORS.map((c) => `
              <tr>
                <td class="jp">${c.html} ${speakBtnHTML(c.kana)}</td>
                <td class="romaji-text">${c.romaji}</td>
                <td>${c.en}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3 style="margin-top:0">3. Information Retrieval (Poster Strategy)</h3>
        <div class="passage-box">
          <div style="font-size:1.15rem; font-weight:700; margin-bottom:8px">${poster.titleHtml}</div>
          ${poster.rows.map((r) => `
            <div style="display:flex; justify-content:space-between; gap:8px; border-bottom:1px solid var(--border); padding:4px 0">
              <span><strong>${r.labelHtml}</strong> <span style="font-size:0.78rem; color:var(--text-muted)">(${r.labelEn})</span></span>
              <span>${r.valHtml} ${speakBtnHTML(r.speak)}</span>
            </div>
          `).join("")}
        </div>
        <div class="tip-box">
          <strong>Strategy:</strong> Scan directly for dates, times, fees (${rb("無料", "むりょう")} = free), deadlines (〜まで), and restrictions!
        </div>
      </div>
    </div>

    <div class="card">
      <h3 style="margin-top:0">★ Sentence Ordering Drill (Mondai 2)</h3>
      <p style="color:var(--text-muted); margin-top:0">Click the chunks below to place them in order. Find which chunk lands on the <strong>★</strong> slot!</p>
      <div class="star-slots" id="starSlotsContainer">
        <span class="jp" style="font-size:1.15rem">${star.prefixHtml}</span>
        <button type="button" class="star-slot" data-slot="0">＿＿＿</button>
        <button type="button" class="star-slot" data-slot="1">＿＿＿</button>
        <button type="button" class="star-slot is-star" data-slot="2">★ ＿＿＿</button>
        <button type="button" class="star-slot" data-slot="3">＿＿＿</button>
        <span class="jp" style="font-size:1.15rem">${star.suffixHtml}</span>
      </div>
      <div class="star-choices" id="starChoicesContainer">
        ${star.chunks.map((ch) => `
          <button type="button" class="btn-secondary" data-chunk-id="${ch.id}">
            <strong>${ch.label}.</strong> <span class="jp">${ch.html}</span>
          </button>
        `).join("")}
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center">
        <button type="button" class="btn-primary btn-sm" id="checkStarBtn">Check ★ Order</button>
        <button type="button" class="btn-secondary btn-sm" id="resetStarBtn">Reset</button>
        ${speakBtnHTML(star.fullSpeak, "🔊 Hear Full Sentence")}
      </div>
      <div id="starFeedback" class="quiz-explanation hidden"></div>
    </div>
  `;

  // Mini reading quiz handler
  const rqButtons = document.querySelectorAll("[data-rq]");
  const rqFeedback = document.getElementById("readingMiniFeedback");
  rqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.rq);
      rqButtons.forEach((b, i) => {
        b.classList.remove("correct", "wrong");
        if (i === sp.correct) b.classList.add("correct");
        else if (i === idx) b.classList.add("wrong");
      });
      rqFeedback.classList.remove("hidden");
      rqFeedback.innerHTML = idx === sp.correct
        ? `✅ Correct! ${sp.explanation}`
        : `❌ Not quite. ${sp.explanation}`;
    });
  });

  // Star ordering interactive logic
  const slots = [null, null, null, null];
  const slotEls = document.querySelectorAll("[data-slot]");
  const choiceEls = document.querySelectorAll("[data-chunk-id]");
  const starFeedback = document.getElementById("starFeedback");

  function renderStarPuzzle() {
    slotEls.forEach((el, i) => {
      const cid = slots[i];
      if (cid === null) {
        el.innerHTML = i === star.starIndex ? "★ ＿＿＿" : "＿＿＿";
      } else {
        const ch = star.chunks.find((c) => c.id === cid);
        el.innerHTML = `${i === star.starIndex ? "★ " : ""}${ch.label}. ${ch.html}`;
      }
    });
    choiceEls.forEach((btn) => {
      const cid = Number(btn.dataset.chunkId);
      btn.disabled = slots.includes(cid);
      btn.style.opacity = slots.includes(cid) ? "0.4" : "1";
    });
  }

  choiceEls.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cid = Number(btn.dataset.chunkId);
      const emptyIdx = slots.indexOf(null);
      if (emptyIdx !== -1) {
        slots[emptyIdx] = cid;
        renderStarPuzzle();
      }
    });
  });

  slotEls.forEach((el) => {
    el.addEventListener("click", () => {
      const idx = Number(el.dataset.slot);
      if (slots[idx] !== null) {
        slots[idx] = null;
        renderStarPuzzle();
      }
    });
  });

  document.getElementById("checkStarBtn").addEventListener("click", () => {
    starFeedback.classList.remove("hidden");
    if (slots.includes(null)) {
      starFeedback.innerHTML = "Fill all 4 blanks first!";
      return;
    }
    const isCorrect = slots.every((val, i) => val === star.correctOrder[i]);
    starFeedback.innerHTML = isCorrect
      ? `✅ Correct! Order: 1 → 2 → 4 → 3. The ★ answer is <strong>4 (ことが)</strong>!`
      : `❌ Not quite. Try pairing <strong>勉強する + ことが + 大切だ</strong>! Correct order: 1 → 2 → 4 → 3 (★ = 4).`;
  });

  document.getElementById("resetStarBtn").addEventListener("click", () => {
    slots.fill(null);
    starFeedback.classList.add("hidden");
    renderStarPuzzle();
  });
}

// ===== Mock Test (Part 8) =====
function initMockTest() {
  const container = document.getElementById("mockQuizContainer");
  const scoreDisplay = document.getElementById("mockScoreDisplay");
  const submitBtn = document.getElementById("submitMockBtn");
  const resetBtn = document.getElementById("resetMockBtn");
  const resultBanner = document.getElementById("mockResultBanner");

  const selections = {};
  let isGraded = false;

  function renderQuiz() {
    container.innerHTML = MOCK_QUESTIONS.map((q, qIdx) => {
      const chosen = selections[q.id];
      return `
        <div class="quiz-question" data-qid="${q.id}">
          <div class="quiz-prompt">
            <span><strong>Q${qIdx + 1}.</strong> ${q.promptHtml}</span>
            ${speakBtnHTML(q.speak, "🔊")}
          </div>
          <div class="quiz-options">
            ${q.options.map((opt, optIdx) => {
              let cls = "quiz-opt";
              if (chosen === optIdx) cls += " selected";
              if (isGraded) {
                if (optIdx === q.correct) cls += " correct";
                else if (chosen === optIdx) cls += " wrong";
              }
              return `
                <button type="button" class="${cls}" data-q="${q.id}" data-opt="${optIdx}">
                  <span>${optIdx + 1}.</span> <span>${opt}</span>
                </button>
              `;
            }).join("")}
          </div>
          ${isGraded ? `
            <div class="quiz-explanation">
              ${chosen === q.correct ? "✅ <strong>Correct!</strong>" : `❌ <strong>Answer: ${q.correct + 1}.</strong>`} ${q.explanation}
            </div>
          ` : ""}
        </div>
      `;
    }).join("");

    const answeredCount = Object.keys(selections).length;
    if (!isGraded) {
      scoreDisplay.textContent = `${answeredCount} / ${MOCK_QUESTIONS.length} Answered`;
    }
  }

  container.addEventListener("click", (e) => {
    const optBtn = e.target.closest("[data-q]");
    if (!optBtn || isGraded) return;
    const qId = Number(optBtn.dataset.q);
    const optIdx = Number(optBtn.dataset.opt);
    selections[qId] = optIdx;
    renderQuiz();
  });

  submitBtn.addEventListener("click", () => {
    isGraded = true;
    let score = 0;
    MOCK_QUESTIONS.forEach((q) => {
      if (selections[q.id] === q.correct) score++;
    });
    scoreDisplay.textContent = `Score: ${score} / ${MOCK_QUESTIONS.length}`;
    resultBanner.classList.remove("hidden");
    const passed = score >= 6;
    resultBanner.style.background = passed ? "var(--green-soft)" : "var(--amber-soft)";
    resultBanner.style.color = passed ? "var(--green)" : "var(--amber)";
    resultBanner.textContent = passed
      ? `🎉 You scored ${score}/10! Solid N4 readiness — review any missed traps above.`
      : `⚡ You scored ${score}/10. Check the explanations above and drill those patterns in Flashcards!`;
    renderQuiz();
  });

  resetBtn.addEventListener("click", () => {
    Object.keys(selections).forEach((k) => delete selections[k]);
    isGraded = false;
    resultBanner.classList.add("hidden");
    renderQuiz();
  });

  renderQuiz();
}

// ===== Boot App =====
document.addEventListener("DOMContentLoaded", () => {
  initToggles();
  initTabs();
  initOverview();
  initFlashcards();
  initGrammar();
  initKeigoAndListening();
  initVocab();
  initReading();
  initMockTest();
});
