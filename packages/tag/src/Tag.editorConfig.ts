import { hide, isColour, problems, type Group, type Problem } from 'widget-shared/editor'
import type { TagPreviewProps } from '../typings/TagProps'

export function getProperties(values: TagPreviewProps, properties: Group[]): Group[] {
  return hide<TagPreviewProps>(properties, {
    colour: values.colourChoice !== 'expression',
    colourValue: values.colourChoice !== 'value',
    colourClass: values.colourChoice !== 'none',
    removeText: !values.onRemove,
  })
}

export function check(values: TagPreviewProps): Problem[] {
  return problems([
    [values.colourChoice === 'expression' && !values.colour, 'colour', 'Enter the expression for the colour.'],
    [values.colourChoice === 'value' && !isColour(values.colourValue), 'colourValue', 'Enter a hex or rgb colour, such as #1e3a8a.'],
  ])
}
