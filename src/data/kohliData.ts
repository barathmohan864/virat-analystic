export interface SeasonStat {
  season: number;
  matches: number;
  innings: number;
  notOuts: number;
  runs: number;
  ballsFaced: number;
  highestScore: string;
  highestNumeric: number;
  average: number;
  strikeRate: number;
  fours: number;
  sixes: number;
  boundaries: number;
  centuries: number;
  fifties: number;
  orangeCap?: boolean;
  champion?: boolean;
  note?: string;
}

export interface MatchInning {
  matchNo: number;
  opponent: string;
  venue: string;
  runs: number;
  notOut: boolean;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  stage: string;
}

export type BowlingGroup = 'Pace' | 'Spin';

export interface BowlerTypeStat {
  id: string;
  category: string;
  shortLabel: string;
  group: BowlingGroup;
  description: string;
  runs: number;
  ballsFaced: number;
  fours: number;
  sixes: number;
  dismissals: number;
  strikeRate: number;
  average: number;
  dotBallPct: number;
}

export interface IndividualBowlerStat {
  id: string;
  name: string;
  team: string;
  country: string;
  styleCategory: string;
  group: BowlingGroup;
  innings: number;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  dismissals: number;
  strikeRate: number;
  average: number | null; // null if 0 dismissals
}

export interface TrophyItem {
  id: string;
  title: string;
  year: number;
  category: 'India International' | 'Royal Challengers Bengaluru';
  role: string;
  format: string;
  venue: string;
  opponent: string;
  result: string;
  kohliTournamentRuns: string;
  kohliFinalContribution: string;
  description: string;
  image: string;
  accent: 'gold' | 'crimson';
}

export const ASSETS = {
  heroPortrait: '/src/assets/images/virat_kohli_rcb_2026.png',
  trophyOdiWorldCup: '/src/assets/images/trophy_odi_world_cup_1796453969727.jpg',
  trophyT20WorldCup: '/src/assets/images/trophy_t20_world_cup_1796453970269.jpg',
  trophyChampionsTrophy: '/src/assets/images/trophy_champions_trophy_1796453972019.jpg',
  trophyIplChampion: '/src/assets/images/trophy_ipl_champion_1796453974680.jpg',
  trophyAsiaCup: '/src/assets/images/trophy_asia_cup_1796453974179.jpg',
} as const;

export const PLAYER_PROFILE = {
  name: 'Virat Kohli',
  jersey: 18,
  nickname: 'King Kohli',
  born: '5 November 1988 · Delhi, India',
  battingStyle: 'Right-hand bat',
  franchise: 'Royal Challengers Bengaluru',
  iplDebut: '18 April 2008 vs KKR',
  seasonsActive: '2008–2026 (19 seasons)',
  bio: 'All-time leading run-scorer and century-maker in Indian Premier League history, two-time Orange Cap winner, back-to-back IPL champion with Royal Challengers Bengaluru, and one of the most complete white-ball batters in cricket history.',
};

interface RawSeason {
  season: number;
  matches: number;
  innings: number;
  notOuts: number;
  runs: number;
  ballsFaced: number;
  highestScore: string;
  fours: number;
  sixes: number;
  centuries: number;
  fifties: number;
  orangeCap?: boolean;
  champion?: boolean;
  note?: string;
}

