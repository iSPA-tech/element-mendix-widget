import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { EditableText } from '../src/EditableText'
import { preview as Preview } from '../src/EditableText.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const attribute = (value: unknown, more: object = {}) => ({ status: 'available', value, readOnly: false, validation: undefined, setValue: vi.fn(), ...more })

const base = { name: 'text1', class: 'mx-name-text1', label: v('Tên dự án'), placeholder: v('Chưa nhập'), required: true, maxLength: 0, look: 'span', editText: v('Sửa [label]'), saveText: v('Lưu'), cancelText: v('Hủy'), requiredText: v('Không được để trống') } as const
const type = (text: string) => {
  fireEvent.click(screen.getByRole('button', { name: 'Sửa Tên dự án' }))
  fireEvent.change(screen.getByRole('textbox', { name: 'Tên dự án' }), { target: { value: text } })
}

it('writes the text to the attribute on save', async () => {
  const value = attribute('Kho A')
  render(<EditableText {...base} value={value as never} />)
  type('Kho B')
  expect(value.setValue).not.toHaveBeenCalled()
  fireEvent.click(screen.getByRole('button', { name: 'Lưu' }))
  expect(value.setValue).toHaveBeenCalledExactlyOnceWith('Kho B')
  await screen.findByRole('button', { name: 'Sửa Tên dự án' })
})

it('refuses an empty text when it is required, and empties the attribute when it is not', async () => {
  const value = attribute('Kho A')
  const { rerender } = render(<EditableText {...base} value={value as never} />)
  type('')
  fireEvent.click(screen.getByRole('button', { name: 'Lưu' }))
  expect(screen.getByRole('alert').textContent).toBe('Không được để trống')
  expect(value.setValue).not.toHaveBeenCalled()
  rerender(<EditableText {...base} required={false} value={value as never} />)
  fireEvent.click(screen.getByRole('button', { name: 'Lưu' }))
  expect(value.setValue).toHaveBeenCalledExactlyOnceWith(undefined)
  await screen.findByRole('button', { name: 'Sửa Tên dự án' })
})

it('leaves the attribute alone on cancel', () => {
  const value = attribute('Kho A')
  const { container } = render(<EditableText {...base} value={value as never} />)
  type('Kho B')
  fireEvent.click(screen.getByRole('button', { name: 'Hủy' }))
  expect(value.setValue).not.toHaveBeenCalled()
  expect(container.textContent).toContain('Kho A')
})

it('has no pencil when the attribute is read-only, and shows its message', () => {
  render(<EditableText {...base} value={attribute('Kho A', { readOnly: true, validation: 'Tên đã có' }) as never} />)
  expect(screen.queryByRole('button')).toBeNull()
  expect(screen.getByRole('alert').textContent).toBe('Tên đã có')
})

it('takes the look of a heading from the theme', () => {
  render(<EditableText {...base} look="h3" value={attribute('Kho A') as never} />)
  expect(screen.getByRole('heading', { level: 3, name: 'Kho A' }).closest('div.h3')).not.toBeNull()
})

it('previews the name of the attribute', () => {
  const { container } = render(<Preview {...previewProps({ value: 'Project.Name', placeholder: '', look: 'h2' })} />)
  expect(container.textContent).toContain('[Project.Name]')
})
