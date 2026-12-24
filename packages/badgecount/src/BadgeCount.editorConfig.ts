import { hide, type Group } from 'widget-shared/editor'
import type { BadgeCountPreviewProps } from '../typings/BadgeCountProps'

export function getProperties(values: BadgeCountPreviewProps, properties: Group[]): Group[] {
  return hide<BadgeCountPreviewProps>(properties, {
    maximum: values.look === 'dot',
    showZero: values.look === 'dot',
  })
}
