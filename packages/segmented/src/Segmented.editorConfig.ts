import { beside, gap, palette, row, shown, text, tone, type PreviewNode } from 'widget-shared/editor'
import type { SegmentedPreviewProps } from '../typings/SegmentedProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: SegmentedPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const option = (n: number, on: boolean) => row([gap(8), text(`Option ${n}`, on ? c.text : c.muted, { size: 9, bold: on, grow: 0 }), gap(8)], { backgroundColor: on ? c.field : undefined, borderRadius: 4, padding: 3, grow: 0 })
  return row([row([option(1, true), option(2, false), option(3, false)], { backgroundColor: tone(c, 'neutral').soft, borderRadius: 6, padding: 2, grow: 0 }), beside(26, text(shown(values.value), c.muted))])
}
