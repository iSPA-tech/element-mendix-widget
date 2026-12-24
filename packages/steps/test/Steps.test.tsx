import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Steps } from '../src/Steps'
import { preview as Preview } from '../src/Steps.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

type Step = { id: string; title: string; by?: string; status?: string }
const steps: Step[] = [{ id: '1', title: 'Request' }, { id: '2', title: 'Manager', by: 'An' }, { id: '3', title: 'Finance' }]
const list = (items: Step[] | undefined, status = 'available') => ({ status, items }) as never
const field = (key: keyof Step) => ({ get: (item: Step) => v(item[key]) }) as never
const base = { name: 'steps1', class: 'mx-name-steps1', size: 'default', data: list(steps), stepTitle: field('title'), stepSubtitle: field('by'), stepStatusChoice: 'auto', stepStatus: field('status') } as const
const states = () => screen.getAllByRole('listitem').map((item) => item.dataset.status)

it('counts the current step from 1', () => {
  // Mendix gives an integer of an expression as a Big, which Number() reads.
  render(<Steps {...base} current={v({ valueOf: () => '2' })} />)
  expect(states()).toEqual(['finish', 'process', 'wait'])
  expect(screen.getAllByRole('listitem')[1]!.getAttribute('aria-current')).toBe('step')
})

it('takes the status of the object, and the texts for screen readers', () => {
  const data = list([{ ...steps[0]!, status: 'finish' }, { ...steps[1]!, status: 'error' }, { ...steps[2]!, status: 'nope' }])
  render(<Steps {...base} data={data} stepStatusChoice="expression" finishText={v('Đã duyệt')} errorText={v('Từ chối')} />)
  expect(states()).toEqual(['finish', 'error', 'wait'])
  cleanup()
  // Without the choice the current step decides alone.
  render(<Steps {...base} data={data} finishText={v('Đã duyệt')} errorText={v('Từ chối')} />)
  expect(states()).toEqual(['process', 'wait', 'wait'])
  cleanup()
  render(<Steps {...base} data={data} stepStatusChoice="expression" finishText={v('Đã duyệt')} errorText={v('Từ chối')} />)
  expect(screen.getAllByRole('listitem').map((item) => item.querySelector('[data-part="title-row"]')!.textContent)).toEqual(['Đã duyệtRequest', 'Từ chốiManagerAn', 'Finance'])
})

it('keeps the steps while the data source reloads and shows nothing without steps', () => {
  const { container, rerender } = render(<Steps {...base} data={list(steps, 'loading')} />)
  expect(states()).toHaveLength(3)
  rerender(<Steps {...base} data={list([])} />)
  expect(container.innerHTML).toBe('')
})

it('previews three steps', () => {
  render(<Preview {...previewProps({ stepTitle: '{Name}', stepSubtitle: '', stepDescription: '', size: 'small' })} />)
  expect(states()).toEqual(['finish', 'process', 'wait'])
})
