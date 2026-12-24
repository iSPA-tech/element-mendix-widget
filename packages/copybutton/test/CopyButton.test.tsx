import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { CopyButton } from '../src/CopyButton'
import { preview as Preview } from '../src/CopyButton.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'copy1', class: 'mx-name-copy1', size: 'sm', copyText: v('Sao chép'), copiedText: v('Đã sao chép') } as const

it('copies the value, says so and runs the action', async () => {
  const writeText = vi.fn(async () => {})
  Object.defineProperty(window, 'isSecureContext', { configurable: true, value: true })
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
  const onCopy = { canExecute: true, isExecuting: false, execute: vi.fn() }
  render(<CopyButton {...base} value={v('ORD-1024')} onCopy={onCopy as never} />)
  fireEvent.click(screen.getByRole('button', { name: 'Sao chép' }))
  await vi.waitFor(() => expect(onCopy.execute).toHaveBeenCalledOnce())
  expect(writeText).toHaveBeenCalledExactlyOnceWith('ORD-1024')
  expect(screen.getByRole('button').textContent).toContain('Đã sao chép')
})

it('is disabled without a value', () => {
  render(<CopyButton {...base} value={v('')} />)
  expect((screen.getByRole('button') as HTMLButtonElement).disabled).toBe(true)
})

it('previews the text of the button', () => {
  render(<Preview {...previewProps({ size: 'sm', copyText: 'Copy' })} />)
  expect(screen.getByRole('button', { name: 'Copy' })).toBeTruthy()
})
