/* ============================================================
   GEH Quiz – app.js
   ============================================================ */

// ─── State ───────────────────────────────────────────────────
let quizQuestions  = [];   // active question set
let currentIdx     = 0;
let userAnswers    = [];   // null | string (selected option text)
let showExplain    = true;
let answered       = false;

// DOM shortcuts
const $ = id => document.getElementById(id);
const qs = sel => document.querySelector(sel);
const qsa = sel => document.querySelectorAll(sel);

// ─── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  $('totalQLabel').textContent = `${questions.length} soal tersedia`;

  // Toggle label
  $('showExplain').addEventListener('change', e => {
    $('explainLabel').textContent = e.target.checked ? 'Aktif' : 'Nonaktif';
  });

  $('startBtn').addEventListener('click', startQuiz);

  // Navigation
  $('prevBtn').addEventListener('click', () => goTo(currentIdx - 1));
  $('nextBtn').addEventListener('click', () => {
    if (currentIdx < quizQuestions.length - 1) goTo(currentIdx + 1);
    else showResult();
  });

  // Side menu
  $('menuBtn').addEventListener('click', openMenu);
  $('closeMenu').addEventListener('click', closeMenu);
  $('overlay').addEventListener('click', closeMenu);
  $('finishBtn').addEventListener('click', () => { closeMenu(); showResult(); });

  // Result actions
  $('reviewBtn').addEventListener('click', openReview);
  $('restartBtn').addEventListener('click', () => showScreen('startScreen'));
  $('backFromReview').addEventListener('click', () => showScreen('resultScreen'));

  // Review filters
  qsa('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      buildReviewList(btn.dataset.filter);
    });
  });
});

// ─── SCREEN ROUTER ────────────────────────────────────────────
function showScreen(id) {
  qsa('.screen').forEach(s => {
    s.classList.remove('active');
    s.style.display = '';
  });
  const el = $(id);
  el.style.display = 'flex';
  el.classList.add('active');
  window.scrollTo(0, 0);
}

// ─── START QUIZ ───────────────────────────────────────────────
function startQuiz() {
  showExplain = $('showExplain').checked;
  const mode  = $('modeSelect').value;

  let pool = [...questions];

  if (mode === 'sequential') {
    quizQuestions = pool;
  } else if (mode === 'all') {
    quizQuestions = shuffle(pool);
  } else {
    const n = parseInt(mode);
    quizQuestions = shuffle(pool).slice(0, Math.min(n, pool.length));
  }

  // deduplicate by question text (keep first occurrence)
  const seen = new Set();
  quizQuestions = quizQuestions.filter(q => {
    if (seen.has(q.question)) return false;
    seen.add(q.question);
    return true;
  });

  userAnswers = new Array(quizQuestions.length).fill(null);
  currentIdx  = 0;

  showScreen('quizScreen');
  renderQuestion();
}

