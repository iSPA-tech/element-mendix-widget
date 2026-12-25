import { bar, chosen, gap, hide, literal, palette, picture, problems, row, space, text, tone, type Group, type PreviewNode, type Problem } from 'widget-shared/editor'
import type { ProgressPreviewProps } from '../typings/ProgressProps'

export function getProperties(values: ProgressPreviewProps, properties: Group[]): Group[] {
  return hide<ProgressPreviewProps>(properties, {
    colour: values.colourChoice !== 'expression',
  })
}

export function check(values: ProgressPreviewProps): Problem[] {
  return problems([
    [values.colourChoice === 'expression' && !values.colour, 'colour', 'Enter the expression for the colour.'],
  ])
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: ProgressPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const { solid } = tone(c, chosen(values.colourChoice, literal(values.colour)) || 'primary')
  const known = Number(values.value) / Number(values.maximum)
  // The value is known only in the running app, unless it is typed in as a number.
  const share = values.value && known >= 0 && known <= 1 ? Math.round(known * 100) : 60
  const percentage = values.showPercentage && text(`${share}%`, c.text, { grow: 0 })
  if (values.look === 'line') return row([bar(c, [{ share, colour: solid }]), percentage && gap(), percentage])
  const ring = `<g fill="none" stroke-width="5"><circle cx="24" cy="24" r="20" stroke="${c.line}"/><path d="M24 4a20 20 0 1 1-19 13.8" stroke="${solid}" stroke-linecap="round"/></g>`
  return row([picture(48, 48, ring), percentage && gap(), percentage, space()])
}
