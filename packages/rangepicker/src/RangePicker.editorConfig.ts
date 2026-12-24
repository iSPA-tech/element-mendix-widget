import { hide, type Group } from 'widget-shared/editor'
import type { RangePickerPreviewProps } from '../typings/RangePickerProps'

export function getProperties(values: RangePickerPreviewProps, properties: Group[]): Group[] {
  const listed = values.picker === 'date' || values.picker === 'month'
  const withTime = values.picker === 'date' && values.showTime
  return hide<RangePickerPreviewProps>(properties, {
    // Only a day and a month have formats to choose from.
    formatChoice: !listed,
    format: listed && values.formatChoice !== 'custom',
    showTime: values.picker !== 'date',
    okText: !withTime,
    clearText: !values.clearable,
  })
}
