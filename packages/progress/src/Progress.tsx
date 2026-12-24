import type { ReactElement } from 'react'
import { IProgress, IspaProvider } from '@ispa-tech/element-react'
import { chosen, numberOf, texts } from 'widget-shared'
import type { ProgressContainerProps } from '../typings/ProgressProps'
import './ui/Progress.css'

export function Progress({ class: className, style, value, maximum, colourChoice, colour, look, size, showPercentage, label }: ProgressContainerProps): ReactElement {
  const limit = numberOf(maximum) ?? 100
  const percent = limit > 0 ? ((numberOf(value) ?? 0) / limit) * 100 : 0
  return (
    <IspaProvider t={texts({ 'ispa.progress.label': label })}>
      <IProgress className={className} style={style} percent={percent} type={look} size={size} showInfo={showPercentage} strokeColor={chosen(colourChoice, colour?.value)} />
    </IspaProvider>
  )
}
