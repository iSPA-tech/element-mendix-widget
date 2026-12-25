import { gap, palette, picture, row, shown, stack, text, tone, type PreviewNode } from 'widget-shared/editor'
import type { SwitchPreviewProps } from '../typings/SwitchProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: SwitchPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const track = `<rect width="36" height="20" rx="10" fill="${tone(c, values.colour).solid}"/><circle cx="26" cy="10" r="8" fill="#ffffff"/>`
  return row([picture(36, 20, track), gap(), stack([row([values.onText && text(values.onText, c.text, { grow: 0 }), values.onText && gap(), text(shown(values.value), c.muted)])], { padding: 2 })])
}
