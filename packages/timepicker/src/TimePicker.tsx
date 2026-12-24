import type { ReactElement } from 'react'
import { ITimePicker, IspaProvider } from '@ispa-tech/element-react'
import { language, texts, useFieldMessage, VIETNAMESE } from 'widget-shared'
import type { TimePickerContainerProps } from '../typings/TimePickerProps'
import './ui/TimePicker.css'

/** The day of the first date with the time of the second one. */
export function withTime(day: Date, time: Date): Date {
  return new Date(day.getFullYear(), day.getMonth(), day.getDate(), time.getHours(), time.getMinutes(), time.getSeconds())
}

export function TimePicker(props: TimePickerContainerProps): ReactElement {
  const { id, tabIndex, value, format, placeholder, hourStep, minuteStep, secondStep, size, clearable } = props
  const { aria, message } = useFieldMessage(value.validation)
  const locale = language()
  return (
    <IspaProvider
      t={texts({ ...(locale.startsWith('vi') ? VIETNAMESE : {}), 'ispa.timepicker.now': props.nowText, 'ispa.datepicker.ok': props.okText, 'ispa.timepicker.clear': props.clearText })}
    >
      <div>
        <ITimePicker
          style={{ width: '100%' }}
          id={id}
          tabIndex={tabIndex}
          {...aria}
          value={value.value ?? null}
          onChange={(time) => value.setValue(time ? withTime(value.value ?? new Date(), time) : undefined)}
          format={format || 'HH:mm'}
          use12Hours={/a/i.test(format)}
          locale={locale}
          placeholder={placeholder?.value}
          hourStep={hourStep}
          minuteStep={minuteStep}
          secondStep={secondStep}
          size={size}
          allowClear={clearable}
          readOnly={value.readOnly || value.status === 'loading'}
          status={value.validation ? 'error' : undefined}
        />
        {message}
      </div>
    </IspaProvider>
  )
}
