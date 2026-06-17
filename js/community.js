/* Play On - Community page */
(function () {
  'use strict';

  var extraRecruits = [];

  var SEED_RECRUITS = [
    { id: 'rc1', teamName: 'Lahore Falcons', sport: 'Football', position: 'Goalkeeper', city: 'Lahore', skillLevel: 'intermediate', captainName: 'Ahmed Khan', captainId: 'p1', bio: 'Competitive 7-a-side team looking for a reliable goalkeeper. Weekly training on Tue/Thu evenings. Tournaments every 2 months.', createdAt: '2025-06-18' },
    { id: 'rc2', teamName: 'Lahore Falcons', sport: 'Football', position: 'Right Winger', city: 'Lahore', skillLevel: 'intermediate', captainName: 'Ahmed Khan', captainId: 'p1', bio: 'Fast winger needed for our attacking lineup. Must be available for Sunday matches.', createdAt: '2025-06-18' },
    { id: 'rc3', teamName: 'Lahore Eagles CC', sport: 'Cricket', position: 'Fast Bowler', city: 'Lahore', skillLevel: 'advanced', captainName: 'Usman Malik', captainId: 'p7', bio: 'Premier cricket club seeking a reliable fast bowler for district league matches. Min 3 years experience.', createdAt: '2025-06-15' },
    { id: 'rc4', teamName: 'Lahore Eagles CC', sport: 'Cricket', position: 'Wicket-Keeper', city: 'Lahore', skillLevel: 'advanced', captainName: 'Usman Malik', captainId: 'p7', bio: 'Need an experienced wicket-keeper batsman for T20 and one-day formats.', createdAt: '2025-06-15' },
    { id: 'rc5', teamName: 'Capital Ballers', sport: 'Basketball', position: 'Point Guard', city: 'Islamabad', skillLevel: 'advanced', captainName: 'Omar Farooq', captainId: 'p4', bio: 'Looking for a playmaking point guard for our ISB basketball team. Weekly games every Friday at ISB Sports Complex.', createdAt: '2025-06-14' },
    { id: 'rc6', teamName: 'Karachi Padel Duo', sport: 'Padel', position: 'Doubles Partner', city: 'Karachi', skillLevel: 'pro', captainName: 'Hassan Raza', captainId: 'p2', bio: 'Ranked #1 padel player looking for a pro-level doubles partner for the upcoming Karachi Padel Open. Must be tournament-ready.', createdAt: '2025-06-12' },
  ];

  function getRecruits() {
    return SEED_RECRUITS.concat(extraRecruits);
  }

  function renderRecruitCard(r) {
    var colorClass = PlayOnUI.avatarColor(r.captainId || r.id);
    return '<div class="recruit-card">' +
      '<div class="recruit-header">' +
        '<div class="avatar avatar-md ' + colorClass + '">' + PlayOnUI.initials(r.teamName) + '</div>' +
        '<div>' +
          '<div class="recruit-pos">' + r.sport + ' &bull; ' + r.city + '</div>' +
          '<div class="recruit-title">Need ' + r.position + '</div>' +
          '<div class="recruit-team">' + r.teamName + ' &bull; Captain: ' + r.captainName + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="recruit-desc">' + r.bio + '</div>' +
      '<div class="recruit-footer">' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
          '<span class="skill-pill ' + PlayOnUI.skillClass(r.skillLevel) + '">' + r.skillLevel + '</span>' +
          '<span class="badge badge-gray">' + PlayOnUI.formatDate(r.createdAt) + '</span>' +
        '</div>' +
        '<button class="btn btn-primary btn-sm" onclick="applyTeam(\'' + r.id + '\',\'' + r.teamName.replace(/'/g,'') + '\')">Apply Now</button>' +
      '</div>' +
    '</div>';
  }

  function renderTeamCard(t) {
    var colorClass = PlayOnUI.avatarColor(t.captain);
    var openPos = t.openPositions || [];
    return '<div class="card">' +
      '<div style="display:flex;align-items:flex-start;gap:14px;margin-bottom:14px">' +
        '<div class="avatar avatar-lg ' + colorClass + '" style="border-radius:var(--radius-sm)">' + PlayOnUI.initials(t.name) + '</div>' +
        '<div style="flex:1">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">' +
            '<div><div style="font-weight:800;font-size:1rem">' + t.name + '</div>' +
            '<div style="font-size:0.82rem;color:var(--text-dim)">Captain: ' + t.captainName + ' &bull; ' + t.location + '</div></div>' +
            '<span class="badge badge-blue">' + t.sport + '</span>' +
          '</div>' +
          '<div style="margin-top:10px;font-size:0.86rem;color:var(--text-dim)">' + (t.bio || '') + '</div>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">' +
        '<div style="display:flex;gap:16px">' +
          '<div style="text-align:center"><div style="font-size:1.2rem;font-weight:900;color:var(--green)">' + t.wins + '</div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Wins</div></div>' +
          '<div style="text-align:center"><div style="font-size:1.2rem;font-weight:900;color:var(--red)">' + t.losses + '</div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Losses</div></div>' +
          '<div style="text-align:center"><div style="font-size:1.2rem;font-weight:900">' + (t.members ? t.members.length : 0) + '</div><div style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase">Members</div></div>' +
        '</div>' +
        (openPos.length > 0
          ? '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span style="font-size:0.76rem;color:var(--text-dim)">Open:</span>' + openPos.map(function (pos) { return '<span class="badge badge-green">' + pos + '</span>'; }).join('') + '</div>'
          : '<span class="badge badge-gray">Full Team</span>') +
      '</div>' +
    '</div>';
  }

  function renderFriendCard(p) {
    var colorClass = PlayOnUI.avatarColor(p.id);
    return '<div class="player-card">' +
      '<div class="avatar avatar-md ' + colorClass + '">' + PlayOnUI.initials(p.name) + '</div>' +
      '<div class="player-info">' +
        '<div class="player-name">' + p.name + (p.verified ? ' <span class="verified-badge">Verified</span>' : '') + '</div>' +
        '<div class="player-username">' + p.username + ' &bull; ' + p.location + '</div>' +
        '<div class="player-sports">' + p.sports.map(function (s) { return '<span class="badge badge-gray">' + s + '</span>'; }).join('') + '<span class="skill-pill ' + PlayOnUI.skillClass(p.skillLevel) + '" style="margin-left:4px">' + p.skillLevel + '</span></div>' +
      '</div>' +
      '<div class="player-actions">' +
        '<button class="btn btn-secondary btn-sm" onclick="PlayOnUI.toast(\'Friend request sent to ' + p.name + '!\')">+ Add Friend</button>' +
        '<button class="btn btn-outline btn-sm" onclick="PlayOnUI.toast(\'Message sent to ' + p.name + '!\', \'info\')">Message</button>' +
      '</div>' +
    '</div>';
  }

  function loadRecruits() {
    var sport = document.getElementById('r-filter-sport').value;
    var city = document.getElementById('r-filter-city').value;
    var list = getRecruits();
    if (sport) list = list.filter(function (r) { return r.sport === sport; });
    if (city) list = list.filter(function (r) { return r.city === city; });
    var container = document.getElementById('recruit-list');
    if (!list.length) {
      container.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">[R]</div><div class="empty-title">No Recruitment Posts</div><div class="empty-text">Be the first to post!</div></div>';
    } else {
      container.innerHTML = list.map(renderRecruitCard).join('');
    }
  }

  function loadTeams() {
    var teams = PlayOnDB.getTeams();
    var container = document.getElementById('teams-list');
    if (!teams.length) {
      container.innerHTML = '<div class="empty-state"><div class="empty-icon">[T]</div><div class="empty-title">No Teams Yet</div></div>';
    } else {
      container.innerHTML = teams.map(renderTeamCard).join('');
    }
  }

  function loadFriendsDiscover() {
    var sport = document.getElementById('f-filter-sport').value;
    var city = document.getElementById('f-filter-city').value;
    var user = PlayOnDB.getCurrentUser();
    var players = PlayOnDB.getPlayers().filter(function (p) { return p.id !== user.id; });
    if (sport) players = players.filter(function (p) { return p.sports.includes(sport); });
    if (city) players = players.filter(function (p) { return p.location === city; });
    var container = document.getElementById('friends-discover-list');
    if (!players.length) {
      container.innerHTML = '<div class="empty-state"><div class="empty-icon">[F]</div><div class="empty-title">No Players Found</div></div>';
    } else {
      container.innerHTML = players.map(renderFriendCard).join('');
    }
  }

  window.applyTeam = function (id, teamName) {
    document.getElementById('ap-position').value = '';
    document.getElementById('ap-msg').value = '';
    PlayOnUI.openModal('modal-apply');
    document.getElementById('apply-form').onsubmit = function (e) {
      e.preventDefault();
      PlayOnUI.toast('Application sent to ' + teamName + '!');
      PlayOnUI.closeModal('modal-apply');
    };
  };

  document.addEventListener('DOMContentLoaded', function () {
    PlayOnUI.initTabs('#main-tabs');
    loadRecruits();
    loadTeams();
    loadFriendsDiscover();

    document.getElementById('btn-filter-recruit').addEventListener('click', loadRecruits);
    document.getElementById('r-filter-sport').addEventListener('change', loadRecruits);
    document.getElementById('btn-find-friends').addEventListener('click', loadFriendsDiscover);

    document.getElementById('recruit-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var user = PlayOnDB.getCurrentUser();
      var r = {
        id: 'rc' + PlayOnDB.uid(),
        teamName: document.getElementById('rc-team').value.trim(),
        sport: document.getElementById('rc-sport').value,
        position: document.getElementById('rc-position').value.trim(),
        city: document.getElementById('rc-city').value,
        skillLevel: document.getElementById('rc-skill').value || 'any',
        captainName: user.name,
        captainId: user.id,
        bio: document.getElementById('rc-desc').value.trim() || 'Looking for players to join our team.',
        createdAt: new Date().toISOString().slice(0, 10),
      };
      extraRecruits.push(r);
      PlayOnUI.toast('Recruitment post published!');
      e.target.reset();
      PlayOnUI.closeModal('modal-post-recruit');
      loadRecruits();
    });

    var params = new URLSearchParams(window.location.search);
    if (params.get('tab') === 'friends') {
      var btn = document.querySelector('[data-tab="tab-friends"]');
      if (btn) btn.click();
    }
  });
})();