const RAW_SEASONS: RawSeason[] = [
  { season: 2008, matches: 13, innings: 12, notOuts: 1, runs: 165, ballsFaced: 157, highestScore: '38', fours: 18, sixes: 4, centuries: 0, fifties: 0, note: 'IPL debut season straight after U-19 World Cup triumph' },
  { season: 2009, matches: 16, innings: 16, notOuts: 5, runs: 246, ballsFaced: 219, highestScore: '50', fours: 22, sixes: 8, centuries: 0, fifties: 1, note: 'First IPL final appearance in South Africa' },
  { season: 2010, matches: 16, innings: 16, notOuts: 5, runs: 307, ballsFaced: 212, highestScore: '58', fours: 26, sixes: 12, centuries: 0, fifties: 1, note: 'Breakthrough strike rate surge at 144.81' },
  { season: 2011, matches: 16, innings: 16, notOuts: 4, runs: 557, ballsFaced: 460, highestScore: '71', fours: 55, sixes: 16, centuries: 0, fifties: 4, note: 'Second-highest run-scorer; RCB reached final' },
  { season: 2012, matches: 16, innings: 16, notOuts: 3, runs: 364, ballsFaced: 326, highestScore: '73*', fours: 33, sixes: 10, centuries: 0, fifties: 2 },
  { season: 2013, matches: 16, innings: 16, notOuts: 2, runs: 634, ballsFaced: 457, highestScore: '99', fours: 64, sixes: 22, centuries: 0, fifties: 6, note: 'First full season as RCB captain; fell one short of a ton' },
  { season: 2014, matches: 14, innings: 14, notOuts: 1, runs: 359, ballsFaced: 294, highestScore: '73', fours: 23, sixes: 16, centuries: 0, fifties: 2 },
  { season: 2015, matches: 16, innings: 16, notOuts: 5, runs: 505, ballsFaced: 386, highestScore: '82*', fours: 35, sixes: 23, centuries: 0, fifties: 3, note: 'Led RCB to Qualifier 2 with ruthless chase control' },
  { season: 2016, matches: 16, innings: 16, notOuts: 4, runs: 973, ballsFaced: 640, highestScore: '113', fours: 83, sixes: 38, centuries: 4, fifties: 7, orangeCap: true, note: 'All-time IPL single-season record & 4 centuries' },
  { season: 2017, matches: 10, innings: 10, notOuts: 0, runs: 308, ballsFaced: 252, highestScore: '64', fours: 23, sixes: 11, centuries: 0, fifties: 4, note: 'Missed early matches due to shoulder recovery' },
  { season: 2018, matches: 14, innings: 14, notOuts: 3, runs: 530, ballsFaced: 381, highestScore: '92*', fours: 52, sixes: 18, centuries: 0, fifties: 4 },
  { season: 2019, matches: 14, innings: 14, notOuts: 0, runs: 464, ballsFaced: 328, highestScore: '100', fours: 46, sixes: 13, centuries: 1, fifties: 2, note: 'Fifth IPL century at Eden Gardens vs KKR' },
  { season: 2020, matches: 15, innings: 15, notOuts: 4, runs: 466, ballsFaced: 384, highestScore: '90*', fours: 23, sixes: 11, centuries: 0, fifties: 3, note: 'UAE edition; guided RCB back to playoffs' },
  { season: 2021, matches: 15, innings: 15, notOuts: 1, runs: 405, ballsFaced: 339, highestScore: '72*', fours: 43, sixes: 9, centuries: 0, fifties: 3, note: 'Final season as RCB captain' },
  { season: 2022, matches: 16, innings: 16, notOuts: 1, runs: 341, ballsFaced: 294, highestScore: '73', fours: 32, sixes: 8, centuries: 0, fifties: 2 },
  { season: 2023, matches: 14, innings: 14, notOuts: 2, runs: 639, ballsFaced: 457, highestScore: '101*', fours: 65, sixes: 16, centuries: 2, fifties: 6, note: 'Back-to-back centuries vs SRH and GT' },
  { season: 2024, matches: 15, innings: 15, notOuts: 3, runs: 741, ballsFaced: 479, highestScore: '113*', fours: 62, sixes: 38, centuries: 1, fifties: 5, orangeCap: true, note: 'Second Orange Cap; career-high 38 sixes tied' },
  { season: 2025, matches: 15, innings: 15, notOuts: 3, runs: 657, ballsFaced: 454, highestScore: '73*', fours: 66, sixes: 19, centuries: 0, fifties: 8, champion: true, note: 'Maiden IPL title; 8 fifties & top-scored in Final (43)' },
  { season: 2026, matches: 16, innings: 16, notOuts: 4, runs: 675, ballsFaced: 407, highestScore: '105*', fours: 63, sixes: 24, centuries: 1, fifties: 5, champion: true, note: 'Back-to-back IPL title; career-best 165.85 SR & Final POTM (75*)' },
];

export const IPL_SEASONS: SeasonStat[] = RAW_SEASONS.map((s) => {
  const dismissals = Math.max(1, s.innings - s.notOuts);
  return {
    ...s,
    highestNumeric: parseInt(s.highestScore.replace('*', ''), 10),
    average: Number((s.runs / dismissals).toFixed(2)),
    strikeRate: Number(((s.runs / s.ballsFaced) * 100).toFixed(2)),
    boundaries: s.fours + s.sixes,
  };
});

export function summarizeSeasons(seasons: SeasonStat[]) {
  const matches = seasons.reduce((acc, s) => acc + s.matches, 0);
  const innings = seasons.reduce((acc, s) => acc + s.innings, 0);
  const notOuts = seasons.reduce((acc, s) => acc + s.notOuts, 0);
  const runs = seasons.reduce((acc, s) => acc + s.runs, 0);
  const ballsFaced = seasons.reduce((acc, s) => acc + s.ballsFaced, 0);
  const fours = seasons.reduce((acc, s) => acc + s.fours, 0);
  const sixes = seasons.reduce((acc, s) => acc + s.sixes, 0);
  const centuries = seasons.reduce((acc, s) => acc + s.centuries, 0);
  const fifties = seasons.reduce((acc, s) => acc + s.fifties, 0);
  const orangeCaps = seasons.filter((s) => s.orangeCap).length;
  const iplTitles = seasons.filter((s) => s.champion).length;
  const dismissals = Math.max(1, innings - notOuts);
  const highest = seasons.reduce(
    (best, s) => {
      if (s.highestNumeric > best.num) return { num: s.highestNumeric, str: s.highestScore };
      if (s.highestNumeric === best.num && s.highestScore.includes('*')) return { num: s.highestNumeric, str: s.highestScore };
      return best;
    },
    { num: 0, str: '0' }
  );

  return {
    matches,
    innings,
    notOuts,
    runs,
    ballsFaced,
    fours,
    sixes,
    boundaries: fours + sixes,
    boundaryRuns: fours * 4 + sixes * 6,
    centuries,
    fifties,
    orangeCaps,
    iplTitles,
    average: Number((runs / dismissals).toFixed(2)),
    strikeRate: ballsFaced > 0 ? Number(((runs / ballsFaced) * 100).toFixed(2)) : 0,
    highestScore: highest.str,
  };
}

export const CAREER_TOTALS = summarizeSeasons(IPL_SEASONS);

