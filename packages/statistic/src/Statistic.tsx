import type { ReactElement } from 'react'
import { IStatistic } from '@ispa-tech/element-react'
import { language, numberOf } from 'widget-shared'
import type { StatisticContainerProps } from '../typings/StatisticProps'
import './ui/Statistic.css'

export function Statistic({ class: className, style, title, value, decimals, prefix, suffix, language: wanted }: StatisticContainerProps): ReactElement {
  return (
    <IStatistic
      className={className}
      style={style}
      title={title?.value}
      // A dash keeps the height of the line while there is no number.
      value={numberOf(value) ?? '–'}
      precision={decimals < 0 ? undefined : decimals}
      prefix={prefix?.value}
      suffix={suffix?.value}
      locale={language(wanted?.value)}
    />
  )
}
