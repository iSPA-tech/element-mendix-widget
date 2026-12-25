import { bar, dot, gap, palette, row, shown, text, tone, type PreviewNode } from 'widget-shared/editor'
import type { SliderPreviewProps } from '../typings/SliderProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: SliderPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const { solid } = tone(c, 'primary')
  return row([bar(c, [{ share: 100, colour: solid }], 2), dot(solid, 14), bar(c, [], 3), values.showValue && gap(), values.showValue && text(shown(values.value, '0'), c.text, { grow: 0 })])
}
