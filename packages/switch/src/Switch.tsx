import type { ReactElement } from 'react'
import { ISwitch } from '@ispa-tech/element-react'
import { useFieldMessage } from 'widget-shared'
import type { SwitchContainerProps } from '../typings/SwitchProps'
import './ui/Switch.css'

export function Switch({ id, tabIndex, value, onText, offText, size, colour, showIcon }: SwitchContainerProps): ReactElement {
  const { aria, message } = useFieldMessage(value.validation)
  return (
    <div>
      <ISwitch
        id={id}
        tabIndex={tabIndex}
        aria-labelledby={`${id}-label`}
        {...aria}
        value={value.value ?? false}
        onChange={(on) => value.setValue(on)}
        textOn={onText?.value}
        textOff={offText?.value}
        size={size}
        colorOn={colour}
        showIcon={showIcon}
        disabled={value.readOnly || value.status === 'loading'}
      />
      {message}
    </div>
  )
}
