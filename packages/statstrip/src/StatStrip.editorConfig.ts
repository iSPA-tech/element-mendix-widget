import { hide, items, problems, type Group, type Problem } from 'widget-shared/editor'
import type { StatStripPreviewProps } from '../typings/StatStripProps'

export function getProperties(values: StatStripPreviewProps, properties: Group[]): Group[] {
  const money = values.tiles.some((tile) => tile.format === 'currency')
  items(
    properties,
    'tiles',
    values.tiles,
    ['Label', 'Value'],
    (tile) => [tile.label, tile.value],
    (tile) => ({ decimals: tile.format !== 'number', colour: tile.colourChoice !== 'expression' }),
  )
  return hide<StatStripPreviewProps>(properties, {
    currencyChoice: !money,
    currency: !money || values.currencyChoice !== 'custom',
  })
}

export function check(values: StatStripPreviewProps): Problem[] {
  const money = values.tiles.some((tile) => tile.format === 'currency')
  return problems([
    ...values.tiles.map((tile, i): [boolean, string, string] => [tile.colourChoice === 'expression' && !tile.colour, `tiles/${i + 1}/colour`, 'Enter the expression for the colour.']),
    [money && values.currencyChoice === 'custom' && !/^[A-Z]{3}$/.test(values.currency), 'currency', 'Enter the three letters of the currency, such as CHF.'],
  ])
}
