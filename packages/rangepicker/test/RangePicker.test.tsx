import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { RangePicker } from '../src/RangePicker'
import { preview as Preview } from '../src/RangePicker.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const attribute = (value: unknown, more: object = {}) => ({ status: 'available', value, readOnly: false, validation: undefined, setValue: vi.fn(), ...more })

const base = { name: 'range1', id: 'range1', picker: 'date', showTime: false, formatChoice: 'dmySlash', format: '', size: 'base', clearable: true, startText: v('Từ ngày'), endText: v('Đến ngày') } as const
const action = () => ({ canExecute: true, isExecuting: false, execute: vi.fn() })
const day = (date: string) => fireEvent.click(document.querySelector(`[data-date="${date}"]`)!)
const inputs = (container: HTMLElement) => Array.from(container.querySelectorAll('input'))

it('sets both attributes and then runs the action once', () => {
  const start = attribute(new Date(2026, 11, 10))
  const end = attribute(new Date(2026, 11, 12))
  const onChange = action()
  onChange.execute.mockImplementation(() => expect(end.setValue).toHaveBeenCalledOnce())
  const { container } = render(<RangePicker {...base} start={start as never} end={end as never} onChange={onChange as never} />)
  expect(inputs(container).map((input) => input.value)).toEqual(['10/12/2026', '12/12/2026'])
  fireEvent.click(inputs(container)[0]!)
  day('2026-12-14')
  day('2026-12-18')
  expect(start.setValue).toHaveBeenCalledExactlyOnceWith(new Date(2026, 11, 14))
  expect(end.setValue).toHaveBeenCalledExactlyOnceWith(new Date(2026, 11, 18))
  expect(onChange.execute).toHaveBeenCalledOnce()
})

it('has the names of the two ends, and shows the message of either attribute', () => {
  const { container } = render(<RangePicker {...base} start={attribute(undefined) as never} end={attribute(undefined, { validation: 'Choose an end' }) as never} />)
  expect(inputs(container).map((input) => input.placeholder)).toEqual(['Từ ngày', 'Đến ngày'])
  expect(screen.getByRole('alert').textContent).toBe('Choose an end')
})

it('cannot be changed when one of the two attributes is read-only', () => {
  const { container } = render(<RangePicker {...base} start={attribute(undefined, { readOnly: true }) as never} end={attribute(undefined) as never} />)
  fireEvent.click(inputs(container)[1]!)
  expect(screen.queryByRole('dialog')).toBeNull()
})

it('previews the names of the attributes', () => {
  const { container } = render(<Preview {...previewProps({ start: 'Leave.From', end: '', startText: '', endText: 'End date', size: 'base' })} />)
  expect(inputs(container).map((input) => input.placeholder)).toEqual(['[Leave.From]', 'End date'])
})
