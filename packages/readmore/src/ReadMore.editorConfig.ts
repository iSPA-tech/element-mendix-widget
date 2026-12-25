import { palette, slot, stack, text, tone, type PreviewNode } from 'widget-shared/editor'
import type { ReadMorePreviewProps } from '../typings/ReadMoreProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: ReadMorePreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  return stack([values.text && text(values.text, c.text), slot(values.content, 'Content'), text(values.moreText || 'Read more', tone(c, 'primary').ink, { bold: true })])
}
