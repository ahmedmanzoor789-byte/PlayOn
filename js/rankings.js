// Rankings page: overall podium, per-sport leaderboard, and recent matches.

let boardSport = "Football";

const RANK_COLORS = ["#FFD700", "#C0C0C0", "#CD7F32"];
const rankColor = (i) => (i < 3 ? RANK_COLORS[i] : "#6B6B80");

function renderPodium() {
  const top = [...DB.players].sort((a, b) => b.rating - a.rating).slice(0, 3);
  // Display order: #2, #1 (center, bigger), #3
  const order = [1, 0, 2];
  $("#podium").innerHTML = order
    .map((idx) => {
      const p = top[idx];
      const first = idx === 0;
      return `
      <div class="podium-slot">
        <div class="place" style="color:${rankColor(idx)}">${first ? "👑 #1" : `#${idx + 1}`}</div>
        ${avatarHtml(p.avatar, first ? 64 : 48, rankColor(idx), p.verified)}
        <div class="name">${escapeHtml(p.name)}</div>
        <div class="rating" style="color:${rankColor(idx)}">${p.rating}</div>
      </div>`;
    })
    .join("");
}

function renderBoard() {
  const list = DB.players
    .filter((p) => p.sport === boardSport)
    .sort((a, b) => b.rating - a.rating);

  $("#board-title").textContent = `${boardSport} Leaderboard`;

  const el = $("#leaderboard");
  el.innerHTML = list.length
    ? list
        .map((p, i) => `
        <div class="card rank-row hoverable" style="padding:12px 16px">
          <div class="pos" style="color:${rankColor(i)}">${i < 3 ? ["🥇", "🥈", "🥉"][i] : "#" + (i + 1)}</div>
          ${avatarHtml(p.avatar, 40, SKILL_COLOR[p.skill], p.verified)}
          <div class="who">
            <div class="name">${escapeHtml(p.name)}</div>
            <div class="sub">${p.wins}W / ${p.losses}L · MVP ×${p.mvp}</div>
          </div>
          <div class="score">
            <div class="rating" style="color:${rankColor(i)}">${p.rating}</div>
            ${badgeHtml(p.skill, SKILL_COLOR[p.skill], true)}
          </div>
        </div>`)
        .join("")
    : `<div class="card empty"><div class="icon">🏅</div>No ranked players yet for ${SPORT_ICON[boardSport]} ${boardSport}. Be the first!</div>`;
}

function renderBoardFilter() {
  sportPillRow($("#sport-filter"), SPORTS, boardSport, (v) => {
    boardSport = v;
    renderBoardFilter();
    renderBoard();
  });
}

function renderRecentMatches() {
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
  renderPodium();
  renderBoardFilter();
  renderBoard();
  renderRecentMatches();
});