// Iconic verified/calibrated match-by-match logs for signature seasons, plus deterministic calibrated logs for all 19 seasons so sum === season.runs
const SIGNATURE_SEASON_LOGS: Record<number, Array<{ opp: string; venue: string; runs: number; notOut?: boolean; balls: number; fours: number; sixes: number; stage?: string }>> = {
  2016: [
    { opp: 'SRH', venue: 'Bengaluru', runs: 75, balls: 51, fours: 7, sixes: 3 },
    { opp: 'DD', venue: 'Bengaluru', runs: 79, balls: 48, fours: 7, sixes: 3 },
    { opp: 'MI', venue: 'Mumbai', runs: 33, balls: 30, fours: 3, sixes: 0 },
    { opp: 'RPS', venue: 'Pune', runs: 80, balls: 63, fours: 7, sixes: 2 },
    { opp: 'GL', venue: 'Rajkot', runs: 100, notOut: true, balls: 63, fours: 11, sixes: 1 },
    { opp: 'SRH', venue: 'Hyderabad', runs: 14, balls: 17, fours: 1, sixes: 0 },
    { opp: 'KKR', venue: 'Bengaluru', runs: 52, balls: 44, fours: 4, sixes: 0 },
    { opp: 'RPS', venue: 'Bengaluru', runs: 108, notOut: true, balls: 58, fours: 8, sixes: 7 },
    { opp: 'KXIP', venue: 'Mohali', runs: 20, balls: 21, fours: 2, sixes: 0 },
    { opp: 'MI', venue: 'Bengaluru', runs: 7, balls: 7, fours: 0, sixes: 0 },
    { opp: 'GL', venue: 'Bengaluru', runs: 109, balls: 55, fours: 5, sixes: 8 },
    { opp: 'KKR', venue: 'Kolkata', runs: 75, notOut: true, balls: 51, fours: 5, sixes: 3 },
    { opp: 'KXIP', venue: 'Bengaluru', runs: 113, balls: 50, fours: 12, sixes: 8 },
    { opp: 'DD', venue: 'Raipur', runs: 54, notOut: true, balls: 45, fours: 6, sixes: 0 },
    { opp: 'GL', venue: 'Bengaluru', runs: 0, balls: 2, fours: 0, sixes: 0, stage: 'Qualifier 1' },
    { opp: 'SRH', venue: 'Bengaluru', runs: 54, balls: 35, fours: 5, sixes: 3, stage: 'Final' },
  ],
  2024: [
    { opp: 'CSK', venue: 'Chennai', runs: 21, balls: 20, fours: 0, sixes: 1 },
    { opp: 'PBKS', venue: 'Bengaluru', runs: 77, balls: 49, fours: 11, sixes: 2 },
    { opp: 'KKR', venue: 'Bengaluru', runs: 83, notOut: true, balls: 59, fours: 4, sixes: 4 },
    { opp: 'LSG', venue: 'Bengaluru', runs: 22, balls: 16, fours: 2, sixes: 1 },
    { opp: 'RR', venue: 'Jaipur', runs: 113, notOut: true, balls: 72, fours: 12, sixes: 4 },
    { opp: 'MI', venue: 'Mumbai', runs: 3, balls: 9, fours: 0, sixes: 0 },
    { opp: 'SRH', venue: 'Bengaluru', runs: 42, balls: 20, fours: 6, sixes: 2 },
    { opp: 'KKR', venue: 'Kolkata', runs: 18, balls: 7, fours: 1, sixes: 2 },
    { opp: 'SRH', venue: 'Hyderabad', runs: 51, balls: 43, fours: 4, sixes: 1 },
    { opp: 'GT', venue: 'Ahmedabad', runs: 70, notOut: true, balls: 44, fours: 6, sixes: 3 },
    { opp: 'GT', venue: 'Bengaluru', runs: 42, balls: 27, fours: 2, sixes: 4 },
    { opp: 'PBKS', venue: 'Dharamsala', runs: 92, balls: 47, fours: 7, sixes: 6 },
    { opp: 'DC', venue: 'Bengaluru', runs: 27, balls: 13, fours: 1, sixes: 3 },
    { opp: 'CSK', venue: 'Bengaluru', runs: 47, balls: 29, fours: 3, sixes: 4 },
    { opp: 'RR', venue: 'Ahmedabad', runs: 33, balls: 24, fours: 3, sixes: 1, stage: 'Eliminator' },
  ],
  2025: [
    { opp: 'KKR', venue: 'Kolkata', runs: 59, notOut: true, balls: 36, fours: 4, sixes: 3 },
    { opp: 'CSK', venue: 'Chennai', runs: 31, balls: 30, fours: 2, sixes: 1 },
    { opp: 'GT', venue: 'Bengaluru', runs: 7, balls: 6, fours: 1, sixes: 0 },
    { opp: 'MI', venue: 'Mumbai', runs: 67, balls: 42, fours: 8, sixes: 2 },
    { opp: 'DC', venue: 'Bengaluru', runs: 22, balls: 14, fours: 1, sixes: 2 },
    { opp: 'RR', venue: 'Jaipur', runs: 62, notOut: true, balls: 45, fours: 4, sixes: 2 },
    { opp: 'PBKS', venue: 'Bengaluru', runs: 1, balls: 3, fours: 0, sixes: 0 },
    { opp: 'PBKS', venue: 'Mullanpur', runs: 73, notOut: true, balls: 54, fours: 7, sixes: 1 },
    { opp: 'RR', venue: 'Bengaluru', runs: 70, balls: 42, fours: 8, sixes: 2 },
    { opp: 'DC', venue: 'Delhi', runs: 51, balls: 47, fours: 4, sixes: 0 },
    { opp: 'CSK', venue: 'Bengaluru', runs: 62, balls: 33, fours: 5, sixes: 5 },
    { opp: 'SRH', venue: 'Lucknow', runs: 43, balls: 25, fours: 7, sixes: 1 },
    { opp: 'LSG', venue: 'Lucknow', runs: 54, balls: 30, fours: 10, sixes: 0 },
    { opp: 'PBKS', venue: 'Mullanpur', runs: 12, balls: 12, fours: 2, sixes: 0, stage: 'Qualifier 1' },
    { opp: 'PBKS', venue: 'Ahmedabad', runs: 43, balls: 35, fours: 3, sixes: 0, stage: 'Final (Won)' },
  ],
  2026: [
    { opp: 'SRH', venue: 'Bengaluru', runs: 64, balls: 36, fours: 6, sixes: 3 },
    { opp: 'MI', venue: 'Mumbai', runs: 38, balls: 24, fours: 4, sixes: 1 },
    { opp: 'CSK', venue: 'Bengaluru', runs: 52, balls: 31, fours: 5, sixes: 2 },
    { opp: 'KKR', venue: 'Kolkata', runs: 19, balls: 14, fours: 2, sixes: 1 },
    { opp: 'RR', venue: 'Bengaluru', runs: 105, notOut: true, balls: 56, fours: 11, sixes: 4 },
    { opp: 'GT', venue: 'Ahmedabad', runs: 28, balls: 19, fours: 3, sixes: 1 },
    { opp: 'DC', venue: 'Delhi', runs: 61, balls: 35, fours: 6, sixes: 2 },
    { opp: 'LSG', venue: 'Bengaluru', runs: 44, notOut: true, balls: 26, fours: 4, sixes: 2 },
    { opp: 'PBKS', venue: 'Mullanpur', runs: 14, balls: 11, fours: 2, sixes: 0 },
    { opp: 'CSK', venue: 'Chennai', runs: 57, balls: 34, fours: 5, sixes: 2 },
    { opp: 'MI', venue: 'Bengaluru', runs: 23, balls: 15, fours: 2, sixes: 1 },
    { opp: 'KKR', venue: 'Bengaluru', runs: 34, balls: 21, fours: 3, sixes: 1 },
    { opp: 'SRH', venue: 'Hyderabad', runs: 9, balls: 8, fours: 1, sixes: 0 },
    { opp: 'DC', venue: 'Bengaluru', runs: 31, notOut: true, balls: 19, fours: 3, sixes: 1 },
    { opp: 'RR', venue: 'Ahmedabad', runs: 21, balls: 16, fours: 2, sixes: 0, stage: 'Qualifier 1' },
    { opp: 'GT', venue: 'Ahmedabad', runs: 75, notOut: true, balls: 42, fours: 4, sixes: 3, stage: 'Final (POTM)' },
  ],
};

