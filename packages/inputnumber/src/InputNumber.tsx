import type { ReactElement } from 'react'
import { IInputNumber, IspaProvider } from '@ispa-tech/element-react'
import { numberOf, setNumber, texts, useFieldMessage } from 'widget-shared'
import type { InputNumberContainerProps } from '../typings/InputNumberProps'
import './ui/InputNumber.css'

export function InputNumber(props: InputNumberContainerProps): ReactElement {
  const { id, tabIndex, value, minimum, maximum, step, decimals, placeholder, look, size, before, after } = props
  const { aria, message } = useFieldMessage(value.validation)
  return (
    <IspaProvider t={texts({ 'ispa.input-number.increase': props.increaseText, 'ispa.input-number.decrease': props.decreaseText })}>
      <div>
        <IInputNumber
          style={{ width: '100%' }}
          id={id}
          tabIndex={tabIndex}
          {...aria}
          value={numberOf(value) ?? null}
          onChange={(number) => setNumber(value, number)}
          min={numberOf(minimum)}
          max={numberOf(maximum)}
          step={numberOf(step) || 1}
          precision={decimals < 0 ? undefined : decimals}
          placeholder={placeholder?.value}
          look={look}
          size={size}
          addonBefore={before?.value || undefined}
          addonAfter={after?.value || undefined}
          readOnly={value.readOnly || value.status === 'loading'}
          status={value.validation ? 'error' : undefined}
        />
        {message}
      </div>
    </IspaProvider>
  )
}
