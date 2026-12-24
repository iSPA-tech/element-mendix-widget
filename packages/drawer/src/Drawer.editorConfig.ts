import { hide, type Group } from 'widget-shared/editor'
import type { DrawerPreviewProps } from '../typings/DrawerProps'

export function getProperties(values: DrawerPreviewProps, properties: Group[]): Group[] {
  return hide<DrawerPreviewProps>(properties, {
    closeLabel: !values.closable,
  })
}
