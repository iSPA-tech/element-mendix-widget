import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { DatePicker } from '../src/DatePicker'
import { outside, timeOf } from 'widget-shared'
import { preview as Preview } from '../src/DatePicker.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const attribute = (value?: Date, more: object = {}) => ({ status: 'available', value, readOnly: false, validation: undefined, setValue: vi.fn(), ...more })
const base = { name: 'date1', id: 'date1', picker: 'date', showTime: false, formatChoice: 'dmySlash', format: '', size: 'base', clearable: true } as const
const field = () => screen.getByRole<HTMLInputElement>('combobox')

it('shows the attribute in the format and sets the day that is chosen', () => {
  const value = attribute(new Date(2026, 11, 23, 8, 30))
  render(<DatePicker {...base} value={value as never} />)
  expect(field().id).toBe('date1')
  expect(field().value).toBe('23/12/2026')
  fireEvent.click(field())
  fireEvent.click(document.querySelector('[data-date="2026-12-24"]')!)
  // The time of the attribute stays.
  expect(value.setValue).toHaveBeenCalledExactlyOnceWith(new Date(2026, 11, 24, 8, 30))
})

it('writes the time after the day, and a typed format as it is', () => {
  const value = attribute(new Date(2026, 11, 23, 8, 30)) as never
  const { rerender } = render(<DatePicker {...base} showTime value={value} />)
  expect(field().value).toBe('23/12/2026 08:30')
  rerender(<DatePicker {...base} picker="month" value={value} />)
  expect(field().value).toBe('12/2026')
  rerender(<DatePicker {...base} formatChoice="custom" format="YYYY.MM.DD" value={value} />)
  expect(field().value).toBe('2026.12.23')
})

it('clears the attribute with undefined', () => {
  const value = attribute(new Date(2026, 11, 23))
  render(<DatePicker {...base} value={value as never} clearText={v('Xóa')} />)
  fireEvent.click(screen.getByRole('button', { name: 'Xóa', hidden: true }))
  expect(value.setValue).toHaveBeenCalledExactlyOnceWith(undefined)
})

it('does not open when the user may not change it', () => {
  render(<DatePicker {...base} value={attribute(new Date(2026, 11, 23), { readOnly: true }) as never} />)
  fireEvent.click(field())
  expect(field().readOnly).toBe(true)
  expect(screen.queryByRole('dialog')).toBeNull()
})

it('shows the validation message and ties it to the field', () => {
  render(<DatePicker {...base} value={attribute(undefined, { validation: 'Choose a day' }) as never} />)
  expect(field().getAttribute('aria-invalid')).toBe('true')
  expect(document.getElementById(field().getAttribute('aria-describedby')!)!.textContent).toBe('Choose a day')
})

it('blocks days outside the limits', () => {
  const value = attribute(new Date(2026, 11, 23))
  render(<DatePicker {...base} value={value as never} minDate={v(new Date(2026, 11, 20, 15))} maxDate={v(new Date(2026, 11, 28))} />)
  fireEvent.click(field())
  const blocked = Array.from(document.querySelectorAll('[data-date^="2026-12"][aria-disabled="true"]')).map((cell) => cell.textContent)
  expect(blocked[18]).toBe('19')
  expect(blocked[19]).toBe('29')
})

it('blocks a longer period only when all of it is outside', () => {
  const first = new Date(2026, 4, 20)
  expect(outside(new Date(2026, 4, 1), 'month', first)).toBe(false)
  expect(outside(new Date(2026, 3, 1), 'month', first)).toBe(true)
  expect(outside(new Date(2026, 3, 1), 'quarter', first)).toBe(false)
  expect(outside(new Date(2025, 0, 1), 'year', first)).toBe(true)
  expect(outside(new Date(2026, 5, 1), 'month', undefined, first)).toBe(true)
})

it('has Vietnamese names in the calendar on a Vietnamese page', () => {
  render(<DatePicker {...base} value={attribute(new Date(2026, 11, 23)) as never} language={v('vi_VN')} todayText={v('Hôm nay')} />)
  fireEvent.click(field())
  expect(screen.getByRole('button', { name: 'Tháng sau' })).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Hôm nay' })).toBeTruthy()
})

it('takes the columns of the time from the format', () => {
  expect(timeOf('')).toEqual({ format: 'HH:mm', use12Hours: false })
  expect(timeOf('DD/MM/YYYY HH:mm:ss')).toEqual({ format: 'HH:mm:ss', use12Hours: false })
  expect(timeOf('DD MMM [at] hh:mm A')).toEqual({ format: 'hh:mm A', use12Hours: true })
})

it('previews the name of the attribute', () => {
  render(<Preview {...previewProps({ value: 'Order.Date', placeholder: '', size: 'base' })} />)
  expect(field().placeholder).toBe('[Order.Date]')
})
