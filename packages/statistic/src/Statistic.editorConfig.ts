import { beside, named, palette, row, shown, space, stack, text, type PreviewNode } from 'widget-shared/editor'
import type { StatisticPreviewProps } from '../typings/StatisticProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: StatisticPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const unit = (content: string) => content && beside(24, text(content, c.muted, { grow: 0 }))
  return stack([
    named(c, values.title, 'Title'),
    row([unit(values.prefix), text(shown(values.value, '0'), c.text, { size: 20, bold: true, grow: 0 }), unit(values.suffix), space()]),
  ])
}
