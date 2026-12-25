import { gap, hide, palette, picture, row, rule, space, text, type Group, type PreviewNode } from 'widget-shared/editor'
import type { DividerPreviewProps } from '../typings/DividerProps'

export function getProperties(values: DividerPreviewProps, properties: Group[]): Group[] {
  return hide<DividerPreviewProps>(properties, {
    text: values.direction === 'vertical',
    orientation: values.direction === 'vertical',
  })
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: DividerPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  if (values.direction === 'vertical') return row([picture(12, 24, `<path d="M6 0v24" stroke="${c.muted}"${values.dashed ? ' stroke-dasharray="4 3"' : ''}/>`), space()])
  if (!values.text) return rule()
  return row([rule(values.orientation === 'left' ? 1 : 6), gap(), text(values.text, c.muted, { grow: 0 }), gap(), rule(values.orientation === 'right' ? 1 : 6)])
}
