// Tournaments page: filterable list with registration, plus a create form.

let sportFilter = "All";
let createSport = "Football";

function tournamentCard(t) {
  const registered = state.registered.includes(t.id);
  const full = t.status === "Full" && !registered;
  const btnLabel = registered ? "✓ Registered" : full ? "Tournament Full" : "Register Team";
  const statusColor = t.status === "Full" ? "#FF6B2B" : "#00E5A0";
  const cells = [
    ["📅 Date", t.date],
    ["🏅 Prize", pkr(t.prize)],
    ["👥 Teams", `${t.teams}/${t.maxTeams}`],
    ["💰 Entry", pkr(t.fee)],
  ];
  return `
  <div class="card hoverable">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
      <div>
        <div class="display" style="font-size:18px;font-weight:700">${escapeHtml(t.name)}</div>
        <div style="font-size:12.5px;color:var(--muted);margin-top:2px">${SPORT_ICON[t.sport]} ${t.sport}</div>
      </div>
      ${badgeHtml(t.status, statusColor, true)}
    </div>
    <div class="grid grid-2" style="gap:8px;margin:14px 0">
      ${cells.map(([k, v]) => `
        <div class="info-cell">
          <div class="k">${k}</div>
          <div class="v">${v}</div>
        </div>`).join("")}
    </div>
    <button class="btn btn-block ${registered ? "is-on" : ""}" data-register="${t.id}" ${full ? "disabled" : ""}>${btnLabel}</button>
  </div>`;
}

function renderList() {
  const list = allTournaments().filter((t) => sportFilter === "All" || t.sport === sportFilter);
  const el = $("#tournament-list");
  el.innerHTML = list.length
    ? list.map(tournamentCard).join("")
    : `<div class="empty" style="grid-column:1/-1"><div class="icon">🏅</div>No ${escapeHtml(sportFilter)} tournaments right now — create one!</div>`;

  $$("[data-register]", el).forEach((btn) => {
    btn.addEventListener("click", () => {
      const added = toggleInList(state.registered, btn.dataset.register);
      toast(added ? "Team registered! See you on match day 🏆" : "Registration cancelled");
      renderList();
    });
  });
}

function renderFilters() {
  sportPillRow($("#sport-filter"), ["All", ...SPORTS], sportFilter, (v) => {
    sportFilter = v;
    renderFilters();
    renderList();
  });
}

// ---------- Create form ----------

function renderCreateSport() {
  sportPillRow($("#ct-sport"), SPORTS, createSport, (v) => {
    createSport = v;
    renderCreateSport();
  });
}

function updatePublishState() {
  $("#ct-publish").disabled = !$("#ct-name").value.trim();
}

function publishTournament() {
  const name = $("#ct-name").value.trim();
  if (!name) return;
  state.customTournaments.unshift({
    id: "ct" + Date.now(),
    name,
    sport: createSport,
    date: "TBA",
    teams: 0,
    maxTeams: Number($("#ct-teams").value) || 16,
    prize: Number($("#ct-prize").value) || 0,
    fee: Number($("#ct-entry").value) || 0,
    status: "Open",
  });
  saveState();

  $("#create-card").innerHTML = `
    <div class="success-panel">
      <div class="icon">🎉</div>
      <h2>Tournament Created!</h2>
      <p>Your tournament is now live and open for registrations.</p>
      <button class="btn" id="ct-done">Back to Tournaments</button>
    </div>`;
  $("#ct-done").addEventListener("click", () => location.reload());

  sportFilter = "All";
  renderFilters();
  renderList();
}

document.addEventListener("DOMContentLoaded", () => {
  renderFilters();
  renderList();
  renderCreateSport();

  $("#create-toggle").addEventListener("click", () => {
    const sec = $("#create-section");
    sec.hidden = !sec.hidden;
    $("#create-toggle").textContent = sec.hidden ? "+ Create" : "Cancel";
    if (!sec.hidden) sec.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  $("#ct-name").addEventListener("input", updatePublishState);
  $("#ct-publish").addEventListener("click", publishTournament);
});
