/* Play On - Shared utilities */
(function () {
  'use strict';

  window.PlayOnUI = {
    toast(message, type) {
      type = type || 'success';
      let container = document.querySelector('.toast-container');
      if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
      }
      const el = document.createElement('div');
      el.className = 'toast ' + type;
      el.textContent = message;
      container.appendChild(el);
      setTimeout(function () { el.remove(); }, 3600);
    },

    openModal(id) {
      const el = document.getElementById(id);
      if (el) el.classList.add('open');
    },

    closeModal(id) {
      const el = document.getElementById(id);
      if (el) el.classList.remove('open');
    },

    initTabs(selector) {
      const wrap = document.querySelector(selector || '.tabs');
      if (!wrap) return;
      const btns = wrap.querySelectorAll('.tab-btn');
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          btns.forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          const target = btn.dataset.tab;
          document.querySelectorAll('.tab-pane').forEach(function (p) {
            p.classList.toggle('active', p.id === target);
          });
        });
      });
    },

    initials(name) {
      return (name || '').split(' ').map(function (w) { return w[0] || ''; }).slice(0, 2).join('').toUpperCase();
    },

    formatDate(str) {
      if (!str) return '';
      const d = new Date(str);
      return d.toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' });
    },

    avatarColor(id) {
      const colors = ['', 'avatar-2', 'avatar-3', 'avatar-4', 'avatar-5', 'avatar-6', 'avatar-7', 'avatar-8'];
      const num = parseInt((id || '').replace(/\D/g, '') || '0', 10);
      return colors[num % colors.length] || '';
    },

    sportAbbr(sport) {
      const map = { Football: 'FTBL', Futsal: 'FTSL', Padel: 'PDEL', Cricket: 'CRIC', Basketball: 'BSKT' };
      return map[sport] || sport.slice(0, 4).toUpperCase();
    },

    skillClass(level) {
      const map = { beginner: 'skill-beginner', intermediate: 'skill-intermediate', advanced: 'skill-advanced', pro: 'skill-pro' };
      return map[level] || 'skill-beginner';
    },

    statusClass(status) {
      const map = { upcoming: 'badge-blue', ongoing: 'badge-green', completed: 'badge-gray', open: 'badge-green' };
      return map[status] || 'badge-gray';
    },
  };

  function setNavActive() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === page);
    });
  }

  function initHamburger() {
    const btn = document.querySelector('.hamburger');
    const links = document.querySelector('.nav-links');
    if (!btn || !links) return;
    btn.addEventListener('click', function () {
      links.classList.toggle('mobile-open');
    });
    document.addEventListener('click', function (e) {
      if (!btn.contains(e.target) && !links.contains(e.target)) {
        links.classList.remove('mobile-open');
      }
    });
  }

  function updateNotifBadge() {
    const dot = document.querySelector('.notif-dot');
    if (!dot) return;
    const count = PlayOnDB.getUnreadCount();
    dot.textContent = count;
    dot.style.display = count > 0 ? 'flex' : 'none';
  }

  function initModals() {
    document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) overlay.classList.remove('open');
      });
    });
    document.querySelectorAll('.modal-close').forEach(function (btn) {
      btn.addEventListener('click', function () {
        btn.closest('.modal-overlay').classList.remove('open');
      });
    });
  }

  function initNotifBtn() {
    const btn = document.querySelector('.notif-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      PlayOnDB.markAllRead();
      updateNotifBadge();
      PlayOnUI.toast('All notifications marked as read', 'info');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setNavActive();
    initHamburger();
    updateNotifBadge();
    initModals();
    initNotifBtn();
    PlayOnUI.initTabs();
  });
})();
