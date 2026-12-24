import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Slider } from '../src/Slider'
import { preview as Preview } from '../src/Slider.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const attribute = (value: unknown, more: object = {}) => ({ status: 'available', value, readOnly: false, validation: undefined, displayValue: value === undefined ? '' : String(value), setValue: vi.fn(), ...more })

const base = { name: 'slider1', id: 'slider1', minimum: v(0), maximum: v(10), step: v(2), showValue: true } as const
const handle = () => screen.getByRole('slider')

it('writes the attribute when the key is let go, not on each step', () => {
  const value = attribute(4)
  const { rerender } = render(<Slider {...base} value={value as never} />)
  expect(handle().getAttribute('aria-valuenow')).toBe('4')
  expect(handle().getAttribute('aria-valuemax')).toBe('10')
  fireEvent.keyDown(handle(), { key: 'ArrowRight' })
  fireEvent.keyDown(handle(), { key: 'ArrowRight' })
  expect(value.setValue).not.toHaveBeenCalled()
  expect(handle().getAttribute('aria-valuenow')).toBe('8')
  fireEvent.keyUp(handle(), { key: 'ArrowRight' })
  expect(value.setValue).toHaveBeenCalledOnce()
  expect(String(value.setValue.mock.calls[0]![0])).toBe('8')
  // A change from elsewhere wins over the last move.
  rerender(<Slider {...base} value={attribute(2) as never} />)
  expect(handle().getAttribute('aria-valuenow')).toBe('2')
})

it('stays where it is for a user who may not change it', () => {
  const value = attribute(4, { readOnly: true })
  render(<Slider {...base} value={value as never} />)
  fireEvent.keyDown(handle(), { key: 'End' })
  fireEvent.keyUp(handle(), { key: 'End' })
  expect(handle().getAttribute('aria-disabled')).toBe('true')
  expect(value.setValue).not.toHaveBeenCalled()
})

it('previews a handle', () => {
  render(<Preview {...previewProps({})} />)
  expect(handle()).toBeTruthy()
})
