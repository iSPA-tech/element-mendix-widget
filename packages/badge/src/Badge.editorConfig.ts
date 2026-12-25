import { chosen, hide, literal, palette, pill, problems, row, space, tone, type Group, type PreviewNode, type Problem } from 'widget-shared/editor'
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

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: BadgePreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const colour = tone(c, chosen(values.colourChoice, literal(values.variant)))
  return row([pill(values.text || 'Text', colour, { dot: values.dot, close: Boolean(values.onRemove) }), space()])
}
