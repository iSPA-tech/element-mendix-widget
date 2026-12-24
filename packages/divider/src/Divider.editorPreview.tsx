import type { ReactElement } from 'react'
import { IDivider } from '@ispa-tech/element-react'
import type { DividerPreviewProps } from '../typings/DividerProps'

export function preview({ class: className, styleObject, text, orientation, direction, dashed }: DividerPreviewProps): ReactElement {
  return (
    <IDivider className={className} style={styleObject} type={direction} orientation={orientation} dashed={dashed}>
      {text || undefined}
    </IDivider>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Divider.css')
}
