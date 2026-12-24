import type { ReactElement } from 'react'
import { IStatTile } from '@ispa-tech/element-react'
import { language, numberOf } from 'widget-shared'
import type { StatTileContainerProps } from '../typings/StatTileProps'
import './ui/StatTile.css'

export function StatTile(props: StatTileContainerProps): ReactElement {
  const { class: className, style, label, value, format, decimals, currency, compact, unit, change, previous, lowerIsBetter, colour, status, meter, description, chart, loading, onClick } = props
  return (
    <IStatTile
      className={className}
      style={style}
      label={label?.value}
      value={numberOf(value) ?? null}
      format={format}
      fractionDigits={Math.max(0, decimals)}
      currency={currency || undefined}
      compact={compact}
      suffix={unit?.value}
      delta={numberOf(change) ?? null}
      previous={numberOf(previous) ?? null}
      reverse={lowerIsBetter}
      tone={colour?.value}
      badge={status?.value}
      meter={numberOf(meter) ?? null}
      description={description?.value}
      chart={chart}
      // A figure that is loaded again stays in view.
      loading={loading?.value === true || (value.status === 'loading' && value.value === undefined)}
      locale={language(props.language?.value)}
      onClick={
        onClick &&
        (() => {
          if (onClick.canExecute) onClick.execute()
        })
      }
    />
  )
}
