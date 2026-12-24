import type { ReactElement } from 'react'
import { IRangePicker, IspaProvider } from '@ispa-tech/element-react'
import { dateFormat, language, outside, texts, timeOf, useFieldMessage, VIETNAMESE } from 'widget-shared'
import type { RangePickerContainerProps } from '../typings/RangePickerProps'
import './ui/RangePicker.css'

export function RangePicker(props: RangePickerContainerProps): ReactElement {
  const { id, tabIndex, start, end, picker, showTime, formatChoice, minDate, maxDate, size, clearable, onChange } = props
  const validation = start.validation || end.validation
  const { aria, message } = useFieldMessage(validation)
  const format = dateFormat(formatChoice, props.format, picker, showTime)
  const locale = language(props.language?.value)
  const own = {
    ...(locale.startsWith('vi') ? VIETNAMESE : {}),
    'ispa.datepicker.ok': props.okText,
    'ispa.datepicker.clear': props.clearText,
    'ispa.datepicker.calendar': props.calendarText,
  }
  return (
    <IspaProvider t={texts(own)}>
      <div>
        <IRangePicker
          style={{ width: '100%' }}
          id={id}
          tabIndex={tabIndex}
          {...aria}
          value={[start.value ?? null, end.value ?? null]}
          onChange={(range) => {
            start.setValue(range?.[0])
            end.setValue(range?.[1])
            // Not the action of each attribute: that would run between the two.
            if (onChange?.canExecute) onChange.execute()
          }}
          picker={picker}
          showTime={showTime && picker === 'date' ? timeOf(format) : false}
          format={format || undefined}
          locale={locale}
          placeholder={[props.startText?.value ?? '', props.endText?.value ?? '']}
          disabledDate={(date) => outside(date, picker, minDate?.value, maxDate?.value)}
          size={size}
          allowClear={clearable}
          readOnly={start.readOnly || end.readOnly || start.status === 'loading' || end.status === 'loading'}
          status={validation ? 'error' : undefined}
        />
        {message}
      </div>
    </IspaProvider>
  )
}
