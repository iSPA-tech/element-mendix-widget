import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Lightbox } from '../src/Lightbox'
import { preview as Preview } from '../src/Lightbox.editorPreview'

afterEach(cleanup)

// jsdom has no modal dialogs.
HTMLDialogElement.prototype.showModal = function () { this.open = true }
HTMLDialogElement.prototype.close = function () { this.open = false }

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]
const list = (items: object[] | undefined, status = 'available') => ({ status, items }) as never
const field = (key: string) => ({ get: (item: Record<string, unknown>) => v(item[key]) }) as never

const rows = [
  { id: '1', url: '/kho.jpg', small: '/kho-nho.jpg', what: 'Kho hàng', note: 'Kho Bình Dương' },
  { id: '2', url: '', what: 'Chưa có ảnh' },
  { id: '3', url: '/xe.jpg', what: 'Xe giao hàng' },
]
const base = { name: 'pictures1', class: 'mx-name-pictures1', columns: 3, ratioChoice: 'ratio16x9', ratio: '', pictures: [] as never[], closeText: v('Đóng'), zoomText: v('Phóng to'), previousText: v('Ảnh trước'), nextText: v('Ảnh sau'), counterText: v('[n] trên [total]') } as const
const fromList = { data: list(rows), address: field('url'), thumbnail: field('small'), alt: field('what'), caption: field('note') }
const thumbs = () => screen.getAllByRole('link').map((link) => link.querySelector('img')!)

it('shows the pictures of the list and then the chosen ones, without the empty ones', () => {
  render(<Lightbox {...base} {...fromList} pictures={[{ image: v({ uri: '/logo.png' }), imageAlt: v('Biểu tượng') } as never]} />)
  expect(document.querySelector<HTMLElement>('.ispa-lightbox')!.outerHTML).toMatch(/16 ?\/ ?9/)
  expect(thumbs().map((img) => [img.getAttribute('src'), img.alt])).toEqual([
    ['/kho-nho.jpg', 'Kho hàng'],
    ['/xe.jpg', 'Xe giao hàng'],
    ['/logo.png', 'Biểu tượng'],
  ])
})

it('opens a picture large, with its caption and its place', () => {
  render(<Lightbox {...base} {...fromList} />)
  fireEvent.click(screen.getAllByRole('link')[0]!)
  const dialog = document.querySelector('dialog')!
  expect(dialog.textContent).toContain('Kho Bình Dương')
  expect(dialog.textContent).toContain('1 trên 2')
  expect(dialog.querySelector('[data-part="image"]')!.getAttribute('src')).toBe('/kho.jpg')
  expect(dialog.querySelector('[data-part="next"]')!.getAttribute('aria-label')).toBe('Ảnh sau')
})

it('shows nothing without pictures', () => {
  const { container } = render(<Lightbox {...base} data={list(undefined, 'loading')} address={field('url')} />)
  expect(container.innerHTML).toBe('')
})

it('previews as many pictures as columns', () => {
  const { container } = render(<Preview {...previewProps({ columns: 4, ratioChoice: 'custom', ratio: '' })} />)
  expect(container.querySelectorAll('img')).toHaveLength(4)
})
