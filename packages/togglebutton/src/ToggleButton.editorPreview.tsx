import type { ReactElement } from 'react'
import { IToggleButton } from '@ispa-tech/element-react'
import type { ToggleButtonPreviewProps } from '../typings/ToggleButtonProps'

export function preview({ class: className, styleObject, label, icon, count, size, readOnly }: ToggleButtonPreviewProps): ReactElement {
  return <IToggleButton className={className} style={styleObject} pressed label={label || 'Text'} icon={icon} count={count ? 12 : null} size={size} disabled={readOnly} />
}

export function getPreviewCss(): string {
  return require('./ui/ToggleButton.css')
}
