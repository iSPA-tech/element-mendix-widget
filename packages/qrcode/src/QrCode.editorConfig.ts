import { button, gap, hide, icon, palette, picture, row, shown, space, stack, text, type Group, type PreviewNode } from 'widget-shared/editor'
import type { QrCodePreviewProps } from '../typings/QrCodeProps'

export function getProperties(values: QrCodePreviewProps, properties: Group[]): Group[] {
  return hide<QrCodePreviewProps>(properties, {
    downloadText: !values.download,
  })
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: QrCodePreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const size = Math.min(Math.max(values.size || 120, 64), 140)
  const colour = values.colour === 'primary' ? '#006f83' : '#0f172a'
  // Not a code that can be read: the text is known only in the running app.
  let squares = ''
  for (let y = 0; y < 21; y += 1) for (let x = 0; x < 21; x += 1) if (!(y < 8 && (x < 8 || x > 12)) && !(y > 12 && x < 8) && (x * 7 + y * 13 + x * y) % 5 < 2) squares += `M${x} ${y}h1v1h-1z`
  const corner = (x: number, y: number) => `<path fill-rule="evenodd" d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z"/><path d="M${x + 2} ${y + 2}h3v3h-3z"/>`
  const code = `<rect width="${size}" height="${size}" rx="4" fill="#ffffff"/><g fill="${colour}" transform="translate(8 8) scale(${(size - 16) / 21})">${corner(0, 0)}${corner(14, 0)}${corner(0, 14)}<path d="${squares}"/></g>`
  return row([stack([picture(size, size, code), values.download && row([button(c, values.downloadText || 'Download', false, icon('download', c.text, 14)), space()], { padding: 2 })], { grow: 0 }), gap(), text(shown(values.value, 'Link or text'), c.muted)])
}
