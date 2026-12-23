import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Drawer } from '../src/Drawer'
import { preview as Preview } from '../src/Drawer.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const action = (canExecute = true) => ({ canExecute, isExecuting: false, execute: vi.fn() })
const slot = { widgetCount: 0, renderer: ({ caption }: { caption?: string }) => <i>{caption}</i> }
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

// jsdom has no modal dialogs.
HTMLDialogElement.prototype.showModal = function () { this.open = true }
HTMLDialogElement.prototype.close = function () { this.open = false }

const attribute = (value: boolean | undefined, readOnly = false) => ({ status: 'available', value, readOnly, setValue: vi.fn() })
const base = { name: 'drawer1', class: 'mx-name-drawer1', placement: 'right', size: 400, closable: true, maskClosable: true, title: v('Order'), content: <p>Lines</p>, footer: <button>Save</button> } as const

it('opens while the attribute is true', () => {
  const { rerender } = render(<Drawer {...base} open={attribute(false) as never} />)
  expect(screen.queryByText('Lines')).toBeNull()
  rerender(<Drawer {...base} open={attribute(true) as never} />)
  const dialog = screen.getByRole<HTMLDialogElement>('dialog', { name: 'Order' })
  expect(dialog.open).toBe(true)
  expect(dialog.className).toContain('mx-name-drawer1')
  expect(dialog.querySelector<HTMLElement>('[data-part="panel"]')!.style.width).toBe('400px')
  expect(screen.getByRole('button', { name: 'Save' })).toBeTruthy()
})

it('sets the attribute to false and then runs the action', () => {
  const open = attribute(true)
  const onClose = action()
  render(<Drawer {...base} open={open as never} onClose={onClose} closeLabel={v('Đóng')} />)
  fireEvent.click(screen.getByRole('button', { name: 'Đóng' }))
  expect(open.setValue).toHaveBeenCalledExactlyOnceWith(false)
  expect(onClose.execute).toHaveBeenCalledTimes(1)
  expect(open.setValue.mock.invocationCallOrder[0]!).toBeLessThan(onClose.execute.mock.invocationCallOrder[0]!)
})

it('leaves an attribute alone that the user may not change', () => {
  const open = attribute(true, true)
  const onClose = action()
  render(<Drawer {...base} open={open as never} onClose={onClose} />)
  fireEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(open.setValue).not.toHaveBeenCalled()
  expect(onClose.execute).toHaveBeenCalledTimes(1)
})

it('previews in the page', () => {
  render(<Preview {...previewProps({ title: '', content: slot, footer: slot })} />)
  for (const text of ['Drawer', 'Content of the drawer', 'Footer']) expect(screen.getByText(text)).toBeTruthy()
})
