import type { ReactElement } from 'react'
import { IInputNumber } from '@ispa-tech/element-react'
import type { InputNumberPreviewProps } from '../typings/InputNumberProps'

export function preview({ value, placeholder, look, size, before, after, readOnly }: InputNumberPreviewProps): ReactElement {
  return (
    <IInputNumber
      style={{ width: '100%' }}
      value={null}
      placeholder={value ? `[${value}]` : placeholder}
      look={look}
      size={size}
      addonBefore={before || undefined}
      addonAfter={after || undefined}
      disabled={readOnly}
    />
  )
}

export function getPreviewCss(): string {
  return require('./ui/InputNumber.css')
}
