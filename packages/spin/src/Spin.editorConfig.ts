import { centred, gap, palette, picture, row, slot, stack, text, tone, type PreviewNode } from 'widget-shared/editor'
import type { SpinPreviewProps } from '../typings/SpinProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: SpinPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const ring = `<g fill="none" stroke-width="3"><circle cx="12" cy="12" r="9" stroke="${c.line}"/><path d="M12 3a9 9 0 0 1 9 9" stroke="${tone(c, 'primary').ink}" stroke-linecap="round"/></g>`
  return stack([centred(row([picture(24, 24, ring), values.tip && gap(), values.tip && text(values.tip, c.muted, { grow: 0 })], { grow: 0 })), slot(values.content, 'Widgets under the ring')])
}