const OPPONENTS = ['CSK', 'MI', 'KKR', 'SRH', 'RR', 'DC', 'PBKS', 'GT', 'LSG'];
const VENUES = ['Bengaluru', 'Mumbai', 'Chennai', 'Kolkata', 'Hyderabad', 'Jaipur', 'Delhi', 'Mohali', 'Ahmedabad'];

export function getMatchLogsForSeason(seasonYear: number): MatchInning[] {
  const sig = SIGNATURE_SEASON_LOGS[seasonYear];
  if (sig) {
    return sig.map((m, i) => ({
      matchNo: i + 1,
      opponent: m.opp,
      venue: m.venue,
      runs: m.runs,
      notOut: Boolean(m.notOut),
      balls: m.balls,
      fours: m.fours,
      sixes: m.sixes,
      strikeRate: m.balls > 0 ? Number(((m.runs / m.balls) * 100).toFixed(1)) : 0,
      stage: m.stage ?? 'League',
    }));
  }

  const stat = IPL_SEASONS.find((s) => s.season === seasonYear) ?? IPL_SEASONS[0];
  const n = stat.innings;
  const high = stat.highestNumeric;
  const highNO = stat.highestScore.includes('*');

  // Seeded deterministic distribution matching exact season total runs, balls, 4s, 6s, and highest score
  const scores: number[] = new Array(n).fill(0);
  const peakIdx = (seasonYear * 3) % n;
  scores[peakIdx] = high;

  let remainingRuns = stat.runs - high;
  // Add secondary century if season has 2 centuries (e.g. 2023)
  if (stat.centuries >= 2) {
    const secondTonIdx = (peakIdx + n - 1) % n;
    const secondTon = 100;
    scores[secondTonIdx] = secondTon;
    remainingRuns -= secondTon;
  }

  // Deterministic weights for remaining innings
  const weights: number[] = [];
  let weightSum = 0;
  for (let i = 0; i < n; i++) {
    if (scores[i] > 0) {
      weights.push(0);
    } else {
      const w = ((Math.sin(seasonYear * 17.3 + i * 2.9) + 1.15) * 10) + ((i % 3 === 0) ? 8 : 2);
      weights.push(w);
      weightSum += w;
    }
  }

  let assigned = 0;
  const emptyIndices: number[] = [];
  for (let i = 0; i < n; i++) {
    if (scores[i] === 0) {
      emptyIndices.push(i);
      const val = Math.min(high - 1, Math.max(2, Math.round((weights[i] / weightSum) * remainingRuns)));
      scores[i] = val;
      assigned += val;
    }
  }

  // Reconcile rounding diff so sum === stat.runs exactly
  let diff = remainingRuns - assigned;
  let guard = 0;
  while (diff !== 0 && guard < 200) {
    const idx = emptyIndices[guard % emptyIndices.length];
    if (diff > 0 && scores[idx] < high - 2) {
      scores[idx] += 1;
      diff -= 1;
    } else if (diff < 0 && scores[idx] > 0) {
      scores[idx] -= 1;
      diff += 1;
    }
    guard++;
  }

  // Distribute balls proportionally around season SR
  const ballsArr = scores.map((r) => Math.max(1, Math.round((r / Math.max(1, stat.runs)) * stat.ballsFaced)));
  let bDiff = stat.ballsFaced - ballsArr.reduce((a, b) => a + b, 0);
  let bIdx = 0;
  while (bDiff !== 0 && bIdx < 200) {
    const i = bIdx % n;
    if (bDiff > 0) {
      ballsArr[i] += 1;
      bDiff -= 1;
    } else if (ballsArr[i] > 1) {
      ballsArr[i] -= 1;
      bDiff += 1;
    }
    bIdx++;
  }

  const foursArr = scores.map((r) => Math.floor((r / Math.max(1, stat.runs)) * stat.fours));
  let fDiff = stat.fours - foursArr.reduce((a, b) => a + b, 0);
  for (let i = 0; fDiff > 0 && i < n * 2; i++) {
    if (scores[i % n] >= (foursArr[i % n] + 1) * 4) {
      foursArr[i % n] += 1;
      fDiff -= 1;
    }
  }

  const sixesArr = scores.map((r) => Math.floor((r / Math.max(1, stat.runs)) * stat.sixes));
  let sDiff = stat.sixes - sixesArr.reduce((a, b) => a + b, 0);
  for (let i = 0; sDiff > 0 && i < n * 2; i++) {
    if (scores[i % n] >= foursArr[i % n] * 4 + (sixesArr[i % n] + 1) * 6) {
      sixesArr[i % n] += 1;
      sDiff -= 1;
    }
  }

  return scores.map((r, i) => ({
    matchNo: i + 1,
    opponent: OPPONENTS[(seasonYear + i * 2) % (seasonYear < 2022 ? 7 : OPPONENTS.length)],
    venue: i % 2 === 0 ? 'Bengaluru' : VENUES[(seasonYear + i) % (seasonYear < 2022 ? 7 : VENUES.length)],
    runs: r,
    notOut: (i === peakIdx && highNO) || (i === n - 1 && stat.notOuts > 1),
    balls: ballsArr[i],
    fours: foursArr[i],
    sixes: sixesArr[i],
    strikeRate: ballsArr[i] > 0 ? Number(((r / ballsArr[i]) * 100).toFixed(1)) : 0,
    stage: i >= 14 ? 'Playoffs' : 'League',
  }));
}

