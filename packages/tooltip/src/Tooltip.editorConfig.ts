import { palette, pill, row, slot, space, stack, tone, type PreviewNode } from 'widget-shared/editor'
import type { TooltipPreviewProps } from '../typings/TooltipProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: TooltipPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  return stack([slot(values.trigger, 'Widget that the text explains'), row([pill(values.text || 'Text', tone(c, 'neutral'), { solid: true, radius: 4 }), space()], { padding: 2 })])
}
