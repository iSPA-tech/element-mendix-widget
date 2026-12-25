import { bar, chosen, dot, gap, hint, items, literal, named, palette, problems, row, selectable, shown, space, stack, text, tone, type Group, type PreviewNode, type Problem } from 'widget-shared/editor'
import type { UsageMeterPreviewProps } from '../typings/UsageMeterProps'

export function getProperties(values: UsageMeterPreviewProps, properties: Group[]): Group[] {
  items(properties, 'parts', values.parts, ['Label', 'Value'], (part) => [part.partLabel, part.partValue], (part) => ({ partColour: part.colourChoice !== 'expression' }))
  return properties
}

export function check(values: UsageMeterPreviewProps): Problem[] {
  return problems(values.parts.map((part, i) => [part.colourChoice === 'expression' && !part.partColour, `parts/${i + 1}/partColour`, 'Enter the expression for the colour.']))
}

/** The colours that the parts get when none is chosen, in this order. */
const ORDER = ['primary', 'success', 'warning', 'info', 'danger', 'neutral']

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: UsageMeterPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const colour = (i: number) => {
    const part = values.parts[i]
    return tone(c, (part && chosen(part.colourChoice, literal(part.partColour))) || ORDER[i % ORDER.length]).solid
  }
  const legend: PreviewNode[] = []
  values.parts.forEach((part, i) => legend.push(selectable(part, row([dot(colour(i)), gap(4), named(c, part.partLabel, 'Label', { size: 9, grow: 0 })], { grow: 0 })), gap(12)))
  legend.push(space())
  const used = (values.usedText || '[used] of [max]').replace('[used]', '60').replace('[max]', `${shown(values.maximum, '100')}${values.unit ? ` ${values.unit}` : ''}`)
  return stack([
    row([named(c, values.label, 'Title', { bold: true }), text(used, c.muted, { size: 9, grow: 0 })]),
    bar(c, values.parts.map((_, i) => ({ share: 60 / values.parts.length, colour: colour(i) }))),
    values.parts.length ? row(legend) : hint(c, 'Add the parts in the properties'),
  ])
}
