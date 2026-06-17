/* ===== AUTH MODULE ===== */
const auth = {
  getUser()  { try { return JSON.parse(localStorage.getItem('user')); } catch { return null; } },
  getToken() { return localStorage.getItem('token'); },
  isLoggedIn() { return !!this.getToken(); },

  save(token, user) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/pages/auth/login.html';
  },

  /** Call at top of every protected page */
  requireAuth() {
    if (!this.isLoggedIn()) {
      window.location.href = '/pages/auth/login.html';
      return null;
    }
    return this.getUser();
  },

  /** Redirect away if already logged in */
  redirectIfAuth() {
    if (this.isLoggedIn()) window.location.href = '/pages/dashboard.html';
  },

  hasRole(...roles) {
    const u = this.getUser();
    return u && roles.includes(u.role);
  },
};
