import { hide, problems, type Group, type Problem } from 'widget-shared/editor'
import type { BadgePreviewProps } from '../typings/BadgeProps'

export function getProperties(values: BadgePreviewProps, properties: Group[]): Group[] {
  return hide<BadgePreviewProps>(properties, {
    variant: values.colourChoice !== 'expression',
    colourClass: values.colourChoice !== 'none',
    removeLabel: !values.onRemove,
  })
}

export function check(values: BadgePreviewProps): Problem[] {
  return problems([
    [values.colourChoice === 'expression' && !values.variant, 'variant', 'Enter the expression for the colour.'],
  ])
}
