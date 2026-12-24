import { hide, type Group } from 'widget-shared/editor'
import type { AvatarPreviewProps } from '../typings/AvatarProps'

export function getProperties(values: AvatarPreviewProps, properties: Group[]): Group[] {
  return hide<AvatarPreviewProps>(properties, {
    pixels: values.size !== 'custom',
  })
}
