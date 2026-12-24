import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { ChipGroup } from '../src/ChipGroup'
import { preview as Preview } from '../src/ChipGroup.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const list = (items: object[] | undefined, status = 'available') => ({ status, items }) as never
const field = (key: string) => ({ get: (item: Record<string, unknown>) => v(item[key]) }) as never

const items = [{ id: '1', name: 'Coffee' }, { id: '2', name: 'Tea' }, { id: '3', name: 'Juice' }]
const base = { name: 'chips1', class: 'mx-name-chips1', data: list(items), optionText: field('name'), label: v('Loại'), hideLabel: false, size: 'base', wrap: true } as const

it('selects one object', () => {
  const selection = { type: 'Single', selection: items[0], setSelection: vi.fn() }
  render(<ChipGroup {...base} selection={selection as never} />)
  expect(screen.getAllByRole<HTMLInputElement>('radio').map((radio) => radio.checked)).toEqual([true, false, false])
  fireEvent.click(screen.getByRole('radio', { name: 'Tea' }))
  expect(selection.setSelection).toHaveBeenCalledExactlyOnceWith(items[1])
})

it('selects several objects', () => {
  const selection = { type: 'Multi', selection: [items[0]], setSelection: vi.fn() }
  render(<ChipGroup {...base} selection={selection as never} />)
  expect(screen.getByRole('group', { name: 'Loại' })).toBeTruthy()
  fireEvent.click(screen.getByRole('checkbox', { name: 'Juice' }))
  expect(selection.setSelection).toHaveBeenCalledExactlyOnceWith([items[0], items[2]])
})

it('shows nothing without objects', () => {
  const { container } = render(<ChipGroup {...base} data={list([])} selection={{ type: 'Single', selection: undefined, setSelection: vi.fn() } as never} />)
  expect(container.innerHTML).toBe('')
})

it('previews options', () => {
  render(<Preview {...previewProps({ optionText: '', selection: 'Multi', label: '', hideLabel: false, size: 'sm', wrap: true })} />)
  expect(screen.getAllByRole('checkbox')).toHaveLength(3)
})
