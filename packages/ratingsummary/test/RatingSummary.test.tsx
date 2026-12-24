import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { RatingSummary } from '../src/RatingSummary'
import { preview as Preview } from '../src/RatingSummary.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const attribute = (value: unknown, more: object = {}) => ({ status: 'available', value, readOnly: false, validation: undefined, displayValue: value === undefined ? '' : String(value), setValue: vi.fn(), ...more })

const base = { name: 'rating1', class: 'mx-name-rating1', average: v(4.25), reviews: v(1200), five: v(900), four: v(200), three: v(60), two: v(30), one: v(10), language: v('en-US') } as const

it('shows the numbers in the language, and no buttons without a filter', () => {
  const { container } = render(<RatingSummary {...base} reviewsText={v('[count] đánh giá')} starsText={v('[n] sao')} />)
  expect(container.textContent).toContain('1,200 đánh giá')
  expect(container.textContent).toContain('5 sao')
  expect(screen.queryAllByRole('button')).toHaveLength(0)
})

it('sets the filter to the stars of a row, and empties it with a second click', () => {
  const filter = attribute(undefined)
  const { rerender } = render(<RatingSummary {...base} filter={filter as never} />)
  const rows = screen.getAllByRole('button')
  expect(rows).toHaveLength(5)
  fireEvent.click(rows[1]!)
  expect(String(filter.setValue.mock.calls[0]![0])).toBe('4')
  const chosen = attribute(4)
  rerender(<RatingSummary {...base} filter={chosen as never} />)
  expect(screen.getAllByRole('button')[1]!.getAttribute('aria-pressed')).toBe('true')
  fireEvent.click(screen.getAllByRole('button')[1]!)
  expect(chosen.setValue).toHaveBeenCalledExactlyOnceWith(undefined)
})

it('has no buttons while the user may not change the filter', () => {
  render(<RatingSummary {...base} filter={attribute(undefined, { readOnly: true }) as never} />)
  expect(screen.queryAllByRole('button')).toHaveLength(0)
})

it('previews rows', () => {
  const { container } = render(<Preview {...previewProps({})} />)
  expect(container.textContent).toContain('4.2')
})
