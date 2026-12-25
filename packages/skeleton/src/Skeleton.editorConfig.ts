import { columns, gap, palette, picture, row, slot, stack, type PreviewNode } from 'widget-shared/editor'
import type { SkeletonPreviewProps } from '../typings/SkeletonProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: SkeletonPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const count = Math.min(Math.max(values.lines || 3, 1), 6)
  const lines: PreviewNode[] = []
  for (let i = 0; i < count; i += 1) lines.push(stack([columns([stack([], { backgroundColor: c.line, padding: 3, grow: 3 }), i === count - 1 && stack([], { grow: 2 })])], { padding: 3 }))
  return stack([row([values.avatar && picture(32, 32, `<circle cx="16" cy="16" r="16" fill="${c.line}"/>`), values.avatar && gap(), stack(lines)]), slot(values.content, 'Widgets that are loading')])
}
