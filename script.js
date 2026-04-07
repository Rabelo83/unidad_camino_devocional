/* ============================================================
   UNIDAD — script.js
   Language toggle · Notes · Progress · Mobile nav
   ============================================================ */

const LANG_KEY     = 'unidad-lang';
const DONE_PREFIX  = 'unidad-done-';
const NOTES_PREFIX = 'unidad-notes-';
let notesInitialized = false;
let progressInitialized = false;
let accordionInitialized = false;

/* --- LANGUAGE -------------------------------------------- */
function setLanguage(lang) {
  document.body.setAttribute('data-lang', lang);
  localStorage.setItem(LANG_KEY, lang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.setLanguage === lang);
  });
}

function initLanguage() {
  const saved = localStorage.getItem(LANG_KEY) || 'es';
  setLanguage(saved);
  document.querySelectorAll('[data-set-language]').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.setLanguage));
  });
}

/* --- NOTES (localStorage) -------------------------------- */
function initNotes() {
  document.querySelectorAll('.notes-area[data-day]').forEach(area => {
    if (area.dataset.notesReady === '1') return;
    const key = NOTES_PREFIX + area.dataset.day;
    area.value = localStorage.getItem(key) || '';
    area.addEventListener('input', () => localStorage.setItem(key, area.value));
    area.dataset.notesReady = '1';
  });
  notesInitialized = true;
}

/* --- PROGRESS BAR ---------------------------------------- */
function updateProgress() {
  const cards = document.querySelectorAll('.day-card[data-day]');
  if (!cards.length) return;

  const total = cards.length;
  const done  = document.querySelectorAll('.day-card.completed').length;
  const pct   = Math.round((done / total) * 100);

  // Hero progress bar
  const fill = document.querySelector('.progress-bar-fill');
  if (fill) fill.style.width = pct + '%';

  const labelEs = document.querySelector('.progress-label [data-lang="es"]');
  const labelEn = document.querySelector('.progress-label [data-lang="en"]');
  if (labelEs) labelEs.textContent = done + ' de ' + total + ' días completados';
  if (labelEn) labelEn.textContent = done + ' of ' + total + ' days completed';

  // Sticky strip
  const stickyCount = document.getElementById('sticky-count');
  const stickyFill  = document.getElementById('sticky-bar-fill');
  if (stickyCount) stickyCount.textContent = done + ' / ' + total + ' ✓';
  if (stickyFill)  stickyFill.style.width = pct + '%';

  // Section accordion counts
  document.querySelectorAll('.accordion-section').forEach(sectionEl => {
    const countEl = sectionEl.querySelector('.accordion-count');
    if (!countEl) return;
    const sTotal = sectionEl.querySelectorAll('.day-card').length;
    const sDone  = sectionEl.querySelectorAll('.day-card.completed').length;
    countEl.textContent = sDone + ' / ' + sTotal + ' ✓';
    if (sDone === sTotal && sTotal > 0) countEl.classList.add('all-done');
    else countEl.classList.remove('all-done');
  });
}

function initProgress() {
  document.querySelectorAll('.day-card[data-day]').forEach(card => {
    const day = card.dataset.day;
    if (localStorage.getItem(DONE_PREFIX + day) === '1') {
      card.classList.add('completed');
    }
    const btn = card.querySelector('.day-complete-btn');
    if (!btn || btn.dataset.progressReady === '1') return;
    btn.addEventListener('click', () => {
      const isDone = card.classList.toggle('completed');
      localStorage.setItem(DONE_PREFIX + day, isDone ? '1' : '0');
      updateProgress();
    });
    btn.dataset.progressReady = '1';
  });
  progressInitialized = true;
  updateProgress();
}

/* --- MOBILE NAV ------------------------------------------ */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const nav       = document.querySelector('.main-nav');
  if (!hamburger || !nav) return;

  hamburger.addEventListener('click', e => {
    e.stopPropagation();
    nav.classList.toggle('open');
  });

  document.addEventListener('click', e => {
    if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
      nav.classList.remove('open');
    }
  });
}

/* --- ACTIVE NAV LINK ------------------------------------- */
function initActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (
      href === page ||
      (page === '' && href === 'index.html') ||
      (page === 'index.html' && href === 'index.html')
    ) {
      a.classList.add('active');
    }
  });
}

function refreshDynamicContent() {
  initNotes();
  initProgress();
  if (typeof initAccordion === 'function' && !accordionInitialized) {
    initAccordion();
    accordionInitialized = true;
  } else if (typeof updateProgress === 'function') {
    updateProgress();
  }
}

/* --- INIT ------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initMobileNav();
  initActiveNav();
  refreshDynamicContent();
});

document.addEventListener('unidad:days-rendered', () => {
  refreshDynamicContent();
});

window.addEventListener('load', () => {
  if (notesInitialized || progressInitialized) {
    updateProgress();
  } else {
    refreshDynamicContent();
  }
});
