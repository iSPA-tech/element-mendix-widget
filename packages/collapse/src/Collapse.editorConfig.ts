import { items, type Group } from 'widget-shared/editor'
import type { CollapsePreviewProps } from '../typings/CollapseProps'

export function getProperties(values: CollapsePreviewProps, properties: Group[]): Group[] {
  items(properties, 'panels', values.panels, ['Header'], (panel) => [panel.header])
  return properties
}
