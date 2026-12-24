import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Segmented } from '../src/Segmented'
import { preview as Preview } from '../src/Segmented.editorPreview'

afterEach(cleanup)

const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const attribute = (value: unknown, more: object = {}) => ({ status: 'available', value, readOnly: false, validation: undefined, displayValue: value === undefined ? '' : String(value), setValue: vi.fn(), ...more })

const names: Record<string, string> = { Low: 'Thấp', High: 'Cao', true: 'Có', false: 'Không' }
const formatter = { format: (value: unknown) => names[String(value)] }
const base = { name: 'segmented1', id: 'segmented1', size: 'md' } as const

it('offers the values of the enumeration in the language of the user', () => {
  const value = attribute('Low', { universe: ['Low', 'High'], formatter })
  render(<Segmented {...base} value={value as never} />)
  expect(screen.getAllByRole('radio').map((option) => [option.textContent, option.getAttribute('aria-checked')])).toEqual([['Thấp', 'true'], ['Cao', 'false']])
  fireEvent.click(screen.getByRole('radio', { name: 'Cao' }))
  expect(value.setValue).toHaveBeenCalledExactlyOnceWith('High')
})

it('sets a Boolean as a Boolean', () => {
  const value = attribute(true, { universe: [true, false], formatter })
  render(<Segmented {...base} value={value as never} />)
  fireEvent.click(screen.getByRole('radio', { name: 'Không' }))
  expect(value.setValue).toHaveBeenCalledExactlyOnceWith(false)
})

it('has nothing chosen without a value, and does nothing when it is read-only', () => {
  const value = attribute(undefined, { universe: ['Low', 'High'], formatter, readOnly: true })
  render(<Segmented {...base} value={value as never} />)
  expect(screen.getAllByRole('radio').map((option) => option.getAttribute('aria-checked'))).toEqual(['false', 'false'])
  fireEvent.click(screen.getByRole('radio', { name: 'Cao' }))
  expect(value.setValue).not.toHaveBeenCalled()
})

it('previews options', () => {
  render(<Preview {...previewProps({ size: 'sm' })} />)
  expect(screen.getAllByRole('radio')).toHaveLength(3)
})
