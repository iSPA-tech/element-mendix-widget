import { from, gap, named, palette, pill, row, space, stack, tone, type PreviewNode } from 'widget-shared/editor'
import type { ChipGroupPreviewProps } from '../typings/ChipGroupProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: ChipGroupPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const option = values.optionText || 'Option'
  const other = pill(option, tone(c, 'neutral'))
  return from(
    values.data,
    stack([!values.hideLabel && named(c, values.label, 'Name of the group', { bold: true }), row([pill(option, tone(c, 'primary'), { solid: true }), gap(6), other, gap(6), other, space()], { padding: 2 })]),
  )
}
