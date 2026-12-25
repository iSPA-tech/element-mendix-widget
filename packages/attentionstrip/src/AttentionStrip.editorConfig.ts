import { beside, button, chosen, frame, hint, items, literal, named, palette, pill, problems, row, selectable, shown, stack, text, tone, type Group, type PreviewNode, type Problem } from 'widget-shared/editor'
import type { AttentionStripPreviewProps } from '../typings/AttentionStripProps'

export function getProperties(values: AttentionStripPreviewProps, properties: Group[]): Group[] {
  items(properties, 'items', values.items, ['Label', 'Count'], (item) => [item.itemLabel, item.count], (item) => ({ colour: item.colourChoice !== 'expression' }))
  return properties
}

export function check(values: AttentionStripPreviewProps): Problem[] {
  return problems(values.items.map((item, i) => [item.colourChoice === 'expression' && !item.colour, `items/${i + 1}/colour`, 'Enter the expression for the colour.']))
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: AttentionStripPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const items = values.items.map((item) =>
    selectable(
      item,
      row(
        [
          beside(26, pill(shown(item.count, '0'), tone(c, chosen(item.colourChoice, literal(item.colour))))),
          beside(26, named(c, item.itemLabel, 'Label', { bold: true, grow: 0 })),
          beside(26, text(item.itemText, c.muted)),
          button(c, item.buttonText || values.openText || 'Open', item.primary),
        ],
        { padding: 3 },
      ),
    ),
  )
  return frame([named(c, values.title, 'Title', { bold: true }), items.length ? stack(items) : hint(c, 'Add the items in the properties')])
}
