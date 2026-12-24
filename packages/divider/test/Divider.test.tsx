import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Divider } from '../src/Divider'
import { preview as Preview } from '../src/Divider.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'divider1', class: 'mx-name-divider1', orientation: 'left', direction: 'horizontal', dashed: false } as const

it('is a separator without a text', () => {
  const { rerender } = render(<Divider {...base} text={v('')} />)
  expect(screen.getByRole('separator').className).toContain('mx-name-divider1')
  rerender(<Divider {...base} direction="vertical" />)
  expect(screen.getByRole('separator').getAttribute('aria-orientation')).toBe('vertical')
})

it('shows the text, which a separator would hide from screen readers', () => {
  const { container } = render(<Divider {...base} text={v('Hoặc')} />)
  expect(container.textContent).toBe('Hoặc')
  expect(screen.queryByRole('separator')).toBeNull()
})

it('previews the text', () => {
  const { container } = render(<Preview {...previewProps({ text: 'Or', orientation: 'center', direction: 'horizontal', dashed: true })} />)
  expect(container.textContent).toBe('Or')
})
