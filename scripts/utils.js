// ===========================
// UTILITY FUNCTIONS
// ===========================

const Utils = {
  // DOM Manipulation
  $(selector) {
    return document.querySelector(selector);
  },

  $$(selector) {
    return document.querySelectorAll(selector);
  },

  createElement(tag, options = {}) {
    const element = document.createElement(tag);
    if (options.className) element.className = options.className;
    if (options.id) element.id = options.id;
    if (options.text) element.textContent = options.text;
    if (options.html) element.innerHTML = options.html;
    if (options.attrs) {
      Object.entries(options.attrs).forEach(([key, value]) => {
        element.setAttribute(key, value);
      });
    }
    return element;
  },

  addClass(element, className) {
    if (element) element.classList.add(className);
  },

  removeClass(element, className) {
    if (element) element.classList.remove(className);
  },

  toggleClass(element, className) {
    if (element) element.classList.toggle(className);
  },

  hasClass(element, className) {
    return element ? element.classList.contains(className) : false;
  },

  // URL & Navigation
  getQueryParam(param) {
    const params = new URLSearchParams(window.location.search);
    return params.get(param);
  },

  getAllQueryParams() {
    return Object.fromEntries(new URLSearchParams(window.location.search));
  },

  navigateTo(path, params = {}) {
    const url = new URL(path, window.location.origin);
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
    window.location.href = url.toString();
  },

  // Format & Conversion
  formatCurrency(amount, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  },

  formatDate(date, format = 'short') {
    const options = {
      short: { year: 'numeric', month: 'short', day: 'numeric' },
      long: { year: 'numeric', month: 'long', day: 'numeric' },
      full: { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' },
    };
    return new Date(date).toLocaleDateString('en-US', options[format] || options.short);
  },

  formatDatetime(date) {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  },

  calculateNights(checkIn, checkOut) {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  },

  // String Utilities
  capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  truncate(str, length) {
    return str.length > length ? str.substring(0, length) + '...' : str;
  },

  slugify(str) {
    return str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_]+/g, '-')
      .replace(/^-+|-+$/g, '');
  },

  // Array Utilities
  shuffle(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  },

  chunk(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  },

  groupBy(array, key) {
    return array.reduce((result, item) => {
      const group = item[key];
      if (!result[group]) result[group] = [];
      result[group].push(item);
      return result;
    }, {});
  },

  // Storage
  setStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  getStorage(key) {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  },

  removeStorage(key) {
    localStorage.removeItem(key);
  },

  clearStorage() {
    localStorage.clear();
  },

  // Notifications
  showToast(message, type = 'info', duration = 3000) {
    const container = Utils.$('.toast-container') || Utils.createElement('div', {
      className: 'toast-container',
    });

    if (!Utils.$('.toast-container')) {
      document.body.appendChild(container);
    }

    const toast = Utils.createElement('div', {
      className: `toast ${type}`,
      text: message,
    });

    container.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, duration);
  },

  showAlert(message, type = 'info') {
    const alertDiv = Utils.createElement('div', {
      className: `alert alert-${type} fade-in`,
      html: `
        <strong>${Utils.capitalize(type)}!</strong>
        ${message}
      `,
    });
    document.body.insertBefore(alertDiv, document.body.firstChild);
    setTimeout(() => alertDiv.remove(), 5000);
  },

  // Loading
  showLoading(target = 'body') {
    const spinner = Utils.createElement('div', {
      className: 'spinner',
      id: 'app-spinner',
    });
    Utils.$(target).appendChild(spinner);
  },

  hideLoading() {
    const spinner = Utils.$('#app-spinner');
    if (spinner) spinner.remove();
  },

  // Debounce & Throttle
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  },

  // API Mock (for development)
  async fetchMock(url, options = {}) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          ok: true,
          json: async () => ({ success: true }),
        });
      }, 500);
    });
  },
};

window.Utils = Utils;
