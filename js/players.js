// Players page: directory with sport + skill filters and follow toggles.

let playerSportFilter = "All";
let skillFilter = "All";

function playerCard(p) {
  const following = state.following.includes(p.id);
  const color = SKILL_COLOR[p.skill];
  return `
  <div class="card hoverable">
    <div style="display:flex;gap:14px;align-items:center">
      ${avatarHtml(p.avatar, 48, color, p.verified)}
      <div style="flex:1;min-width:0">
        <div class="display" style="font-size:16px;font-weight:700">${escapeHtml(p.name)}</div>
        <div style="font-size:12px;color:var(--muted)">${SPORT_ICON[p.sport]} ${p.sport} · ${escapeHtml(p.city)}</div>
        <div style="margin-top:4px">${badgeHtml(p.skill, color, true)}</div>
      </div>
      <div style="text-align:right">
        <div class="display" style="font-size:18px;font-weight:700;color:var(--accent)">${p.rating}</div>
        <div style="font-size:10px;color:var(--muted)">Rating</div>
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px">
      <div style="display:flex;gap:20px">
        <div class="statbox"><div class="value" style="font-size:17px;color:var(--accent)">${p.wins}</div><div class="label">Wins</div></div>
        <div class="statbox"><div class="value" style="font-size:17px;color:var(--orange)">${p.losses}</div><div class="label">Losses</div></div>
        <div class="statbox"><div class="value" style="font-size:17px;color:var(--purple)">${p.mvp}</div><div class="label">MVP</div></div>
      </div>
      <button class="btn btn-sm ${following ? "is-on" : ""}" data-follow="${p.id}">${following ? "Following" : "Follow"}</button>
    </div>
  </div>`;
}

function renderPlayers() {
  const list = DB.players.filter(
    (p) =>
      (playerSportFilter === "All" || p.sport === playerSportFilter) &&
      (skillFilter === "All" || p.skill === skillFilter)
  );
  const el = $("#player-list");
  el.innerHTML = list.length
    ? list.map(playerCard).join("")
    : `<div class="empty" style="grid-column:1/-1"><div class="icon">👥</div>No players match those filters yet.</div>`;

  $$("[data-follow]", el).forEach((btn) => {
    btn.addEventListener("click", () => {
      const added = toggleInList(state.following, btn.dataset.follow);
      toast(added ? "Following — you'll see their matches in your feed" : "Unfollowed");
      renderPlayers();
    });
  });
}

function renderFilters() {
  sportPillRow($("#sport-filter"), ["All", ...SPORTS], playerSportFilter, (v) => {
    playerSportFilter = v;
    renderFilters();
    renderPlayers();
  });
  sportPillRow($("#skill-filter"), ["All", ...SKILL_LEVELS], skillFilter, (v) => {
    skillFilter = v;
    renderFilters();
    renderPlayers();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderFilters();
  renderPlayers();
});
