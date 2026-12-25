import { field, hide, icon, palette, problems, shown, type Group, type PreviewNode, type Problem } from 'widget-shared/editor'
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

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: TimePickerPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  return field(c, shown(values.value), values.placeholder || 'Select time', icon('clock', c.muted))
}
