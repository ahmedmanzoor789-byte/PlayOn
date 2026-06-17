/* Play On - Rankings page */
(function () {
  'use strict';

  var currentSport = 'Football';

  function getPlayersForSport(sport) {
    return PlayOnDB.getPlayers().filter(function (p) { return p.sports.includes(sport); });
  }

  function renderPodium(players) {
    var podium = document.getElementById('podium');
    if (!podium) return;
    if (players.length < 1) { podium.innerHTML = '<div class="empty-state" style="width:100%"><div class="empty-text">No ranked players yet</div></div>'; return; }

    var top3 = players.slice(0, 3);
    while (top3.length < 3) top3.push(null);

    function placeHtml(p, pos) {
      if (!p) return '<div class="podium-place podium-' + pos + '"><div class="podium-stand"><div class="podium-rank">' + pos + '</div></div></div>';
      var colorClass = PlayOnUI.avatarColor(p.id);
      return '<div class="podium-place podium-' + pos + '">' +
        '<div class="podium-avatar">' +
          '<div class="avatar ' + (pos === 1 ? 'avatar-lg' : 'avatar-md') + ' ' + colorClass + '">' + PlayOnUI.initials(p.name) + '</div>' +
        '</div>' +
        '<div class="podium-name">' + p.name.split(' ')[0] + (p.verified ? ' <span class="verified-badge" style="font-size:0.6rem">V</span>' : '') + '</div>' +
        '<div class="podium-pts">' + p.stats.mvpPoints.toLocaleString() + ' pts</div>' +
        '<div class="podium-stand"><div class="podium-rank">' + pos + '</div></div>' +
      '</div>';
    }

    var order = [top3[1], top3[0], top3[2]];
    var positions = [2, 1, 3];
    podium.innerHTML = order.map(function (p, i) { return placeHtml(p, positions[i]); }).join('');
  }

  function renderTable(players, levelFilter) {
    if (levelFilter) players = players.filter(function (p) { return p.skillLevel === levelFilter; });
    var tbody = document.getElementById('rank-tbody');
    if (!players.length) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:32px;color:var(--text-dim)">No players found</td></tr>';
      return;
    }
    tbody.innerHTML = players.map(function (p, i) {
      var posClass = i === 0 ? 'rank-pos gold' : i === 1 ? 'rank-pos silver' : i === 2 ? 'rank-pos bronze' : 'rank-pos';
      var colorClass = PlayOnUI.avatarColor(p.id);
      return '<tr>' +
        '<td class="' + posClass + '">' + (i + 1) + '</td>' +
        '<td><div style="display:flex;align-items:center;gap:10px">' +
          '<div class="avatar avatar-sm ' + colorClass + '">' + PlayOnUI.initials(p.name) + '</div>' +
          '<div><div style="font-weight:700">' + p.name + '</div>' +
          '<div style="font-size:0.78rem;color:var(--text-dim)">' + p.username + '</div>' +
          (p.verified ? '<span class="verified-badge">Verified</span>' : '') +
          '</div></div></td>' +
        '<td>' + p.location + '</td>' +
        '<td><span class="skill-pill ' + PlayOnUI.skillClass(p.skillLevel) + '">' + p.skillLevel + '</span></td>' +
        '<td style="color:var(--green);font-weight:700">' + p.stats.wins + '</td>' +
        '<td style="color:var(--red)">' + p.stats.losses + '</td>' +
        '<td>' + p.stats.tournamentsPlayed + '</td>' +
        '<td><strong style="color:var(--gold);font-size:1rem">' + p.stats.mvpPoints.toLocaleString() + '</strong></td>' +
      '</tr>';
    }).join('');
  }

  function loadRankings(sport) {
    currentSport = sport;
    var players = getPlayersForSport(sport);
    players.sort(function (a, b) { return b.stats.mvpPoints - a.stats.mvpPoints; });

    var badge = document.getElementById('sport-label-badge');
    if (badge) badge.textContent = sport + ' MVP';

    var title = document.getElementById('table-title');
    if (title) title.textContent = sport + ' Rankings';

    renderPodium(players);
    renderTable(players, document.getElementById('rank-filter-level').value);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('#sport-tabs .sport-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('#sport-tabs .sport-pill').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        loadRankings(btn.dataset.sport);
      });
    });

    document.getElementById('rank-filter-level').addEventListener('change', function () {
      var players = getPlayersForSport(currentSport);
      players.sort(function (a, b) { return b.stats.mvpPoints - a.stats.mvpPoints; });
      renderTable(players, this.value);
    });

    loadRankings('Football');
  });
})();
