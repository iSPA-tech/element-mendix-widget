import { hide, problems, type Group, type Problem } from 'widget-shared/editor'
import type { ProgressPreviewProps } from '../typings/ProgressProps'

export function getProperties(values: ProgressPreviewProps, properties: Group[]): Group[] {
  return hide<ProgressPreviewProps>(properties, {
    colour: values.colourChoice !== 'expression',
  })
}

export function check(values: ProgressPreviewProps): Problem[] {
  return problems([
    [values.colourChoice === 'expression' && !values.colour, 'colour', 'Enter the expression for the colour.'],
  ])
}
