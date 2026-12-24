import { cleanup, render } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Statistic } from '../src/Statistic'
import { preview as Preview } from '../src/Statistic.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'statistic1', class: 'mx-name-statistic1', decimals: -1 } as const

it('formats the number for the language', () => {
  const { container, rerender } = render(<Statistic {...base} title={v('Doanh thu')} value={v(1234567.5)} suffix={v('đ')} language={v('vi_VN')} />)
  expect(container.textContent).toContain('Doanh thu')
  expect(container.textContent).toContain('1.234.567,5')
  rerender(<Statistic {...base} value={v(1234567.5)} decimals={2} language={v('en_US')} />)
  expect(container.textContent).toContain('1,234,567.50')
})

it('shows a dash without a number', () => {
  const { container } = render(<Statistic {...base} value={{ status: 'loading', value: undefined } as never} />)
  expect(container.textContent).toBe('–')
})

it('previews the expression', () => {
  const { container } = render(<Preview {...previewProps({ title: '', value: '$currentObject/Total', prefix: '', suffix: '' })} />)
  expect(container.textContent).toContain('[$currentObject/Total]')
})
