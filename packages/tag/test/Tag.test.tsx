import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Tag } from '../src/Tag'
import { preview as Preview } from '../src/Tag.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'tag1', class: 'mx-name-tag1', colourChoice: 'default', colourValue: '', colourClass: '', bordered: true, text: v('Gấp') } as const

it('shows the text, and an own colour', () => {
  const { container, rerender } = render(<Tag {...base} colourChoice="value" colourValue="#1e3a8a" />)
  const root = container.firstElementChild as HTMLElement
  expect(root.textContent).toBe('Gấp')
  expect(root.style.backgroundColor).toBe('rgb(30, 58, 138)')
  expect(screen.queryByRole('button')).toBeNull()
  rerender(<Tag {...base} colourChoice="expression" colour={v('green')} />)
  expect(root.className).toContain('ispa-tag--green')
  rerender(<Tag {...base} colourChoice="none" colourClass="tag-gold" />)
  expect(root.className).toBe('ispa-tag ispa-tag--none mx-name-tag1 tag-gold')
})

it('runs the action of the remove button, which is only there for a user who may run it', () => {
  const onRemove = { canExecute: true, isExecuting: false, execute: vi.fn() }
  const { rerender } = render(<Tag {...base} onRemove={onRemove as never} removeText={v('Gỡ')} />)
  fireEvent.click(screen.getByRole('button', { name: 'Gỡ' }))
  expect(onRemove.execute).toHaveBeenCalledOnce()
  rerender(<Tag {...base} onRemove={{ ...onRemove, canExecute: false } as never} />)
  expect(screen.queryByRole('button')).toBeNull()
})

it('previews the colour of a text value', () => {
  const { container } = render(<Preview {...previewProps({ text: '', colourChoice: 'expression', colour: "'#1e3a8a'", bordered: false, onRemove: null })} />)
  expect((container.firstElementChild as HTMLElement).style.backgroundColor).toBe('rgb(30, 58, 138)')
})