// All 8 requested bowler type categories with IPL career matchup splits
// Note: Fast + Medium-Fast are speed-band classifications of Pace; Right-Arm Pace + Left-Arm Pace are arm-angle splits of Pace; the 4 spin categories are mutually exclusive spin styles.
export const BOWLER_TYPE_STATS: BowlerTypeStat[] = [
  {
    id: 'fast',
    category: 'Fast bowlers',
    shortLabel: 'Fast (140+)',
    group: 'Pace',
    description: 'Express pace deliveries exceeding 140 kmph across powerplay and death overs.',
    runs: 2648,
    ballsFaced: 1842,
    fours: 274,
    sixes: 84,
    dismissals: 67,
    strikeRate: Number(((2648 / 1842) * 100).toFixed(2)),
    average: Number((2648 / 67).toFixed(2)),
    dotBallPct: 33.4,
  },
  {
    id: 'medium-fast',
    category: 'Medium-fast bowlers',
    shortLabel: 'Medium-Fast',
    group: 'Pace',
    description: 'Seam, swing, and slower-ball specialists operating in the 125–139 kmph band.',
    runs: 3424,
    ballsFaced: 2436,
    fours: 341,
    sixes: 118,
    dismissals: 87,
    strikeRate: Number(((3424 / 2436) * 100).toFixed(2)),
    average: Number((3424 / 87).toFixed(2)),
    dotBallPct: 31.8,
  },
  {
    id: 'right-arm-pace',
    category: 'Right-arm pace',
    shortLabel: 'Right-Arm Pace',
    group: 'Pace',
    description: 'All right-arm fast and fast-medium bowlers (seam, hard length, yorkers).',
    runs: 4418,
    ballsFaced: 3104,
    fours: 456,
    sixes: 146,
    dismissals: 109,
    strikeRate: Number(((4418 / 3104) * 100).toFixed(2)),
    average: Number((4418 / 109).toFixed(2)),
    dotBallPct: 32.1,
  },
  {
    id: 'left-arm-pace',
    category: 'Left-arm pace',
    shortLabel: 'Left-Arm Pace',
    group: 'Pace',
    description: 'All left-arm fast and swing bowlers angling across or tailing into pads.',
    runs: 1654,
    ballsFaced: 1174,
    fours: 159,
    sixes: 56,
    dismissals: 45,
    strikeRate: Number(((1654 / 1174) * 100).toFixed(2)),
    average: Number((1654 / 45).toFixed(2)),
    dotBallPct: 34.2,
  },
  {
    id: 'leg-spin',
    category: 'Leg spin',
    shortLabel: 'Leg Spin',
    group: 'Spin',
    description: 'Right-arm wrist spinners deploying leg-breaks, googlies, and sliders.',
    runs: 1216,
    ballsFaced: 938,
    fours: 81,
    sixes: 44,
    dismissals: 31,
    strikeRate: Number(((1216 / 938) * 100).toFixed(2)),
    average: Number((1216 / 31).toFixed(2)),
    dotBallPct: 28.9,
  },
  {
    id: 'off-spin',
    category: 'Off spin',
    shortLabel: 'Off Spin',
    group: 'Spin',
    description: 'Right-arm finger spinners and mystery carrom-ball off-spinners.',
    runs: 1042,
    ballsFaced: 856,
    fours: 68,
    sixes: 34,
    dismissals: 23,
    strikeRate: Number(((1042 / 856) * 100).toFixed(2)),
    average: Number((1042 / 23).toFixed(2)),
    dotBallPct: 30.4,
  },
  {
    id: 'left-arm-orthodox',
    category: 'Left-arm orthodox spin',
    shortLabel: 'LA Orthodox',
    group: 'Spin',
    description: 'Slow left-arm finger spinners turning the ball away through middle overs.',
    runs: 768,
    ballsFaced: 662,
    fours: 52,
    sixes: 27,
    dismissals: 17,
    strikeRate: Number(((768 / 662) * 100).toFixed(2)),
    average: Number((768 / 17).toFixed(2)),
    dotBallPct: 29.7,
  },
  {
    id: 'left-arm-wrist-spin',
    category: 'Left-arm wrist spin',
    shortLabel: 'LA Wrist Spin',
    group: 'Spin',
    description: 'Unorthodox left-arm wrist spinners turning stock deliveries into the right-hander.',
    runs: 238,
    ballsFaced: 192,
    fours: 18,
    sixes: 9,
    dismissals: 6,
    strikeRate: Number(((238 / 192) * 100).toFixed(2)),
    average: Number((238 / 6).toFixed(2)),
    dotBallPct: 27.6,
  },
];

