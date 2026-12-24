import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Breadcrumb } from '../src/Breadcrumb'
import { preview as Preview } from '../src/Breadcrumb.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const action = (canExecute = true) => ({ canExecute, isExecuting: false, execute: vi.fn() })
const page = (text: string, more: object = {}) => ({ pageText: v(text), visible: v(true), ...more }) as never

const base = { name: 'crumbs1', class: 'mx-name-crumbs1', separator: 'chevron', label: v('Đường dẫn trang') } as const

it('opens the pages before the last one, which is the current page', () => {
  const [home, current] = [action(), action()]
  render(<Breadcrumb {...base} pages={[page('Trang chủ', { onOpen: home }), page('Đơn hàng', { onOpen: current })]} />)
  expect(screen.getByRole('navigation', { name: 'Đường dẫn trang' })).toBeTruthy()
  expect(screen.getAllByRole('button')).toHaveLength(1)
  fireEvent.click(screen.getByRole('button', { name: 'Trang chủ' }))
  expect(home.execute).toHaveBeenCalledOnce()
  expect(screen.getByText('Đơn hàng').getAttribute('aria-current')).toBe('page')
})

it('leaves out a hidden page, and a page whose action cannot run is text', () => {
  render(<Breadcrumb {...base} pages={[page('Trang chủ', { onOpen: action(false) }), page('Ẩn', { visible: v(false) }), page('Đơn hàng')]} />)
  expect(screen.queryByRole('button')).toBeNull()
  expect(screen.queryByText('Ẩn')).toBeNull()
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
})

it('previews the pages', () => {
  render(<Preview {...previewProps({ pages: [{ pageText: 'Home' }, { pageText: '' }], separator: 'slash' })} />)
  expect(screen.getByText('Page').getAttribute('aria-current')).toBe('page')
})
