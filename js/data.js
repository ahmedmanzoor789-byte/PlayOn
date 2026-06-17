/* Play On - Data Layer (localStorage) */
(function () {
  'use strict';

  const KEYS = {
    PLAYERS: 'po_players',
    TOURNAMENTS: 'po_tournaments',
    MATCHES: 'po_matches',
    TEAMS: 'po_teams',
    VENUES: 'po_venues',
    NOTIFICATIONS: 'po_notifications',
    CURRENT_USER: 'po_current_user',
  };

  const SEED_PLAYERS = [
    { id: 'p1', name: 'Ahmed Khan', username: '@ahmed_pk', bio: 'Football & Futsal player from Lahore. Competitive and team-oriented.', sports: ['Football', 'Futsal'], skillLevel: 'intermediate', location: 'Lahore', verified: true, stats: { wins: 42, losses: 18, mvpPoints: 1250, ranking: 3, tournamentsPlayed: 8 }, achievements: ['Tournament Winner', 'MVP Football', '10-Win Streak'], friends: ['p2', 'p3', 'p4', 'p5'], teams: ['t1'] },
    { id: 'p2', name: 'Hassan Raza', username: '@hassan_r', bio: 'Padel ranked #1 in Karachi. Looking for competitive doubles partners.', sports: ['Padel'], skillLevel: 'pro', location: 'Karachi', verified: true, stats: { wins: 89, losses: 12, mvpPoints: 3200, ranking: 1, tournamentsPlayed: 22 }, achievements: ['Ranked #1 Padel', 'MVP Padel', 'National Champion', 'Verified Player'], friends: ['p1', 'p6'], teams: ['t4'] },
    { id: 'p3', name: 'Zain Ahmed', username: '@zain_plays', bio: 'Cricket batsman and football midfielder. Been playing since 2015.', sports: ['Cricket', 'Football'], skillLevel: 'advanced', location: 'Lahore', verified: true, stats: { wins: 56, losses: 28, mvpPoints: 1890, ranking: 2, tournamentsPlayed: 12 }, achievements: ['MVP Cricket', 'Century Scorer', 'MVP Football'], friends: ['p1', 'p4'], teams: ['t1'] },
    { id: 'p4', name: 'Omar Farooq', username: '@omar_f', bio: 'Basketball center. 6ft 2in. Competitive player in Islamabad leagues.', sports: ['Basketball'], skillLevel: 'advanced', location: 'Islamabad', verified: false, stats: { wins: 33, losses: 22, mvpPoints: 920, ranking: 5, tournamentsPlayed: 6 }, achievements: ['Top Scorer Basketball'], friends: ['p1', 'p3'], teams: ['t2'] },
    { id: 'p5', name: 'Bilal Sheikh', username: '@bilal_s', bio: 'Futsal goalkeeper. Weekend football player. Open to friendly matches.', sports: ['Futsal', 'Football'], skillLevel: 'intermediate', location: 'Karachi', verified: false, stats: { wins: 28, losses: 30, mvpPoints: 640, ranking: 8, tournamentsPlayed: 5 }, achievements: ['Best Goalkeeper Award'], friends: ['p1'], teams: [] },
    { id: 'p6', name: 'Ali Hassan', username: '@ali_h', bio: 'Padel enthusiast. Beginner looking to improve. Plays twice a week.', sports: ['Padel'], skillLevel: 'beginner', location: 'Lahore', verified: false, stats: { wins: 8, losses: 20, mvpPoints: 180, ranking: 15, tournamentsPlayed: 2 }, achievements: [], friends: ['p2'], teams: [] },
    { id: 'p7', name: 'Usman Malik', username: '@usman_m', bio: 'Cricket all-rounder. Captain of Lahore Eagles CC. 10+ years experience.', sports: ['Cricket'], skillLevel: 'pro', location: 'Lahore', verified: true, stats: { wins: 95, losses: 30, mvpPoints: 2800, ranking: 1, tournamentsPlayed: 25 }, achievements: ['National League Winner', 'MVP Cricket', 'Captain Award', 'Verified Player'], friends: [], teams: ['t3'] },
    { id: 'p8', name: 'Saad Khan', username: '@saad_k', bio: 'Football striker. Playing since age 8. Part of Capital FC.', sports: ['Football', 'Futsal'], skillLevel: 'advanced', location: 'Islamabad', verified: true, stats: { wins: 67, losses: 25, mvpPoints: 1780, ranking: 2, tournamentsPlayed: 14 }, achievements: ['Top Scorer Football', 'MVP Tournament', 'Verified Player'], friends: [], teams: ['t2'] },
  ];

  const SEED_TOURNAMENTS = [
    { id: 'tn1', name: 'Karachi Padel Open 2025', sport: 'Padel', organizer: 'p2', organizerName: 'Hassan Raza', date: '2025-07-15', location: 'DHA Sports Club, Karachi', entryFee: 2500, maxTeams: 16, registeredTeams: 12, format: 'Knockout', status: 'upcoming', description: 'Annual padel tournament open to all skill levels. Singles and doubles categories. Professional referees and live scoring.', prize: 'PKR 50,000', registrations: ['p1', 'p6'] },
    { id: 'tn2', name: 'Lahore Football League S3', sport: 'Football', organizer: 'p3', organizerName: 'Zain Ahmed', date: '2025-07-20', location: 'Packages Mall Ground, Lahore', entryFee: 5000, maxTeams: 12, registeredTeams: 8, format: 'Round Robin', status: 'upcoming', description: '7-a-side football league. Teams of 7 + 3 substitutes. Round robin group stage followed by knockout finals.', prize: 'PKR 80,000', registrations: ['p1', 'p8'] },
    { id: 'tn3', name: 'KPCB Futsal Cup', sport: 'Futsal', organizer: 'p1', organizerName: 'Ahmed Khan', date: '2025-06-28', location: 'Sports City, Lahore', entryFee: 3000, maxTeams: 8, registeredTeams: 8, format: 'Knockout', status: 'ongoing', description: 'Premier futsal tournament for intermediate and advanced teams. Quarter finals in progress.', prize: 'PKR 40,000', registrations: ['p1', 'p5', 'p8'] },
    { id: 'tn4', name: 'Islamabad Cricket T20', sport: 'Cricket', organizer: 'p7', organizerName: 'Usman Malik', date: '2025-08-05', location: 'LCCA Ground, Islamabad', entryFee: 8000, maxTeams: 16, registeredTeams: 5, format: 'Group + Knockout', status: 'upcoming', description: 'T20 cricket tournament. 11-player teams. Professional ground with DRS, scoring system and broadcasting.', prize: 'PKR 150,000', registrations: [] },
    { id: 'tn5', name: 'Capital Basketball 5v5', sport: 'Basketball', organizer: 'p4', organizerName: 'Omar Farooq', date: '2025-07-10', location: 'ISB Sports Complex', entryFee: 4000, maxTeams: 8, registeredTeams: 6, format: 'Knockout', status: 'upcoming', description: '5-on-5 basketball tournament. Quarter, semi and final brackets. Refereed by certified officials.', prize: 'PKR 60,000', registrations: ['p4'] },
    { id: 'tn6', name: 'Lahore Padel Amateur Cup', sport: 'Padel', organizer: 'p2', organizerName: 'Hassan Raza', date: '2025-05-01', location: 'Gulberg Sports, Lahore', entryFee: 1500, maxTeams: 8, registeredTeams: 8, format: 'Knockout', status: 'completed', description: 'Beginner friendly padel tournament. Great way to get your first competitive experience.', prize: 'PKR 20,000', registrations: [] },
  ];

  const SEED_MATCHES = [
    { id: 'm1', creatorId: 'p3', creatorName: 'Zain Ahmed', sport: 'Football', location: 'Johar Town Ground, Lahore', playersNeeded: 4, currentPlayers: 7, skillLevel: 'intermediate', date: '2025-06-22', time: '07:00 AM', status: 'open', note: 'Friendly morning session. Bibs and ball provided. Bring water.' },
    { id: 'm2', creatorId: 'p2', creatorName: 'Hassan Raza', sport: 'Padel', location: 'DHA Padel Club, Karachi', playersNeeded: 1, currentPlayers: 3, skillLevel: 'advanced', date: '2025-06-21', time: '06:00 PM', status: 'open', note: 'Need 1 more player for doubles. Advanced level only please.' },
    { id: 'm3', creatorId: 'p5', creatorName: 'Bilal Sheikh', sport: 'Futsal', location: 'Gulshan Sports, Karachi', playersNeeded: 3, currentPlayers: 7, skillLevel: 'intermediate', date: '2025-06-23', time: '08:00 PM', status: 'open', note: 'Pickup futsal game. Beginners welcome. Indoor air-conditioned court.' },
    { id: 'm4', creatorId: 'p8', creatorName: 'Saad Khan', sport: 'Football', location: 'F-9 Park, Islamabad', playersNeeded: 6, currentPlayers: 5, skillLevel: 'beginner', date: '2025-06-24', time: '05:00 PM', status: 'open', note: 'Casual evening football for all ages and skill levels.' },
    { id: 'm5', creatorId: 'p4', creatorName: 'Omar Farooq', sport: 'Basketball', location: 'ISB Sports Complex', playersNeeded: 2, currentPlayers: 8, skillLevel: 'advanced', date: '2025-06-22', time: '07:00 PM', status: 'open', note: '5v5 game. Need 2 more players for a balanced match.' },
    { id: 'm6', creatorId: 'p7', creatorName: 'Usman Malik', sport: 'Cricket', location: 'LCCA Ground, Islamabad', playersNeeded: 5, currentPlayers: 17, skillLevel: 'intermediate', date: '2025-06-25', time: '09:00 AM', status: 'open', note: 'Tape ball cricket match. Open to all. Bat and ball provided.' },
  ];

  const SEED_TEAMS = [
    { id: 't1', name: 'Lahore Falcons', sport: 'Football', captain: 'p1', captainName: 'Ahmed Khan', members: ['p1', 'p3'], openPositions: ['Goalkeeper', 'Right Winger'], location: 'Lahore', wins: 18, losses: 6, founded: '2023', bio: 'Competitive 7-a-side team looking for dedicated players. Weekly training sessions.' },
    { id: 't2', name: 'Capital Ballers', sport: 'Basketball', captain: 'p4', captainName: 'Omar Farooq', members: ['p4', 'p8'], openPositions: ['Point Guard'], location: 'Islamabad', wins: 12, losses: 10, founded: '2024', bio: 'Fun but competitive basketball team. Weekly games every Friday.' },
    { id: 't3', name: 'Lahore Eagles CC', sport: 'Cricket', captain: 'p7', captainName: 'Usman Malik', members: ['p7'], openPositions: ['Fast Bowler', 'Wicket-Keeper'], location: 'Lahore', wins: 32, losses: 8, founded: '2022', bio: 'Premier cricket club competing in Lahore district leagues. Experienced players preferred.' },
    { id: 't4', name: 'Karachi Padel Duo', sport: 'Padel', captain: 'p2', captainName: 'Hassan Raza', members: ['p2'], openPositions: ['Doubles Partner'], location: 'Karachi', wins: 28, losses: 4, founded: '2024', bio: 'Looking for a competitive doubles partner for upcoming tournaments.' },
  ];

  const SEED_VENUES = [
    { id: 'v1', name: 'DHA Sports Complex', type: 'Multi-sport', location: 'DHA Phase 5, Karachi', sports: ['Padel', 'Football', 'Basketball'], available: true, courts: 8, description: 'Premium multi-sport facility with 4 padel courts, 2 football pitches and a full-size basketball court.', hours: '6 AM - 11 PM', icon: '[M]' },
    { id: 'v2', name: 'Packages Mall Ground', type: 'Football', location: 'Walton Road, Lahore', sports: ['Football', 'Futsal'], available: true, courts: 3, description: 'Well-maintained artificial turf football and futsal grounds in central Lahore.', hours: '7 AM - 10 PM', icon: '[F]' },
    { id: 'v3', name: 'LCCA Cricket Ground', type: 'Cricket', location: 'Lawrence Gardens, Lahore', sports: ['Cricket'], available: false, courts: 2, description: 'Full-size cricket ground with grass pitch. Covers, practice nets and a scoreboard available.', hours: '8 AM - 6 PM', icon: '[C]' },
    { id: 'v4', name: 'Gulshan Sports Club', type: 'Multi-sport', location: 'Gulshan-e-Iqbal, Karachi', sports: ['Football', 'Basketball', 'Futsal'], available: true, courts: 5, description: 'Community sports club with football, futsal and basketball facilities. Family friendly environment.', hours: '6 AM - 11 PM', icon: '[M]' },
    { id: 'v5', name: 'ISB Sports Complex', type: 'Multi-sport', location: 'F-9 Park, Islamabad', sports: ['Basketball', 'Football', 'Cricket'], available: true, courts: 6, description: 'Government sports complex with wide range of facilities and affordable booking rates.', hours: '7 AM - 9 PM', icon: '[M]' },
    { id: 'v6', name: 'The Padel Club Lahore', type: 'Padel', location: 'Gulberg III, Lahore', sports: ['Padel'], available: true, courts: 4, description: 'Dedicated padel facility with 4 courts. Professional coaching available for all skill levels.', hours: '7 AM - 11 PM', icon: '[P]' },
  ];

  const SEED_NOTIFICATIONS = [
    { id: 'n1', type: 'match', message: 'Zain Ahmed invited you to a Football match on Jun 22', time: '2h ago', read: false },
    { id: 'n2', type: 'tournament', message: 'Karachi Padel Open registration closes in 3 days', time: '5h ago', read: false },
    { id: 'n3', type: 'friend', message: 'Hassan Raza accepted your friend request', time: '1d ago', read: true },
    { id: 'n4', type: 'ranking', message: 'You moved up to Rank #3 in Football!', time: '2d ago', read: true },
    { id: 'n5', type: 'mvp', message: 'You earned the "10-Win Streak" achievement!', time: '3d ago', read: true },
  ];

  function init() {
    if (!localStorage.getItem(KEYS.PLAYERS)) localStorage.setItem(KEYS.PLAYERS, JSON.stringify(SEED_PLAYERS));
    if (!localStorage.getItem(KEYS.TOURNAMENTS)) localStorage.setItem(KEYS.TOURNAMENTS, JSON.stringify(SEED_TOURNAMENTS));
    if (!localStorage.getItem(KEYS.MATCHES)) localStorage.setItem(KEYS.MATCHES, JSON.stringify(SEED_MATCHES));
    if (!localStorage.getItem(KEYS.TEAMS)) localStorage.setItem(KEYS.TEAMS, JSON.stringify(SEED_TEAMS));
    if (!localStorage.getItem(KEYS.VENUES)) localStorage.setItem(KEYS.VENUES, JSON.stringify(SEED_VENUES));
    if (!localStorage.getItem(KEYS.NOTIFICATIONS)) localStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(SEED_NOTIFICATIONS));
    if (!localStorage.getItem(KEYS.CURRENT_USER)) localStorage.setItem(KEYS.CURRENT_USER, 'p1');
  }

  window.PlayOnDB = {
    uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); },

    getCurrentUser() {
      const id = localStorage.getItem(KEYS.CURRENT_USER) || 'p1';
      return this.getPlayer(id) || this.getPlayers()[0];
    },

    getPlayers() { return JSON.parse(localStorage.getItem(KEYS.PLAYERS) || '[]'); },
    getPlayer(id) { return this.getPlayers().find(p => p.id === id) || null; },

    getTournaments() { return JSON.parse(localStorage.getItem(KEYS.TOURNAMENTS) || '[]'); },
    getTournament(id) { return this.getTournaments().find(t => t.id === id) || null; },
    saveTournament(t) {
      const list = this.getTournaments();
      const i = list.findIndex(x => x.id === t.id);
      if (i >= 0) list[i] = t; else list.push(t);
      localStorage.setItem(KEYS.TOURNAMENTS, JSON.stringify(list));
    },

    getMatches() { return JSON.parse(localStorage.getItem(KEYS.MATCHES) || '[]'); },
    saveMatch(m) {
      const list = this.getMatches();
      const i = list.findIndex(x => x.id === m.id);
      if (i >= 0) list[i] = m; else list.push(m);
      localStorage.setItem(KEYS.MATCHES, JSON.stringify(list));
    },

    getTeams() { return JSON.parse(localStorage.getItem(KEYS.TEAMS) || '[]'); },
    saveTeam(t) {
      const list = this.getTeams();
      const i = list.findIndex(x => x.id === t.id);
      if (i >= 0) list[i] = t; else list.push(t);
      localStorage.setItem(KEYS.TEAMS, JSON.stringify(list));
    },

    getVenues() { return JSON.parse(localStorage.getItem(KEYS.VENUES) || '[]'); },

    getNotifications() { return JSON.parse(localStorage.getItem(KEYS.NOTIFICATIONS) || '[]'); },
    getUnreadCount() { return this.getNotifications().filter(n => !n.read).length; },
    markAllRead() {
      const list = this.getNotifications().map(n => ({ ...n, read: true }));
      localStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(list));
    },

    reset() {
      Object.values(KEYS).forEach(k => localStorage.removeItem(k));
      init();
    },
  };

  init();
})();
