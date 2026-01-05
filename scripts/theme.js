// ===========================
// THEME MANAGEMENT (Light/Dark Mode)
// ===========================

class Theme {
  constructor() {
    this.darkMode = localStorage.getItem('darkMode') === 'true';
    this.init();
  }

  init() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (localStorage.getItem('darkMode') === null) {
      this.darkMode = prefersDark;
    }

    this.applyTheme();
    this.setupListener();
  }

  applyTheme() {
    const html = document.documentElement;
    
    if (this.darkMode) {
      html.classList.add('dark-mode');
      document.body.style.colorScheme = 'dark';
    } else {
      html.classList.remove('dark-mode');
      document.body.style.colorScheme = 'light';
    }

    localStorage.setItem('darkMode', this.darkMode);
    this.updateThemeToggle();
  }

  toggle() {
    this.darkMode = !this.darkMode;
    this.applyTheme();
  }

  isDark() {
    return this.darkMode;
  }

  setDark(value) {
    this.darkMode = value;
    this.applyTheme();
  }

  updateThemeToggle() {
    const toggles = document.querySelectorAll('[data-theme-toggle]');
    toggles.forEach(toggle => {
      if (this.darkMode) {
        toggle.innerHTML = '☀️';
        toggle.setAttribute('aria-label', 'Switch to light mode');
      } else {
        toggle.innerHTML = '🌙';
        toggle.setAttribute('aria-label', 'Switch to dark mode');
      }
    });
  }

  setupListener() {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (localStorage.getItem('darkMode') === null) {
        this.darkMode = e.matches;
        this.applyTheme();
      }
    });
  }
}

const theme = new Theme();
window.theme = theme;
