/* ===== LAYOUT MODULE — dropdown sidebar ===== */
const layout = {
  init() {
    this.renderSidebar();
    this.renderTopbar();
    this.initTheme();
    this.autoOpenActiveGroup();
  },

  /* ── SIDEBAR ── */
  renderSidebar() {
    const el = document.getElementById('sidebar');
    if (!el) return;
    const user = auth.getUser();

    let html = `
      <div class="sidebar-brand" style="flex-direction: column; text-align: center; padding: 20px 10px; gap: 8px; border-bottom: 1px solid var(--border); min-height: auto;">
        <img src="/assets/images/logo.png" alt="Logo" style="height: 60px; width: auto; object-fit: contain; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));">
        <div class="brand-text">
          <h2 style="font-size: 13px; font-weight: 700; color: var(--text); line-height: 1.2;">Panti Asuhan Putri 'Aisyiyah</h2>
          <p style="font-size: 11px; color: var(--text-muted);">Wilayah Riau</p>
        </div>
      </div>
      <div class="sidebar-scroll" id="sidebarScroll">`;

    MENU_CONFIG.forEach(section => {
      if (!canSee(section.minRole, section.maxRole)) return;

      html += `<div class="sidebar-section-title sidebar-label">${section.section}</div>`;

      section.items.forEach(item => {
        if (!canSee(item.minRole, item.maxRole)) return;

        if (item.type === 'flat') {
          const active = window.location.pathname.includes(item.href.replace('/index.html','').replace('.html',''));
          html += `<a href="${item.href}" class="menu-flat ${active?'active':''}">
            <span class="menu-flat-icon">${item.icon}</span>
            <span class="sidebar-label">${item.label}</span>
          </a>`;
        } else if (item.type === 'group') {
          const groupId = 'grp_' + item.label.replace(/\s/g,'_');
          const anyActive = (item.children||[]).some(c => window.location.pathname.includes(c.href.replace('/index.html','').replace('.html','')));
          html += `<div class="menu-group ${anyActive?'open':''}" id="${groupId}">
            <div class="menu-group-header ${anyActive?'active':''}" onclick="layout.toggleGroup('${groupId}')">
              <span class="menu-group-icon">${item.icon}</span>
              <span class="menu-group-label sidebar-label">${item.label}</span>
              <span class="sidebar-arrow">›</span>
            </div>
            <div class="menu-group-children">`;

          (item.children||[]).forEach(child => {
            if (!canSee(child.minRole, child.maxRole)) return;
            const active = window.location.pathname.includes(child.href.replace('/index.html','').replace('.html',''));
            html += `<a href="${child.href}" class="menu-item ${active?'active':''}">
              <span class="menu-dot"></span>
              <span class="sidebar-label">${child.label}</span>
            </a>`;
          });

          html += `</div></div>`;
        }
      });
    });

    html += `</div>
      <div class="sidebar-footer">
        <button class="btn-logout" onclick="layout.handleLogout()">
          <span style="font-size: 15px;"><i class="fa-solid fa-right-from-bracket"></i></span><span class="sidebar-label">Keluar</span>
        </button>
      </div>`;

    el.innerHTML = html;
  },

  toggleGroup(id) {
    document.getElementById(id)?.classList.toggle('open');
  },

  autoOpenActiveGroup() {
    document.querySelectorAll('.menu-group').forEach(g => {
      if (g.querySelector('.menu-item.active')) g.classList.add('open');
    });
  },

  /* ── TOPBAR ── */
  renderTopbar() {
    const el = document.getElementById('topbar');
    if (!el) return;
    const user = auth.getUser();
    if (!user) return;

    const now = new Date();
    const dateStr = now.toLocaleDateString('id-ID', { weekday:'long', day:'2-digit', month:'long', year:'numeric' });
    const initials = user.name ? user.name.split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase() : 'U';
    const roleLabel = { admin:'Super Admin', ketua:'Ketua', sekretaris:'Sekretaris', pengurus:'Pengurus', member:'Member' }[user.role] || user.role;

    el.innerHTML = `
      <div class="topbar-left">
        <button class="btn-toggle" onclick="layout.toggleSidebar()" title="Toggle Sidebar"><i class="fa-solid fa-bars"></i></button>
      </div>
      <div class="topbar-right">
        <span class="topbar-date">${dateStr}</span>
        <button class="topbar-btn" onclick="layout.toggleTheme()" id="theme-btn" title="Ganti Tema"><i class="fa-solid fa-moon"></i></button>
        <button class="topbar-btn" onclick="window.location.href='/pages/settings/index.html#notifications'" title="Notifikasi">
          <i class="fa-solid fa-bell"></i><span class="notif-dot" id="notifDot" style="display:none"></span>
        </button>
        <div class="user-menu">
          <div class="user-avatar-sm">${initials}</div>
          <div>
            <div class="user-name-sm">${user.name}</div>
            <div class="user-role-sm">${roleLabel}</div>
          </div>
        </div>
      </div>`;

    this.initTheme();
    this.loadNotifCount();
  },

  async loadNotifCount() {
    try {
      const res = await api.get('/notifications?per_page=1');
      const count = res.unread || 0;
      const dot = document.getElementById('notifDot');
      if (dot) dot.style.display = count > 0 ? 'block' : 'none';
    } catch(_) {}
  },


  initTheme() {
    const saved = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    const btn = document.getElementById('theme-btn');
    if (btn) btn.innerHTML = saved === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  },

  toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    const btn = document.getElementById('theme-btn');
    if (btn) btn.innerHTML = next === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  },

  toggleSidebar() {
    const sb = document.getElementById('sidebar');
    const main = document.getElementById('mainWrap');
    if (window.innerWidth <= 768) {
      sb?.classList.toggle('mobile-open');
    } else {
      sb?.classList.toggle('collapsed');
      main?.classList.toggle('expanded');
    }
  },

  async handleLogout() {
    try { await api.post('/auth/logout'); } catch(_) {}
    auth.logout();
  },
};



