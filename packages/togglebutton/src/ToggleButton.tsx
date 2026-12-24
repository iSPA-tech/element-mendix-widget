import type { ReactElement } from 'react'
import { IToggleButton } from '@ispa-tech/element-react'
import { numberOf, useFieldMessage } from 'widget-shared'
import type { ToggleButtonContainerProps } from '../typings/ToggleButtonProps'
import './ui/ToggleButton.css'

export function ToggleButton({ class: className, style, tabIndex, value, label, icon, count, size }: ToggleButtonContainerProps): ReactElement {
  const { aria, message } = useFieldMessage(value.validation)
  return (
    <>
      <IToggleButton
        className={className}
        style={style}
        tabIndex={tabIndex}
        {...aria}
        pressed={value.value ?? false}
        onChange={(pressed) => value.setValue(pressed)}
        label={label?.value}
        icon={icon}
        count={numberOf(count) ?? null}
        size={size}
        disabled={value.readOnly || value.status === 'loading'}
      />
      {message}
    </>
  )
}
