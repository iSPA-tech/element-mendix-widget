import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Result } from '../src/Result'
import { preview as Preview } from '../src/Result.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const slot = { renderer: ({ caption, children }: { caption?: string; children?: unknown }) => <div data-slot={caption}>{children as never}</div> }

it('shows the texts, the buttons and the content', () => {
  const { container } = render(
    <Result name="result1" class="mx-name-result1" statusChoice="error" title={v('Thanh toán lỗi')} subtitle={v('Thử lại sau')} buttons={<button>Thử lại</button>} content={<p>Mã 51</p>} />,
  )
  expect(screen.getByRole('heading', { name: 'Thanh toán lỗi' })).toBeTruthy()
  expect(container.textContent).toContain('Thử lại sau')
  expect(container.textContent).toContain('Mã 51')
  expect(screen.getByRole('button', { name: 'Thử lại' })).toBeTruthy()
})

it('shows an unknown status', () => {
  render(<Result name="result1" class="" statusChoice="expression" status={v('constructor')} title={v('Title')} />)
  expect(screen.getByRole('heading')).toBeTruthy()
})

it('previews both places', () => {
  const { container } = render(<Preview {...previewProps({ statusChoice: 'expression', status: "'warning'", title: '', subtitle: '', buttons: slot, content: slot })} />)
  expect(Array.from(container.querySelectorAll('[data-slot]')).map((el) => el.getAttribute('data-slot'))).toEqual(['Buttons', 'Content'])
})
