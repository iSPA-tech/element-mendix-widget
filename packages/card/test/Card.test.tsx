import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Card } from '../src/Card'
import { preview as Preview } from '../src/Card.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const slot = { widgetCount: 0, renderer: ({ caption }: { caption?: string }) => <i>{caption}</i> }
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'card1', class: 'mx-name-card1', size: 'default', bordered: true } as const

it('shows the title, the widgets beside it and the content', () => {
  const { container } = render(<Card {...base} title={v('Order 12')} extra={<a href="#all">All</a>} content={<p>Two books</p>} />)
  expect(container.firstElementChild!.className).toContain('mx-name-card1')
  expect(screen.getByText('Order 12')).toBeTruthy()
  expect(screen.getByRole('link', { name: 'All' })).toBeTruthy()
  expect(screen.getByText('Two books')).toBeTruthy()
})

it('has no title bar without a title and widgets', () => {
  const { container } = render(<Card {...base} content="Text" />)
  expect(container.querySelector('[data-part="head"]')).toBeNull()
})

it('shows lines in place of the content while it loads', () => {
  const { container, rerender } = render(<Card {...base} content="Text" loading={v(true)} />)
  expect(container.firstElementChild!.getAttribute('aria-busy')).toBe('true')
  expect(screen.queryByText('Text')).toBeNull()
  rerender(<Card {...base} content="Text" loading={v(false)} />)
  expect(screen.getByText('Text')).toBeTruthy()
})

it('previews with both dropzones', () => {
  render(<Preview {...previewProps({ title: '{Name}', extra: slot, content: slot, size: 'small', bordered: true })} />)
  for (const text of ['{Name}', 'End of the title bar', 'Content']) expect(screen.getByText(text)).toBeTruthy()
})
