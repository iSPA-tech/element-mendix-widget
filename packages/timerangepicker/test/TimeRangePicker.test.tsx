import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { TimeRangePicker } from '../src/TimeRangePicker'
import { preview as Preview } from '../src/TimeRangePicker.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const attribute = (value: unknown, more: object = {}) => ({ status: 'available', value, readOnly: false, validation: undefined, setValue: vi.fn(), ...more })
const action = () => ({ canExecute: true, isExecuting: false, execute: vi.fn() })

const base = { name: 'hours1', id: 'hours1', formatChoice: 'hm', format: '', hourStep: 1, minuteStep: 1, secondStep: 1, size: 'base', clearable: true, startText: v('Từ giờ'), endText: v('Đến giờ'), okText: v('Xong'), clearText: v('Xóa') } as const
const inputs = (container: HTMLElement) => Array.from(container.querySelectorAll('input'))

it('keeps the day of each attribute, and runs the action once after both', () => {
  const start = attribute(new Date(2026, 11, 10, 8, 30))
  const end = attribute(new Date(2026, 11, 11, 17, 0))
  const onChange = action()
  onChange.execute.mockImplementation(() => expect(end.setValue).toHaveBeenCalledOnce())
  const { container } = render(<TimeRangePicker {...base} start={start as never} end={end as never} onChange={onChange as never} />)
  expect(inputs(container).map((input) => input.value)).toEqual(['08:30', '17:00'])
  fireEvent.change(inputs(container)[0]!, { target: { value: '09:15' } })
  fireEvent.keyDown(inputs(container)[0]!, { key: 'Enter' })
  expect(start.setValue).toHaveBeenCalledExactlyOnceWith(new Date(2026, 11, 10, 9, 15))
  expect(end.setValue).toHaveBeenCalledExactlyOnceWith(new Date(2026, 11, 11, 17, 0))
  expect(onChange.execute).toHaveBeenCalledOnce()
})

it('empties both attributes', () => {
  const [start, end] = [attribute(new Date(2026, 11, 10, 8, 30)), attribute(new Date(2026, 11, 10, 17, 0))]
  render(<TimeRangePicker {...base} start={start as never} end={end as never} />)
  fireEvent.click(screen.getByRole('button', { name: 'Xóa' }))
  expect(start.setValue).toHaveBeenCalledExactlyOnceWith(undefined)
  expect(end.setValue).toHaveBeenCalledExactlyOnceWith(undefined)
})

it('has the names of the two ends, and shows the message of either attribute', () => {
  const { container } = render(<TimeRangePicker {...base} start={attribute(undefined) as never} end={attribute(undefined, { validation: 'Chọn giờ kết thúc' }) as never} />)
  expect(inputs(container).map((input) => input.placeholder)).toEqual(['Từ giờ', 'Đến giờ'])
  expect(screen.getByRole('alert').textContent).toBe('Chọn giờ kết thúc')
})

it('cannot be changed when one of the two attributes is read-only', () => {
  const { container } = render(<TimeRangePicker {...base} start={attribute(undefined, { readOnly: true }) as never} end={attribute(undefined) as never} />)
  fireEvent.click(inputs(container)[1]!)
  expect(screen.queryByRole('dialog')).toBeNull()
})

it('previews the names of the attributes', () => {
  const { container } = render(<Preview {...previewProps({ start: 'Shift.From', end: '', startText: '', endText: 'End time', size: 'base' })} />)
  expect(inputs(container).map((input) => input.placeholder)).toEqual(['[Shift.From]', 'End time'])
})
