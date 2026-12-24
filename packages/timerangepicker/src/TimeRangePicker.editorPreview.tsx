import type { ReactElement } from 'react'
import { ITimeRangePicker } from '@ispa-tech/element-react'
import type { TimeRangePickerPreviewProps } from '../typings/TimeRangePickerProps'

export function preview({ start, end, startText, endText, size, readOnly }: TimeRangePickerPreviewProps): ReactElement {
  return <ITimeRangePicker style={{ width: '100%' }} placeholder={[start ? `[${start}]` : startText, end ? `[${end}]` : endText]} size={size} disabled={readOnly} />
}

export function getPreviewCss(): string {
  return require('./ui/TimeRangePicker.css')
}
