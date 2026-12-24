import { hide, problems, type Group, type Problem } from 'widget-shared/editor'
import type { StatTilePreviewProps } from '../typings/StatTileProps'

export function getProperties(values: StatTilePreviewProps, properties: Group[]): Group[] {
  return hide<StatTilePreviewProps>(properties, {
    decimals: values.format !== 'number',
    currencyChoice: values.format !== 'currency',
    currency: values.format !== 'currency' || values.currencyChoice !== 'custom',
    compact: values.format === 'percent',
    colour: values.colourChoice !== 'expression',
  })
}

export function check(values: StatTilePreviewProps): Problem[] {
  return problems([
    [values.colourChoice === 'expression' && !values.colour, 'colour', 'Enter the expression for the colour.'],
    [values.format === 'currency' && values.currencyChoice === 'custom' && !/^[A-Z]{3}$/.test(values.currency), 'currency', 'Enter the three letters of the currency, such as CHF.'],
  ])
}
