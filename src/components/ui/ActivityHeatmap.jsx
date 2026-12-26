import { useRef, useState } from 'react'
import { MOTION, gsap, useGSAP } from '../../app/motion.js'
import { portfolio } from '../../data/portfolio.js'
import { formatDate, plural, yearGrid } from '../../data/yearGrid.js'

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
    <p className="activity__note">Bigger dots are busier days. Updated {formatDate(snapshotDate)}.</p>
  </section>
}
