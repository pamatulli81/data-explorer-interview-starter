export type MatchRow = {
  date: string
  team: string
  venue: string // 'home' | 'away'
  points: number // points won that match: 3 = win, 1 = draw, 0 = loss
}

/**
 * Loads the per-match results CSV from /public/sample.csv.
 * Simple parser — the column format is fixed (date,team,venue,points).
 */
export async function loadData(): Promise<MatchRow[]> {
  const res = await fetch('/sample.csv')
  if (!res.ok) throw new Error(`Failed to load sample.csv: ${res.status}`)
  const text = await res.text()

  const lines = text.trim().split('\n')
  const rows: MatchRow[] = []
  // Skip header (line 0).
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i]
    if (!line) continue
    const [date, team, venue, points] = line.split(',')
    rows.push({
      date: date ?? '',
      team: team ?? '',
      venue: venue ?? '',
      points: Number(points),
    })
  }
  return rows
}
