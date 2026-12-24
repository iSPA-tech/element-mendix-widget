import { items, problems, type Group, type Problem } from 'widget-shared/editor'
import type { UsageMeterPreviewProps } from '../typings/UsageMeterProps'

export function getProperties(values: UsageMeterPreviewProps, properties: Group[]): Group[] {
  items(properties, 'parts', values.parts, ['Label', 'Value'], (part) => [part.partLabel, part.partValue], (part) => ({ partColour: part.colourChoice !== 'expression' }))
  return properties
}

export function check(values: UsageMeterPreviewProps): Problem[] {
  return problems(values.parts.map((part, i) => [part.colourChoice === 'expression' && !part.partColour, `parts/${i + 1}/partColour`, 'Enter the expression for the colour.']))
}
