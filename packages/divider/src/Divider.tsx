import type { ReactElement } from 'react'
import { IDivider } from '@ispa-tech/element-react'
import type { DividerContainerProps } from '../typings/DividerProps'
import './ui/Divider.css'

export function Divider({ class: className, style, text, orientation, direction, dashed }: DividerContainerProps): ReactElement {
  return (
    <IDivider className={className} style={style} type={direction} orientation={orientation} dashed={dashed}>
      {text?.value || undefined}
    </IDivider>
  )
}
