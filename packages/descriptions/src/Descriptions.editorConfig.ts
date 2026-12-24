import { items, type Group } from 'widget-shared/editor'
import type { DescriptionsPreviewProps } from '../typings/DescriptionsProps'

export function getProperties(values: DescriptionsPreviewProps, properties: Group[]): Group[] {
  items(properties, 'items', values.items, ['Label', 'Value'], (item) => [item.label, item.text])
  return properties
}
