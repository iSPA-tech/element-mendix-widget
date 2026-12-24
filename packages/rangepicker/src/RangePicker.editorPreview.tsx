import type { ReactElement } from 'react'
import { IRangePicker } from '@ispa-tech/element-react'
import type { RangePickerPreviewProps } from '../typings/RangePickerProps'

export function preview({ start, end, startText, endText, size, readOnly }: RangePickerPreviewProps): ReactElement {
  return <IRangePicker style={{ width: '100%' }} placeholder={[start ? `[${start}]` : startText, end ? `[${end}]` : endText]} size={size} disabled={readOnly} />
}

export function getPreviewCss(): string {
  return require('./ui/RangePicker.css')
}
