import { chosen, hex, hide, isColour, literal, palette, pill, problems, row, space, tone, type Group, type PreviewNode, type Problem } from 'widget-shared/editor'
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

/** The text of a tag in the light and in the dark theme. */
const COLOURS: Record<string, [light: string, dark: string]> = {
  red: ['#b91c1c', '#f87171'],
  volcano: ['#c2410c', '#fb923c'],
  orange: ['#b45309', '#fbbf24'],
  yellow: ['#a16207', '#facc15'],
  lime: ['#4d7c0f', '#a3e635'],
  green: ['#15803d', '#4ade80'],
  cyan: ['#0e7490', '#22d3ee'],
  blue: ['#1d4ed8', '#60a5fa'],
  geekblue: ['#4338ca', '#818cf8'],
  purple: ['#7e22ce', '#c084fc'],
  magenta: ['#a21caf', '#e879f9'],
  pink: ['#be185d', '#f472b6'],
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: TagPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const pair = COLOURS[values.colourChoice === 'expression' ? literal(values.colour) || '' : values.colourChoice]
  const known = values.colourChoice === 'value' ? hex(values.colourValue) : pair && pair[dark ? 1 : 0]
  const colour = tone(c, chosen(values.colourChoice, literal(values.colour)))
  return row([pill(values.text || 'Text', known ? { solid: known, soft: colour.soft, ink: known } : colour, { close: Boolean(values.onRemove), radius: 4 }), space()])
}
