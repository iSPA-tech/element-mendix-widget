/** The columns of the time, as the format of the field writes the time. */
export function timeOf(format: string): { format: string; use12Hours: boolean } {
  const tokens = format.replace(/\[[^\]]*\]/g, '')
  const use12Hours = /a/i.test(tokens)
  return { format: `${use12Hours ? 'hh' : 'HH'}:mm${tokens.includes('s') ? ':ss' : ''}${use12Hours ? ' A' : ''}`, use12Hours }
}

/** The day of the first date with the time of the second one. */
export function withTime(day: Date, time: Date): Date {
  return new Date(day.getFullYear(), day.getMonth(), day.getDate(), time.getHours(), time.getMinutes(), time.getSeconds())
}
