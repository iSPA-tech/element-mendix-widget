import { beside, hide, named, palette, person, row, type Group, type PreviewNode } from 'widget-shared/editor'
import type { AvatarPreviewProps } from '../typings/AvatarProps'

export function getProperties(values: AvatarPreviewProps, properties: Group[]): Group[] {
  return hide<AvatarPreviewProps>(properties, {
    pixels: values.size !== 'custom',
  })
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: AvatarPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const size = { small: 24, default: 32, large: 40, custom: Math.min(values.pixels || 32, 96) }[values.size]
  return row([person(c, size, values.shape === 'square', values.picture), beside(size, named(c, values.personName, 'Name'))])
}
