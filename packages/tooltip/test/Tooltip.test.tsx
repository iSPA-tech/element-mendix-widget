import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Tooltip } from '../src/Tooltip'
import { preview as Preview } from '../src/Tooltip.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const slot = { renderer: ({ caption, children }: { caption?: string; children?: unknown }) => <div data-slot={caption}>{children as never}</div> }

const base = { name: 'tooltip1', class: 'mx-name-tooltip1', placement: 'topStart' } as const

it('shows the text on keyboard focus and takes it away with Escape', async () => {
  render(<Tooltip {...base} text={v('Xóa đơn này')} trigger={<button>Delete</button>} />)
  const button = screen.getByRole('button')
  expect(screen.queryByRole('tooltip')).toBeNull()
  fireEvent.focus(button)
  const tip = await screen.findByRole('tooltip')
  expect(tip.textContent).toBe('Xóa đơn này')
  // Screen readers read the text with the button itself.
  expect(document.getElementById(button.getAttribute('aria-describedby') ?? '')?.textContent).toBe('Xóa đơn này')
  fireEvent.keyDown(button, { key: 'Escape' })
  await vi.waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull())
})

it('previews the widget', () => {
  const { container } = render(<Preview {...previewProps({ trigger: slot })} />)
  expect(container.querySelector('[data-slot]')).toBeTruthy()
})
