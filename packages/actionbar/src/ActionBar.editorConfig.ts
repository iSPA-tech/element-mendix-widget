import { frame, named, palette, row, slot, stack, type PreviewNode } from 'widget-shared/editor'
import type { ActionBarPreviewProps } from '../typings/ActionBarProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: ActionBarPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  return frame([row([stack([named(c, values.message, 'Message', { bold: true })], { padding: 4 }), slot(values.actions, 'Buttons')])])
}
