import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { AvatarGroup } from '../src/AvatarGroup'
import { preview as Preview } from '../src/AvatarGroup.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const list = (items: object[] | undefined, status = 'available') => ({ status, items }) as never
const field = (key: string) => ({ get: (item: Record<string, unknown>) => v(item[key]) }) as never

const people = ['An Nguyen', 'Binh', 'Chi', 'Dung'].map((name, i) => ({ id: String(i), name, url: i ? '' : '/an.png' }))
const base = { name: 'group1', class: 'mx-name-group1', size: 'default', data: list(people), personName: field('name'), pictureUrl: field('url') } as const

it('shows the first people and names the others', () => {
  render(<AvatarGroup {...base} max={2} groupLabel={v('Thành viên')} moreText={v('[count] người nữa: [names]')} />)
  expect(screen.getByRole('group', { name: 'Thành viên' })).toBeTruthy()
  expect(screen.getAllByRole('img').map((img) => img.getAttribute('alt') ?? img.getAttribute('aria-label'))).toEqual(['An Nguyen', 'Binh', '2 người nữa: Chi, Dung'])
})

it('shows nothing without people, and keeps them while the list reloads', () => {
  const { container, rerender } = render(<AvatarGroup {...base} max={4} data={list(people, 'loading')} />)
  expect(screen.getAllByRole('img')).toHaveLength(4)
  rerender(<AvatarGroup {...base} max={4} data={list([])} />)
  expect(container.innerHTML).toBe('')
})

it('previews people', () => {
  render(<Preview {...previewProps({ max: 3, size: 'default' })} />)
  expect(screen.getAllByRole('img')).toHaveLength(4)
})
