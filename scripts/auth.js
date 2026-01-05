// ===========================
// AUTHENTICATION MANAGEMENT
// ===========================

class Auth {
  constructor() {
    this.user = JSON.parse(localStorage.getItem('user')) || null;
    this.token = localStorage.getItem('token') || null;
  }

  register(userData) {
    const user = {
      id: Date.now(),
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      phone: userData.phone,
      createdAt: new Date().toISOString(),
    };

    const token = this.generateToken();
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);

    this.user = user;
    this.token = token;

    return { success: true, user, token };
  }

  login(email, password) {
    // Mock authentication - in real app, call backend API
    const storedUser = JSON.parse(localStorage.getItem('user')) || {};

    if (storedUser.email === email) {
      const token = this.generateToken();
      localStorage.setItem('token', token);
      this.user = storedUser;
      this.token = token;
      return { success: true, user: storedUser, token };
    }

    return { success: false, error: 'Invalid credentials' };
  }

  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    this.user = null;
    this.token = null;
    return { success: true };
  }

  isLoggedIn() {
    return !!this.token && !!this.user;
  }

  getUser() {
    return this.user;
  }

  getToken() {
    return this.token;
  }

  generateToken() {
    return `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  updateProfile(userData) {
    if (!this.user) return { success: false, error: 'Not logged in' };

    const updatedUser = { ...this.user, ...userData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    this.user = updatedUser;

    return { success: true, user: updatedUser };
  }

  changePassword(oldPassword, newPassword) {
    // Mock password change - in real app, validate old password and hash new password
    const user = this.getUser();
    if (!user) return { success: false, error: 'Not logged in' };

    // In real app, verify oldPassword against stored hash
    localStorage.setItem('passwordChanged', new Date().toISOString());
    return { success: true, message: 'Password changed successfully' };
  }
}

const auth = new Auth();
window.auth = auth;
