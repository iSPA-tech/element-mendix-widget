import type { ReactElement } from 'react'
import { IUsageMeter } from '@ispa-tech/element-react'
import type { UsageMeterPreviewProps } from '../typings/UsageMeterProps'

export function preview({ class: className, styleObject, parts, label, unit }: UsageMeterPreviewProps): ReactElement {
  const colours = ['primary', 'success', 'warning', 'info', 'danger', 'neutral']
  const segments = parts.map((part, i) => ({ label: part.partLabel || 'Label', value: 60 / parts.length, color: colours[i % colours.length] }))
  return <IUsageMeter className={className} style={styleObject} segments={segments} max={100} unit={unit} label={label || 'Title'} />
}

export function getPreviewCss(): string {
  return require('./ui/UsageMeter.css')
}
