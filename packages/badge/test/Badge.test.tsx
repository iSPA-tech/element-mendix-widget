import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Badge } from '../src/Badge'
import { check, getProperties } from '../src/Badge.editorConfig'
import { preview as Preview } from '../src/Badge.editorPreview'

afterEach(cleanup)

const value = (text?: string) => ({ status: text === undefined ? 'loading' : 'available', value: text }) as never
const action = (canExecute = true) => ({ canExecute, isExecuting: false, execute: vi.fn() }) as never as { canExecute: boolean; isExecuting: boolean; execute: ReturnType<typeof vi.fn> }
const base = { name: 'badge1', class: 'mx-name-badge1', text: value('Paid'), colourChoice: 'success', colourClass: '', size: 'md', dot: false } as const

it('shows the text in the colour and size, with the class Studio Pro gives', () => {
  render(<Badge {...base} />)
  expect(screen.getByText('Paid').className).toBe('ispa-badge ispa-badge--success ispa-badge--md mx-name-badge1')
  expect(screen.queryByRole('button')).toBeNull()
})

it('takes the colour from the expression, and shows as default while it loads or when it is unknown', () => {
  const { rerender } = render(<Badge {...base} colourChoice="expression" variant={value()} />)
  expect(screen.getByText('Paid').className).toContain('--default')
  rerender(<Badge {...base} colourChoice="expression" variant={value('nope')} />)
  expect(screen.getByText('Paid').className).toContain('--default')
  rerender(<Badge {...base} colourChoice="expression" variant={value('danger')} />)
  expect(screen.getByText('Paid').className).toContain('--danger')
})

it('leaves the colours to an own class, and has that class only then', () => {
  const { rerender } = render(<Badge {...base} colourChoice="none" colourClass="badge-gold" />)
  expect(screen.getByText('Paid').className).toBe('ispa-badge ispa-badge--none ispa-badge--md mx-name-badge1 badge-gold')
  rerender(<Badge {...base} colourClass="badge-gold" />)
  expect(screen.getByText('Paid').className).not.toContain('badge-gold')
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

it('previews the choice, a plain text as the expression and any other expression as default', () => {
  const props = { class: '', text: '{Status}', size: 'lg', dot: true, onRemove: {}, colourChoice: 'expression', colourClass: '' } as never as Parameters<typeof Preview>[0]
  const { rerender } = render(<Preview {...props} variant="'danger'" />)
  expect(screen.getByText('{Status}').className).toContain('--danger')
  rerender(<Preview {...props} variant="if $currentObject/Paid then 'success' else 'danger'" />)
  expect(screen.getByText('{Status}').className).toContain('--default')
  rerender(<Preview {...props} colourChoice="none" colourClass="badge-gold" />)
  expect(screen.getByText('{Status}').className).toContain('badge-gold')
})

it('shows in Studio Pro only the field that the chosen colour needs', () => {
  const fields = (values: object) => getProperties(values as never, [{ properties: [{ key: 'colourChoice' }, { key: 'variant' }, { key: 'colourClass' }] }])[0]!.properties!.map(({ key }) => key)
  expect(fields({ colourChoice: 'danger' })).toEqual(['colourChoice'])
  expect(fields({ colourChoice: 'none' })).toEqual(['colourChoice', 'colourClass'])
  expect(fields({ colourChoice: 'expression' })).toEqual(['colourChoice', 'variant'])
  expect(check({ colourChoice: 'expression', variant: '' } as never)).toEqual([{ property: 'variant', message: 'Enter the expression for the colour.' }])
  expect(check({ colourChoice: 'danger', variant: '' } as never)).toEqual([])
})
