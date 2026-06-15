import { useMemo } from 'react'
import ReactECharts from 'echarts-for-react'
import type { EChartsOption } from 'echarts'
import type { MatchRow } from './data/loadData'

type Props = {
  data: MatchRow[]
}

/**
 * Renders a scatter of every match: date (x) vs points won (y), one series per
 * team. This is the full collection of games.
 *
 * TODO (this is the interview task): the analysts say it's "just a fog of dots"
 * — every game is a 0, 1 or 3, smeared across the season for every team, so you
 * can't tell which teams are actually good, or where (home vs away). Make it useful.
 *
 * See docs/CLIENT-BRIEF.md for the (deliberately vague) request, and CLAUDE.md
 * for how we work. Any stats (aggregating points per team, axis dividers,
 * classification) belong in src/lib/ as pure, testable functions — not inline here.
 */
export function Explorer({ data }: Props) {
  const teams = useMemo(
    () => Array.from(new Set(data.map((d) => d.team))).sort(),
    [data],
  )

  const option = useMemo<EChartsOption>(() => {
    const series = teams.map((team) => ({
      name: team,
      type: 'scatter' as const,
      // Keep 50k points performant: small symbols + ECharts' large-scatter mode.
      large: true,
      largeThreshold: 2000,
      symbolSize: 4,
      data: data.filter((d) => d.team === team).map((d) => [d.date, d.points]),
    }))

    return {
      tooltip: { trigger: 'item' },
      legend: { top: 0, type: 'scroll' },
      grid: { left: 56, right: 24, top: 40, bottom: 48 },
      xAxis: { type: 'time', name: 'Match date', nameLocation: 'middle', nameGap: 30 },
      yAxis: {
        type: 'value',
        name: 'Points won (3 = win · 1 = draw · 0 = loss)',
        nameLocation: 'middle',
        nameGap: 40,
        min: -0.5,
        max: 3.5,
      },
      series,
    }
  }, [data, teams])

  return <ReactECharts option={option} style={{ height: 520 }} notMerge lazyUpdate />
}
