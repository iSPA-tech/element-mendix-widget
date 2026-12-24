import { hide, isColour, problems, type Group, type Problem } from 'widget-shared/editor'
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
