import type { ReactElement } from 'react'
import { ISwitch } from '@ispa-tech/element-react'
import type { SwitchPreviewProps } from '../typings/SwitchProps'

export function preview({ onText, size, colour, showIcon, readOnly }: SwitchPreviewProps): ReactElement {
  return <ISwitch value textOn={onText} size={size} colorOn={colour} showIcon={showIcon} disabled={readOnly} />
}

export function getPreviewCss(): string {
  return require('./ui/Switch.css')
}
