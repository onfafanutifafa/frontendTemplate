// ===========================
// FORM VALIDATION
// ===========================

class Validator {
  static emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  static phoneRegex = /^[\d\s\-\+\(\)]+$/;
  static passwordMinLength = 8;

  static validateEmail(email) {
    if (!email) return { valid: false, error: i18n.t('messages.required') };
    if (!this.emailRegex.test(email)) return { valid: false, error: i18n.t('messages.invalidEmail') };
    return { valid: true };
  }

  static validatePassword(password) {
    if (!password) return { valid: false, error: i18n.t('messages.required') };
    if (password.length < this.passwordMinLength) {
      return { valid: false, error: `${i18n.t('messages.minLength')} ${this.passwordMinLength}` };
    }
    return { valid: true };
  }

  static validatePasswordMatch(password, confirmPassword) {
    if (password !== confirmPassword) {
      return { valid: false, error: i18n.t('messages.passwordMismatch') };
    }
    return { valid: true };
  }

  static validateName(name) {
    if (!name || name.trim().length === 0) return { valid: false, error: i18n.t('messages.required') };
    if (name.length < 2) return { valid: false, error: i18n.t('messages.minLength') };
    return { valid: true };
  }

  static validatePhone(phone) {
    if (!phone) return { valid: false, error: i18n.t('messages.required') };
    if (!this.phoneRegex.test(phone)) return { valid: false, error: 'Invalid phone number' };
    return { valid: true };
  }

  static validateCardNumber(cardNumber) {
    const cleaned = cardNumber.replace(/\s/g, '');
    if (!/^\d{13,19}$/.test(cleaned)) return { valid: false, error: 'Invalid card number' };
    return { valid: true };
  }

  static validateCVV(cvv) {
    if (!/^\d{3,4}$/.test(cvv)) return { valid: false, error: 'Invalid CVV' };
    return { valid: true };
  }

  static validateExpiryDate(expiryDate) {
    const [month, year] = expiryDate.split('/');
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;

    if (!month || !year) return { valid: false, error: 'Invalid expiry date' };
    if (parseInt(year) < currentYear) return { valid: false, error: 'Card expired' };
    if (parseInt(year) === currentYear && parseInt(month) < currentMonth) {
      return { valid: false, error: 'Card expired' };
    }
    return { valid: true };
  }

  static validateForm(form) {
    const formData = new FormData(form);
    const errors = {};

    for (const [name, value] of formData.entries()) {
      const field = form.querySelector(`[name="${name}"]`);
      if (!field) continue;

      const validators = field.getAttribute('data-validate');
      if (!validators) continue;

      const validatorTypes = validators.split('|');
      for (const type of validatorTypes) {
        let result = { valid: true };

        switch (type.trim()) {
          case 'email':
            result = this.validateEmail(value);
            break;
          case 'password':
            result = this.validatePassword(value);
            break;
          case 'name':
            result = this.validateName(value);
            break;
          case 'phone':
            result = this.validatePhone(value);
            break;
          case 'card':
            result = this.validateCardNumber(value);
            break;
          case 'cvv':
            result = this.validateCVV(value);
            break;
          case 'expiry':
            result = this.validateExpiryDate(value);
            break;
          case 'required':
            result = !value ? { valid: false, error: i18n.t('messages.required') } : { valid: true };
            break;
        }

        if (!result.valid) {
          errors[name] = result.error;
          this.showFieldError(field, result.error);
          break;
        } else {
          this.clearFieldError(field);
        }
      }
    }

    return Object.keys(errors).length === 0 ? { valid: true } : { valid: false, errors };
  }

  static showFieldError(field, error) {
    field.classList.add('is-invalid');
    field.classList.remove('is-valid');

    let errorElement = field.nextElementSibling;
    if (!errorElement || !errorElement.classList.contains('error-message')) {
      errorElement = document.createElement('div');
      errorElement.className = 'error-message';
      field.parentNode.insertBefore(errorElement, field.nextSibling);
    }
    errorElement.textContent = error;
  }

  static clearFieldError(field) {
    field.classList.remove('is-invalid');
    field.classList.add('is-valid');

    const errorElement = field.nextElementSibling;
    if (errorElement && errorElement.classList.contains('error-message')) {
      errorElement.textContent = '';
    }
  }
}

window.Validator = Validator;
