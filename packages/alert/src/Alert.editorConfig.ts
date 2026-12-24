import { hide, problems, type Group, type Problem } from 'widget-shared/editor'
import type { AlertPreviewProps } from '../typings/AlertProps'

export function getProperties(values: AlertPreviewProps, properties: Group[]): Group[] {
  return hide<AlertPreviewProps>(properties, {
    variant: values.colourChoice !== 'expression',
    colourClass: values.colourChoice !== 'none',
    onDismiss: !values.dismissible,
    dismissLabel: !values.dismissible,
  })
}

export function check(values: AlertPreviewProps): Problem[] {
  return problems([
    [values.colourChoice === 'expression' && !values.variant, 'variant', 'Enter the expression for the colour.'],
  ])
}
