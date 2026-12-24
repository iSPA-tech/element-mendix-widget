import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { QrCode } from '../src/QrCode'
import { preview as Preview } from '../src/QrCode.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'qr1', class: 'mx-name-qr1', size: 120, level: 'M', colour: 'ink', download: false, label: v('Mã QR') } as const

it('draws the value and names the picture', () => {
  const { container, rerender } = render(<QrCode {...base} value={v('https://example.com')} />)
  expect(screen.getByRole('img', { name: 'Mã QR' })).toBeTruthy()
  const path = container.querySelector('path')!.getAttribute('d')
  rerender(<QrCode {...base} value={v('https://example.org')} />)
  expect(container.querySelector('path')!.getAttribute('d')).not.toBe(path)
})

it('says that a value is too long, and shows nothing without one', () => {
  const { container, rerender } = render(<QrCode {...base} value={v('x'.repeat(5000))} tooLongText={v('Quá dài')} />)
  expect(container.textContent).toContain('Quá dài')
  rerender(<QrCode {...base} value={v('')} />)
  expect(container.innerHTML).toBe('')
})

it('has a download button on request', () => {
  render(<QrCode {...base} value={v('x')} download downloadText={v('Tải mã')} />)
  expect(screen.getByRole('button', { name: 'Tải mã' })).toBeTruthy()
})

it('previews a code', () => {
  const { container } = render(<Preview {...previewProps({ size: 80, level: 'L', colour: 'primary', download: false })} />)
  expect(container.querySelector('path')).toBeTruthy()
})
