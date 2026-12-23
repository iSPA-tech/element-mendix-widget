import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { Countdown } from '../src/Countdown'
import { language } from '../src/language'
import { preview as Preview } from '../src/Countdown.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const action = (canExecute = true) => ({ canExecute, isExecuting: false, execute: vi.fn() })
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const NOW = Date.parse('2026-12-23T00:00:00Z')
beforeEach(() => void vi.useFakeTimers({ now: NOW }))
afterEach(() => void vi.useRealTimers())

const base = { name: 'countdown1', class: 'mx-name-countdown1', look: 'default', showDays: true, showHours: true, showMinutes: true, showSeconds: false, showDate: true } as const
const at = (ms: number) => v(new Date(NOW + ms))

it('shows the units that are on, with the texts of the widget', () => {
  render(<Countdown {...base} target={at(90_000_000)} daysText={v('Ngày')} label={v('Sale')} language={v('vi_VN')} leftText={v('Còn [time]')} />)
  const timer = screen.getByRole('timer', { name: 'Sale' })
  expect(Array.from(timer.querySelectorAll('[data-part="unit"]')).map((unit) => unit.textContent)).toEqual(['01Ngày', '01Hours', '00Minutes'])
  expect(timer.querySelector('[data-part="summary"]')!.textContent).toBe('Còn 1 ngày, 1 giờ')
  expect(timer.querySelector('time')!.dateTime).toBe('2026-12-24T01:00:00.000Z')
})

it('runs the action once when the time runs out', () => {
  const onFinish = action()
  render(<Countdown {...base} showSeconds target={at(2000)} onFinish={onFinish} endedText={v('Over')} />)
  act(() => void vi.advanceTimersByTime(5000))
  expect(onFinish.execute).toHaveBeenCalledTimes(1)
  expect(screen.getByText('Over')).toBeTruthy()
})

it('does not run it for a date in the past', () => {
  const onFinish = action()
  render(<Countdown {...base} target={at(-1000)} onFinish={onFinish} />)
  act(() => void vi.advanceTimersByTime(5000))
  expect(onFinish.execute).not.toHaveBeenCalled()
})

it('shows nothing without a date', () => {
  expect(render(<Countdown {...base} target={v(undefined)} />).container.innerHTML).toBe('')
})

it('uses a language the browser knows', () => {
  expect(language('vi_VN')).toBe('vi-VN')
  expect(language('no such language')).toBe('en-US')
  document.documentElement.lang = 'fr'
  expect(language('')).toBe('fr')
  document.documentElement.lang = ''
})

it('previews three days', () => {
  render(<Preview {...previewProps({ ...base, daysText: 'Ngày', hoursText: '', minutesText: '', secondsText: '', language: '' })} />)
  expect(screen.getByText('Ngày').parentElement!.textContent).toBe('03Ngày')
})
