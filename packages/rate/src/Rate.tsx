import type { ReactElement } from 'react'
import { IRate, IspaProvider } from '@ispa-tech/element-react'
import { numberOf, setNumber, texts, useFieldMessage } from 'widget-shared'
import type { RateContainerProps } from '../typings/RateProps'
import './ui/Rate.css'

export function Rate({ id, tabIndex, value, count, allowHalf, allowClear, valueText }: RateContainerProps): ReactElement {
  const { aria, message } = useFieldMessage(value.validation)
  return (
    <IspaProvider t={texts({ 'ispa.rate.value': valueText })}>
      <div>
        <IRate
          id={id}
          tabIndex={tabIndex}
          // The label of Mendix names native fields only, so it is named by its id here.
          aria-labelledby={`${id}-label`}
          {...aria}
          value={numberOf(value) ?? 0}
          onChange={(score) => setNumber(value, score)}
          count={count}
          allowHalf={allowHalf}
          allowClear={allowClear}
          disabled={value.readOnly || value.status === 'loading'}
        />
        {message}
      </div>
    </IspaProvider>
  )
}
