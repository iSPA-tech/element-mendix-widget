import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Big } from 'big.js'
import { afterEach, expect, it, vi } from 'vitest'
import { AttentionStrip } from '../src/AttentionStrip'
import { preview as Preview } from '../src/AttentionStrip.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const action = (canExecute = true) => ({ canExecute, isExecuting: false, execute: vi.fn() })

const base = { name: 'attention1', class: 'mx-name-attention1', maximum: 6, title: v('Cần xử lý'), openText: v('Xử lý') } as const
const item = (label: string, count: number, more: object = {}) => ({ itemLabel: v(label), count: v(new Big(count)), colourChoice: 'warning', primary: false, ...more }) as never

it('shows what waits, dangers first, and leaves out a count of 0', () => {
  render(<AttentionStrip {...base} items={[item('Phiếu chờ duyệt', 5), item('Hết hạn', 0), item('Quá hạn', 1, { colourChoice: 'expression', colour: v('danger') })]} />)
  const rows = screen.getAllByRole('listitem').map((row) => row.textContent)
  expect(rows).toHaveLength(2)
  expect(rows[0]).toContain('Quá hạn')
  expect(rows[1]).toContain('Phiếu chờ duyệt')
})

it('runs the action of its own item', () => {
  const [orders, returns] = [action(), action()]
  render(<AttentionStrip {...base} items={[item('Đơn', 5, { onOpen: orders }), item('Trả lại', 2, { onOpen: returns, buttonText: v('Xem') })]} />)
  fireEvent.click(screen.getByRole('button', { name: /Xem/ }))
  expect(returns.execute).toHaveBeenCalledOnce()
  expect(orders.execute).not.toHaveBeenCalled()
  expect(screen.getByRole('button', { name: /Xử lý/ })).toBeTruthy()
})

it('does not run an action that cannot run, and has no button without one', () => {
  const blocked = action(false)
  render(<AttentionStrip {...base} items={[item('Đơn', 5, { onOpen: blocked }), item('Ghi chú', 1)]} />)
  fireEvent.click(screen.getByRole('button'))
  expect(blocked.execute).not.toHaveBeenCalled()
})

it('is not there when nothing waits', () => {
  const { container } = render(<AttentionStrip {...base} items={[item('Đơn', 0)]} />)
  expect(container.innerHTML).toBe('')
})

it('previews every item in the order of the properties', () => {
  const row = { itemLabel: '', itemText: '', colourChoice: 'warning', colour: '', buttonText: '', primary: false }
  render(<Preview {...previewProps({ title: '', openText: 'Open', items: [{ ...row, itemLabel: 'First' }, { ...row, itemLabel: 'Second' }] })} />)
  expect(screen.getAllByRole('listitem').map((el) => /First|Second/.exec(el.textContent!)?.[0])).toEqual(['First', 'Second'])
})
