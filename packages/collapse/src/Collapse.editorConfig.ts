import { frame, gap, hint, icon, items, named, palette, row, selectable, slot, stack, text, tone, type Group, type PreviewNode } from 'widget-shared/editor'
import type { CollapsePreviewProps } from '../typings/CollapseProps'

export function getProperties(values: CollapsePreviewProps, properties: Group[]): Group[] {
  items(properties, 'panels', values.panels, ['Header'], (panel) => [panel.header])
  return properties
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: CollapsePreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const borders = values.look === 'bordered'
  const panels = values.panels.map((panel) =>
    selectable(
      panel,
      stack([
        row([icon('down', c.muted), gap(4), named(c, panel.header, 'Header', { bold: true }), panel.extra && text(panel.extra, c.muted, { grow: 0 })], { padding: 6, backgroundColor: values.look === 'ghost' ? undefined : tone(c, 'neutral').soft }),
        stack([slot(panel.content, 'Content of the panel')], { padding: 6 }),
      ], { borders }),
    ),
  )
  return panels.length ? stack(panels, { borders, borderRadius: 6 }) : frame([hint(c, 'Add the panels in the properties')])
}
