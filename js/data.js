// PlayOn demo "database": static seed data plus a localStorage-backed
// user-state object (registrations, joined games, follows, created items).

const SPORTS = ["Football", "Futsal", "Padel", "Cricket", "Basketball"];
const SKILL_LEVELS = ["Beginner", "Intermediate", "Advanced", "Pro"];

const SPORT_ICON = {
  Football: "⚽",
  Futsal: "🥅",
  Padel: "🎾",
  Cricket: "🏏",
  Basketball: "🏀",
};

const SKILL_COLOR = {
  Beginner: "#4CAF50",
  Intermediate: "#2196F3",
  Advanced: "#FF6B2B",
  Pro: "#00E5A0",
};

const DB = {
  tournaments: [
    { id: "t1", name: "Karachi Padel Open", sport: "Padel", date: "Jun 15, 2026", teams: 12, maxTeams: 16, prize: 50000, fee: 2000, status: "Open" },
    { id: "t2", name: "Lahore 5v5 League", sport: "Football", date: "Jun 22, 2026", teams: 8, maxTeams: 8, prize: 100000, fee: 5000, status: "Full" },
    { id: "t3", name: "Islamabad Cricket Cup", sport: "Cricket", date: "Jul 1, 2026", teams: 10, maxTeams: 12, prize: 150000, fee: 8000, status: "Open" },
    { id: "t4", name: "DHA Basketball 3x3", sport: "Basketball", date: "Jul 8, 2026", teams: 6, maxTeams: 8, prize: 30000, fee: 1500, status: "Open" },
    { id: "t5", name: "Futsal Winter Clash", sport: "Futsal", date: "Jul 14, 2026", teams: 14, maxTeams: 16, prize: 75000, fee: 3000, status: "Filling Fast" },
  ],

  players: [
    { id: "p1", name: "Zain Ahmed", avatar: "ZA", sport: "Padel", skill: "Pro", rating: 2340, wins: 48, losses: 12, mvp: 15, city: "Karachi", verified: true },
    { id: "p2", name: "Hassan Raza", avatar: "HR", sport: "Football", skill: "Advanced", rating: 2180, wins: 39, losses: 16, mvp: 9, city: "Lahore", verified: true },
    { id: "p3", name: "Bilal Khan", avatar: "BK", sport: "Cricket", skill: "Advanced", rating: 2050, wins: 33, losses: 18, mvp: 7, city: "Islamabad", verified: false },
    { id: "p4", name: "Omar Farooq", avatar: "OF", sport: "Basketball", skill: "Intermediate", rating: 1820, wins: 21, losses: 19, mvp: 4, city: "Karachi", verified: false },
    { id: "p5", name: "Saad Malik", avatar: "SM", sport: "Futsal", skill: "Pro", rating: 2290, wins: 44, losses: 13, mvp: 12, city: "Karachi", verified: true },
    { id: "p6", name: "Usman Ali", avatar: "UA", sport: "Padel", skill: "Intermediate", rating: 1750, wins: 18, losses: 20, mvp: 3, city: "Lahore", verified: false },
  ],

  games: [
    { id: "g1", sport: "Padel", location: "Clifton Padel Club", time: "Today, 7:00 PM", need: 1, skill: "Intermediate" },
    { id: "g2", sport: "Football", location: "DHA Sports Complex", time: "Tomorrow, 6:00 PM", need: 3, skill: "Advanced" },
    { id: "g3", sport: "Basketball", location: "Askari Park", time: "Today, 8:30 PM", need: 2, skill: "Beginner" },
    { id: "g4", sport: "Futsal", location: "Arena Sports Centre", time: "Jun 1, 5:00 PM", need: 4, skill: "Intermediate" },
  ],

  recruitment: [
    { id: "r1", team: "FC Karachi", sport: "Football", position: "Goalkeeper", skill: "Advanced" },
    { id: "r2", team: "Padel Warriors", sport: "Padel", position: "Mixed Doubles Partner", skill: "Intermediate" },
    { id: "r3", team: "Thunder Cricket XI", sport: "Cricket", position: "Batsman (Top Order)", skill: "Advanced" },
    { id: "r4", team: "Slam Dunkers", sport: "Basketball", position: "Point Guard", skill: "Pro" },
  ],

  recentMatches: [
    { opp: "vs Hassan R.", result: "Win", sport: "Padel", delta: "+18" },
    { opp: "vs Saad M.", result: "Loss", sport: "Padel", delta: "-12" },
    { opp: "Tournament Match", result: "Win", sport: "Padel", delta: "+24" },
    { opp: "vs Bilal K.", result: "Win", sport: "Padel", delta: "+15" },
  ],

  // Home-screen quick stats for the demo user (Zain Ahmed).
  me: { rank: "#247", winRate: "68%", mvpPoints: 340 },
};

// ---------- User state (localStorage) ----------

const STATE_KEY = "playon_state_v1";

const DEFAULT_STATE = {
  registered: [],   // tournament ids
  joined: [],       // game ids
  following: [],    // player ids
  applied: [],      // recruitment ids
  premium: false,
  customTournaments: [],
  customGames: [],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : { ...DEFAULT_STATE };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

let state = loadState();

function toggleInList(list, id) {
  const i = list.indexOf(id);
  if (i === -1) list.push(id);
  else list.splice(i, 1);
  saveState();
  return i === -1; // true if the id was added
}

function allTournaments() {
  return [...state.customTournaments, ...DB.tournaments];
}

function allGames() {
  return [...state.customGames, ...DB.games];
}
