import { bar, chosen, figure, frame, hide, literal, palette, problems, slot, stack, tone, type Group, type PreviewNode, type Problem } from 'widget-shared/editor'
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

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: StatTilePreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  return frame([stack(figure(c, values, chosen(values.colourChoice, literal(values.colour)))), values.meter && bar(c, [{ share: 60, colour: tone(c, 'primary').solid }]), slot(values.chart, 'Chart')])
}
