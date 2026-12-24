import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Switch } from '../src/Switch'
import { preview as Preview } from '../src/Switch.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const attribute = (value: unknown, more: object = {}) => ({ status: 'available', value, readOnly: false, validation: undefined, displayValue: value === undefined ? '' : String(value), setValue: vi.fn(), ...more })

const base = { name: 'switch1', id: 'switch1', size: 'default', colour: 'success', showIcon: false, onText: v('Bật'), offText: v('Tắt') } as const
const control = () => screen.getByRole<HTMLButtonElement>('switch')

it('turns the attribute on', () => {
  const value = attribute(false)
  const { container } = render(<Switch {...base} value={value as never} />)
  // An empty or false value is not written back by itself.
  expect(value.setValue).not.toHaveBeenCalled()
  expect(control().getAttribute('aria-checked')).toBe('false')
  expect(container.textContent).toContain('Tắt')
  fireEvent.click(control())
  expect(value.setValue).toHaveBeenCalledExactlyOnceWith(true)
})

it('does not write a value while the attribute loads', () => {
  const value = attribute(undefined, { status: 'loading' })
  render(<Switch {...base} value={value as never} />)
  expect(control().disabled).toBe(true)
  expect(value.setValue).not.toHaveBeenCalled()
})

it('is found by its label and shows the validation message', () => {
  render(
    <>
      <label id="switch1-label" htmlFor="switch1">
        Newsletter
      </label>
      <Switch {...base} value={attribute(true, { validation: 'Not allowed' }) as never} />
    </>,
  )
  expect(screen.getByRole('switch', { name: /Newsletter/ })).toBe(control())
  expect(document.getElementById(control().getAttribute('aria-describedby')!)!.textContent).toBe('Not allowed')
})

it('previews it on', () => {
  render(<Preview {...previewProps({ onText: '', size: 'small', colour: 'primary', showIcon: true })} />)
  expect(control().getAttribute('aria-checked')).toBe('true')
})
