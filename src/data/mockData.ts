export interface Team {
  id: string;
  name: string;
  city: string;
  abbreviation: string;
  conference: string;
  wins: number;
  losses: number;
  color: string;
}

export interface Player {
  id: string;
  name: string;
  teamId: string;
  position: string;
  number: number;
  ppg: number;
  rpg: number;
  apg: number;
}

export interface Game {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number;
  awayScore: number;
  quarter: number;
  clock: string;
  isLive: boolean;
  date: string;
  venue: string;
  status: "live" | "final" | "upcoming";
}

export interface NewsArticle {
  id: string;
  headline: string;
  summary: string;
  imageUrl: string;
  date: string;
  author: string;
}

export const teams: Team[] = [
  { id: "lal", name: "Lakers", city: "Los Angeles", abbreviation: "LAL", conference: "West", wins: 42, losses: 18, color: "45 100% 50%" },
  { id: "bos", name: "Celtics", city: "Boston", abbreviation: "BOS", conference: "East", wins: 48, losses: 12, color: "145 60% 40%" },
  { id: "gsw", name: "Warriors", city: "Golden State", abbreviation: "GSW", conference: "West", wins: 38, losses: 22, color: "210 80% 55%" },
  { id: "mia", name: "Heat", city: "Miami", abbreviation: "MIA", conference: "East", wins: 35, losses: 25, color: "0 70% 50%" },
  { id: "chi", name: "Bulls", city: "Chicago", abbreviation: "CHI", conference: "East", wins: 30, losses: 30, color: "0 80% 45%" },
  { id: "dal", name: "Mavericks", city: "Dallas", abbreviation: "DAL", conference: "West", wins: 40, losses: 20, color: "210 70% 45%" },
  { id: "phx", name: "Suns", city: "Phoenix", abbreviation: "PHX", conference: "West", wins: 36, losses: 24, color: "25 90% 50%" },
  { id: "den", name: "Nuggets", city: "Denver", abbreviation: "DEN", conference: "West", wins: 44, losses: 16, color: "210 60% 40%" },
  { id: "mil", name: "Bucks", city: "Milwaukee", abbreviation: "MIL", conference: "East", wins: 41, losses: 19, color: "145 55% 35%" },
  { id: "nyk", name: "Knicks", city: "New York", abbreviation: "NYK", conference: "East", wins: 37, losses: 23, color: "210 80% 50%" },
];

export const players: Player[] = [
  { id: "p1", name: "LeBron James", teamId: "lal", position: "SF", number: 23, ppg: 27.2, rpg: 8.1, apg: 7.5 },
  { id: "p2", name: "Jayson Tatum", teamId: "bos", position: "SF", number: 0, ppg: 26.8, rpg: 8.4, apg: 4.6 },
  { id: "p3", name: "Stephen Curry", teamId: "gsw", position: "PG", number: 30, ppg: 29.1, rpg: 5.2, apg: 6.3 },
  { id: "p4", name: "Jimmy Butler", teamId: "mia", position: "SF", number: 22, ppg: 22.4, rpg: 5.9, apg: 5.1 },
  { id: "p5", name: "DeMar DeRozan", teamId: "chi", position: "SG", number: 11, ppg: 24.5, rpg: 4.7, apg: 5.3 },
  { id: "p6", name: "Luka Dončić", teamId: "dal", position: "PG", number: 77, ppg: 32.4, rpg: 8.8, apg: 8.0 },
  { id: "p7", name: "Kevin Durant", teamId: "phx", position: "SF", number: 35, ppg: 28.7, rpg: 6.7, apg: 5.2 },
  { id: "p8", name: "Nikola Jokić", teamId: "den", position: "C", number: 15, ppg: 26.3, rpg: 12.4, apg: 9.0 },
  { id: "p9", name: "Giannis Antetokounmpo", teamId: "mil", position: "PF", number: 34, ppg: 30.1, rpg: 11.8, apg: 5.7 },
  { id: "p10", name: "Jalen Brunson", teamId: "nyk", position: "PG", number: 11, ppg: 24.0, rpg: 3.5, apg: 6.5 },
  { id: "p11", name: "Anthony Davis", teamId: "lal", position: "PF", number: 3, ppg: 25.1, rpg: 12.1, apg: 3.2 },
  { id: "p12", name: "Jaylen Brown", teamId: "bos", position: "SG", number: 7, ppg: 23.0, rpg: 5.5, apg: 3.6 },
  { id: "p13", name: "Klay Thompson", teamId: "gsw", position: "SG", number: 11, ppg: 17.8, rpg: 3.3, apg: 2.2 },
  { id: "p14", name: "Bam Adebayo", teamId: "mia", position: "C", number: 13, ppg: 19.3, rpg: 10.2, apg: 3.9 },
  { id: "p15", name: "Devin Booker", teamId: "phx", position: "SG", number: 1, ppg: 27.1, rpg: 4.5, apg: 6.9 },
];

