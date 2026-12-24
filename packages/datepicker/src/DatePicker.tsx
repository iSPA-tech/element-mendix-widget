import { useId, type ReactElement } from 'react'
import { IDatePicker, IspaProvider } from '@ispa-tech/element-react'
import type { DatePickerContainerProps } from '../typings/DatePickerProps'
import { dateFormat, language, outside, timeOf, VIETNAMESE } from 'widget-shared'
import './ui/DatePicker.css'

export function DatePicker(props: DatePickerContainerProps): ReactElement {
  const { id, tabIndex, value, picker, showTime, formatChoice, placeholder, minDate, maxDate, size, clearable } = props
  const messageId = useId()
  const format = dateFormat(formatChoice, props.format, picker, showTime)
  const locale = language(props.language?.value)
  const texts: Record<string, string | undefined> = {
    ...(locale.startsWith('vi') ? VIETNAMESE : {}),
    'ispa.datepicker.today': props.todayText?.value,
    'ispa.timepicker.now': props.nowText?.value,
    'ispa.datepicker.ok': props.okText?.value,
    'ispa.datepicker.clear': props.clearText?.value,
    'ispa.datepicker.calendar': props.calendarText?.value,
  }
  // The class and the style of the widget are on the form group that Mendix puts around it for the label.
  return (
    <IspaProvider t={(key, fallback) => texts[key] || fallback}>
      <div>
        <IDatePicker
          id={id}
          tabIndex={tabIndex}
          style={{ width: '100%' }}
          value={value.value ?? null}
          // The action of the property runs by itself when the attribute changes.
          onChange={(date) => value.setValue(date ?? undefined)}
          picker={picker}
          showTime={showTime && picker === 'date' ? timeOf(format) : false}
          format={format || undefined}
          locale={locale}
          placeholder={placeholder?.value}
          disabledDate={(date) => outside(date, picker, minDate?.value, maxDate?.value)}
          size={size}
          allowClear={clearable}
          readOnly={value.readOnly || value.status === 'loading'}
          status={value.validation ? 'error' : undefined}
          aria-describedby={value.validation ? messageId : undefined}
        />
        {value.validation && (
          <div id={messageId} className="ispa-date-field__message" role="alert">
            {value.validation}
          </div>
        )}
      </div>
    </IspaProvider>
  )
}
