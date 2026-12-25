import { chosen, dot, from, gap, hex, hide, isColour, literal, named, palette, problems, row, slot, space, stack, text, tone, type Group, type PreviewNode, type Problem } from 'widget-shared/editor'
import type { TimelinePreviewProps } from '../typings/TimelineProps'

export function getProperties(values: TimelinePreviewProps, properties: Group[]): Group[] {
  return hide<TimelinePreviewProps>(properties, {
    // The events have the colour of the line while it follows the scroll.
    colourChoice: values.progress,
    eventColor: values.progress || values.colourChoice !== 'expression',
    colourValue: values.progress || values.colourChoice !== 'value',
  })
}

export function check(values: TimelinePreviewProps): Problem[] {
  if (values.progress) return []
  return problems([
    [values.colourChoice === 'expression' && !values.eventColor, 'eventColor', 'Enter the expression for the colour.'],
    [values.colourChoice === 'value' && !isColour(values.colourValue), 'colourValue', 'Enter a hex or rgb colour, such as #1e3a8a.'],
  ])
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: TimelinePreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const name = values.progress ? 'primary' : chosen(values.colourChoice, literal(values.eventColor))
  const colour = (!values.progress && values.colourChoice === 'value' && hex(values.colourValue)) || tone(c, name).solid
  const event = (widgets: PreviewNode | false) =>
    row(
      [
        dot(colour, 10),
        gap(),
        stack([
          row([named(c, values.eventTitle, 'Title', { bold: true, grow: 0 }), gap(), values.eventTime && text(values.eventTime, c.muted, { size: 9, grow: 0 }), space()]),
          values.eventText && text(values.eventText, c.muted),
          widgets,
        ]),
      ],
      { padding: 3 },
    )
  return from(values.data, stack([event(slot(values.content, 'Content of the event')), event(false)]))
}
