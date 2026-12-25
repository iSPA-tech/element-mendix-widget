import { gap, palette, row, shown, stars, text, type PreviewNode } from 'widget-shared/editor'
import type { RatePreviewProps } from '../typings/RateProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: RatePreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const count = Math.min(Math.max(values.count || 5, 1), 10)
  return row([stars(c, count, Math.round(count * 0.6)), gap(), text(shown(values.value), c.muted)])
}
