import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Skeleton } from '../src/Skeleton'
import { preview as Preview } from '../src/Skeleton.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const slot = { renderer: ({ caption, children }: { caption?: string; children?: unknown }) => <div data-slot={caption}>{children as never}</div> }

const base = { name: 'skeleton1', class: 'mx-name-skeleton1', lines: 4, avatar: false, content: <p>Orders</p> } as const

it('shows lines while it loads and the content after that', () => {
  const { container, rerender } = render(<Skeleton {...base} loading={v(true)} loadingText={v('Đang tải')} />)
  expect(screen.getByRole('status').textContent).toBe('Đang tải')
  expect(container.querySelectorAll('[data-part="line"]')).toHaveLength(4)
  rerender(<Skeleton {...base} loading={v(false)} />)
  expect(container.textContent).toBe('Orders')
  expect((container.firstElementChild as HTMLElement).className).toBe('mx-name-skeleton1')
})

it('shows the lines while the expression has no value yet', () => {
  render(<Skeleton {...base} loading={{ status: 'loading', value: undefined } as never} />)
  expect(screen.getByRole('status')).toBeTruthy()
})

it('previews the lines and the content', () => {
  const { container } = render(<Preview {...previewProps({ lines: 2, avatar: true, content: slot })} />)
  expect(container.querySelectorAll('[data-part="line"]')).toHaveLength(2)
  expect(container.querySelector('[data-slot="Content"]')).toBeTruthy()
})
