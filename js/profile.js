/* Play On - Profile page */
(function () {
  'use strict';

  var ACHIEVEMENTS_DATA = [
    { key: 'Tournament Winner', icon: '[T]', desc: 'Won a tournament' },
    { key: 'MVP Football', icon: '[M]', desc: 'MVP in Football' },
    { key: 'MVP Cricket', icon: '[M]', desc: 'MVP in Cricket' },
    { key: 'MVP Padel', icon: '[M]', desc: 'MVP in Padel' },
    { key: 'MVP Tournament', icon: '[M]', desc: 'Tournament MVP' },
    { key: '10-Win Streak', icon: '[S]', desc: '10 consecutive wins' },
    { key: 'Ranked #1 Padel', icon: '[1]', desc: 'Ranked #1 in Padel' },
    { key: 'National Champion', icon: '[C]', desc: 'National champion' },
    { key: 'Verified Player', icon: '[V]', desc: 'Identity verified' },
    { key: 'Best Goalkeeper Award', icon: '[G]', desc: 'Best goalkeeper' },
    { key: 'Top Scorer Football', icon: '[S]', desc: 'Top scorer' },
    { key: 'Top Scorer Basketball', icon: '[S]', desc: 'Top scorer' },
    { key: 'Century Scorer', icon: '[C]', desc: 'Scored a century' },
    { key: 'National League Winner', icon: '[L]', desc: 'League winner' },
    { key: 'Captain Award', icon: '[A]', desc: 'Best captain' },
  ];

  var HISTORY_SEED = [
    { sport: 'Football', opponent: 'Zain\'s XI', date: '2025-06-15', location: 'Johar Town Ground', result: 'win' },
    { sport: 'Futsal', opponent: 'Karachi Ballers', date: '2025-06-10', location: 'Sports City', result: 'win' },
    { sport: 'Football', opponent: 'Capital FC', date: '2025-06-04', location: 'F-9 Park', result: 'loss' },
    { sport: 'Futsal', opponent: 'Lahore United', date: '2025-05-28', location: 'Sports City', result: 'win' },
    { sport: 'Football', opponent: 'DHA Strikers', date: '2025-05-20', location: 'DHA Ground', result: 'win' },
    { sport: 'Futsal', opponent: 'Gulshan FC', date: '2025-05-12', location: 'Gulshan Arena', result: 'loss' },
  ];

  function renderProfile(user) {
    var colorClass = PlayOnUI.avatarColor(user.id);
    var avatar = document.getElementById('profile-avatar');
    if (avatar) { avatar.className = 'avatar avatar-xxl ' + colorClass; avatar.textContent = PlayOnUI.initials(user.name); }

    var name = document.getElementById('profile-name');
    if (name) name.innerHTML = user.name + (user.verified ? ' <span class="verified-badge">Verified</span>' : '');

    var uname = document.getElementById('profile-username');
    if (uname) uname.textContent = user.username;

    var bio = document.getElementById('profile-bio');
    if (bio) bio.textContent = user.bio;

    var meta = document.getElementById('profile-meta');
    if (meta) {
      meta.innerHTML =
        '<div class="profile-meta-item"><span>&#9679;</span> ' + user.location + '</div>' +
        user.sports.map(function (s) { return '<div class="profile-meta-item"><span class="badge badge-gray">' + s + '</span></div>'; }).join('') +
        '<div class="profile-meta-item"><span class="skill-pill ' + PlayOnUI.skillClass(user.skillLevel) + '">' + user.skillLevel + '</span></div>';
    }
  }

  function renderStats(user) {
    var s = user.stats;
    var container = document.getElementById('stats-row');
    if (!container) return;
    var winRate = s.wins + s.losses > 0 ? Math.round((s.wins / (s.wins + s.losses)) * 100) : 0;
    container.innerHTML =
      '<div class="stat-card"><div class="stat-value green">' + s.wins + '</div><div class="stat-label">Wins</div></div>' +
      '<div class="stat-card"><div class="stat-value" style="color:var(--red)">' + s.losses + '</div><div class="stat-label">Losses</div></div>' +
      '<div class="stat-card"><div class="stat-value gold">' + s.mvpPoints.toLocaleString() + '</div><div class="stat-label">MVP Points</div></div>' +
      '<div class="stat-card"><div class="stat-value blue">#' + s.ranking + '</div><div class="stat-label">Ranking</div></div>';
  }

  function renderAchievements(user) {
    var grid = document.getElementById('achievements-grid');
    if (!grid) return;
    if (!user.achievements || !user.achievements.length) {
      grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">[A]</div><div class="empty-title">No Achievements Yet</div><div class="empty-text">Start playing to earn achievements!</div></div>';
      return;
    }
    grid.innerHTML = user.achievements.map(function (key) {
      var data = ACHIEVEMENTS_DATA.find(function (a) { return a.key === key; }) || { key: key, icon: '[A]', desc: '' };
      return '<div class="achievement-card">' +
        '<div class="achievement-icon" style="color:var(--gold);font-weight:800;font-size:1.2rem">' + data.icon + '</div>' +
        '<div class="achievement-name">' + key + '</div>' +
        '<div class="achievement-desc">' + data.desc + '</div>' +
      '</div>';
    }).join('');
  }

  function renderHistory() {
    var tbody = document.querySelector('#history-table tbody');
    if (!tbody) return;
    tbody.innerHTML = HISTORY_SEED.map(function (h) {
      return '<tr>' +
        '<td><span class="badge badge-gray">' + h.sport + '</span></td>' +
        '<td style="font-weight:600">' + h.opponent + '</td>' +
        '<td>' + PlayOnUI.formatDate(h.date) + '</td>' +
        '<td>' + h.location + '</td>' +
        '<td class="' + (h.result === 'win' ? 'result-win' : 'result-loss') + '">' + (h.result === 'win' ? 'WIN' : 'LOSS') + '</td>' +
      '</tr>';
    }).join('');
  }

  function renderTournaments() {
    var user = PlayOnDB.getCurrentUser();
    var myT = PlayOnDB.getTournaments().filter(function (t) { return t.registrations && t.registrations.includes(user.id); });
    var container = document.getElementById('profile-tournaments');
    if (!container) return;
    if (!myT.length) {
      container.innerHTML = '<div class="empty-state"><div class="empty-icon">[T]</div><div class="empty-title">No Tournaments</div><div class="empty-text">Register for a tournament to compete!</div><a href="tournaments.html" class="btn btn-primary">Browse Tournaments</a></div>';
    } else {
      container.innerHTML = myT.map(function (t) {
        var statusClass = PlayOnUI.statusClass(t.status);
        return '<div class="card flex-between" style="flex-wrap:wrap;gap:12px">' +
          '<div><span class="badge badge-blue" style="margin-bottom:6px">' + t.sport + '</span>' +
          '<div style="font-weight:700">' + t.name + '</div>' +
          '<div style="font-size:0.82rem;color:var(--text-dim);margin-top:3px">' + PlayOnUI.formatDate(t.date) + ' &bull; ' + t.location + '</div></div>' +
          '<span class="badge ' + statusClass + '">' + t.status + '</span>' +
        '</div>';
      }).join('');
    }
  }

  function renderFriends() {
    var user = PlayOnDB.getCurrentUser();
    var friends = (user.friends || []).map(function (id) { return PlayOnDB.getPlayer(id); }).filter(Boolean);
    var container = document.getElementById('friends-list');
    if (!container) return;
    if (!friends.length) {
      container.innerHTML = '<div class="empty-state"><div class="empty-icon">[F]</div><div class="empty-title">No Friends Yet</div><div class="empty-text">Find players and add them as friends!</div><a href="matchmaking.html" class="btn btn-primary">Find Players</a></div>';
    } else {
      container.innerHTML = friends.map(function (p) {
        var colorClass = PlayOnUI.avatarColor(p.id);
        return '<div class="player-card">' +
          '<div class="avatar avatar-md ' + colorClass + '">' + PlayOnUI.initials(p.name) + '</div>' +
          '<div class="player-info">' +
            '<div class="player-name">' + p.name + (p.verified ? ' <span class="verified-badge">Verified</span>' : '') + '</div>' +
            '<div class="player-username">' + p.username + ' &bull; ' + p.location + '</div>' +
            '<div class="player-sports">' + p.sports.map(function (s) { return '<span class="badge badge-gray">' + s + '</span>'; }).join('') + '</div>' +
          '</div>' +
          '<div class="player-actions">' +
            '<span class="skill-pill ' + PlayOnUI.skillClass(p.skillLevel) + '">' + p.skillLevel + '</span>' +
            '<button class="btn btn-primary btn-sm" onclick="PlayOnUI.toast(\'Match invite sent to ' + p.name + '!\')">Invite to Game</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }
  }

  function initEditForm(user) {
    var form = document.getElementById('edit-profile-form');
    if (!form) return;
    document.getElementById('ep-name').value = user.name;
    document.getElementById('ep-username').value = user.username;
    document.getElementById('ep-bio').value = user.bio;
    document.getElementById('ep-location').value = user.location;
    document.getElementById('ep-skill').value = user.skillLevel;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var players = PlayOnDB.getPlayers();
      var idx = players.findIndex(function (p) { return p.id === user.id; });
      if (idx < 0) return;
      players[idx].name = document.getElementById('ep-name').value.trim() || players[idx].name;
      players[idx].username = document.getElementById('ep-username').value.trim() || players[idx].username;
      players[idx].bio = document.getElementById('ep-bio').value.trim();
      players[idx].location = document.getElementById('ep-location').value;
      players[idx].skillLevel = document.getElementById('ep-skill').value;
      localStorage.setItem('po_players', JSON.stringify(players));
      PlayOnUI.closeModal('modal-edit-profile');
      PlayOnUI.toast('Profile updated!');
      var updated = PlayOnDB.getCurrentUser();
      renderProfile(updated);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    PlayOnUI.initTabs('#main-tabs');
    var user = PlayOnDB.getCurrentUser();
    renderProfile(user);
    renderStats(user);
    renderAchievements(user);
    renderHistory();
    renderTournaments();
    renderFriends();
    initEditForm(user);
  });
})();
