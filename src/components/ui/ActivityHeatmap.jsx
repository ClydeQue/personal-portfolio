import { useRef, useState } from 'react'
import { MOTION, gsap, useGSAP } from '../../app/motion.js'
import { portfolio } from '../../data/portfolio.js'

const DAY = 86_400_000
const monthName = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })
const longDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })
const plural = (count, word) => `${count.toLocaleString('en-US')} ${word}${count === 1 ? '' : 's'}`

// One column per week, Sunday first, like GitHub's own calendar.
export function yearGrid({ year, contributionsByDate }) {
  const byDate = new Map(contributionsByDate.map((day) => [day.date, day]))
  const first = Date.UTC(year, 0, 1)
  const offset = new Date(first).getUTCDay()
  const days = Array.from({ length: (Date.UTC(year + 1, 0, 1) - first) / DAY }, (_, index) => {
    const date = new Date(first + index * DAY)
    const { contributions = 0, level = 0 } = byDate.get(date.toISOString().slice(0, 10)) ?? {}
    return { level, week: Math.floor((index + offset) / 7) + 1, weekday: (index + offset) % 7 + 1, label: `${longDate.format(date)}: ${plural(contributions, 'contribution')}` }
  })
  const months = Array.from({ length: 12 }, (_, month) => {
    const start = Date.UTC(year, month, 1)
    return { name: monthName.format(start), week: Math.floor(((start - first) / DAY + offset) / 7) + 1 }
  })
  return { days, months }
}

// A year of work as a halftone: the busier the day, the bigger the dot.
export default function ActivityHeatmap() {
  const { years, snapshotDate } = portfolio.activity
  const root = useRef(null)
  const [year, setYear] = useState(years.at(-1).year)
  const selected = years.find((item) => item.year === year)
  const { days, months } = yearGrid(selected)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.from('.activity__days', {
        '--reach': 0, duration: 1.6, ease: 'power2.inOut',
        scrollTrigger: { trigger: '.activity__days', start: 'top 82%', once: true },
      })
    })
  }, { scope: root })

  return <section className="activity" ref={root} aria-labelledby="activity-title">
    <div className="section-head">
      <h2 id="activity-title">GitHub activity</h2>
      <div className="choices" role="group" aria-label="Year">
        {years.map((item) => <button type="button" key={item.year} aria-pressed={item.year === year} onClick={() => setYear(item.year)}>{item.year}</button>)}
      </div>
    </div>
    <p className="activity__summary" role="status"><strong>{plural(selected.totalContributions, 'contribution')}</strong> in {year}, on {plural(selected.activeDays, 'day')}. The longest streak was {plural(selected.longestStreak, 'day')}.</p>
    <div className="activity__months" aria-hidden="true">{months.map(({ name, week }) => <span key={name} style={{ gridColumn: week }}>{name}</span>)}</div>
    <div className="activity__days" role="img" aria-label={`Contribution calendar for ${year}`}>
      {days.map(({ level, week, weekday, label }, index) => <i key={index} data-level={level} title={label} style={{ gridColumn: week, gridRow: weekday, '--week': week }} />)}
    </div>
    <p className="activity__note">Bigger dots are busier days. Updated {longDate.format(new Date(snapshotDate))}.</p>
  </section>
}
