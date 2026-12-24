export type Period = 'date' | 'week' | 'month' | 'quarter' | 'year'

const dayOf = (date: Date, days = 0) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)

/** Whether every day of the period that starts on `date` is before the first or after the last day. */
export function outside(date: Date, picker: Period, first?: Date, last?: Date): boolean {
  const start = dayOf(date)
  const months = { date: 0, week: 0, month: 1, quarter: 3, year: 12 }[picker]
  const end = months ? new Date(start.getFullYear(), start.getMonth() + months, start.getDate()) : dayOf(start, 1)
  return (first !== undefined && end <= dayOf(first)) || (last !== undefined && start > last)
}
