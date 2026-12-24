import type { ReactElement } from 'react'
import { IProgress } from '@ispa-tech/element-react'
import { chosen, literal } from 'widget-shared'
import type { ProgressPreviewProps } from '../typings/ProgressProps'

export function preview({ class: className, styleObject, colourChoice, colour, look, size, showPercentage }: ProgressPreviewProps): ReactElement {
  return (
    <IProgress className={className} style={styleObject} percent={60} type={look} size={size} showInfo={showPercentage} strokeColor={chosen(colourChoice, literal(colour))} />
  )
}

export function getPreviewCss(): string {
  return require('./ui/Progress.css')
}
