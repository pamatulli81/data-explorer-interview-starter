// Generates a deterministic CSV export into public/sample.csv.
// ~50k rows, columns: date, team, venue, points.
//
// A football analytics platform logs every team's per-match result as the points
// won that game — 3 for a win, 1 for a draw, 0 for a loss — home or away. One row
// per team per match.
//
// Team NAMES are real European clubs; the per-team strengths used to generate the
// results are INVENTED for this exercise (not real form or standings). A seeded
// RNG makes the output identical on every run.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT = join(__dirname, '..', 'public', 'sample.csv')

// Tiny seeded RNG (mulberry32) so every candidate gets the identical dataset.
function mulberry32(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rand = mulberry32(42)

// Sample a match outcome (3/1/0 points) whose expected value is the target PPG.
// Draws peak for mid-table sides and fade for extreme ones; win prob follows so
// that E[points] = target exactly.
function samplePoints(target) {
  const t = Math.max(0, Math.min(3, target))
  const draw = 0.3 * (1 - Math.min(Math.abs(t - 1.5) / 1.5, 1))
  const win = Math.max(0, Math.min(1, (t - draw) / 3))
  const r = rand()
  if (r < win) return 3
  if (r < win + draw) return 1
  return 0
}

const PER_TEAM = 2080 // 24 teams * 2080 = 49,920 rows (~50k); half home, half away
// Per-team true strength: average points won per home game and per away game.
const teams = [
  { name: 'Real Madrid', home: 2.7, away: 2.4 },
  { name: 'Manchester City', home: 2.6, away: 2.3 },
  { name: 'Bayern Munich', home: 2.5, away: 2.15 },
  { name: 'Paris Saint-Germain', home: 2.9, away: 2.65 },
  { name: 'Liverpool', home: 2.4, away: 1.95 },
  { name: 'Inter Milan', home: 2.3, away: 1.9 },
  { name: 'Borussia Dortmund', home: 2.15, away: 1.6 },
  { name: 'Napoli', home: 2.1, away: 1.55 },
  { name: 'Aston Villa', home: 1.9, away: 1.45 },
  { name: 'AC Milan', home: 1.7, away: 1.3 },
  { name: 'Newcastle United', home: 1.72, away: 1.38 },
  { name: 'Villarreal', home: 1.64, away: 1.31 },
  { name: 'Brighton', home: 1.68, away: 1.25 },
  { name: 'Sevilla', home: 1.6, away: 1.2 },
  { name: 'Lyon', home: 1.55, away: 1.15 },
  { name: 'Wolfsburg', home: 1.5, away: 1.1 },
  { name: 'Everton', home: 1.84, away: 1.48 },
  { name: 'West Ham', home: 1.78, away: 1.4 },
  { name: 'Athletic Club', home: 2.5, away: 0.9 },
  { name: 'Fulham', home: 2.0, away: 1.0 },
  { name: 'Real Sociedad', home: 1.5, away: 1.7 },
  { name: 'Lecce', home: 1.1, away: 0.6 },
  { name: 'Luton Town', home: 1.05, away: 0.55 },
  { name: 'Almeria', home: 0.95, away: 0.5 },
]

const start = Date.parse('2024-08-01T00:00:00Z')
const end = Date.parse('2025-05-25T00:00:00Z')

const rows = ['date,team,venue,points']
for (const team of teams) {
  for (let i = 0; i < PER_TEAM; i++) {
    const home = i % 2 === 0
    const venue = home ? 'home' : 'away'
    const points = samplePoints(home ? team.home : team.away)
    const date = new Date(start + rand() * (end - start)).toISOString().slice(0, 10)
    rows.push(`${date},${team.name},${venue},${points}`)
  }
}

writeFileSync(OUT, rows.join('\n') + '\n')
console.log(`Wrote ${rows.length - 1} rows to ${OUT}`)
