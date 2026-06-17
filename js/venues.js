/* Play On - Venues page */
(function () {
  'use strict';

  var ICONS = { Football: '[F]', Futsal: '[FS]', Padel: '[P]', Cricket: '[C]', Basketball: '[B]', 'Multi-sport': '[M]' };

  function renderVenueCard(v) {
    var icon = v.icon || ICONS[v.type] || '[V]';
    var availClass = v.available ? 'green' : 'red';
    var availText = v.available ? 'Available Now' : 'Currently Booked';
    return '<div class="venue-card">' +
      '<div class="venue-thumb"><span style="font-weight:900;font-size:2rem;color:var(--green);opacity:0.8">' + icon + '</span></div>' +
      '<div class="venue-body">' +
        '<div class="venue-name">' + v.name + '</div>' +
        '<div class="venue-location">' + v.location + '</div>' +
        '<div class="venue-sports">' +
          v.sports.map(function (s) { return '<span class="badge badge-gray">' + s + '</span>'; }).join('') +
        '</div>' +
        '<div style="font-size:0.82rem;color:var(--text-dim);margin-bottom:12px;line-height:1.55">' + v.description + '</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">' +
          '<div class="venue-availability"><div class="avail-dot ' + availClass + '"></div><span style="color:var(' + (v.available ? '--green' : '--red') + ');font-weight:600">' + availText + '</span></div>' +
          '<span class="badge badge-gray">' + v.courts + ' courts</span>' +
        '</div>' +
        '<div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:14px">Open: ' + v.hours + '</div>' +
        '<div style="display:flex;gap:8px">' +
          '<button class="btn btn-secondary btn-sm btn-full" onclick="showVenueDetail(\'' + v.id + '\')">View Details</button>' +
          (v.available
            ? '<button class="btn btn-primary btn-sm" onclick="PlayOnUI.toast(\'Booking coming soon!\', \'info\')">Book</button>'
            : '<button class="btn btn-ghost btn-sm" disabled>Fully Booked</button>') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function loadVenues() {
    var sport = document.getElementById('v-filter-sport').value;
    var city = document.getElementById('v-filter-city').value;
    var availOnly = document.getElementById('v-filter-avail').value === 'true';
    var venues = PlayOnDB.getVenues();
    if (sport) venues = venues.filter(function (v) { return v.sports.includes(sport); });
    if (city) venues = venues.filter(function (v) { return v.location.includes(city); });
    if (availOnly) venues = venues.filter(function (v) { return v.available; });

    var container = document.getElementById('venue-list');
    if (!venues.length) {
      container.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">[V]</div><div class="empty-title">No Venues Found</div><div class="empty-text">Try changing filters</div></div>';
    } else {
      container.innerHTML = venues.map(renderVenueCard).join('');
    }
    updateStats();
  }

  function updateStats() {
    var all = PlayOnDB.getVenues();
    document.getElementById('stat-total').textContent = all.length;
    document.getElementById('stat-avail').textContent = all.filter(function (v) { return v.available; }).length;
    document.getElementById('stat-courts').textContent = all.reduce(function (s, v) { return s + v.courts; }, 0);
  }

  window.showVenueDetail = function (id) {
    var v = PlayOnDB.getVenues().find(function (x) { return x.id === id; });
    if (!v) return;
    document.getElementById('modal-venue-name').textContent = v.name;
    var availClass = v.available ? 'green' : 'red';
    var availText = v.available ? 'Available Now' : 'Currently Booked';
    document.getElementById('modal-venue-body').innerHTML =
      '<div style="margin-bottom:16px"><span class="badge badge-gray">' + v.type + '</span></div>' +
      '<div style="font-size:0.82rem;color:var(--text-dim);margin-bottom:14px">' + v.location + '</div>' +
      '<p style="font-size:0.88rem;color:var(--text-dim);margin-bottom:18px;line-height:1.65">' + v.description + '</p>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px">' +
        '<div class="stat-card" style="padding:14px"><div style="font-size:1.2rem;font-weight:900;color:var(--green)">' + v.courts + '</div><div style="font-size:0.72rem;color:var(--text-dim);text-transform:uppercase;margin-top:3px">Courts</div></div>' +
        '<div class="stat-card" style="padding:14px"><div class="venue-availability"><div class="avail-dot ' + availClass + '"></div><span style="font-weight:700;font-size:0.88rem;color:var(' + (v.available ? '--green' : '--red') + ')">' + availText + '</span></div></div>' +
      '</div>' +
      '<div style="margin-bottom:14px"><div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:var(--text-dim);margin-bottom:8px">Sports Available</div><div style="display:flex;gap:6px;flex-wrap:wrap">' + v.sports.map(function (s) { return '<span class="badge badge-blue">' + s + '</span>'; }).join('') + '</div></div>' +
      '<div style="margin-bottom:20px"><div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:var(--text-dim);margin-bottom:4px">Opening Hours</div><div style="font-size:0.9rem">' + v.hours + '</div></div>' +
      '<button class="btn btn-primary btn-full" onclick="PlayOnUI.toast(\'Court booking coming soon!\', \'info\')">Book a Court (Coming Soon)</button>';
    PlayOnUI.openModal('modal-venue');
  };

  document.addEventListener('DOMContentLoaded', function () {
    loadVenues();
    document.getElementById('btn-filter-venues').addEventListener('click', loadVenues);
    document.getElementById('v-filter-sport').addEventListener('change', loadVenues);
    document.getElementById('v-filter-city').addEventListener('change', loadVenues);
    document.getElementById('v-filter-avail').addEventListener('change', loadVenues);
  });
})();
