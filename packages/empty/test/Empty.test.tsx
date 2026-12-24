import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Empty } from '../src/Empty'
import { preview as Preview } from '../src/Empty.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const slot = { renderer: ({ caption, children }: { caption?: string; children?: unknown }) => <div data-slot={caption}>{children as never}</div> }

it('shows the texts and the button', () => {
  const { container } = render(<Empty name="empty1" class="mx-name-empty1" simple={false} title={v('Chưa có đơn')} description={v('Tạo đơn đầu tiên')} buttons={<button>Tạo</button>} />)
  expect(container.textContent).toContain('Chưa có đơn')
  expect(container.textContent).toContain('Tạo đơn đầu tiên')
  expect(screen.getByRole('button', { name: 'Tạo' })).toBeTruthy()
  expect((container.firstElementChild as HTMLElement).className).toContain('mx-name-empty1')
})

it('previews a place for the button', () => {
  const { container } = render(<Preview {...previewProps({ title: 'Nothing', description: '', buttons: slot, simple: true })} />)
  expect(container.querySelector('[data-slot="Button"]')).toBeTruthy()
})
