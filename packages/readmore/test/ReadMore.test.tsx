import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { ReadMore } from '../src/ReadMore'
import { preview as Preview } from '../src/ReadMore.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const slot = { renderer: ({ caption, children }: { caption?: string; children?: unknown }) => <div data-slot={caption}>{children as never}</div> }

const base = { name: 'more1', class: 'mx-name-more1', lines: 2, moreText: v('Xem thêm'), lessText: v('Thu gọn') } as const
const height = (name: 'scrollHeight' | 'clientHeight', value: number) => vi.spyOn(HTMLElement.prototype, name, 'get').mockReturnValue(value)

it('has a button only for a text that is cut', () => {
  height('scrollHeight', 40)
  height('clientHeight', 40)
  render(<ReadMore {...base} text={v('Short')} />)
  expect(screen.queryByRole('button')).toBeNull()
  vi.restoreAllMocks()
})

it('shows the rest and takes it back', () => {
  height('scrollHeight', 200)
  height('clientHeight', 40)
  const { container } = render(<ReadMore {...base} text={v('Long')} content={<b>Bold</b>} />)
  expect(container.textContent).toContain('LongBold')
  const button = screen.getByRole('button', { name: 'Xem thêm' })
  fireEvent.click(button)
  expect(button.getAttribute('aria-expanded')).toBe('true')
  expect(button.textContent).toBe('Thu gọn')
  vi.restoreAllMocks()
})

it('previews the content without a cut', () => {
  const { container } = render(<Preview {...previewProps({ text: 'Text', content: slot })} />)
  expect(container.querySelector('[data-slot="Content"]')).toBeTruthy()
})
