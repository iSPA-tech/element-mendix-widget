import { hide, problems, type Group, type Problem } from 'widget-shared/editor'
import type { TimePickerPreviewProps } from '../typings/TimePickerProps'

export function getProperties(values: TimePickerPreviewProps, properties: Group[]): Group[] {
  return hide<TimePickerPreviewProps>(properties, {
    format: values.formatChoice !== 'custom',
    secondStep: !(values.formatChoice === 'custom' ? /s/.test(values.format) : values.formatChoice === 'hms'),
    clearText: !values.clearable,
  })
}

export function check(values: TimePickerPreviewProps): Problem[] {
  return problems([
    [values.formatChoice === 'custom' && !values.format, 'format', 'Enter the format, such as HH.mm.'],
  ])
}
