import { beside, button, icon, palette, row, shown, text, type PreviewNode } from 'widget-shared/editor'
import type { CopyButtonPreviewProps } from '../typings/CopyButtonProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: CopyButtonPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  return row([button(c, values.copyText || 'Copy', false, icon('copy', c.text, 14)), beside(26, text(shown(values.value, 'Value'), c.muted))])
}
