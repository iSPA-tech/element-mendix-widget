import type { Period } from './limits.js'

/** What a list of Studio Pro stands for: the name itself, nothing with `auto`, and with `expression` what the expression gives. */
export function chosen(choice: string, expression?: string): string | undefined {
  if (choice === 'expression') return expression
  return choice === 'auto' ? undefined : choice
}

/** An expression as it is typed in Studio Pro, for a preview. A plain text ('success') has a value there; anything else only in the running app. */
export const literal = (expression: string): string | undefined => /^\s*'([^']*)'\s*$/.exec(expression)?.[1]

/** The class of the widget, and the class for the colours when the list says so. */
export const withClass = (className: string, choice: string, own?: string): string => (choice === 'none' && own ? `${className} ${own}` : className)

const DAYS: Record<string, string> = { ymd: 'YYYY-MM-DD', dmySlash: 'DD/MM/YYYY', dmyDash: 'DD-MM-YYYY', dmyDot: 'DD.MM.YYYY', mdySlash: 'MM/DD/YYYY' }

/** The format of a date field. The list has formats of a day; a month leaves the day out, and the other periods have only a typed one. */
export function dateFormat(choice: string, typed: string, picker: Period, showTime: boolean): string {
  const day = picker === 'date' || picker === 'month' ? DAYS[choice] : undefined
  if (!day) return typed
  if (picker === 'month') return day.replace(/DD\W|\WDD/, '')
  return showTime ? `${day} HH:mm` : day
}

/** The format of a time field. */
export const timeFormat = (choice: string, typed: string): string => ({ hm: 'HH:mm', hms: 'HH:mm:ss', hma: 'hh:mm A' })[choice] ?? (typed || 'HH:mm')
