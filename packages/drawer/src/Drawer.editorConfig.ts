import { frame, gap, hide, icon, named, palette, row, slot, text, type Group, type PreviewNode } from 'widget-shared/editor'
import type { DrawerPreviewProps } from '../typings/DrawerProps'

export function getProperties(values: DrawerPreviewProps, properties: Group[]): Group[] {
  return hide<DrawerPreviewProps>(properties, {
    closeLabel: !values.closable,
  })
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: DrawerPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  return frame([
    row([named(c, values.title, 'Title', { size: 12, bold: true }), text(`Opens from the ${values.placement}`, c.muted, { grow: 0 }), gap(), values.closable && icon('close', c.muted)]),
    slot(values.content, 'Content of the panel'),
    slot(values.footer, 'Buttons at the end of the panel'),
  ])
}
