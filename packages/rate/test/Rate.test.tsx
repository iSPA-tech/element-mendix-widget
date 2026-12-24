import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Rate } from '../src/Rate'
import { preview as Preview } from '../src/Rate.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const attribute = (value: unknown, more: object = {}) => ({ status: 'available', value, readOnly: false, validation: undefined, displayValue: value === undefined ? '' : String(value), setValue: vi.fn(), ...more })

const base = { name: 'rate1', id: 'rate1', count: 5, allowHalf: false, allowClear: true, valueText: v('[value] trên [count] sao') } as const

it('sets the score as a Big', () => {
  const value = attribute(3)
  const { container } = render(<Rate {...base} value={value as never} />)
  const slider = screen.getByRole('slider')
  expect(slider.getAttribute('aria-valuetext')).toBe('3 trên 5 sao')
  expect(slider.getAttribute('aria-labelledby')).toBe('rate1-label')
  fireEvent.click(container.querySelector('[data-star="4"]')!)
  expect(String(value.setValue.mock.calls[0]![0])).toBe('4')
})

it('only shows the score to a user who may not change it', () => {
  const value = attribute(3, { readOnly: true })
  const { container } = render(<Rate {...base} value={value as never} />)
  expect(screen.queryByRole('slider')).toBeNull()
  fireEvent.click(container.querySelector('[data-star="4"]')!)
  expect(value.setValue).not.toHaveBeenCalled()
})

it('ties the validation message to the stars', () => {
  render(<Rate {...base} value={attribute(undefined, { validation: 'Choose a score' }) as never} />)
  expect(document.getElementById(screen.getByRole('slider').getAttribute('aria-describedby')!)!.textContent).toBe('Choose a score')
})

it('previews the stars', () => {
  const { container } = render(<Preview {...previewProps({ count: 4, allowHalf: false })} />)
  expect(container.querySelectorAll('[data-star]')).toHaveLength(4)
})
