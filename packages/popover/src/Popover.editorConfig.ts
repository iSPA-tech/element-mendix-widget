import { frame, palette, slot, stack, text, type PreviewNode } from 'widget-shared/editor'
import type { PopoverPreviewProps } from '../typings/PopoverProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: PopoverPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  return stack([slot(values.trigger, `Widget that opens the panel on ${values.openOn}`), frame([values.title && text(values.title, c.text, { bold: true }), slot(values.content, 'Content of the panel')])])
}
