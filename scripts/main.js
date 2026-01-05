// ===========================
// MAIN APPLICATION INITIALIZATION
// ===========================

document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

function initializeApp() {
  loadNavbar();
  initTheme();
  initLanguage();
  initNavigation();
  initEventListeners();
  updateAuthUI();
  initSearchToggle();
}

// Load navbar component
function loadNavbar() {
  const navbarContainer = document.getElementById('navbar-container');
  if (navbarContainer) {
    fetch('/components/navbar/navbar.html')
      .then(response => response.text())
      .then(html => {
        navbarContainer.innerHTML = html;
        setupNavbarListeners();
      })
      .catch(error => console.error('Error loading navbar:', error));
  }
}

// Setup navbar event listeners
function setupNavbarListeners() {
  // Language dropdown
  const languageDropdown = document.getElementById('languageDropdown');
  if (languageDropdown) {
    const button = languageDropdown.querySelector('.nav-selector');
    button.addEventListener('click', (e) => {
      e.preventDefault();
      languageDropdown.classList.toggle('open');
    });

    const items = languageDropdown.querySelectorAll('.dropdown-item');
    items.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        languageDropdown.classList.remove('open');
      });
    });
  }

  // Theme toggle - Make sure it's properly initialized
  const themeToggle = document.querySelector('[data-theme-toggle]');
  if (themeToggle) {
    themeToggle.addEventListener('click', (e) => {
      e.preventDefault();
      theme.toggle();
    });
  }

  // Language selection
  const languageItems = document.querySelectorAll('[data-set-language]');
  languageItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = item.getAttribute('data-set-language');
      i18nInstance.setLanguage(lang);
    });
  });
}

// Initialize search form toggle
function initSearchToggle() {
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchForm = document.getElementById('heroSearchForm');
  const searchCloseBtn = document.getElementById('searchCloseBtn');

  if (searchToggleBtn && searchForm) {
    searchToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const isVisible = searchForm.style.display !== 'none';
      searchForm.style.display = isVisible ? 'none' : 'flex';
      searchToggleBtn.style.display = isVisible ? 'block' : 'none';
    });
  }

  if (searchCloseBtn && searchForm) {
    searchCloseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      searchForm.style.display = 'none';
      searchToggleBtn.style.display = 'block';
    });
  }
}

function initTheme() {
  // Theme initialization is handled after navbar loads
  setTimeout(() => {
    const themeToggle = document.querySelector('[data-theme-toggle]');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        theme.toggle();
      });
    }
  }, 100);
}

function initLanguage() {
  const languageSelect = document.querySelector('[data-language-select]');
  if (languageSelect) {
    languageSelect.value = i18nInstance.getLanguage();
    languageSelect.addEventListener('change', (e) => {
      i18nInstance.setLanguage(e.target.value);
    });
  }
}

function initNavigation() {
  // Set active link based on current page
  setTimeout(() => {
    const navLinks = document.querySelectorAll('.nav-text-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && (href === '/' && currentPage === 'index.html' || href.includes(currentPage))) {
        link.classList.add('active');
      }
    });
  }, 100);
}

function initEventListeners() {
  // Form submissions
  const forms = document.querySelectorAll('form[data-validate]');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const validation = Validator.validateForm(form);
      
      if (validation.valid) {
        handleFormSubmit(form);
      }
    });
  });
}

function updateAuthUI() {
  // Wait for navbar to load then update
  setTimeout(() => {
    const isLoggedIn = auth.isLoggedIn();
    const user = auth.getUser();

    // Update navbar auth section
    const loginBtn = document.querySelector('#loginBtn');
    const registerBtn = document.querySelector('#registerBtn');
    const profileSection = document.querySelector('#profileSection');
    const logoutBtn = document.querySelector('#logoutBtn');

    if (isLoggedIn) {
      if (loginBtn) loginBtn.style.display = 'none';
      if (registerBtn) registerBtn.style.display = 'none';
      if (profileSection) profileSection.style.display = 'flex';

      if (logoutBtn) {
        logoutBtn.textContent = `${user?.firstName} - ${i18nInstance.t('nav.logout')}`;
        logoutBtn.addEventListener('click', handleLogout);
      }
    } else {
      if (loginBtn) loginBtn.style.display = 'block';
      if (registerBtn) registerBtn.style.display = 'block';
      if (profileSection) profileSection.style.display = 'none';
    }
  }, 150);
}

function handleFormSubmit(form) {
  const formType = form.getAttribute('data-form-type');
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  switch (formType) {
    case 'login':
      handleLogin(data);
      break;
    case 'register':
      handleRegister(data);
      break;
    case 'booking':
      handleBooking(data);
      break;
    case 'contact':
      handleContact(data);
      break;
    default:
      console.log('Form submitted:', data);
  }
}

function handleLogin(data) {
  const result = auth.login(data.email, data.password);
  
  if (result.success) {
    Utils.showToast(i18nInstance.t('auth.loginSuccess'), 'success');
    setTimeout(() => {
      window.location.href = '../index.html';
    }, 1500);
  } else {
    Utils.showToast(result.error, 'error');
  }
}

function handleRegister(data) {
  const result = auth.register(data);
  
  if (result.success) {
    Utils.showToast(i18nInstance.t('auth.registerSuccess'), 'success');
    setTimeout(() => {
      window.location.href = '../index.html';
    }, 1500);
  }
}

function handleBooking(data) {
  const user = auth.getUser();
  if (!user) {
    Utils.showToast('Please login to complete booking', 'error');
    window.location.href = 'login.html';
    return;
  }

  const booking = mockData.createBooking({
    userId: user.id,
    ...data,
  });

  Utils.showToast(i18nInstance.t('accommodation.bookNow'), 'success');
  
  setTimeout(() => {
    window.location.href = 'profile.html';
  }, 1500);
}

function handleContact(data) {
  Utils.showToast('Thank you for your message! We will get back to you soon.', 'success');
}

function handleLogout() {
  auth.logout();
  Utils.showToast('Logged out successfully', 'success');
  setTimeout(() => {
    window.location.href = '../index.html';
  }, 1000);
}

// Re-initialize when language changes
window.addEventListener('languageChanged', () => {
  updateAuthUI();
});
