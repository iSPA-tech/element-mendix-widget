import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Badge } from '../src/Badge'
import { preview as Preview } from '../src/Badge.editorPreview'

afterEach(cleanup)

const value = (text?: string) => ({ status: text === undefined ? 'loading' : 'available', value: text }) as never
const action = (canExecute = true) => ({ canExecute, isExecuting: false, execute: vi.fn() }) as never as { canExecute: boolean; isExecuting: boolean; execute: ReturnType<typeof vi.fn> }
const base = { name: 'badge1', class: 'mx-name-badge1', text: value('Paid'), variant: value('success'), size: 'md', dot: false } as const

it('shows the text in the colour and size, with the class Studio Pro gives', () => {
  render(<Badge {...base} />)
  expect(screen.getByText('Paid').className).toBe('ispa-badge ispa-badge--success ispa-badge--md mx-name-badge1')
  expect(screen.queryByRole('button')).toBeNull()
})

it('shows as default while the colour loads or when it is unknown', () => {
  const { rerender } = render(<Badge {...base} variant={value()} />)
  expect(screen.getByText('Paid').className).toContain('--default')
  rerender(<Badge {...base} variant={value('nope')} />)
  expect(screen.getByText('Paid').className).toContain('--default')
})

it('runs the action from the remove button, named by the property or in English', () => {
  const onRemove = action()
  const { rerender } = render(<Badge {...base} onRemove={onRemove as never} removeLabel={value('Gỡ')} />)
  fireEvent.click(screen.getByRole('button', { name: 'Gỡ' }))
  expect(onRemove.execute).toHaveBeenCalledTimes(1)
  rerender(<Badge {...base} onRemove={onRemove as never} />)
  expect(screen.getByRole('button', { name: 'Remove' })).toBeTruthy()
})

it('has no remove button while the user may not run the action', () => {
  render(<Badge {...base} onRemove={action(false) as never} />)
  expect(screen.queryByRole('button')).toBeNull()
})

it('previews a plain text as the colour and any other expression as default', () => {
  const props = { class: '', text: '{Status}', size: 'lg', dot: true, onRemove: {} } as never as Parameters<typeof Preview>[0]
  const { rerender } = render(<Preview {...props} variant="'danger'" />)
  expect(screen.getByText('{Status}').className).toContain('--danger')
  rerender(<Preview {...props} variant="if $currentObject/Paid then 'success' else 'danger'" />)
  expect(screen.getByText('{Status}').className).toContain('--default')
})
