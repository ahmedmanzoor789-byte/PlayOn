# Play On

Pakistan's sports ecosystem — connecting players, teams, organizers, and venues in one platform.

**Tagline:** More Than A Game. It's A Community.

## What Is Play On?

Play On lets players in Pakistan find games, join tournaments, create tournaments, make friends, compete in rankings, and grow their sports community — all in one place.

## Features

- **Matchmaking** — Find players nearby by sport and skill level. Join pickup games or post your own match request.
- **Tournaments** — Browse, register for, and create tournaments. Set entry fees, manage fixtures, publish results.
- **Rankings & MVP** — Sport-specific leaderboards (Football, Futsal, Padel, Cricket, Basketball). Earn MVP points from wins and tournament performance.
- **Team Recruitment** — Post open positions or apply to join teams directly in the app.
- **Community** — Add friends, find players, challenge teams to friendly matches.
- **Venues** — Discover sports venues across Pakistan. Court booking coming soon.
- **Player Profiles** — Stats, achievements, match history, friends list. Premium stats feature (PKR 500) for advanced analytics.

## Tech Stack

- Vanilla HTML, CSS, JavaScript (no build step, no frameworks)
- localStorage as the data layer
- Google Fonts (Inter)
- Fully static — works on any static hosting

## Supported Sports

Football | Futsal | Padel | Cricket | Basketball

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Landing page with hero, features, live data |
| Tournaments | `tournaments.html` | Browse, register, create tournaments |
| Find Players | `matchmaking.html` | Matchmaking, player search, friendly challenges |
| Rankings | `rankings.html` | MVP leaderboards by sport with podium display |
| Community | `community.html` | Team recruitment, teams, find friends |
| Venues | `venues.html` | Sports venue discovery |
| Profile | `profile.html` | Player profile, stats, achievements, history |

## Deployment

### Netlify (Recommended — Free)

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click **Add new site > Deploy manually** (drag and drop the project folder), OR
3. Connect GitHub: **Add new site > Import from Git** > select this repo
4. Build settings: leave blank (no build command needed)
5. Publish directory: `.` (root)
6. Click **Deploy site**
7. Your site goes live at `https://your-site-name.netlify.app`

The `netlify.toml` config file is already included.

### Vercel (Free)

1. Go to [vercel.com](https://vercel.com)
2. Click **Add New Project > Import Git Repository**
3. Select this repo
4. Framework preset: **Other**
5. Leave all build settings blank
6. Click **Deploy**
7. Live at `https://your-project.vercel.app`

The `vercel.json` config file is already included.

### GitHub Pages (Free)

1. Push this repo to GitHub
2. Go to **Settings > Pages**
3. Source: Deploy from branch > `main` > `/ (root)`
4. Click **Save**
5. Live at `https://yourusername.github.io/reponame/`

### Local Development

No build step needed. Just open `index.html` in a browser, or serve with any static file server:

```bash
# Python
python3 -m http.server 8000

# Node (npx)
npx serve .

# Then visit http://localhost:8000
```

## Project Structure

```
play-on/
├── index.html          # Landing page
├── tournaments.html    # Tournament browser & creator
├── matchmaking.html    # Matchmaking & player finder
├── rankings.html       # MVP leaderboards
├── community.html      # Team recruitment & friends
├── venues.html         # Venue discovery
├── profile.html        # Player profile
├── css/
│   └── styles.css      # Complete dark sports theme
├── js/
│   ├── data.js         # localStorage data layer + seed data
│   ├── main.js         # Shared utilities (nav, modals, toasts)
│   ├── tournaments.js
│   ├── matchmaking.js
│   ├── rankings.js
│   ├── profile.js
│   ├── community.js
│   └── venues.js
├── netlify.toml        # Netlify deployment config
├── vercel.json         # Vercel deployment config
└── README.md
```

## Data Model

All data is stored in localStorage under these keys:

- `po_players` — Player profiles
- `po_tournaments` — Tournaments
- `po_matches` — Match requests
- `po_teams` — Teams
- `po_venues` — Venues
- `po_notifications` — Notifications
- `po_current_user` — Current user ID

The demo seeds realistic Pakistani sports data on first load (8 players, 6 tournaments, 6 match requests, 4 teams, 6 venues).

## Monetization (Per Vision Doc)

1. **Premium Statistics** — PKR 500 for advanced analytics
2. **Tournament Entry Fees** — Collected by organizers
3. **Promoted Tournaments** — Featured placement
4. **Venue Partnerships** — Booking commissions
5. **Sponsorships & Featured Listings**

## Notes

- No backend required — runs 100% in the browser
- Data is per-browser via localStorage (doesn't sync across devices)
- No real payments — entry fee collection requires a backend integration
- No real-time features — chat, live scores, etc. require a backend
- Designed as a fully functional demo / MVP prototype
