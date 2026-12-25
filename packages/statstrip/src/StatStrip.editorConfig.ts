import { chosen, figure, frame, grid, hide, hint, items, literal, palette, problems, selectable, stack, type Group, type PreviewNode, type Problem } from 'widget-shared/editor'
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

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: StatStripPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const tiles = values.tiles.map((tile) => selectable(tile, stack(figure(c, tile, chosen(tile.colourChoice, literal(tile.colour))), { borders: true, padding: 6 })))
  return tiles.length ? grid(tiles, Math.min(6, Math.max(2, values.columns || 4))) : frame([hint(c, 'Add the figures in the properties')])
}
