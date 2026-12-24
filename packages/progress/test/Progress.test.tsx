import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Progress } from '../src/Progress'
import { preview as Preview } from '../src/Progress.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'progress1', class: 'mx-name-progress1', look: 'line', size: 'default', showPercentage: true } as const
const bar = () => screen.getByRole('progressbar')

it('turns the value into a part of the maximum', () => {
  // Mendix gives a decimal as a Big, which Number() reads.
  const { rerender } = render(<Progress {...base} value={v({ valueOf: () => '30' })} maximum={v({ valueOf: () => '120' })} label={v('Đơn hàng')} />)
  expect(bar().getAttribute('aria-valuenow')).toBe('25')
  expect(bar().getAttribute('aria-label')).toBe('Đơn hàng')
  expect(bar().textContent).toBe('25%')
  rerender(<Progress {...base} value={v(30)} maximum={v(0)} look="circle" />)
  expect(bar().getAttribute('aria-valuenow')).toBe('0')
})

it('previews the look', () => {
  render(<Preview {...previewProps({ look: 'circle', size: 'small', showPercentage: false })} />)
  expect(bar().querySelector('circle')).toBeTruthy()
  expect(bar().textContent).toBe('')
})
