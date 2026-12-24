import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Collapse } from '../src/Collapse'
import { preview as Preview } from '../src/Collapse.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const slot = { renderer: ({ caption, children }: { caption?: string; children?: unknown }) => <div data-slot={caption}>{children as never}</div> }

const panel = (header: string, more: object = {}) => ({ header: v(header), content: <p>{`About ${header}`}</p>, openAtStart: v(false), visible: v(true), ...more })
const base = { name: 'collapse1', class: 'mx-name-collapse1', accordion: false, look: 'bordered', size: 'base' } as const
const open = () => screen.getAllByRole('button').map((button) => button.getAttribute('aria-expanded'))

it('opens the panels that are open at the start, and the one that is clicked', () => {
  render(<Collapse {...base} panels={[panel('Delivery', { openAtStart: v(true) }), panel('Payment')] as never} />)
  expect(open()).toEqual(['true', 'false'])
  expect(screen.queryByText('About Payment')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Payment' }))
  expect(open()).toEqual(['true', 'true'])
  expect(screen.getByText('About Payment')).toBeTruthy()
})

it('has one open panel as an accordion', () => {
  render(<Collapse {...base} accordion panels={[panel('Delivery', { openAtStart: v(true) }), panel('Payment')] as never} />)
  fireEvent.click(screen.getByRole('button', { name: 'Payment' }))
  expect(open()).toEqual(['false', 'true'])
})

it('waits for the expressions and leaves out what is not visible', () => {
  const { container, rerender } = render(<Collapse {...base} panels={[panel('Delivery', { openAtStart: { status: 'loading' } })] as never} />)
  expect(container.innerHTML).toBe('')
  rerender(<Collapse {...base} panels={[panel('Delivery', { visible: v(false) }), panel('Payment', { openAtStart: v(true) })] as never} />)
  expect(open()).toEqual(['true'])
})

it('previews every panel open', () => {
  const { container } = render(<Preview {...previewProps({ panels: [{ header: 'A', extra: '', content: slot }, { header: '', extra: '', content: slot }], look: 'ghost', size: 'base' })} />)
  expect(container.querySelectorAll('[data-slot="Content"]')).toHaveLength(2)
})
