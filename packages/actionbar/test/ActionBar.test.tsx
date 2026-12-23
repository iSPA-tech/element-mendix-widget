import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { ActionBar } from '../src/ActionBar'
import { preview as Preview } from '../src/ActionBar.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const slot = { widgetCount: 0, renderer: ({ caption }: { caption?: string }) => <i>{caption}</i> }
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'bar1', class: 'mx-name-bar1', message: v('2 rows selected'), actions: <button>Delete</button> } as const

it('is in the page but hidden until the expression is true', () => {
  const { container, rerender } = render(<ActionBar {...base} open={v(false)} />)
  const bar = container.firstElementChild as HTMLElement
  expect(bar.hidden).toBe(true)
  rerender(<ActionBar {...base} open={v(true)} />)
  expect(bar.hidden).toBe(false)
  expect(bar.className).toContain('mx-name-bar1')
  expect(screen.getByRole('status').textContent).toBe('2 rows selected')
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
})

it('previews in the page', () => {
  const { container } = render(<Preview {...previewProps({ message: 'Unsaved', actions: slot, open: 'true' })} />)
  expect((container.firstElementChild as HTMLElement).style.position).toBe('static')
  expect(screen.getByText('Buttons')).toBeTruthy()
})
