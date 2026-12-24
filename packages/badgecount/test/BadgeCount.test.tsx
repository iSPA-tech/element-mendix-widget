import { cleanup, render, screen } from '@testing-library/react'
import { Big } from 'big.js'
import { afterEach, expect, it } from 'vitest'
import { BadgeCount } from '../src/BadgeCount'
import { preview as Preview } from '../src/BadgeCount.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const n = (value: number) => v(new Big(value))
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, content: { renderer: ({ children }: { children: unknown }) => children }, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'count1', class: 'mx-name-count1', look: 'number', maximum: 99, showZero: false, moveRight: 0, moveDown: 0, content: <button>Hộp thư</button>, label: v('[count] thư chưa đọc') } as const
const part = (container: HTMLElement, name: string) => container.querySelector(`[data-part="${name}"]`)

it('shows the count beside the widget, and says it in words', () => {
  const { container } = render(<BadgeCount {...base} count={n(120)} />)
  expect(screen.getByRole('button', { name: 'Hộp thư' })).toBeTruthy()
  expect(part(container, 'count')!.textContent).toContain('99+')
  expect(container.textContent).toContain('120 thư chưa đọc')
})

it('shows nothing at zero, unless it has to', () => {
  const { container, rerender } = render(<BadgeCount {...base} count={n(0)} />)
  expect(part(container, 'count')).toBeNull()
  expect(container.textContent).toBe('Hộp thư')
  rerender(<BadgeCount {...base} showZero count={n(0)} />)
  expect(part(container, 'count')!.textContent).toContain('0')
})

it('shows a dot while the count is not 0', () => {
  const { container, rerender } = render(<BadgeCount {...base} look="dot" count={n(3)} />)
  expect(part(container, 'dot')).toBeTruthy()
  expect(part(container, 'count')).toBeNull()
  rerender(<BadgeCount {...base} look="dot" count={n(0)} />)
  expect(part(container, 'dot')).toBeNull()
})

it('previews a count', () => {
  const { container } = render(<Preview {...previewProps({ look: 'number', moveRight: null, moveDown: null })} />)
  expect(part(container, 'count')!.textContent).toBe('5')
})
