import type { ReactElement } from 'react'
import { IDatePicker } from '@ispa-tech/element-react'
import type { DatePickerPreviewProps } from '../typings/DatePickerProps'

export function preview({ placeholder, value, size, readOnly }: DatePickerPreviewProps): ReactElement {
  return (
    <IDatePicker style={{ width: '100%' }} placeholder={value ? `[${value}]` : placeholder} size={size} disabled={readOnly} />
  )
}

export function getPreviewCss(): string {
  return require('./ui/DatePicker.css')
}
