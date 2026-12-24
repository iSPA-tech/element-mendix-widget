import { useEffect, useState, type ReactElement } from 'react'
import { ISlider } from '@ispa-tech/element-react'
import { numberOf, setNumber, useFieldMessage } from 'widget-shared'
import type { SliderContainerProps } from '../typings/SliderProps'
import './ui/Slider.css'

export function Slider({ id, tabIndex, value, minimum, maximum, step, showValue }: SliderContainerProps): ReactElement {
  const { aria, message } = useFieldMessage(value.validation)
  const min = numberOf(minimum) ?? 0
  const stored = numberOf(value)
  // The attribute is set when the handle is let go: each change of it can run a microflow.
  const [moving, setMoving] = useState<number>()
  useEffect(() => setMoving(undefined), [stored])
  const shown = moving ?? stored ?? min
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <ISlider
          style={{ flex: 1, minWidth: 0 }}
          id={id}
          tabIndex={tabIndex}
          aria-labelledby={`${id}-label`}
          {...aria}
          value={shown}
          min={min}
          max={numberOf(maximum) ?? 100}
          step={numberOf(step) || 1}
          onChange={setMoving}
          onChangeEnd={(number) => {
            setMoving(number)
            if (number !== stored) setNumber(value, number)
          }}
          disabled={value.readOnly || value.status === 'loading'}
        />
        {showValue && (
          <output aria-hidden="true" style={{ minWidth: 32, textAlign: 'end', fontVariantNumeric: 'tabular-nums' }}>
            {moving === undefined ? value.displayValue || shown : shown}
          </output>
        )}
      </div>
      {message}
    </div>
  )
}
