import { named, palette, row, slot, stack, tone, type PreviewNode } from 'widget-shared/editor'
import type { CardPreviewProps } from '../typings/CardProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: CardPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  return stack(
    [
      row([stack([named(c, values.title, 'Title', { size: 12, bold: true })], { padding: 4 }), slot(values.extra, 'Widgets at the end of the title')], { backgroundColor: tone(c, 'neutral').soft, padding: 4 }),
      stack([slot(values.content, 'Content')], { padding: values.size === 'small' ? 4 : 8 }),
    ],
    { borders: true, borderRadius: 6 },
  )
}
