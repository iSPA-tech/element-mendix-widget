import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { TimePicker } from '../src/TimePicker'
import { preview as Preview } from '../src/TimePicker.editorPreview'

afterEach(cleanup)

const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const attribute = (value: unknown, more: object = {}) => ({ status: 'available', value, readOnly: false, validation: undefined, setValue: vi.fn(), ...more })

const base = { name: 'time1', id: 'time1', formatChoice: 'hm', format: '', hourStep: 1, minuteStep: 1, secondStep: 1, size: 'base', clearable: true } as const
const field = () => screen.getByRole<HTMLInputElement>('combobox')
const type = (text: string) => {
  fireEvent.focus(field())
  fireEvent.change(field(), { target: { value: text } })
  fireEvent.blur(field())
}

it('changes the time and keeps the day', () => {
  const value = attribute(new Date(2026, 11, 23, 8, 30))
  render(<TimePicker {...base} value={value as never} />)
  expect(field().value).toBe('08:30')
  type('17:05')
  expect(value.setValue).toHaveBeenCalledExactlyOnceWith(new Date(2026, 11, 23, 17, 5))
})

it('writes the time in the chosen format', () => {
  const value = attribute(new Date(2026, 11, 23, 14, 5)) as never
  const { rerender } = render(<TimePicker {...base} formatChoice="hma" value={value} />)
  expect(field().value).toBe('02:05 PM')
  rerender(<TimePicker {...base} formatChoice="custom" format="HH.mm" value={value} />)
  expect(field().value).toBe('14.05')
})

it('takes today for an empty attribute', () => {
  vi.useFakeTimers({ now: new Date(2027, 0, 5, 12), toFake: ['Date'] })
  const value = attribute(undefined)
  render(<TimePicker {...base} value={value as never} />)
  type('09:15')
  expect(value.setValue).toHaveBeenCalledExactlyOnceWith(new Date(2027, 0, 5, 9, 15))
  vi.useRealTimers()
})

it('does not open when the user may not change it', () => {
  render(<TimePicker {...base} value={attribute(undefined, { readOnly: true }) as never} />)
  fireEvent.click(field())
  expect(field().readOnly).toBe(true)
  expect(screen.queryByRole('dialog')).toBeNull()
})

it('previews the name of the attribute', () => {
  render(<Preview {...previewProps({ value: 'Shift.Start', placeholder: '', size: 'base' })} />)
  expect(field().placeholder).toBe('[Shift.Start]')
})
