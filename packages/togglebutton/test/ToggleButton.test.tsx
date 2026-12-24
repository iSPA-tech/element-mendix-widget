import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Big } from 'big.js'
import { afterEach, expect, it, vi } from 'vitest'
import { ToggleButton } from '../src/ToggleButton'
import { preview as Preview } from '../src/ToggleButton.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const attribute = (value: unknown, more: object = {}) => ({ status: 'available', value, readOnly: false, validation: undefined, setValue: vi.fn(), ...more })

const base = { name: 'toggle1', class: 'mx-name-toggle1', icon: 'heart', size: 'sm', label: v('Thích') } as const
const button = () => screen.getByRole<HTMLButtonElement>('button')

it('writes the new state, and shows the state of the attribute', () => {
  const value = attribute(false)
  const { rerender } = render(<ToggleButton {...base} value={value as never} count={v(new Big(12))} />)
  expect(button().getAttribute('aria-pressed')).toBe('false')
  expect(button().textContent).toContain('12')
  fireEvent.click(button())
  expect(value.setValue).toHaveBeenCalledExactlyOnceWith(true)
  rerender(<ToggleButton {...base} value={attribute(true) as never} />)
  expect(button().getAttribute('aria-pressed')).toBe('true')
})

it('cannot be pressed when the attribute is read-only', () => {
  const value = attribute(true, { readOnly: true })
  render(<ToggleButton {...base} value={value as never} />)
  fireEvent.click(button())
  expect(value.setValue).not.toHaveBeenCalled()
  expect(button().disabled).toBe(true)
})

it('previews it pressed', () => {
  render(<Preview {...previewProps({ label: 'Like', icon: 'star', count: '', size: 'base' })} />)
  expect(button().getAttribute('aria-pressed')).toBe('true')
})
