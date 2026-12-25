import { frame, grid, hint, items, palette, selectable, slot, stack, text, type Group, type PreviewNode } from 'widget-shared/editor'
import type { DescriptionsPreviewProps } from '../typings/DescriptionsProps'

export function getProperties(values: DescriptionsPreviewProps, properties: Group[]): Group[] {
  items(properties, 'items', values.items, ['Label', 'Value'], (item) => [item.label, item.text])
  return properties
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: DescriptionsPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const items = values.items.map((item) =>
    selectable(
      item,
      stack([text(item.label || 'Label', c.muted, { size: 9 }), item.text && text(item.text, c.text), (!item.text || item.content.widgetCount > 0) && slot(item.content, 'Text or widgets')], { borders: values.bordered, padding: 4 }),
    ),
  )
  return items.length ? grid(items, Math.max(1, values.desktopColumns || 3)) : frame([hint(c, 'Add the items in the properties')])
}
