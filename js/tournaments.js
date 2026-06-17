/* Play On - Tournaments page */
(function () {
  'use strict';

  function renderCard(t) {
    const pct = Math.round((t.registeredTeams / t.maxTeams) * 100);
    const statusClass = PlayOnUI.statusClass(t.status);
    const user = PlayOnDB.getCurrentUser();
    const registered = t.registrations && t.registrations.includes(user.id);
    const full = t.registeredTeams >= t.maxTeams;
    return '<div class="tournament-card">' +
      '<div class="t-card-top">' +
        '<span class="t-card-sport-label">' + t.sport + '</span>' +
        '<div class="t-card-name">' + t.name + '</div>' +
        '<span class="badge ' + statusClass + '">' + t.status + '</span>' +
      '</div>' +
      '<div class="t-card-body">' +
        '<div class="t-card-meta">' +
          '<div class="meta-item"><div class="meta-label">Date</div><div class="meta-value">' + PlayOnUI.formatDate(t.date) + '</div></div>' +
          '<div class="meta-item"><div class="meta-label">Format</div><div class="meta-value">' + t.format + '</div></div>' +
          '<div class="meta-item"><div class="meta-label">Location</div><div class="meta-value">' + t.location + '</div></div>' +
          '<div class="meta-item"><div class="meta-label">Organizer</div><div class="meta-value">' + t.organizerName + '</div></div>' +
        '</div>' +
        (t.prize ? '<div class="prize-tag">Prize: ' + t.prize + '</div>' : '') +
        '<div class="reg-bar">' +
          '<div class="reg-bar-header"><span>' + t.registeredTeams + ' / ' + t.maxTeams + ' teams</span><span>' + pct + '%</span></div>' +
          '<div class="prog-track"><div class="prog-fill" style="width:' + pct + '%"></div></div>' +
        '</div>' +
        '<p style="font-size:0.82rem;color:var(--text-dim);margin-bottom:14px;line-height:1.6">' + t.description + '</p>' +
        '<div class="t-card-footer">' +
          (t.status === 'completed'
            ? '<button class="btn btn-ghost btn-sm btn-full" disabled>Tournament Completed</button>'
            : registered
              ? '<button class="btn btn-secondary btn-sm btn-full" disabled>Registered</button>'
              : full
                ? '<button class="btn btn-ghost btn-sm btn-full" disabled>Full</button>'
                : '<button class="btn btn-primary btn-sm btn-full" onclick="registerTournament(\'' + t.id + '\')">Register — PKR ' + t.entryFee.toLocaleString() + '</button>') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderMyReg(t) {
    return '<div class="card">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">' +
        '<div><span class="badge badge-blue" style="margin-bottom:6px">' + t.sport + '</span><div style="font-weight:700;font-size:0.95rem">' + t.name + '</div>' +
        '<div style="font-size:0.82rem;color:var(--text-dim);margin-top:3px">' + PlayOnUI.formatDate(t.date) + ' &bull; ' + t.location + '</div></div>' +
        '<span class="badge badge-green">Registered</span>' +
      '</div>' +
    '</div>';
  }

  function loadTournaments() {
    let tournaments = PlayOnDB.getTournaments();
    const sport = document.getElementById('filter-sport').value;
    const status = document.getElementById('filter-status').value;
    const sort = document.getElementById('filter-sort').value;

    if (sport) tournaments = tournaments.filter(function (t) { return t.sport === sport; });
    if (status) tournaments = tournaments.filter(function (t) { return t.status === status; });

    tournaments.sort(function (a, b) {
      if (sort === 'prize') return (parseInt((b.prize || '0').replace(/\D/g, '')) || 0) - (parseInt((a.prize || '0').replace(/\D/g, '')) || 0);
      if (sort === 'fee') return a.entryFee - b.entryFee;
      return new Date(a.date) - new Date(b.date);
    });

    const container = document.getElementById('tournament-list');
    if (!tournaments.length) {
      container.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">&#9812;</div><div class="empty-title">No Tournaments Found</div><div class="empty-text">Try changing your filters</div></div>';
    } else {
      container.innerHTML = tournaments.map(renderCard).join('');
    }
  }

  function loadMyRegistrations() {
    const user = PlayOnDB.getCurrentUser();
    const myTourneys = PlayOnDB.getTournaments().filter(function (t) {
      return t.registrations && t.registrations.includes(user.id);
    });
    const container = document.getElementById('my-registrations');
    if (!myTourneys.length) {
      container.innerHTML = '<div class="empty-state"><div class="empty-icon">&#9812;</div><div class="empty-title">No Registrations Yet</div><div class="empty-text">Browse tournaments and register to compete!</div></div>';
    } else {
      container.innerHTML = myTourneys.map(renderMyReg).join('');
    }
  }

  window.registerTournament = function (id) {
    const t = PlayOnDB.getTournament(id);
    const user = PlayOnDB.getCurrentUser();
    if (!t) return;
    if (!t.registrations) t.registrations = [];
    if (t.registrations.includes(user.id)) { PlayOnUI.toast('Already registered!', 'info'); return; }
    t.registrations.push(user.id);
    t.registeredTeams += 1;
    PlayOnDB.saveTournament(t);
    PlayOnUI.toast('Registered for ' + t.name + '!');
    loadTournaments();
    loadMyRegistrations();
  };

  document.addEventListener('DOMContentLoaded', function () {
    PlayOnUI.initTabs('#main-tabs');

    loadTournaments();
    loadMyRegistrations();

    document.getElementById('btn-apply-filters').addEventListener('click', loadTournaments);
    document.getElementById('filter-sport').addEventListener('change', loadTournaments);
    document.getElementById('filter-status').addEventListener('change', loadTournaments);
    document.getElementById('filter-sort').addEventListener('change', loadTournaments);

    document.getElementById('create-tournament-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const user = PlayOnDB.getCurrentUser();
      const name = document.getElementById('t-name').value.trim();
      const sport = document.getElementById('t-sport').value;
      const format = document.getElementById('t-format').value;
      const date = document.getElementById('t-date').value;
      const max = parseInt(document.getElementById('t-max').value) || 16;
      const fee = parseInt(document.getElementById('t-fee').value) || 0;
      const prize = document.getElementById('t-prize').value.trim();
      const location = document.getElementById('t-location').value.trim();
      const desc = document.getElementById('t-desc').value.trim();

      const newT = {
        id: 'tn' + PlayOnDB.uid(),
        name: name,
        sport: sport,
        organizer: user.id,
        organizerName: user.name,
        date: date,
        location: location,
        entryFee: fee,
        maxTeams: max,
        registeredTeams: 0,
        format: format,
        status: 'upcoming',
        description: desc || 'Tournament created by ' + user.name + '.',
        prize: prize || 'TBD',
        registrations: [],
      };
      PlayOnDB.saveTournament(newT);
      PlayOnUI.toast('Tournament "' + name + '" created!');
      e.target.reset();
      document.querySelector('[data-tab="tab-browse"]').click();
      loadTournaments();
    });
  });
})();
