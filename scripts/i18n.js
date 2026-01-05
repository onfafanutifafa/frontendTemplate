// ===========================
// INTERNATIONALIZATION (i18n)
// ===========================

class i18n {
  constructor() {
    this.currentLanguage = localStorage.getItem('language') || 'en';
    this.translations = {};
    this.loadLanguage(this.currentLanguage);
  }

  async loadLanguage(lang) {
    try {
      const response = await fetch(`./locales/${lang}.json`);
      this.translations = await response.json();
      this.currentLanguage = lang;
      localStorage.setItem('language', lang);
      this.updatePageText();
    } catch (error) {
      console.error(`Failed to load language ${lang}:`, error);
    }
  }

  t(key) {
    const keys = key.split('.');
    let value = this.translations;

    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) {
        console.warn(`Translation key not found: ${key}`);
        return key;
      }
    }

    return value || key;
  }

  updatePageText() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      element.textContent = this.t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      const key = element.getAttribute('data-i18n-placeholder');
      element.placeholder = this.t(key);
    });

    document.querySelectorAll('[data-i18n-value]').forEach(element => {
      const key = element.getAttribute('data-i18n-value');
      element.value = this.t(key);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(element => {
      const key = element.getAttribute('data-i18n-title');
      element.title = this.t(key);
    });
  }

  setLanguage(lang) {
    if (lang !== this.currentLanguage) {
      this.loadLanguage(lang);
    }
  }

  getLanguage() {
    return this.currentLanguage;
  }

  getAvailableLanguages() {
    return ['en', 'es', 'fr', 'de'];
  }
}

// Initialize i18n
const i18nInstance = new i18n();

// Export for use
window.i18n = i18nInstance;
