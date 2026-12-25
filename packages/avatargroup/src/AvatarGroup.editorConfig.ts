import { beside, from, named, palette, person, pill, row, tone, type PreviewNode } from 'widget-shared/editor'
import type { AvatarGroupPreviewProps } from '../typings/AvatarGroupProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: AvatarGroupPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const size = { small: 24, default: 32, large: 40 }[values.size]
  return from(values.data, row([person(c, size), person(c, size), person(c, size), beside(size, pill('+2', tone(c, 'neutral'))), beside(size, named(c, values.personName, 'Name'))]))
}
