import type { ReactElement } from 'react'
import { ITimePicker } from '@ispa-tech/element-react'
import type { TimePickerPreviewProps } from '../typings/TimePickerProps'

export function preview({ value, placeholder, size, readOnly }: TimePickerPreviewProps): ReactElement {
  return <ITimePicker style={{ width: '100%' }} placeholder={value ? `[${value}]` : placeholder} size={size} disabled={readOnly} />
}

export function getPreviewCss(): string {
  return require('./ui/TimePicker.css')
}
