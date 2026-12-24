import type { ReactElement } from 'react'
import { IspaProvider, IUsageMeter } from '@ispa-tech/element-react'
import { chosen, language, numberOf, texts } from 'widget-shared'
import type { UsageMeterContainerProps } from '../typings/UsageMeterProps'
import './ui/UsageMeter.css'

export function UsageMeter(props: UsageMeterContainerProps): ReactElement {
  const { class: className, style, parts, label, maximum, unit, warnAt } = props
  return (
    <IspaProvider t={texts({ 'ispa.usage-meter.used': props.usedText, 'ispa.usage-meter.warning': props.warningText, 'ispa.usage-meter.full': props.fullText })}>
      <IUsageMeter
        className={className}
        style={style}
        segments={parts.map((part) => ({ label: part.partLabel?.value ?? '', value: numberOf(part.partValue) ?? 0, color: chosen(part.colourChoice, part.partColour?.value) }))}
        max={numberOf(maximum) ?? 100}
        unit={unit?.value}
        warnAt={warnAt / 100}
        label={label?.value}
        locale={language(props.language?.value)}
      />
    </IspaProvider>
  )
}
