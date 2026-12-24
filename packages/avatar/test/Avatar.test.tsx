import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { Avatar } from '../src/Avatar'
import { preview as Preview } from '../src/Avatar.editorPreview'

afterEach(cleanup)

const v = <T,>(value: T) => ({ status: 'available', value }) as never
const previewProps = (props: object) => ({ class: 'mx-1', readOnly: false, ...props }) as never as Parameters<typeof Preview>[0]

const base = { name: 'avatar1', class: 'mx-name-avatar1', size: 'default', pixels: 64, shape: 'circle' } as const
const root = (container: HTMLElement) => container.firstElementChild as HTMLElement

it('shows the picture, and the initials without one', () => {
  const { container, rerender } = render(<Avatar {...base} personName={v('An Nguyen')} picture={v({ uri: '/an.png' })} pictureUrl={v('/other.png')} />)
  expect(screen.getByRole('img', { name: 'An Nguyen' }).getAttribute('src')).toBe('/an.png')
  rerender(<Avatar {...base} personName={v('An Nguyen')} pictureUrl={v('/other.png')} />)
  expect(screen.getByRole('img').getAttribute('src')).toBe('/other.png')
  rerender(<Avatar {...base} personName={v('  ánh  nguyen thi ')} />)
  expect(root(container).textContent).toBe('ÁN')
  expect(root(container).className).toContain('mx-name-avatar1')
})

it('takes a size in pixels only when that is chosen', () => {
  const { container, rerender } = render(<Avatar {...base} personName={v('An')} />)
  expect(root(container).getAttribute('style')).toBeNull()
  rerender(<Avatar {...base} personName={v('An')} size="custom" />)
  expect(root(container).getAttribute('style')).toContain('64px')
})

it('previews a chosen picture', () => {
  const { container } = render(<Preview {...previewProps({ picture: { type: 'static', imageUrl: '/p.png' }, size: 'large', pixels: 64, shape: 'square' })} />)
  expect(container.querySelector('img')!.getAttribute('src')).toBe('/p.png')
})