export const liveGames: Game[] = [
  { id: "g1", homeTeamId: "lal", awayTeamId: "bos", homeScore: 87, awayScore: 92, quarter: 3, clock: "4:32", isLive: true, date: "2026-03-02", venue: "Crypto.com Arena", status: "live" },
  { id: "g2", homeTeamId: "gsw", awayTeamId: "mia", homeScore: 105, awayScore: 98, quarter: 4, clock: "2:15", isLive: true, date: "2026-03-02", venue: "Chase Center", status: "live" },
  { id: "g3", homeTeamId: "dal", awayTeamId: "den", homeScore: 54, awayScore: 61, quarter: 2, clock: "8:44", isLive: true, date: "2026-03-02", venue: "American Airlines Center", status: "live" },
  { id: "g4", homeTeamId: "mil", awayTeamId: "nyk", homeScore: 72, awayScore: 68, quarter: 3, clock: "1:10", isLive: true, date: "2026-03-02", venue: "Fiserv Forum", status: "live" },
  { id: "g5", homeTeamId: "chi", awayTeamId: "phx", homeScore: 22, awayScore: 18, quarter: 1, clock: "5:00", isLive: true, date: "2026-03-02", venue: "United Center", status: "live" },
  { id: "g6", homeTeamId: "phx", awayTeamId: "lal", homeScore: 0, awayScore: 0, quarter: 0, clock: "7:00 PM", isLive: false, date: "2026-03-02", venue: "Footprint Center", status: "upcoming" },
];

export const recentGames: Game[] = [
  { id: "r1", homeTeamId: "bos", awayTeamId: "gsw", homeScore: 118, awayScore: 112, quarter: 4, clock: "Final", isLive: false, date: "2026-03-01", venue: "TD Garden", status: "final" },
  { id: "r2", homeTeamId: "mia", awayTeamId: "chi", homeScore: 105, awayScore: 99, quarter: 4, clock: "Final", isLive: false, date: "2026-03-01", venue: "Kaseya Center", status: "final" },
  { id: "r3", homeTeamId: "den", awayTeamId: "lal", homeScore: 124, awayScore: 121, quarter: 4, clock: "Final OT", isLive: false, date: "2026-02-28", venue: "Ball Arena", status: "final" },
  { id: "r4", homeTeamId: "nyk", awayTeamId: "dal", homeScore: 110, awayScore: 107, quarter: 4, clock: "Final", isLive: false, date: "2026-02-28", venue: "Madison Square Garden", status: "final" },
  { id: "r5", homeTeamId: "mil", awayTeamId: "phx", homeScore: 98, awayScore: 102, quarter: 4, clock: "Final", isLive: false, date: "2026-02-27", venue: "Fiserv Forum", status: "final" },
  { id: "r6", homeTeamId: "gsw", awayTeamId: "den", homeScore: 130, awayScore: 125, quarter: 4, clock: "Final", isLive: false, date: "2026-02-27", venue: "Chase Center", status: "final" },
  { id: "r7", homeTeamId: "lal", awayTeamId: "mia", homeScore: 115, awayScore: 108, quarter: 4, clock: "Final", isLive: false, date: "2026-02-26", venue: "Crypto.com Arena", status: "final" },
  { id: "r8", homeTeamId: "chi", awayTeamId: "nyk", homeScore: 92, awayScore: 101, quarter: 4, clock: "Final", isLive: false, date: "2026-02-26", venue: "United Center", status: "final" },
  { id: "r9", homeTeamId: "dal", awayTeamId: "mil", homeScore: 119, awayScore: 114, quarter: 4, clock: "Final", isLive: false, date: "2026-02-25", venue: "American Airlines Center", status: "final" },
  { id: "r10", homeTeamId: "bos", awayTeamId: "phx", homeScore: 127, awayScore: 118, quarter: 4, clock: "Final", isLive: false, date: "2026-02-25", venue: "TD Garden", status: "final" },
];

