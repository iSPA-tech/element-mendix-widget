import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Popover } from '../src/Popover'
import { preview as Preview } from '../src/Popover.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const slot = { widgetCount: 0, renderer: ({ caption }: { caption?: string }) => <i>{caption}</i> }
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'popover1', class: 'mx-name-popover1', openOn: 'click', placement: 'bottomStart', title: v('Help'), trigger: <button>Open</button>, content: <p>Text</p> } as const

it('opens on a click on the trigger and closes with Escape', () => {
  render(<Popover {...base} />)
  expect(screen.queryByText('Text')).toBeNull()
  const button = screen.getByRole('button', { name: 'Open' })
  fireEvent.click(button)
  expect(screen.getByRole('dialog', { name: 'Help' }).className).toContain('mx-name-popover1')
  expect(button.getAttribute('aria-expanded')).toBe('true')
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(screen.queryByRole('dialog')).toBeNull()
})

it('opens with the keyboard focus when it opens on hover', () => {
  render(<Popover {...base} openOn="hover" />)
  fireEvent.focus(screen.getByRole('button'))
  expect(screen.getByText('Text')).toBeTruthy()
})

it('previews the panel open, with both dropzones', () => {
  render(<Preview {...previewProps({ trigger: slot, content: slot, title: 'Help', openOn: 'click', placement: 'top' })} />)
  for (const text of ['Trigger', 'Help', 'Content of the panel']) expect(screen.getByText(text)).toBeTruthy()
})
