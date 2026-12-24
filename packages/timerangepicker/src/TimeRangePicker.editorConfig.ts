import { hide, problems, type Group, type Problem } from 'widget-shared/editor'
import type { TimeRangePickerPreviewProps } from '../typings/TimeRangePickerProps'

export function getProperties(values: TimeRangePickerPreviewProps, properties: Group[]): Group[] {
  return hide<TimeRangePickerPreviewProps>(properties, {
    format: values.formatChoice !== 'custom',
    secondStep: !(values.formatChoice === 'custom' ? /s/.test(values.format) : values.formatChoice === 'hms'),
    clearText: !values.clearable,
  })
}

export function check(values: TimeRangePickerPreviewProps): Problem[] {
  return problems([
    [values.formatChoice === 'custom' && !values.format, 'format', 'Enter the format, such as HH.mm.'],
  ])
}
