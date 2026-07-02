// Shared page logic: nav highlighting, toasts, and small render helpers.

function $(sel, root = document) { return root.querySelector(sel); }
function $$(sel, root = document) { return [...root.querySelectorAll(sel)]; }

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function pkr(n) { return "PKR " + Number(n).toLocaleString("en-PK"); }

// ---------- Nav ----------

function markActiveNav() {
  const page = document.body.dataset.page;
  $$(".main-nav a, .bottom-nav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.page === page);
  });
}

// ---------- Toast ----------

let toastTimer;
function toast(msg) {
  let el = $(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

// ---------- Small component helpers ----------

function badgeHtml(text, color, small) {
  return `<span class="badge ${small ? "badge-sm" : ""}" style="background:${color}20;color:${color};border:1px solid ${color}40">${escapeHtml(text)}</span>`;
}

function avatarHtml(initials, size, color, verified) {
  const av = `<div class="avatar" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.34)}px;color:${color};background:linear-gradient(135deg,${color}30,${color}10);border:2px solid ${color}50">${escapeHtml(initials)}</div>`;
  if (!verified) return av;
  return `<div class="avatar-wrap">${av}<div class="verified-dot">✓</div></div>`;
}

function sportPillRow(container, options, active, onSelect) {
  container.innerHTML = options
    .map((s) => {
      const label = SPORT_ICON[s] ? `${SPORT_ICON[s]} ${s}` : s;
      return `<button class="pill ${s === active ? "active" : ""}" data-value="${escapeHtml(s)}">${label}</button>`;
    })
    .join("");
  $$(".pill", container).forEach((btn) => {
    btn.addEventListener("click", () => onSelect(btn.dataset.value));
  });
}

document.addEventListener("DOMContentLoaded", markActiveNav);