export const newsArticles: NewsArticle[] = [
  { id: "n1", headline: "Jokić Records Historic Triple-Double in Denver Win", summary: "Nikola Jokić posted 35 points, 15 rebounds, and 12 assists as the Nuggets cruised past the Lakers in overtime.", imageUrl: "", date: "2026-03-02", author: "Mike Reynolds" },
  { id: "n2", headline: "Celtics Extend Win Streak to 12 Games", summary: "Boston's dominant run continues as Jayson Tatum leads the charge with 31 points against the Warriors.", imageUrl: "", date: "2026-03-01", author: "Sarah Chen" },
  { id: "n3", headline: "Luka Dončić Trade Rumors Heat Up", summary: "Multiple sources report that several teams have inquired about the Mavericks' star guard ahead of the deadline.", imageUrl: "", date: "2026-03-01", author: "James Patterson" },
  { id: "n4", headline: "All-Star Weekend MVP Announced", summary: "The league has revealed this year's All-Star Game MVP after a thrilling showcase of talent and athleticism.", imageUrl: "", date: "2026-02-28", author: "Lisa Thompson" },
  { id: "n5", headline: "Rookie Sensation Breaks Scoring Record", summary: "The first-year phenom has set a new rookie scoring record with his 52-point performance last night.", imageUrl: "", date: "2026-02-27", author: "David Kim" },
  { id: "n6", headline: "Injury Report: Key Players Returning This Week", summary: "Several star players are expected to return from injury this week, shaking up playoff positioning.", imageUrl: "", date: "2026-02-27", author: "Chris Martinez" },
];

export const teamRosters: Record<string, { name: string; position: string; number: number }[]> = {
  lal: [
    { name: "LeBron James", position: "SF", number: 23 },
    { name: "Anthony Davis", position: "PF", number: 3 },
    { name: "D'Angelo Russell", position: "PG", number: 1 },
    { name: "Austin Reaves", position: "SG", number: 15 },
    { name: "Rui Hachimura", position: "PF", number: 28 },
  ],
  bos: [
    { name: "Jayson Tatum", position: "SF", number: 0 },
    { name: "Jaylen Brown", position: "SG", number: 7 },
    { name: "Derrick White", position: "PG", number: 9 },
    { name: "Kristaps Porziņģis", position: "C", number: 8 },
    { name: "Jrue Holiday", position: "PG", number: 4 },
  ],
  gsw: [
    { name: "Stephen Curry", position: "PG", number: 30 },
    { name: "Klay Thompson", position: "SG", number: 11 },
    { name: "Andrew Wiggins", position: "SF", number: 22 },
    { name: "Draymond Green", position: "PF", number: 23 },
    { name: "Kevon Looney", position: "C", number: 5 },
  ],
  mia: [
    { name: "Jimmy Butler", position: "SF", number: 22 },
    { name: "Bam Adebayo", position: "C", number: 13 },
    { name: "Tyler Herro", position: "SG", number: 14 },
    { name: "Terry Rozier", position: "PG", number: 2 },
    { name: "Caleb Martin", position: "SF", number: 16 },
  ],
  chi: [
    { name: "DeMar DeRozan", position: "SG", number: 11 },
    { name: "Zach LaVine", position: "SG", number: 8 },
    { name: "Nikola Vučević", position: "C", number: 9 },
    { name: "Coby White", position: "PG", number: 0 },
    { name: "Patrick Williams", position: "PF", number: 44 },
  ],
  dal: [
    { name: "Luka Dončić", position: "PG", number: 77 },
    { name: "Kyrie Irving", position: "SG", number: 11 },
    { name: "Tim Hardaway Jr.", position: "SG", number: 10 },
    { name: "Dereck Lively II", position: "C", number: 2 },
    { name: "Josh Green", position: "SG", number: 8 },
  ],
  phx: [
    { name: "Kevin Durant", position: "SF", number: 35 },
    { name: "Devin Booker", position: "SG", number: 1 },
    { name: "Bradley Beal", position: "SG", number: 3 },
    { name: "Jusuf Nurkić", position: "C", number: 20 },
    { name: "Eric Gordon", position: "SG", number: 10 },
  ],
  den: [
    { name: "Nikola Jokić", position: "C", number: 15 },
    { name: "Jamal Murray", position: "PG", number: 27 },
    { name: "Michael Porter Jr.", position: "SF", number: 1 },
    { name: "Aaron Gordon", position: "PF", number: 50 },
    { name: "Kentavious Caldwell-Pope", position: "SG", number: 5 },
  ],
  mil: [
    { name: "Giannis Antetokounmpo", position: "PF", number: 34 },
    { name: "Damian Lillard", position: "PG", number: 0 },
    { name: "Khris Middleton", position: "SF", number: 22 },
    { name: "Brook Lopez", position: "C", number: 11 },
    { name: "Bobby Portis", position: "PF", number: 9 },
  ],
  nyk: [
    { name: "Jalen Brunson", position: "PG", number: 11 },
    { name: "Julius Randle", position: "PF", number: 30 },
    { name: "RJ Barrett", position: "SG", number: 9 },
    { name: "Mitchell Robinson", position: "C", number: 23 },
    { name: "Donte DiVincenzo", position: "SG", number: 0 },
  ],
};

export function getTeam(id: string): Team | undefined {
  return teams.find(t => t.id === id);
}