// ─── RENDER QUESTION ──────────────────────────────────────────
function renderQuestion() {
  const q = quizQuestions[currentIdx];
  answered = userAnswers[currentIdx] !== null;

  // Header
  $('progressFill').style.width = `${((currentIdx + 1) / quizQuestions.length) * 100}%`;
  $('progressText').textContent  = `${currentIdx + 1} / ${quizQuestions.length}`;
  $('scoreRunning').textContent  = userAnswers.filter(a => {
    const idx2 = userAnswers.indexOf(a);
    return a !== null && quizQuestions[idx2]?.answer === a;
  }).length;

  // Recalculate score properly
  let sc = 0;
  userAnswers.forEach((a, i) => { if (a === quizQuestions[i]?.answer) sc++; });
  $('scoreRunning').textContent = sc;

  // Question
  $('questionNumber').textContent = `Soal ${currentIdx + 1}`;
  $('questionText').textContent   = q.question;

  // Options
  const grid = $('optionsGrid');
  grid.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D', 'E'];

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.disabled  = answered;

    const lbl = document.createElement('span');
    lbl.className = 'option-label';
    lbl.textContent = labels[i] || String(i + 1);

    const txt = document.createElement('span');
    txt.textContent = opt;

    btn.append(lbl, txt);

    // Style if already answered
    if (answered) {
      if (opt === q.answer) {
        btn.classList.add(userAnswers[currentIdx] === opt ? 'correct' : 'highlight');
      } else if (opt === userAnswers[currentIdx]) {
        btn.classList.add('wrong');
      }
    }

    btn.addEventListener('click', () => selectAnswer(opt));
    grid.appendChild(btn);
  });

  // Explanation
  const panel = $('explainPanel');
  panel.hidden = true;
  panel.className = 'explain-panel';

  if (answered && showExplain) {
    const correct = userAnswers[currentIdx] === q.answer;
    panel.hidden = false;
    panel.classList.add(correct ? 'is-correct' : 'is-wrong');
    $('explainIcon').textContent  = correct ? '✅' : '❌';
    $('explainTitle').textContent = correct ? 'Jawaban Benar!' : 'Jawaban Salah';
    $('explainText').textContent  = `Jawaban yang benar adalah: ${q.answer}`;
  }

  // Footer buttons
  $('prevBtn').disabled = currentIdx === 0;
  $('nextBtn').textContent = currentIdx === quizQuestions.length - 1
    ? 'Selesai ✓'
    : 'Selanjutnya ›';

  // Dot nav
  buildDots();

  // Side menu grid
  buildSideGrid();
}

// ─── SELECT ANSWER ────────────────────────────────────────────
function selectAnswer(opt) {
  if (answered) return;
  userAnswers[currentIdx] = opt;
  answered = true;
  renderQuestion();
}

// ─── NAVIGATE ─────────────────────────────────────────────────
function goTo(idx) {
  if (idx < 0 || idx >= quizQuestions.length) return;
  currentIdx = idx;
  // Animate card
  const card = $('questionCard');
  card.style.animation = 'none';
  requestAnimationFrame(() => {
    card.style.animation = '';
    renderQuestion();
  });
}

// ─── DOT NAV ─────────────────────────────────────────────────
function buildDots() {
  const nav = $('dotNav');
  nav.innerHTML = '';
  const total = quizQuestions.length;
  const max   = 11;

  // window of visible dots
  let start = Math.max(0, currentIdx - Math.floor(max / 2));
  let end   = Math.min(total, start + max);
  if (end - start < max) start = Math.max(0, end - max);

  for (let i = start; i < end; i++) {
    const d = document.createElement('div');
    d.className = 'dot';
    if (i === currentIdx) d.classList.add('current');
    else if (userAnswers[i] !== null) {
      d.classList.add(userAnswers[i] === quizQuestions[i].answer ? 'correct' : 'wrong');
    }
    d.addEventListener('click', () => goTo(i));
    nav.appendChild(d);
  }
}

// ─── SIDE GRID ────────────────────────────────────────────────
function buildSideGrid() {
  const grid = $('sideGrid');
  grid.innerHTML = '';
  quizQuestions.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.className = 'side-num';
    btn.textContent = i + 1;

    if (i === currentIdx) btn.classList.add('current');
    else if (userAnswers[i] !== null) {
      btn.classList.add(userAnswers[i] === quizQuestions[i].answer ? 'correct' : 'wrong');
    }

    btn.addEventListener('click', () => { closeMenu(); goTo(i); });
    grid.appendChild(btn);
  });
}

// ─── MENU ─────────────────────────────────────────────────────
function openMenu()  {
  buildSideGrid();
  $('sideMenu').classList.add('open');
  $('overlay').classList.add('visible');
}
function closeMenu() {
  $('sideMenu').classList.remove('open');
  $('overlay').classList.remove('visible');
}

