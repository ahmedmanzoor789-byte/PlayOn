# PlayOn ⚡

**Pakistan's amateur sports community** — find matches, join tournaments, recruit players, and climb the national rankings. Built as a website from the original PlayOn mobile-app concept, using plain **HTML, CSS & JavaScript** — no frameworks, no build step. User actions persist in `localStorage`.

Covers five sports: ⚽ Football · 🥅 Futsal · 🎾 Padel · 🏏 Cricket · 🏀 Basketball

## Features

- 🏠 **Home** — hero, your quick stats (rank / win rate / MVP points), quick actions, live tournaments
- 🏆 **Tournaments** — browse & filter by sport, register your team, or create & publish your own tournament (name, sport, entry fee, max teams, prize pool)
- ⚡ **Play (Matchmaking)** — join open games near you, post a game request, and apply to teams recruiting players
- 👥 **Players** — directory filtered by sport & skill level, with ratings, W/L/MVP stats, verified badges and follow buttons
- 📊 **Rankings** — overall top-3 podium, per-sport leaderboards with medals, recent match results
- 👤 **Profile** — player card with stats, Premium analytics unlock (demo), activity counters, match history

Responsive throughout: desktop gets a top navbar; mobile gets the app-style bottom tab bar.

## Project structure

```
├── index.html         # Home
├── tournaments.html   # Browse / register / create tournaments
├── play.html          # Matchmaking: games + team recruitment
├── players.html       # Player directory
├── rankings.html      # Podium + leaderboards
├── profile.html       # Player profile + premium
├── css/
│   └── styles.css     # Dark neon theme (Rajdhani font)
└── js/
    ├── data.js        # Seed data + localStorage user state
    ├── main.js        # Shared helpers (nav, toasts, badges, pills)
    ├── home.js
    ├── tournaments.js
    ├── play.js
    ├── players.js
    ├── rankings.js
    └── profile.js
```

## Running locally

It's a static site — serve the folder and open it:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying (free)

Push to GitHub, then in your repo go to **Settings → Pages**, set the source to your branch (root), and the site goes live at `https://<username>.github.io/<repo>/`.

## Notes

Registrations, joined games, follows, applications, created tournaments/games and the Premium flag are stored **per-browser** in `localStorage` — there are no real accounts or payments. To productionise you'd add a backend (shared database + auth) and a payment provider for entry fees / Premium.
