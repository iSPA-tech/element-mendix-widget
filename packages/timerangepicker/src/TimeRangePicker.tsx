import type { ReactElement } from 'react'
import { IspaProvider, ITimeRangePicker } from '@ispa-tech/element-react'
import { language, texts, timeFormat, useFieldMessage, VIETNAMESE, withTime } from 'widget-shared'
import type { TimeRangePickerContainerProps } from '../typings/TimeRangePickerProps'
import './ui/TimeRangePicker.css'

export function TimeRangePicker(props: TimeRangePickerContainerProps): ReactElement {
  const { id, tabIndex, start, end, formatChoice, hourStep, minuteStep, secondStep, size, clearable, onChange } = props
  const validation = start.validation || end.validation
  const { aria, message } = useFieldMessage(validation)
  const format = timeFormat(formatChoice, props.format)
  const locale = language()
  return (
    <IspaProvider t={texts({ ...(locale.startsWith('vi') ? VIETNAMESE : {}), 'ispa.datepicker.ok': props.okText, 'ispa.timepicker.clear': props.clearText })}>
      <div>
        <ITimeRangePicker
          style={{ width: '100%' }}
          id={id}
          tabIndex={tabIndex}
          {...aria}
          value={[start.value ?? null, end.value ?? null]}
          onChange={(range) => {
            start.setValue(range ? withTime(start.value ?? new Date(), range[0]) : undefined)
            end.setValue(range ? withTime(end.value ?? new Date(), range[1]) : undefined)
            // Not the action of each attribute: that would run between the two.
            if (onChange?.canExecute) onChange.execute()
          }}
          format={format}
          use12Hours={/a/i.test(format)}
          locale={locale}
          placeholder={[props.startText?.value ?? '', props.endText?.value ?? '']}
          hourStep={hourStep}
          minuteStep={minuteStep}
          secondStep={secondStep}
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
