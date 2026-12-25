import { frame, gap, hint, icon, items, palette, row, selectable, space, text, tone, type Group, type PreviewNode } from 'widget-shared/editor'
import type { BreadcrumbPreviewProps } from '../typings/BreadcrumbProps'

export function getProperties(values: BreadcrumbPreviewProps, properties: Group[]): Group[] {
  items(properties, 'pages', values.pages, ['Text'], (page) => [page.pageText])
  return properties
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: BreadcrumbPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  if (!values.pages.length) return frame([hint(c, 'Add the pages in the properties')])
  const parts: PreviewNode[] = []
  values.pages.forEach((page, i) => {
    const last = i === values.pages.length - 1
    if (i) parts.push(gap(4), values.separator === 'slash' ? text('/', c.muted, { grow: 0 }) : icon('right', c.muted), gap(4))
    parts.push(selectable(page, text(page.pageText || 'Page', last ? c.text : tone(c, 'primary').ink, { bold: last, grow: 0 })))
  })
  parts.push(space())
  return row(parts)
}
