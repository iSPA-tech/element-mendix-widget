import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Descriptions } from '../src/Descriptions'
import { preview as Preview } from '../src/Descriptions.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const slot = { widgetCount: 0, renderer: ({ caption }: { caption?: string }) => <i>{caption}</i> }
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'd1', class: 'mx-name-d1', bordered: true, size: 'default', desktopColumns: 2, tabletColumns: 2, phoneColumns: 1 } as const
const item = (label: string, text?: string, more: object = {}) => ({ label: v(label), text: v(text), span: 1, visible: v(true), ...more }) as never

it('shows labels with texts and widgets', () => {
  const { container } = render(<Descriptions {...base} items={[item('Name', 'An'), item('State', undefined, { content: <b>Paid</b> })]} />)
  expect(container.firstElementChild!.className).toContain('mx-name-d1')
  expect(screen.getAllByRole('rowheader').map((cell) => cell.textContent)).toEqual(['Name', 'State'])
  expect(screen.getAllByRole('cell').map((cell) => cell.textContent)).toEqual(['An', 'Paid'])
})

it('leaves an item out while its expression is not true', () => {
  render(<Descriptions {...base} items={[item('Name', 'An'), item('Tax', '1', { visible: v(false) }), item('Later', '1', { visible: { status: 'loading' } })]} />)
  expect(screen.getAllByRole('rowheader')).toHaveLength(1)
})

it('previews each item with its dropzone', () => {
  render(<Preview {...previewProps({ bordered: true, size: 'default', desktopColumns: 2, items: [{ label: 'Name', text: '{Name}', content: slot, span: 1 }, { label: '', text: '', content: slot, span: null }] })} />)
  expect(screen.getAllByRole('rowheader').map((cell) => cell.textContent)).toEqual(['Name', 'Label'])
  expect(screen.getAllByText('Content')).toHaveLength(2)
})
