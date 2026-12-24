import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Spin } from '../src/Spin'
import { preview as Preview } from '../src/Spin.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const slot = { renderer: ({ caption, children }: { caption?: string; children?: unknown }) => <div data-slot={caption}>{children as never}</div> }

const base = { name: 'spin1', class: 'mx-name-spin1', size: 'default', loadingText: v('Đang tải') } as const

it('shows the ring while it loads', () => {
  const { container, rerender } = render(<Spin {...base} loading={v(true)} />)
  expect(screen.getByRole('status').textContent).toBe('Đang tải')
  rerender(<Spin {...base} loading={v(false)} />)
  expect(container.innerHTML).toBe('')
})

it('keeps the content in view and out of reach', () => {
  const { container, rerender } = render(<Spin {...base} loading={v(true)} content={<button>Save</button>} />)
  expect(container.querySelector('[aria-busy="true"]')!.hasAttribute('inert')).toBe(true)
  rerender(<Spin {...base} loading={v(false)} content={<button>Save</button>} />)
  expect(container.querySelector('[inert]')).toBeNull()
  expect(screen.getByRole('button')).toBeTruthy()
})

it('previews the content within reach', () => {
  const { container } = render(<Preview {...previewProps({ content: slot, tip: '', size: 'small' })} />)
  expect(container.querySelector('[data-slot="Content"]')!.closest('[inert]')).toBeNull()
})
