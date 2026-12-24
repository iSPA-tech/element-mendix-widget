import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Big } from 'big.js'
import { afterEach, expect, it, vi } from 'vitest'
import { StatStrip } from '../src/StatStrip'
import { preview as Preview } from '../src/StatStrip.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const n = (value: number) => v(new Big(value))
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'strip1', class: 'mx-name-strip1', columns: 4, currencyChoice: 'VND', currency: '', compact: true, language: v('vi-VN') } as const
const tile = (label: string, value: number, more: object = {}) => ({ label: v(label), value: n(value), format: 'number', decimals: 0, lowerIsBetter: false, colourChoice: 'auto', visible: v(true), ...more }) as never

it('shows the figures that are visible, each in its own format', () => {
  const { container } = render(<StatStrip {...base} tiles={[tile('Đơn', 1284), tile('Tỷ lệ', 1.8, { format: 'percent' }), tile('Ẩn', 99, { visible: v(false) })]} />)
  expect(container.textContent).toContain('1.284')
  expect(container.textContent).toContain('1,8')
  expect(container.textContent).not.toContain('Ẩn')
})

it('runs the action of the figure that is clicked', () => {
  const [first, second] = [vi.fn(), vi.fn()]
  const action = (execute: () => void) => ({ onClick: { canExecute: true, isExecuting: false, execute } })
  render(<StatStrip {...base} tiles={[tile('Đơn', 1, action(first)), tile('Trả lại', 2, action(second)), tile('Khách', 3)]} />)
  expect(screen.getAllByRole('button')).toHaveLength(2)
  fireEvent.click(screen.getByRole('button', { name: /Trả lại/ }))
  expect(first).not.toHaveBeenCalled()
  expect(second).toHaveBeenCalledOnce()
})

it('previews each figure', () => {
  const figure = { label: '', format: 'currency', decimals: 0, unit: '', change: '', previous: '', lowerIsBetter: false, colourChoice: 'expression', colour: "'danger'", status: '', description: '' }
  const { container } = render(<Preview {...previewProps({ tiles: [figure, { ...figure, label: 'Orders' }], columns: null, currencyChoice: 'custom', currency: '', compact: true })} />)
  expect(container.textContent).toContain('Label')
  expect(container.textContent).toContain('Orders')
})
