import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { InputNumber } from '../src/InputNumber'
import { preview as Preview } from '../src/InputNumber.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const attribute = (value: unknown, more: object = {}) => ({ status: 'available', value, readOnly: false, validation: undefined, displayValue: value === undefined ? '' : String(value), setValue: vi.fn(), ...more })

const base = { name: 'number1', id: 'number1', decimals: 0, look: 'default', size: 'base', step: v(1) } as const
const field = () => screen.getByRole<HTMLInputElement>('spinbutton')
const type = (text: string) => {
  fireEvent.focus(field())
  fireEvent.change(field(), { target: { value: text } })
  fireEvent.blur(field())
}
const last = (value: ReturnType<typeof attribute>) => value.setValue.mock.calls.at(-1)?.[0]

it('sets what is typed, within the limits', () => {
  const value = attribute(3)
  render(<InputNumber {...base} value={value as never} minimum={v(0)} maximum={v(10)} />)
  expect(field().id).toBe('number1')
  expect(field().value).toBe('3')
  type('7')
  expect(String(last(value))).toBe('7')
  type('99')
  expect(String(last(value))).toBe('10')
})

it('keeps the decimals that are asked for', () => {
  const value = attribute(1)
  const { rerender } = render(<InputNumber {...base} value={value as never} />)
  type('2.6')
  expect(String(last(value))).toBe('3')
  rerender(<InputNumber {...base} value={value as never} decimals={-1} />)
  type('2.65')
  expect(String(last(value))).toBe('2.65')
})

it('empties the attribute', () => {
  const value = attribute(3)
  render(<InputNumber {...base} value={value as never} />)
  type('')
  expect(value.setValue).toHaveBeenLastCalledWith(undefined)
})

it('cannot be changed when it is read-only, and shows the validation message', () => {
  const value = attribute(3, { readOnly: true, validation: 'Too many' })
  render(<InputNumber {...base} value={value as never} />)
  expect(field().readOnly).toBe(true)
  fireEvent.keyDown(field(), { key: 'ArrowUp' })
  expect(value.setValue).not.toHaveBeenCalled()
  expect(field().getAttribute('aria-invalid')).toBe('true')
  expect(document.getElementById(field().getAttribute('aria-describedby')!)!.textContent).toBe('Too many')
})

it('previews the name of the attribute', () => {
  render(<Preview {...previewProps({ value: 'Line.Amount', placeholder: '', look: 'stepper', size: 'base', before: '', after: 'kg' })} />)
  expect(field().placeholder).toBe('[Line.Amount]')
})