// ─── RESULT ───────────────────────────────────────────────────
function showResult() {
  showScreen('resultScreen');

  const total   = quizQuestions.length;
  let correct   = 0;
  let skipped   = 0;

  userAnswers.forEach((a, i) => {
    if (a === null) skipped++;
    else if (a === quizQuestions[i].answer) correct++;
  });

  const wrong = total - correct - skipped;
  const pct   = Math.round((correct / total) * 100);

  // Trophy & title
  let trophy = '🥉', title = 'Terus Berlatih!';
  if (pct >= 90) { trophy = '🏆'; title = 'Luar Biasa! Sempurna!'; }
  else if (pct >= 75) { trophy = '🥇'; title = 'Hebat! Nilai Bagus!'; }
  else if (pct >= 60) { trophy = '🥈'; title = 'Cukup Baik! Tingkatkan Lagi!'; }

  $('trophyIcon').textContent   = trophy;
  $('resultTitle').textContent  = title;
  $('resultSubtitle').textContent = `Kamu menjawab ${correct} dari ${total} soal dengan benar.`;
  $('scorePct').textContent     = `${pct}%`;
  $('statCorrect').textContent  = correct;
  $('statWrong').textContent    = wrong;
  $('statSkip').textContent     = skipped;

  // Ring animation
  const circumference = 314;
  const offset = circumference - (pct / 100) * circumference;
  const ring = $('ringFill');
  ring.style.strokeDashoffset = circumference;
  requestAnimationFrame(() => {
    ring.style.strokeDashoffset = offset;
    // Color ring
    if (pct >= 75) ring.style.stroke = '#16a34a';
    else if (pct >= 50) ring.style.stroke = '#d97706';
    else ring.style.stroke = '#dc2626';
  });
}

// ─── REVIEW ───────────────────────────────────────────────────
function openReview() {
  showScreen('reviewScreen');
  // Reset filter
  qsa('.filter-btn').forEach(b => b.classList.remove('active'));
  qs('[data-filter="all"]').classList.add('active');
  buildReviewList('all');
}

function buildReviewList(filter) {
  const list = $('reviewList');
  list.innerHTML = '';

  quizQuestions.forEach((q, i) => {
    const ua      = userAnswers[i];
    const correct = ua === q.answer;
    const skipped = ua === null;

    let status = skipped ? 'skipped' : correct ? 'correct' : 'wrong';

    if (filter === 'correct' && status !== 'correct') return;
    if (filter === 'wrong'   && status !== 'wrong')   return;

    const item = document.createElement('div');
    item.className = `review-item ${status}`;

    const badgeTxt = status === 'correct' ? '✅ Benar' : status === 'wrong' ? '❌ Salah' : '⏭ Dilewati';
    const labels   = ['A','B','C','D','E'];

    const optsHTML = q.options.map((opt, oi) => {
      let cls = '';
      if (opt === q.answer) cls = 'is-correct';
      else if (opt === ua)  cls = 'is-user-wrong';

      return `<div class="review-opt ${cls}">
                <span class="review-opt-label">${labels[oi] || oi+1}</span>
                <span>${opt}</span>
              </div>`;
    }).join('');

    item.innerHTML = `
      <div class="review-item-head">
        <span class="review-q-num">#${i + 1}</span>
        <span class="review-badge">${badgeTxt}</span>
        <span class="review-q-text">${q.question}</span>
        <span class="review-chevron">▼</span>
      </div>
      <div class="review-item-body">
        <p class="review-full-q">${q.question}</p>
        <div class="review-opts">${optsHTML}</div>
      </div>
    `;

    // Toggle expand
    const head = item.querySelector('.review-item-head');
    const body = item.querySelector('.review-item-body');
    head.addEventListener('click', () => {
      head.classList.toggle('expanded');
      body.classList.toggle('open');
    });

    list.appendChild(item);
  });

  if (list.children.length === 0) {
    list.innerHTML = '<p style="text-align:center;color:var(--gray-400);padding:40px">Tidak ada soal untuk kategori ini.</p>';
  }
}

// ─── UTILS ────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}