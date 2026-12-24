/** The columns of the time, as the format of the field writes the time. */
export function timeOf(format: string): { format: string; use12Hours: boolean } {
  const tokens = format.replace(/\[[^\]]*\]/g, '')
  const use12Hours = /a/i.test(tokens)
  return { format: `${use12Hours ? 'hh' : 'HH'}:mm${tokens.includes('s') ? ':ss' : ''}${use12Hours ? ' A' : ''}`, use12Hours }
}
