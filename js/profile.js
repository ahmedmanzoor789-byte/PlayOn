// Profile page for the demo user (Zain Ahmed): header, stats, premium
// analytics upsell, activity counters, and recent matches.

const me = DB.players[0];

function renderHeader() {
  $("#profile-header").innerHTML = `
    <div style="display:flex;gap:18px;align-items:center">
      ${avatarHtml(me.avatar, 72, "#00E5A0", true)}
      <div>
        <div class="display" style="font-size:26px;font-weight:700">${escapeHtml(me.name)}</div>
        <div style="font-size:13px;color:var(--muted)">${SPORT_ICON[me.sport]} ${me.sport} · ${escapeHtml(me.city)}, Pakistan</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
          ${badgeHtml("Verified", "#00E5A0")}
          ${badgeHtml(me.skill, SKILL_COLOR[me.skill])}
          ${state.premium ? badgeHtml("Premium", "#FFD700") : ""}
        </div>
      </div>
    </div>`;

  const stats = [
    ["Rating", me.rating, "#00E5A0"],
    ["Wins", me.wins, "#4CAF50"],
    ["Losses", me.losses, "#FF6B2B"],
    ["MVP", me.mvp, "#a78bfa"],
  ];
  $("#profile-stats").innerHTML = stats
    .map(([label, value, color]) => `
      <div class="statbox">
        <div class="value" style="color:${color}">${value}</div>
        <div class="label">${label}</div>
      </div>`)
    .join("");
}

function renderPremium() {
  const el = $("#premium-card");
  if (!state.premium) {
    el.innerHTML = `
    <div class="card" style="background:linear-gradient(135deg,rgba(255,215,0,0.08),var(--card) 55%);border-color:rgba(255,215,0,0.3)">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <div>
          <div class="display" style="font-size:17px;font-weight:700;color:var(--rank1)">⭐ PlayOn Premium</div>
          <div style="font-size:12.5px;color:var(--muted);margin-top:2px">Unlock your full performance profile</div>
        </div>
        <div class="display" style="font-size:15px;font-weight:700;color:var(--rank1)">PKR 499/mo</div>
      </div>
      <div style="font-size:12.5px;color:var(--muted);margin:12px 0">Win rate · Performance analytics · Ranking history · Match breakdowns</div>
      <button class="btn btn-block btn-gold" id="unlock-premium">Unlock Premium</button>
    </div>`;
    $("#unlock-premium").addEventListener("click", () => {
      state.premium = true;
      saveState();
      renderHeader();
      renderPremium();
      toast("Premium unlocked — enjoy your analytics ⭐");
    });
  } else {
    const cells = [
      ["Win Rate", "80%", "#00E5A0"],
      ["Avg Score", "7.8/10", "#2196F3"],
      ["Streak", "W4", "#4CAF50"],
      ["Global Rank", DB.me.rank, "#FFD700"],
    ];
    el.innerHTML = `
    <div class="card" style="background:linear-gradient(135deg,rgba(255,215,0,0.08),var(--card) 55%);border-color:rgba(255,215,0,0.3)">
      <div class="display" style="font-size:15px;font-weight:700;color:var(--rank1);margin-bottom:12px">⭐ Premium Analytics</div>
      <div class="grid grid-4" style="gap:8px">
        ${cells.map(([k, v, c]) => `
          <div class="info-cell" style="text-align:center;padding:12px 8px">
            <div class="k">${k}</div>
            <div class="v" style="font-size:18px;color:${c}">${v}</div>
          </div>`).join("")}
      </div>
    </div>`;
  }
}

function renderActivity() {
  const cells = [
    ["🏆", "Tournaments", state.registered.length, "tournaments.html"],
    ["🎯", "Games Joined", state.joined.length, "play.html"],
    ["👥", "Following", state.following.length, "players.html"],
    ["📨", "Applications", state.applied.length, "play.html"],
  ];
  $("#activity-grid").innerHTML = cells
    .map(([icon, label, count, href]) => `
      <a class="card hoverable statbox" href="${href}" style="padding:16px 12px">
        <div style="font-size:22px;margin-bottom:4px">${icon}</div>
        <div class="value" style="color:var(--accent)">${count}</div>
        <div class="label">${label}</div>
      </a>`)
    .join("");
}

function renderMatches() {
  $("#recent-matches").innerHTML = DB.recentMatches
    .map((m) => {
      const win = m.result === "Win";
      return `
      <div class="match-row">
        <div class="left">
          <div class="result-chip ${win ? "win" : "loss"}">${win ? "✅" : "❌"}</div>
          <div>
            <div class="opp">${escapeHtml(m.opp)}</div>
            <div class="sub">${SPORT_ICON[m.sport]} ${m.sport}</div>
          </div>
        </div>
        <div class="delta ${win ? "win" : "loss"}">${m.delta}<div class="lbl">Rating</div></div>
      </div>`;
    })
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderPremium();
  renderActivity();
  renderMatches();
});
