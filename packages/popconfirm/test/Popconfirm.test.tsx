import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Popconfirm } from '../src/Popconfirm'
import { preview as Preview } from '../src/Popconfirm.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, trigger: { renderer: ({ children }: { children: unknown }) => children }, ...props }) as never as Parameters<typeof Preview>[0]
const action = (canExecute = true) => ({ canExecute, isExecuting: false, execute: vi.fn() })

const base = { name: 'confirm1', class: 'mx-name-confirm1', placement: 'topStart', danger: true, trigger: <button>Xóa</button>, question: v('Xóa đơn này?'), text: v('Không lấy lại được.'), okText: v('Đồng ý'), cancelText: v('Hủy') } as const
const open = () => fireEvent.click(screen.getByRole('button', { name: 'Xóa' }))

it('asks first and runs the action on OK only', async () => {
  const [onConfirm, onCancel] = [action(), action()]
  render(<Popconfirm {...base} onConfirm={onConfirm as never} onCancel={onCancel as never} />)
  open()
  expect(screen.getByRole('dialog', { name: 'Xóa đơn này?' }).textContent).toContain('Không lấy lại được.')
  expect(onConfirm.execute).not.toHaveBeenCalled()
  fireEvent.click(screen.getByRole('button', { name: 'Đồng ý' }))
  expect(onConfirm.execute).toHaveBeenCalledOnce()
  expect(onCancel.execute).not.toHaveBeenCalled()
  await vi.waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
})

it('runs the other action on cancel', () => {
  const [onConfirm, onCancel] = [action(), action()]
  render(<Popconfirm {...base} onConfirm={onConfirm as never} onCancel={onCancel as never} />)
  open()
  fireEvent.click(screen.getByRole('button', { name: 'Hủy' }))
  expect(onCancel.execute).toHaveBeenCalledOnce()
  expect(onConfirm.execute).not.toHaveBeenCalled()
  expect(screen.queryByRole('dialog')).toBeNull()
})

it('does not run an action that cannot run', () => {
  const onConfirm = action(false)
  render(<Popconfirm {...base} onConfirm={onConfirm as never} />)
  open()
  fireEvent.click(screen.getByRole('button', { name: 'Đồng ý' }))
  expect(onConfirm.execute).not.toHaveBeenCalled()
})

it('previews the question', () => {
  const { container } = render(<Preview {...previewProps({ question: 'Delete it?', text: '', okText: '', cancelText: '' })} />)
  expect(container.textContent).toContain('Delete it?')
})
