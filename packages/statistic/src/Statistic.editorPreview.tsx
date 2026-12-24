import type { ReactElement } from 'react'
import { IStatistic } from '@ispa-tech/element-react'
import type { StatisticPreviewProps } from '../typings/StatisticProps'

export function preview({ class: className, styleObject, title, value, prefix, suffix }: StatisticPreviewProps): ReactElement {
  return <IStatistic className={className} style={styleObject} title={title || 'Title'} value={value ? `[${value}]` : 1234} prefix={prefix} suffix={suffix} />
}

export function getPreviewCss(): string {
  return require('./ui/Statistic.css')
}
