import { field, hide, icon, palette, shown, type Group, type PreviewNode } from 'widget-shared/editor'
import type { DatePickerPreviewProps } from '../typings/DatePickerProps'

export function getProperties(values: DatePickerPreviewProps, properties: Group[]): Group[] {
  const listed = values.picker === 'date' || values.picker === 'month'
  const withTime = values.picker === 'date' && values.showTime
  return hide<DatePickerPreviewProps>(properties, {
    // Only a day and a month have formats to choose from.
    formatChoice: !listed,
    format: listed && values.formatChoice !== 'custom',
    showTime: values.picker !== 'date',
    todayText: withTime,
    nowText: !withTime,
    okText: !withTime,
    clearText: !values.clearable,
  })
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: DatePickerPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  return field(c, shown(values.value), values.placeholder || 'Select date', icon('calendar', c.muted))
}
