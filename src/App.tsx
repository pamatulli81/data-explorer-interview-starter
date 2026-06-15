import { useEffect, useState } from 'react'
import { loadData, type MatchRow } from './data/loadData'
import { Explorer } from './Explorer'

export function App() {
  const [data, setData] = useState<MatchRow[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadData().then(setData).catch((e) => setError(String(e)))
  }, [])

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: 24, maxWidth: 1000, margin: '0 auto' }}>
      <h1 style={{ fontSize: 20, marginBottom: 4 }}>Foundry Data Explorer</h1>
      <p style={{ color: '#666', marginTop: 0 }}>
        Exploring <code>sample.csv</code> — {data ? `${data.length.toLocaleString()} match records` : 'loading…'}
      </p>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      {data && <Explorer data={data} />}
    </main>
  )
}
