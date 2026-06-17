/* Play On - Matchmaking page */
(function () {
  'use strict';

  var SPORTS = ['Football', 'Futsal', 'Padel', 'Cricket', 'Basketball'];

  function renderMatchCard(m, showJoin) {
    var abbr = PlayOnUI.sportAbbr(m.sport);
    return '<div class="match-card">' +
      '<div class="match-sport-icon">' + abbr + '</div>' +
      '<div>' +
        '<div class="match-title">' + m.sport + ' — ' + m.location + '</div>' +
        '<div class="match-sub">' + PlayOnUI.formatDate(m.date) + ' at ' + m.time + '</div>' +
        '<div class="match-sub" style="margin-top:2px">Posted by ' + m.creatorName + '</div>' +
        (m.note ? '<div class="match-sub" style="margin-top:6px;font-style:italic">"' + m.note + '"</div>' : '') +
        '<div class="match-tags">' +
          '<span class="skill-pill ' + PlayOnUI.skillClass(m.skillLevel) + '">' + m.skillLevel + '</span>' +
          '<span class="badge badge-gray">' + m.currentPlayers + ' players joined</span>' +
          '<span class="badge badge-green">Open</span>' +
        '</div>' +
      '</div>' +
      '<div class="spots-box">' +
        '<div class="spots-num">' + m.playersNeeded + '</div>' +
        '<div class="spots-label">Needed</div>' +
        (showJoin !== false ? '<button class="btn btn-primary btn-sm" style="margin-top:8px" onclick="joinMatch(\'' + m.id + '\')">Join</button>' : '') +
      '</div>' +
    '</div>';
  }

  function renderPlayerCard(p) {
    var colorClass = PlayOnUI.avatarColor(p.id);
    return '<div class="player-card">' +
      '<div class="avatar avatar-md ' + colorClass + '">' + PlayOnUI.initials(p.name) + '</div>' +
      '<div class="player-info">' +
        '<div class="player-name">' + p.name + (p.verified ? ' <span class="verified-badge">Verified</span>' : '') + '</div>' +
        '<div class="player-username">' + p.username + ' &bull; ' + p.location + '</div>' +
        '<div class="player-sports">' + p.sports.map(function (s) { return '<span class="badge badge-gray">' + s + '</span>'; }).join('') + '<span class="skill-pill ' + PlayOnUI.skillClass(p.skillLevel) + '" style="margin-left:4px">' + p.skillLevel + '</span></div>' +
      '</div>' +
      '<div class="player-actions">' +
        '<button class="btn btn-secondary btn-sm" onclick="addFriend(\'' + p.id + '\')">+ Add</button>' +
        '<button class="btn btn-primary btn-sm" onclick="sendMatchInvite(\'' + p.id + '\')">Invite</button>' +
      '</div>' +
    '</div>';
  }

  function renderFriendlyCard(t) {
    var colorClass = PlayOnUI.avatarColor(t.captain);
    return '<div class="recruit-card">' +
      '<div class="recruit-header">' +
        '<div class="avatar avatar-md ' + colorClass + '">' + PlayOnUI.initials(t.name) + '</div>' +
        '<div>' +
          '<div class="recruit-pos">' + t.sport + ' &bull; ' + t.location + '</div>' +
          '<div class="recruit-title">' + t.name + '</div>' +
          '<div class="recruit-team">Captain: ' + t.captainName + ' &bull; W' + t.wins + ' L' + t.losses + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="recruit-desc">' + (t.bio || 'Looking for friendly match opponents.') + '</div>' +
      '<div class="recruit-footer">' +
        '<span class="badge badge-blue">Looking for Friendly</span>' +
        '<button class="btn btn-primary btn-sm" onclick="challengeTeam(\'' + t.id + '\')">Challenge</button>' +
      '</div>' +
    '</div>';
  }

  function loadMatches() {
    var sport = document.getElementById('m-filter-sport').value;
    var skill = document.getElementById('m-filter-skill').value;
    var city = document.getElementById('m-filter-city').value;
    var matches = PlayOnDB.getMatches().filter(function (m) { return m.status === 'open'; });
    if (sport) matches = matches.filter(function (m) { return m.sport === sport; });
    if (skill) matches = matches.filter(function (m) { return m.skillLevel === skill; });
    if (city) matches = matches.filter(function (m) { return m.location.toLowerCase().includes(city.toLowerCase()); });
    var container = document.getElementById('match-list');
    if (!matches.length) {
      container.innerHTML = '<div class="empty-state"><div class="empty-icon">&#9654;</div><div class="empty-title">No Open Matches</div><div class="empty-text">Be the first to post a match request!</div><button class="btn btn-primary" onclick="PlayOnUI.openModal(\'modal-create-match\')">Post Request</button></div>';
    } else {
      container.innerHTML = matches.map(function (m) { return renderMatchCard(m, true); }).join('');
    }
  }

  function loadPlayers() {
    var sport = document.getElementById('p-filter-sport').value;
    var skill = document.getElementById('p-filter-skill').value;
    var city = document.getElementById('p-filter-city').value;
    var user = PlayOnDB.getCurrentUser();
    var players = PlayOnDB.getPlayers().filter(function (p) { return p.id !== user.id; });
    if (sport) players = players.filter(function (p) { return p.sports.includes(sport); });
    if (skill) players = players.filter(function (p) { return p.skillLevel === skill; });
    if (city) players = players.filter(function (p) { return p.location === city; });
    var container = document.getElementById('player-list');
    if (!players.length) {
      container.innerHTML = '<div class="empty-state"><div class="empty-icon">&#9837;</div><div class="empty-title">No Players Found</div><div class="empty-text">Try adjusting your filters</div></div>';
    } else {
      container.innerHTML = players.map(renderPlayerCard).join('');
    }
  }

  function loadFriendly() {
    var teams = PlayOnDB.getTeams();
    var container = document.getElementById('friendly-list');
    if (!teams.length) {
      container.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">&#9657;</div><div class="empty-title">No Teams Available</div></div>';
    } else {
      container.innerHTML = teams.map(renderFriendlyCard).join('');
    }
  }

  window.joinMatch = function (id) {
    var m = PlayOnDB.getMatches().find(function (x) { return x.id === id; });
    if (!m) return;
    m.currentPlayers += 1;
    PlayOnDB.saveMatch(m);
    PlayOnUI.toast('Joined ' + m.sport + ' match on ' + PlayOnUI.formatDate(m.date) + '!');
    loadMatches();
  };

  window.addFriend = function (id) {
    var p = PlayOnDB.getPlayer(id);
    if (p) PlayOnUI.toast('Friend request sent to ' + p.name + '!');
  };

  window.sendMatchInvite = function (id) {
    var p = PlayOnDB.getPlayer(id);
    if (p) PlayOnUI.toast('Match invite sent to ' + p.name + '!');
  };

  window.challengeTeam = function (id) {
    PlayOnUI.openModal('modal-challenge');
  };

  document.addEventListener('DOMContentLoaded', function () {
    PlayOnUI.initTabs('#main-tabs');
    loadMatches();
    loadPlayers();
    loadFriendly();

    document.getElementById('m-filter-sport').addEventListener('change', loadMatches);
    document.getElementById('m-filter-skill').addEventListener('change', loadMatches);
    document.getElementById('m-filter-city').addEventListener('change', loadMatches);
    document.getElementById('btn-find-players').addEventListener('click', loadPlayers);

    document.getElementById('create-match-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var user = PlayOnDB.getCurrentUser();
      var sport = document.getElementById('new-sport').value;
      var skill = document.getElementById('new-skill').value;
      var location = document.getElementById('new-location').value.trim();
      var date = document.getElementById('new-date').value;
      var time = document.getElementById('new-time').value;
      var needed = parseInt(document.getElementById('new-needed').value) || 4;
      var current = parseInt(document.getElementById('new-current').value) || 1;
      var note = document.getElementById('new-note').value.trim();

      var newMatch = {
        id: 'm' + PlayOnDB.uid(),
        creatorId: user.id,
        creatorName: user.name,
        sport: sport,
        location: location,
        playersNeeded: needed,
        currentPlayers: current,
        skillLevel: skill || 'intermediate',
        date: date,
        time: time || '07:00 AM',
        status: 'open',
        note: note,
      };
      PlayOnDB.saveMatch(newMatch);
      PlayOnUI.toast('Match request posted!');
      e.target.reset();
      PlayOnUI.closeModal('modal-create-match');
      loadMatches();
    });

    document.getElementById('challenge-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var sport = document.getElementById('ch-sport').value;
      PlayOnUI.toast('Challenge sent for ' + sport + '!');
      e.target.reset();
      PlayOnUI.closeModal('modal-challenge');
    });

    var params = new URLSearchParams(window.location.search);
    var sportParam = params.get('sport');
    if (sportParam) {
      var sel = document.getElementById('m-filter-sport');
      if (sel) { sel.value = sportParam; loadMatches(); }
    }
  });
})();
