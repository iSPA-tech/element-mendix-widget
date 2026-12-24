import { items, problems, type Group, type Problem } from 'widget-shared/editor'
import type { AttentionStripPreviewProps } from '../typings/AttentionStripProps'

export function getProperties(values: AttentionStripPreviewProps, properties: Group[]): Group[] {
  items(properties, 'items', values.items, ['Label', 'Count'], (item) => [item.itemLabel, item.count], (item) => ({ colour: item.colourChoice !== 'expression' }))
  return properties
}

export function check(values: AttentionStripPreviewProps): Problem[] {
  return problems(values.items.map((item, i) => [item.colourChoice === 'expression' && !item.colour, `items/${i + 1}/colour`, 'Enter the expression for the colour.']))
}