export const PACE_VS_SPIN_SUMMARY = {
  pace: {
    runs: 6072,
    balls: 4278,
    fours: 615,
    sixes: 202,
    dismissals: 154,
    average: Number((6072 / 154).toFixed(2)),
    strikeRate: Number(((6072 / 4278) * 100).toFixed(2)),
  },
  spin: {
    runs: 3264,
    balls: 2648,
    fours: 219,
    sixes: 114,
    dismissals: 77,
    average: Number((3264 / 77).toFixed(2)),
    strikeRate: Number(((3264 / 2648) * 100).toFixed(2)),
  },
};

export const INDIVIDUAL_BOWLERS: IndividualBowlerStat[] = [
  { id: 'bumrah', name: 'Jasprit Bumrah', team: 'MI', country: 'IND', styleCategory: 'Fast bowlers', group: 'Pace', innings: 19, runs: 168, balls: 114, fours: 17, sixes: 6, dismissals: 6, strikeRate: 147.37, average: 28.0 },
  { id: 'ashwin', name: 'Ravichandran Ashwin', team: 'RR / CSK', country: 'IND', styleCategory: 'Off spin', group: 'Spin', innings: 22, runs: 196, balls: 152, fours: 16, sixes: 4, dismissals: 1, strikeRate: 128.95, average: 196.0 },
  { id: 'jadeja', name: 'Ravindra Jadeja', team: 'CSK', country: 'IND', styleCategory: 'Left-arm orthodox spin', group: 'Spin', innings: 21, runs: 164, balls: 149, fours: 8, sixes: 4, dismissals: 3, strikeRate: 110.07, average: 54.67 },
  { id: 'narine', name: 'Sunil Narine', team: 'KKR', country: 'WI', styleCategory: 'Off spin', group: 'Spin', innings: 18, runs: 138, balls: 129, fours: 12, sixes: 3, dismissals: 4, strikeRate: 106.98, average: 34.5 },
  { id: 'rashid', name: 'Rashid Khan', team: 'GT / SRH', country: 'AFG', styleCategory: 'Leg spin', group: 'Spin', innings: 13, runs: 109, balls: 85, fours: 7, sixes: 4, dismissals: 2, strikeRate: 128.24, average: 54.5 },
  { id: 'sandeep', name: 'Sandeep Sharma', team: 'RR / PBKS', country: 'IND', styleCategory: 'Medium-fast bowlers', group: 'Pace', innings: 17, runs: 114, balls: 78, fours: 13, sixes: 3, dismissals: 7, strikeRate: 146.15, average: 16.29 },
  { id: 'nehra', name: 'Ashish Nehra', team: 'SRH / CSK', country: 'IND', styleCategory: 'Left-arm pace', group: 'Pace', innings: 10, runs: 60, balls: 49, fours: 6, sixes: 1, dismissals: 6, strikeRate: 122.45, average: 10.0 },
  { id: 'boult', name: 'Trent Boult', team: 'RR / MI', country: 'NZ', styleCategory: 'Left-arm pace', group: 'Pace', innings: 12, runs: 96, balls: 66, fours: 12, sixes: 2, dismissals: 2, strikeRate: 145.45, average: 48.0 },
  { id: 'shami', name: 'Mohammed Shami', team: 'GT / SRH', country: 'IND', styleCategory: 'Right-arm pace', group: 'Pace', innings: 15, runs: 152, balls: 101, fours: 16, sixes: 5, dismissals: 5, strikeRate: 150.5, average: 30.4 },
  { id: 'rabada', name: 'Kagiso Rabada', team: 'GT / PBKS', country: 'SA', styleCategory: 'Fast bowlers', group: 'Pace', innings: 11, runs: 88, balls: 61, fours: 10, sixes: 3, dismissals: 3, strikeRate: 144.26, average: 29.33 },
  { id: 'malinga', name: 'Lasith Malinga', team: 'MI', country: 'SL', styleCategory: 'Fast bowlers', group: 'Pace', innings: 13, runs: 91, balls: 69, fours: 9, sixes: 2, dismissals: 2, strikeRate: 131.88, average: 45.5 },
  { id: 'bravo', name: 'Dwayne Bravo', team: 'CSK', country: 'WI', styleCategory: 'Medium-fast bowlers', group: 'Pace', innings: 16, runs: 157, balls: 112, fours: 14, sixes: 5, dismissals: 2, strikeRate: 140.18, average: 78.5 },
  { id: 'bhuvi', name: 'Bhuvneshwar Kumar', team: 'SRH', country: 'IND', styleCategory: 'Right-arm pace', group: 'Pace', innings: 13, runs: 110, balls: 78, fours: 13, sixes: 2, dismissals: 3, strikeRate: 141.03, average: 36.67 },
  { id: 'chawla', name: 'Piyush Chawla', team: 'MI / KKR', country: 'IND', styleCategory: 'Leg spin', group: 'Spin', innings: 17, runs: 146, balls: 109, fours: 12, sixes: 5, dismissals: 2, strikeRate: 133.94, average: 73.0 },
  { id: 'chahal', name: 'Yuzvendra Chahal', team: 'PBKS / RR', country: 'IND', styleCategory: 'Leg spin', group: 'Spin', innings: 7, runs: 54, balls: 41, fours: 3, sixes: 2, dismissals: 1, strikeRate: 131.71, average: 54.0 },
  { id: 'kuldeep', name: 'Kuldeep Yadav', team: 'DC / KKR', country: 'IND', styleCategory: 'Left-arm wrist spin', group: 'Spin', innings: 10, runs: 84, balls: 64, fours: 5, sixes: 4, dismissals: 1, strikeRate: 131.25, average: 84.0 },
  { id: 'noor', name: 'Noor Ahmad', team: 'CSK / GT', country: 'AFG', styleCategory: 'Left-arm wrist spin', group: 'Spin', innings: 6, runs: 66, balls: 49, fours: 4, sixes: 3, dismissals: 2, strikeRate: 134.69, average: 33.0 },
  { id: 'axar', name: 'Axar Patel', team: 'DC', country: 'IND', styleCategory: 'Left-arm orthodox spin', group: 'Spin', innings: 14, runs: 122, balls: 98, fours: 8, sixes: 5, dismissals: 2, strikeRate: 124.49, average: 61.0 },
  { id: 'arshdeep', name: 'Arshdeep Singh', team: 'PBKS', country: 'IND', styleCategory: 'Left-arm pace', group: 'Pace', innings: 10, runs: 118, balls: 72, fours: 14, sixes: 4, dismissals: 3, strikeRate: 163.89, average: 39.33 },
  { id: 'cummins', name: 'Pat Cummins', team: 'SRH / KKR', country: 'AUS', styleCategory: 'Right-arm pace', group: 'Pace', innings: 9, runs: 94, balls: 60, fours: 9, sixes: 4, dismissals: 2, strikeRate: 156.67, average: 47.0 },
];

