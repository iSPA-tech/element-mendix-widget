import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Alert } from '../src/Alert'
import { preview as Preview } from '../src/Alert.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const action = (canExecute = true) => ({ canExecute, isExecuting: false, execute: vi.fn() })
const slot = { widgetCount: 0, renderer: ({ caption }: { caption?: string }) => <i>{caption}</i> }
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'alert1', class: 'mx-name-alert1', colourChoice: 'info', colourClass: '', showIcon: true, accent: false, dismissible: false } as const

it('is read out at once only for a warning or a danger', () => {
  const { rerender } = render(<Alert {...base} colourChoice="danger" title={v('Not saved')} text={v('Try again')} />)
  expect(screen.getByRole('alert').textContent).toBe('Not savedTry again')
  rerender(<Alert {...base} colourChoice="expression" variant={v('success')} text={v('Saved')} />)
  expect(screen.getByRole('status').textContent).toBe('Saved')
})

it('hides itself and then runs the action', () => {
  const onDismiss = action()
  const { container } = render(<Alert {...base} dismissible text={v('Saved')} onDismiss={onDismiss} dismissLabel={v('Đóng')} />)
  fireEvent.click(screen.getByRole('button', { name: 'Đóng' }))
  expect(container.innerHTML).toBe('')
  expect(onDismiss.execute).toHaveBeenCalledTimes(1)
})

it('hides itself without running an action the user may not run', () => {
  const onDismiss = action(false)
  const { container } = render(<Alert {...base} dismissible text={v('Saved')} onDismiss={onDismiss} />)
  fireEvent.click(screen.getByRole('button'))
  expect(container.innerHTML).toBe('')
  expect(onDismiss.execute).not.toHaveBeenCalled()
})

it('holds widgets below the text and buttons at the end', () => {
  render(<Alert {...base} text={v('Saved')} content={<b>Details</b>} actions={<button>Undo</button>} />)
  expect(screen.getByText('Details').parentElement!.className).toBe('ispa-alert-content')
  expect(screen.getByRole('button', { name: 'Undo' })).toBeTruthy()
})

it('leaves the colours to an own class', () => {
  render(<Alert {...base} colourChoice="none" colourClass="alert-gold" text={v('Saved')} />)
  expect(screen.getByRole('status').className).toContain('ispa-alert--none')
  expect(screen.getByRole('status').className).toContain('mx-name-alert1 alert-gold')
})

it('previews the colour that is written as a text', () => {
  render(<Preview {...previewProps({ colourChoice: 'expression', variant: "'danger'", colourClass: '', title: '', text: 'Hello', content: slot, actions: slot, showIcon: true, accent: false, dismissible: true })} />)
  expect(screen.getByRole('alert').textContent).toContain('Hello')
  expect(screen.getByText('Buttons')).toBeTruthy()
})
