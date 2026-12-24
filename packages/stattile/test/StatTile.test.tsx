import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Big } from 'big.js'
import { afterEach, expect, it, vi } from 'vitest'
import { StatTile } from '../src/StatTile'
import { preview as Preview } from '../src/StatTile.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const n = (value: number) => v(new Big(value))
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, chart: { renderer: ({ children }: { children: unknown }) => children }, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'tile1', class: 'mx-name-tile1', format: 'number', decimals: 0, currencyChoice: 'VND', currency: '', colourChoice: 'auto', compact: true, lowerIsBetter: false, language: v('vi-VN') } as const

it('writes the figure for the language, with its unit, change and status', () => {
  const { container } = render(<StatTile {...base} label={v('Đơn hàng')} value={n(12480)} unit={v('đơn')} previous={n(10400)} status={v('Đúng kế hoạch')} colourChoice="success" />)
  expect(container.textContent).toContain('12.480')
  expect(container.textContent).toContain('đơn')
  expect(container.textContent).toContain('+20%')
  expect(container.textContent).toContain('Đúng kế hoạch')
  expect(container.querySelector('button')).toBeNull()
})

it('prefers the change of the property to the one worked out', () => {
  const { container } = render(<StatTile {...base} value={n(2)} previous={n(1)} change={n(-3.2)} />)
  expect(container.textContent).toContain('-3,2%')
  expect(container.textContent).not.toContain('100%')
})

it('writes the chosen currency, or the one that is typed', () => {
  const { container, rerender } = render(<StatTile {...base} format="currency" compact={false} value={n(1200)} />)
  expect(container.textContent).toContain('₫')
  rerender(<StatTile {...base} format="currency" compact={false} currencyChoice="custom" currency="CHF" value={n(1200)} />)
  expect(container.textContent).toContain('CHF')
})

it('is a button only with an action, and runs it only when it can', () => {
  const onClick = { canExecute: true, isExecuting: false, execute: vi.fn() }
  const { rerender } = render(<StatTile {...base} label={v('Đơn')} value={n(3)} onClick={onClick as never} />)
  fireEvent.click(screen.getByRole('button'))
  expect(onClick.execute).toHaveBeenCalledOnce()
  rerender(<StatTile {...base} label={v('Đơn')} value={n(3)} onClick={{ ...onClick, canExecute: false } as never} />)
  fireEvent.click(screen.getByRole('button'))
  expect(onClick.execute).toHaveBeenCalledOnce()
})

it('shows a grey block while the first figure loads, and keeps the figure when it loads again', () => {
  const { container, rerender } = render(<StatTile {...base} value={{ status: 'loading', value: undefined } as never} />)
  expect(container.querySelector('[aria-busy="true"]')).toBeTruthy()
  rerender(<StatTile {...base} value={{ status: 'loading', value: new Big(7) } as never} />)
  expect(container.querySelector('[aria-busy="true"]')).toBeNull()
  expect(container.textContent).toContain('7')
})

it('previews with a currency that is not finished yet', () => {
  const { container } = render(<Preview {...previewProps({ label: '', format: 'currency', decimals: null, currencyChoice: 'custom', currency: 'V', colourChoice: 'warning', colour: '', compact: true, unit: '', change: '', previous: '', lowerIsBetter: false, status: '', meter: '', description: '' })} />)
  expect(container.textContent).toContain('Label')
})