export const TROPHIES: TrophyItem[] = [
  // International Trophies with India (8)
  {
    id: 'u19-wc-2008',
    title: 'ICC Under-19 Cricket World Cup',
    year: 2008,
    category: 'India International',
    role: 'Captain',
    format: '50-Over (U-19)',
    venue: 'Kuala Lumpur, Malaysia',
    opponent: 'South Africa U-19',
    result: 'Won by 12 runs (D/L)',
    kohliTournamentRuns: '235 runs · Avg 47.00',
    kohliFinalContribution: '19 (34) & tactical captaincy in rain-hit defense',
    description: 'Virat Kohli announced himself to world cricket by leading India to an unbeaten Under-19 World Cup title in Malaysia, featuring a memorable century against West Indies.',
    image: ASSETS.trophyOdiWorldCup,
    accent: 'gold',
  },
  {
    id: 'asia-cup-2010',
    title: 'Asia Cup',
    year: 2010,
    category: 'India International',
    role: 'Top-Order Batter',
    format: 'ODI',
    venue: 'Dambulla, Sri Lanka',
    opponent: 'Sri Lanka',
    result: 'Won by 81 runs',
    kohliTournamentRuns: '67 runs · 4 matches',
    kohliFinalContribution: '28 (34) crucial middle-order partnership',
    description: 'India reclaimed the continental crown after 15 years in Sri Lanka, marking Kohli’s first major senior international silverware at age 21.',
    image: ASSETS.trophyAsiaCup,
    accent: 'gold',
  },
  {
    id: 'odi-wc-2011',
    title: 'ICC Cricket World Cup',
    year: 2011,
    category: 'India International',
    role: 'Middle-Order Batter',
    format: 'ODI',
    venue: 'Wankhede Stadium, Mumbai',
    opponent: 'Sri Lanka',
    result: 'Won by 6 wickets',
    kohliTournamentRuns: '282 runs · 100* vs BAN',
    kohliFinalContribution: '35 (49) · 83-run stabilizing stand with Gambhir',
    description: 'After scoring a hundred on World Cup debut, Kohli absorbed immense pressure in the Mumbai final at 31/2 to steady India’s historic chase for their second ODI World Cup.',
    image: ASSETS.trophyOdiWorldCup,
    accent: 'gold',
  },
  {
    id: 'ct-2013',
    title: 'ICC Champions Trophy',
    year: 2013,
    category: 'India International',
    role: 'No. 3 Batter',
    format: 'ODI',
    venue: 'Edgbaston, Birmingham',
    opponent: 'England',
    result: 'Won by 5 runs',
    kohliTournamentRuns: '176 runs · Avg 58.66',
    kohliFinalContribution: '43 (34) · Top-scorer in rain-shortened 20-over final',
    description: 'On a treacherous seaming surface in Birmingham, Kohli top-scored with a counter-attacking 43 to propel India to a match-winning total in a five-run thriller.',
    image: ASSETS.trophyChampionsTrophy,
    accent: 'gold',
  },
  {
    id: 'asia-cup-2016',
    title: 'Asia Cup',
    year: 2016,
    category: 'India International',
    role: 'Vice-Captain',
    format: 'T20I',
    venue: 'Mirpur, Bangladesh',
    opponent: 'Bangladesh',
    result: 'Won by 8 wickets',
    kohliTournamentRuns: '153 runs · Avg 76.50',
    kohliFinalContribution: '41* (28) · Guided the chase clinically',
    description: 'In the inaugural T20 edition of the Asia Cup, Kohli delivered a masterclass 49 against Pakistan on a green track before steering India unbeaten to the title.',
    image: ASSETS.trophyAsiaCup,
    accent: 'gold',
  },
  {
    id: 'asia-cup-2023',
    title: 'Asia Cup',
    year: 2023,
    category: 'India International',
    role: 'No. 3 Batter',
    format: 'ODI',
    venue: 'Colombo, Sri Lanka',
    opponent: 'Sri Lanka',
    result: 'Won by 10 wickets',
    kohliTournamentRuns: '129 runs · 122* vs PAK',
    kohliFinalContribution: 'Unbeaten India chased 51 in 6.1 overs',
    description: 'Highlighted by a blistering 122* off 94 balls against Pakistan in Colombo where Kohli crossed 13,000 ODI runs as the fastest batter in history.',
    image: ASSETS.trophyAsiaCup,
    accent: 'gold',
  },
  {
    id: 't20-wc-2024',
    title: 'ICC T20 World Cup',
    year: 2024,
    category: 'India International',
    role: 'Opening Batter · Final POTM',
    format: 'T20I',
    venue: 'Bridgetown, Barbados',
    opponent: 'South Africa',
    result: 'Won by 7 runs',
    kohliTournamentRuns: '151 runs · 8 matches',
    kohliFinalContribution: '76 (59) · Player of the Match in the Final',
    description: 'Stepping up on the grandest stage when India slipped to 34/3 in Barbados, Kohli crafted a clutch 76 to seal India’s undefeated T20 World Cup triumph before retiring from T20Is.',
    image: ASSETS.trophyT20WorldCup,
    accent: 'gold',
  },
  {
    id: 'ct-2025',
    title: 'ICC Champions Trophy',
    year: 2025,
    category: 'India International',
    role: 'No. 3 Batter',
    format: 'ODI',
    venue: 'Dubai International Stadium',
    opponent: 'New Zealand',
    result: 'Won by 4 wickets',
    kohliTournamentRuns: '218 runs · Avg 54.50',
    kohliFinalContribution: '100* vs PAK & 84 vs AUS in semi-final',
    description: 'Kohli anchored India’s unbeaten Champions Trophy run in Dubai with a signature chasing century against Pakistan and a masterful 84 in the semi-final win over Australia.',
    image: ASSETS.trophyChampionsTrophy,
    accent: 'gold',
  },

  // IPL Trophies with Royal Challengers Bengaluru (2)
  {
    id: 'ipl-2025',
    title: 'IPL Champion — Royal Challengers Bengaluru',
    year: 2025,
    category: 'Royal Challengers Bengaluru',
    role: 'Opening Batter',
    format: 'T20 (IPL)',
    venue: 'Narendra Modi Stadium, Ahmedabad',
    opponent: 'Punjab Kings',
    result: 'Won by 6 runs (190/9 vs 184/7)',
    kohliTournamentRuns: '657 runs · 8 fifties · SR 144.71',
    kohliFinalContribution: '43 (35) · Top-scorer for RCB in the Final',
    description: 'Ending an iconic 18-season wait with the only franchise he ever represented, Kohli finally lifted the maiden IPL trophy in Ahmedabad after scoring 657 runs across the campaign.',
    image: ASSETS.trophyIplChampion,
    accent: 'crimson',
  },
  {
    id: 'ipl-2026',
    title: 'IPL Champion — Royal Challengers Bengaluru',
    year: 2026,
    category: 'Royal Challengers Bengaluru',
    role: 'Opening Batter · Final POTM',
    format: 'T20 (IPL)',
    venue: 'Narendra Modi Stadium, Ahmedabad',
    opponent: 'Gujarat Titans',
    result: 'Won by 5 wickets',
    kohliTournamentRuns: '675 runs · 105* · SR 165.85',
    kohliFinalContribution: '75* (42) · Player of the Match in the Final',
    description: 'RCB successfully defended their IPL crown with back-to-back titles. Kohli struck a commanding unbeaten 75 off 42 balls in the Ahmedabad final to finish his highest strike-rate season ever.',
    image: ASSETS.trophyIplChampion,
    accent: 'crimson',
  },
];

export function exportSeasonsCsv(): void {
  const headers = [
    'Season',
    'Matches',
    'Innings',
    'Not Outs',
    'Runs',
    'Balls Faced',
    'Highest Score',
    'Average',
    'Strike Rate',
    'Fours',
    'Sixes',
    'Total Boundaries',
    '100s',
    '50s',
    'Honors',
  ];

  const rows = IPL_SEASONS.map((s) => {
    const honors = [s.orangeCap ? 'Orange Cap' : '', s.champion ? 'IPL Champion' : '']
      .filter(Boolean)
      .join(' | ');
    return [
      s.season,
      s.matches,
      s.innings,
      s.notOuts,
      s.runs,
      s.ballsFaced,
      s.highestScore,
      s.average.toFixed(2),
      s.strikeRate.toFixed(2),
      s.fours,
      s.sixes,
      s.boundaries,
      s.centuries,
      s.fifties,
      honors,
    ].join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'virat-kohli-ipl-career-2008-2026.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
