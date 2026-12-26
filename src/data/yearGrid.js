const DAY = 86_400_000
const monthName = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })
const longDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })

export const formatDate = (date) => longDate.format(new Date(date))
export const plural = (count, word) => `${count.toLocaleString('en-US')} ${word}${count === 1 ? '' : 's'}`

// One column per week, Sunday first, like GitHub's own calendar.
export function yearGrid({ year, contributionsByDate }) {
  const byDate = new Map(contributionsByDate.map((day) => [day.date, day]))
  const first = Date.UTC(year, 0, 1)
  const offset = new Date(first).getUTCDay()
  const days = Array.from({ length: (Date.UTC(year + 1, 0, 1) - first) / DAY }, (_, index) => {
    const date = new Date(first + index * DAY)
    const { contributions = 0, level = 0 } = byDate.get(date.toISOString().slice(0, 10)) ?? {}
    return { level, week: Math.floor((index + offset) / 7) + 1, weekday: (index + offset) % 7 + 1, label: `${formatDate(date)}: ${plural(contributions, 'contribution')}` }
  })
  const months = Array.from({ length: 12 }, (_, month) => {
    const start = Date.UTC(year, month, 1)
    return { name: monthName.format(start), week: Math.floor(((start - first) / DAY + offset) / 7) + 1 }
  })
  return { days, months }
}
