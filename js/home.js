// Home page: quick stats, quick actions, and a preview of live tournaments.

function renderQuickStats() {
  const stats = [
    { label: "Your Rank", value: DB.me.rank, color: "var(--accent)" },
    { label: "Win Rate", value: DB.me.winRate, color: "var(--orange)" },
    { label: "MVP Points", value: DB.me.mvpPoints, color: "var(--purple)" },
  ];
  $("#quick-stats").innerHTML = stats
    .map(
      (s) => `
      <div class="card statbox">
        <div class="value" style="color:${s.color}">${s.value}</div>
        <div class="label">${s.label}</div>
      </div>`
    )
    .join("");
}

function renderQuickActions() {
  const actions = [
    { icon: "🎯", label: "Join a Game", sub: "Find nearby matches", href: "play.html" },
    { icon: "🏆", label: "Tournaments", sub: "Browse & register", href: "tournaments.html" },
    { icon: "👥", label: "Find Players", sub: "Recruit for your team", href: "players.html" },
    { icon: "⚽", label: "Friendly Match", sub: "Challenge a team", href: "play.html" },
  ];
  $("#quick-actions").innerHTML = actions
    .map(
      (a) => `
      <a class="card hoverable" href="${a.href}">
        <div style="font-size:26px;margin-bottom:8px">${a.icon}</div>
        <div class="display" style="font-size:16px;font-weight:700">${a.label}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:2px">${a.sub}</div>
      </a>`
    )
    .join("");
}

function renderLiveTournaments() {
  $("#live-tournaments").innerHTML = DB.tournaments
    .slice(0, 3)
    .map((t) => {
      const full = t.status === "Full";
      return `
      <a class="card hoverable" href="tournaments.html">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
          <div>
            <div class="display" style="font-size:17px;font-weight:700">${escapeHtml(t.name)}</div>
            <div style="font-size:12.5px;color:var(--muted);margin-top:2px">${SPORT_ICON[t.sport]} ${t.sport} · ${t.date}</div>
          </div>
          ${badgeHtml(t.status, full ? "#FF6B2B" : "#00E5A0", true)}
        </div>
        <div class="meta-row">
          <span>🏅 ${pkr(t.prize)}</span>
          <span>👥 ${t.teams}/${t.maxTeams} teams</span>
          <span>💰 ${pkr(t.fee)}</span>
        </div>
      </a>`;
    })
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderQuickStats();
  renderQuickActions();
  renderLiveTournaments();
});
