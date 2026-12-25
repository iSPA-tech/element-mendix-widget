import { from, gap, icon, named, palette, picture, row, slot, stack, type PreviewNode } from 'widget-shared/editor'
import type { TreePreviewProps } from '../typings/TreeProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: TreePreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const box = picture(14, 16, `<rect x="1.5" y="2.5" width="11" height="11" rx="2" fill="none" stroke="${c.muted}"/>`)
  const node = (level: number, open: boolean, content: PreviewNode) =>
    row([level > 0 && gap(level * 20), icon(open ? 'down' : 'right', c.muted), values.selection === 'Multi' && box, gap(4), content], { padding: 2 })
  const title = named(c, values.nodeTitle, 'Title')
  return from(values.data, stack([node(0, true, stack([title, slot(values.nodeContent, 'Widgets in place of the title')])), node(1, false, title), node(1, false, title), node(0, false, title)]))
}
