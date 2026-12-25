import { beside, button, palette, picture, row, shown, text, tone, type PreviewNode } from 'widget-shared/editor'
import type { ToggleButtonPreviewProps } from '../typings/ToggleButtonProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: ToggleButtonPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const shape = {
    heart: 'M8 13.5L2.8 8.3a3.2 3.2 0 0 1 5.2-3.6a3.2 3.2 0 0 1 5.2 3.6z',
    bookmark: 'M4 2.5h8v11.5l-4-3l-4 3z',
    star: 'M8 1.5l1.9 4.2l4.6 0.5l-3.4 3.1l0.9 4.5L8 11.5l-4 2.3l0.9-4.5L1.5 6.2l4.6-0.5z',
  }[values.icon]
  const label = values.label || 'Text'
  return row([button(c, values.count ? `${label}  ${shown(values.count)}` : label, false, picture(16, 16, `<path d="${shape}" fill="${tone(c, 'primary').ink}"/>`)), beside(26, text(shown(values.value), c.muted))])
}
