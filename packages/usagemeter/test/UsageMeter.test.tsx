import { cleanup, render } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { UsageMeter } from '../src/UsageMeter'
import { preview as Preview } from '../src/UsageMeter.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'usage1', class: 'mx-name-usage1', warnAt: 80 } as const
const parts = [{ partLabel: v('Photos'), partValue: v(50), colourChoice: 'auto' }, { partLabel: v('Mail'), partValue: v(35), colourChoice: 'expression', partColour: v('info') }] as never

it('adds the parts and warns near the limit', () => {
  const { container, rerender } = render(
    <UsageMeter {...base} parts={parts} maximum={v(100)} unit={v('GB')} label={v('Storage')} usedText={v('Đã dùng [used] trên [max]')} warningText={v('Gần hết')} fullText={v('Đã hết')} language={v('vi-VN')} />,
  )
  expect(container.textContent).toContain('Storage')
  expect(container.textContent).toContain('Đã dùng 85 GB trên 100 GB')
  expect(container.textContent).toContain('Gần hết')
  rerender(<UsageMeter {...base} parts={parts} maximum={v(80)} fullText={v('Đã hết')} language={v('vi-VN')} />)
  expect(container.textContent).toContain('Đã hết')
  rerender(<UsageMeter {...base} parts={parts} maximum={v(200)} warningText={v('Gần hết')} language={v('vi-VN')} />)
  expect(container.textContent).not.toContain('Gần hết')
})

it('previews each part', () => {
  const { container } = render(<Preview {...previewProps({ parts: [{ partLabel: 'Photos', colourChoice: 'auto', partColour: '' }, { partLabel: '', colourChoice: 'danger', partColour: '' }], label: '', unit: 'GB' })} />)
  expect(container.textContent).toContain('Photos')
  expect(container.innerHTML).toContain('--danger')
})
