import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Timeline } from '../src/Timeline'
import { preview as Preview } from '../src/Timeline.editorPreview'

afterEach(cleanup)

type Order = { id: string; title: string; time?: string; color?: string }
const orders: Order[] = [
  { id: '1', title: 'Order created', time: '08:30', color: 'gray' },
  { id: '2', title: 'Payment received', time: '08:41', color: '#7c3aed' },
  { id: '3', title: 'Shipped', color: 'nope' },
]
const list = (items: Order[] | undefined, status = 'available') => ({ status, items }) as never
const field = (key: keyof Order) => ({ get: (item: Order) => ({ status: 'available', value: item[key] }) }) as never
const text = (value: string) => ({ status: 'available', value }) as never
const base = { name: 'timeline1', class: 'mx-name-timeline1', progress: false, colourChoice: 'expression', colourValue: '', eventTitle: field('title'), eventTime: field('time'), eventColor: field('color') } as const

it('shows one item for each object, in the order of the data source', () => {
  render(<Timeline {...base} data={list(orders)} listLabel={text('Order history')} />)
  expect(screen.getByRole('list', { name: 'Order history' }).className).toBe('ispa-timeline mx-name-timeline1')
  const items = screen.getAllByRole('listitem')
  expect(items.map((item) => item.textContent)).toEqual(['Order created08:30', 'Payment received08:41', 'Shipped'])
  expect(items[0]!.className).toContain('--gray')
  expect(items[1]!.querySelector<HTMLElement>('[data-part="dot"]')!.style.backgroundColor).toBe('rgb(124, 58, 237)')
  expect(items[2]!.className).toContain('--blue')
})

it('gives every dot the chosen colour', () => {
  const { rerender } = render(<Timeline {...base} colourChoice="green" data={list(orders)} />)
  expect(screen.getAllByRole('listitem').every((item) => item.className.includes('--green'))).toBe(true)
  rerender(<Timeline {...base} colourChoice="value" colourValue="#7c3aed" data={list(orders)} />)
  expect(document.querySelector<HTMLElement>('[data-part="dot"]')!.style.backgroundColor).toBe('rgb(124, 58, 237)')
})

it('puts the widgets of the content below the texts', () => {
  render(<Timeline {...base} data={list(orders)} content={{ get: (item: Order) => <button>Open {item.id}</button> } as never} />)
  expect(screen.getAllByRole('listitem')[1]!.textContent).toBe('Payment received08:41Open 2')
})

it('keeps the items while the data source reloads', () => {
  const { rerender } = render(<Timeline {...base} data={list(orders)} emptyText={text('No events')} />)
  rerender(<Timeline {...base} data={list(orders, 'loading')} emptyText={text('No events')} />)
  expect(screen.getAllByRole('listitem')).toHaveLength(3)
})

it('shows the text without events only once the data is there', () => {
  const { container, rerender } = render(<Timeline {...base} data={list(undefined, 'loading')} emptyText={text('No events')} />)
  expect(container.innerHTML).toBe('')
  rerender(<Timeline {...base} data={list([])} emptyText={text('No events')} />)
  expect(screen.getByText('No events')).toBeTruthy()
  rerender(<Timeline {...base} data={list([])} />)
  expect(container.innerHTML).toBe('')
})

it('switches the motion on for itself with progress', () => {
  const { rerender } = render(<Timeline {...base} data={list(orders)} progress />)
  expect(screen.getByRole('list').dataset.motion).toBe('expressive')
  expect(screen.getAllByRole('listitem')[0]!.className).toContain('--progress')
  rerender(<Timeline {...base} data={list(orders)} />)
  expect(screen.getByRole('list').dataset.motion).toBeUndefined()
})

it('previews with the names of the attributes and the dropzone of the content', () => {
  const content = { widgetCount: 0, renderer: ({ caption }: { caption?: string }) => <i>{caption}</i> }
  render(<Preview {...({ class: '', eventTitle: '{Title}', eventTime: '', eventText: '', colourChoice: 'expression', eventColor: "'success'", content, progress: false } as never as Parameters<typeof Preview>[0])} />)
  expect(screen.getAllByText('{Title}')).toHaveLength(2)
  expect(screen.getByText('Content of the event')).toBeTruthy()
  expect(screen.getAllByRole('listitem')[0]!.className).toContain('--success')
})
