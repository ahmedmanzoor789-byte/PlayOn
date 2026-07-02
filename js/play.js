// Matchmaking page: open games to join, a post-a-game form, and team recruitment.

let gameSportFilter = "All";

function gameCard(g) {
  const joined = state.joined.includes(g.id);
  return `
  <div class="card hoverable">
    <div style="display:flex;gap:12px;align-items:center;margin-bottom:12px">
      <div style="font-size:30px">${SPORT_ICON[g.sport]}</div>
      <div style="min-width:0">
        <div class="display" style="font-size:16px;font-weight:700">${escapeHtml(g.location)}</div>
        <div style="font-size:12.5px;color:var(--muted)">${escapeHtml(g.time)}</div>
      </div>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px">
      ${badgeHtml(g.skill, SKILL_COLOR[g.skill])}
      ${badgeHtml(`${g.need} spot${g.need > 1 ? "s" : ""} left`, "#FF6B2B")}
    </div>
    <button class="btn btn-block ${joined ? "is-on" : ""}" data-join="${g.id}">${joined ? "✓ You're In!" : "Join Game"}</button>
  </div>`;
}

function renderGames() {
  const list = allGames().filter((g) => gameSportFilter === "All" || g.sport === gameSportFilter);
  const el = $("#game-list");
  el.innerHTML = list.length
    ? list.map(gameCard).join("")
    : `<div class="empty" style="grid-column:1/-1"><div class="icon">🎯</div>No open ${escapeHtml(gameSportFilter)} games — post one!</div>`;

  $$("[data-join]", el).forEach((btn) => {
    btn.addEventListener("click", () => {
      const added = toggleInList(state.joined, btn.dataset.join);
      toast(added ? "You're in! The host has been notified ⚡" : "You left the game");
      renderGames();
    });
  });
}

function renderGameFilter() {
  sportPillRow($("#sport-filter"), ["All", ...SPORTS], gameSportFilter, (v) => {
    gameSportFilter = v;
    renderGameFilter();
    renderGames();
  });
}

function renderRecruitment() {
  const el = $("#recruit-list");
  el.innerHTML = DB.recruitment
    .map((r) => {
      const applied = state.applied.includes(r.id);
      return `
      <div class="card hoverable">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
          <div>
            <div class="display" style="font-size:16px;font-weight:700">${escapeHtml(r.team)}</div>
            <div style="font-size:12.5px;color:var(--muted);margin-top:2px">${SPORT_ICON[r.sport]} ${r.sport} · Needs: ${escapeHtml(r.position)}</div>
          </div>
          ${badgeHtml(r.skill, SKILL_COLOR[r.skill], true)}
        </div>
        <button class="btn btn-sm btn-outline ${applied ? "is-on" : ""}" data-apply="${r.id}" style="margin-top:14px">${applied ? "✓ Applied" : "Apply Now"}</button>
      </div>`;
    })
    .join("");

  $$("[data-apply]", el).forEach((btn) => {
    btn.addEventListener("click", () => {
      const added = toggleInList(state.applied, btn.dataset.apply);
      toast(added ? "Application sent to the team captain 📨" : "Application withdrawn");
      renderRecruitment();
    });
  });
}

function postGame() {
  const location = $("#pg-location").value.trim();
  const time = $("#pg-time").value.trim();
  if (!location || !time) {
    toast("Add a location and time first");
    return;
  }
  state.customGames.unshift({
    id: "cg" + Date.now(),
    sport: $("#pg-sport").value,
    location,
    time,
    need: Math.max(1, Number($("#pg-need").value) || 1),
    skill: $("#pg-skill").value,
  });
  saveState();

  $("#post-section").hidden = true;
  $("#post-toggle").textContent = "+ Create Game";
  $("#pg-location").value = "";
  $("#pg-time").value = "";
  $("#pg-need").value = "";
  gameSportFilter = "All";
  renderGameFilter();
  renderGames();
  toast("Game posted — players nearby can now join 🎯");
}

document.addEventListener("DOMContentLoaded", () => {
  $("#pg-sport").innerHTML = SPORTS.map((s) => `<option>${s}</option>`).join("");
  $("#pg-skill").innerHTML = SKILL_LEVELS.map((s) => `<option>${s}</option>`).join("");

  renderGameFilter();
  renderGames();
  renderRecruitment();

  $("#post-toggle").addEventListener("click", () => {
    const sec = $("#post-section");
    sec.hidden = !sec.hidden;
    $("#post-toggle").textContent = sec.hidden ? "+ Create Game" : "Cancel";
  });

  $("#pg-post").addEventListener("click", postGame);
});
