/* ============================================================
   THEMES.JS — Dark/Light mode + Color theme switcher
   Premium Wedding Invitation Template
   ============================================================ */

(function () {
  'use strict';

  const html         = document.documentElement;
  const modeToggle   = document.getElementById('mode-toggle');
  const sunIcon      = document.getElementById('sun-icon');
  const moonIcon     = document.getElementById('moon-icon');
  const themeDropdown = document.getElementById('theme-dropdown');
  const themeTrigger  = document.getElementById('theme-trigger');
  const themeOptions  = document.querySelectorAll('.theme-option');

  /* ── Persist preferences ── */
  const STORAGE_THEME = 'wi_theme';
  const STORAGE_MODE  = 'wi_mode';

  function getSavedTheme() { return localStorage.getItem(STORAGE_THEME) || 'luxury'; }
  function getSavedMode()  { return localStorage.getItem(STORAGE_MODE)  || 'light'; }

  /* ── Apply theme with transition ── */
  function applyTheme(theme, mode, animate = true) {
    if (animate) {
      html.classList.add('theme-changing');
      setTimeout(() => html.classList.remove('theme-changing'), 300);
    }
    html.setAttribute('data-theme', theme);
    html.setAttribute('data-mode',  mode);
    localStorage.setItem(STORAGE_THEME, theme);
    localStorage.setItem(STORAGE_MODE,  mode);

    // Update active class on options
    themeOptions.forEach(opt => {
      opt.classList.toggle('active', opt.dataset.theme === theme);
    });

    // Update mode icon
    if (mode === 'dark') {
      sunIcon.style.display  = 'none';
      moonIcon.style.display = 'block';
      modeToggle.title       = 'Switch to Light Mode';
    } else {
      sunIcon.style.display  = 'block';
      moonIcon.style.display = 'none';
      modeToggle.title       = 'Switch to Dark Mode';
    }

    // Update nav btn outline btn color for dark mode
    document.querySelectorAll('.btn-outline').forEach(btn => {
      if (mode === 'dark') {
        btn.style.color       = 'var(--text)';
        btn.style.borderColor = 'var(--border)';
      } else {
        btn.style.color       = '';
        btn.style.borderColor = '';
      }
    });
  }

  /* ── Init on load ── */
  const savedTheme = getSavedTheme();
  const savedMode  = getSavedMode();
  applyTheme(savedTheme, savedMode, false);

  /* ── Mode toggle ── */
  if (modeToggle) {
    modeToggle.addEventListener('click', () => {
      const currentMode = html.getAttribute('data-mode');
      const newMode = currentMode === 'light' ? 'dark' : 'light';
      const theme   = html.getAttribute('data-theme');
      applyTheme(theme, newMode);
    });
  }

  /* ── Theme dropdown open/close ── */
  if (themeTrigger && themeDropdown) {
    themeTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      themeDropdown.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!themeDropdown.contains(e.target) && e.target !== themeTrigger) {
        themeDropdown.classList.remove('open');
      }
    });
  }

  /* ── Theme option click ── */
  themeOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      const theme = opt.dataset.theme;
      const mode  = html.getAttribute('data-mode');
      applyTheme(theme, mode);
      themeDropdown.classList.remove('open');
    });
  });

  /* ── Keyboard accessibility ── */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') themeDropdown.classList.remove('open');
  });

  /* ── Detect system preference on first visit ── */
  if (!localStorage.getItem(STORAGE_MODE)) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) applyTheme(savedTheme, 'dark', false);
  }

  /* ── Listen for system preference changes ── */
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    // Only auto-switch if user hasn't set a preference yet
    if (!localStorage.getItem(STORAGE_MODE)) {
      const theme = html.getAttribute('data-theme');
      applyTheme(theme, e.matches ? 'dark' : 'light');
    }
  });

})();
