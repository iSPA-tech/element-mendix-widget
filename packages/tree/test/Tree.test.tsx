import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Tree } from '../src/Tree'
import { nest, type Node } from '../src/nest'
import { preview as Preview } from '../src/Tree.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const action = (canExecute = true) => ({ canExecute, isExecuting: false, execute: vi.fn() })
const slot = { widgetCount: 0, renderer: ({ caption }: { caption?: string }) => <i>{caption}</i> }
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

type Category = { id: string; code: string; parent?: string; name: string }
const categories: Category[] = [
  { id: '1', code: 'C', parent: 'A', name: 'Pens' },
  { id: '2', code: 'A', name: 'Office' },
  { id: '3', code: 'B', name: 'Books' },
  { id: '4', code: 'D', parent: 'A', name: 'Paper' },
]
const list = (items: Category[] | undefined, status = 'available') => ({ status, items }) as never
const field = (key: keyof Category) => ({ get: (item: Category) => v(item[key]) }) as never
const base = {
  name: 'tree1', class: 'mx-name-tree1', data: list(categories), nodeKey: field('code'), parentKey: field('parent'), nodeTitle: field('name'), expandAll: true, showLines: false, fullWidth: false, treeLabel: v('Categories'),
} as const
const rows = () => screen.getAllByRole('treeitem').map((row) => `${row.getAttribute('aria-level')} ${row.textContent}`)

it('nests the flat list by the key of the parent', () => {
  render(<Tree {...base} />)
  expect(screen.getByRole('tree', { name: 'Categories' }).className).toContain('mx-name-tree1')
  expect(rows()).toEqual(['1 Office', '2 Pens', '2 Paper', '1 Books'])
})

it('shows every object: without its parent, in a circle, or with a key that is used twice', () => {
  const entry = (id: string, key: string, parent?: string) => ({ item: { id } as never, key, parent, title: id })
  const ids = (nodes: Node[]): unknown[] => nodes.map((node) => (node.children.length ? [node.key, ids(node.children)] : node.key))
  expect(ids(nest([entry('1', 'A', 'gone'), entry('2', 'B', 'B'), entry('3', 'C', 'D'), entry('4', 'D', 'C'), entry('5', 'A', 'A')]))).toEqual([['1', ['5']], '2', ['4', ['3']]])
})

it('selects one object and runs the action for it', () => {
  const setSelection = vi.fn()
  const onClick = action()
  render(<Tree {...base} selection={{ type: 'Single', selection: categories[2], setSelection } as never} onClick={{ get: () => onClick } as never} />)
  expect(screen.getByRole('treeitem', { selected: true }).textContent).toBe('Books')
  fireEvent.click(screen.getByText('Pens'))
  expect(setSelection).toHaveBeenLastCalledWith(categories[0])
  expect(onClick.execute).toHaveBeenCalledTimes(1)
  fireEvent.click(screen.getByText('Books'))
  expect(setSelection).toHaveBeenLastCalledWith(undefined)
})

it('checks an object and everything below it', () => {
  const setSelection = vi.fn()
  render(<Tree {...base} selection={{ type: 'Multi', selection: [categories[0]], setSelection } as never} />)
  const office = screen.getByText('Office').closest('[role="treeitem"]')!
  expect(office.getAttribute('aria-checked')).toBe('mixed')
  fireEvent.click(office.querySelector('[data-part="checkbox"]')!)
  expect(setSelection.mock.calls[0]![0].map((item: Category) => item.name)).toEqual(['Office', 'Pens', 'Paper'])
})

it('waits for the parents, so that all rows open at the start', () => {
  const { rerender } = render(<Tree {...base} parentKey={{ get: () => ({ status: 'loading', value: undefined }) } as never} />)
  expect(screen.queryByRole('tree')).toBeNull()
  rerender(<Tree {...base} />)
  expect(rows()).toHaveLength(4)
})

it('shows widgets in place of the title', () => {
  render(<Tree {...base} nodeContent={{ get: (item: Category) => <b>{item.name}!</b> } as never} />)
  expect(rows()[0]).toBe('1 Office!')
})

it('shows the text without objects only once the data is there', () => {
  const { container, rerender } = render(<Tree {...base} data={list(undefined, 'loading')} emptyText={v('Nothing')} />)
  expect(container.innerHTML).toBe('')
  rerender(<Tree {...base} data={list([])} emptyText={v('Nothing')} />)
  expect(screen.getByText('Nothing')).toBeTruthy()
})

it('previews a small tree with the dropzone on the first row', () => {
  render(<Preview {...previewProps({ nodeTitle: '{Name}', nodeContent: slot, selection: 'Multi', showLines: false, fullWidth: false })} />)
  expect(rows()).toEqual(['1 Content in place of the title', '2 {Name}', '2 {Name}', '1 {Name}'])
})
