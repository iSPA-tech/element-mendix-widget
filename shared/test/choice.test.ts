import { expect, it } from 'vitest'
import { chosen, dateFormat, literal, timeFormat, withClass } from '../src/choice'

it('reads a list of Studio Pro', () => {
  expect(chosen('danger', 'info')).toBe('danger')
  expect(chosen('auto', 'info')).toBeUndefined()
  expect(chosen('expression', 'info')).toBe('info')
  expect(chosen('expression')).toBeUndefined()
  expect(literal("'info'")).toBe('info')
  expect(literal("if $a then 'info' else 'danger'")).toBeUndefined()
  expect(withClass('mx-1', 'none', 'gold')).toBe('mx-1 gold')
  expect(withClass('mx-1', 'danger', 'gold')).toBe('mx-1')
})

it('makes the format of a date', () => {
  expect(dateFormat('dmySlash', '', 'date', false)).toBe('DD/MM/YYYY')
  expect(dateFormat('ymd', '', 'date', true)).toBe('YYYY-MM-DD HH:mm')
  expect(['ymd', 'dmySlash', 'dmyDash', 'dmyDot', 'mdySlash'].map((choice) => dateFormat(choice, '', 'month', true))).toEqual(['YYYY-MM', 'MM/YYYY', 'MM-YYYY', 'MM.YYYY', 'MM/YYYY'])
  // The other periods have only a typed format; empty is the one of the component.
  expect(dateFormat('dmySlash', '', 'week', false)).toBe('')
  expect(dateFormat('dmySlash', '[Q]Q YYYY', 'quarter', false)).toBe('[Q]Q YYYY')
  expect(dateFormat('custom', 'D MMM', 'date', true)).toBe('D MMM')
})

it('makes the format of a time', () => {
  expect([timeFormat('hm', 'x'), timeFormat('hms', ''), timeFormat('hma', ''), timeFormat('custom', 'HH.mm'), timeFormat('custom', '')]).toEqual(['HH:mm', 'HH:mm:ss', 'hh:mm A', 'HH.mm', 'HH:mm'])
})
